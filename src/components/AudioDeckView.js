/**
 * AUDIO_DECK // Hands-free / Shadowing audio player za oba jezika (DE i KR):
 * - 100% offline lokalni MP3 zapisi iz `public/audio/` (REČENICE iz modula i DIJALOZI).
 * - Dva načina rada:
 *   1) SHADOWING: pusti rečenicu -> pauza (2s/4s/6s) s odbrojavanjem -> ponovi rečenicu -> sljedeća.
 *   2) KONTINUIRANO: pusti rečenicu -> kratka pauza (1.5s) -> sljedeća.
 * - Brzine: 0.75x | 1.0x | 1.15x, SHUFFLE, LOOP, PRIJEVOD ON/OFF.
 * - Media Session API integracija za upravljanje sa slušalica i zaključanog ekrana.
 * - Čist cleanup pri izlasku iz ekrana.
 */
(function (global) {
  'use strict';

  const {
    escapeHtml,
    shuffleArray,
    renderScrews,
    renderHardwareToggle,
    getItemExamples,
    getDialogueLineText,
    formatTermHtml,
    playSfx,
    Icons
  } = global.KorakUtils;

  let activeCleanupFn = null;

  function cleanupAudioDeck() {
    if (typeof activeCleanupFn === 'function') {
      try {
        activeCleanupFn();
      } catch (_) {}
      activeCleanupFn = null;
    }
  }

  function renderAudioDeckView(container, props) {
    cleanupAudioDeck();

    const {
      languageConfig,
      coursesByLevel,
      dialogues,
      initialLevelFilter,
      settings,
      onStopAudio,
      onBackToDashboard
    } = props;

    const langId = (languageConfig && languageConfig.id) || 'ko';
    const shortCode = (languageConfig && languageConfig.shortCode) || 'KR';
    const audioBaseDir = (languageConfig && languageConfig.audioBaseDir) || './public/audio';
    const enabledLevelIds = Object.keys(coursesByLevel || {});

    const state = {
      levelFilter: (initialLevelFilter && enabledLevelIds.includes(initialLevelFilter))
        ? initialLevelFilter
        : 'all',
      sourceType: 'sentences', // 'sentences' | 'dialogues'
      playMode: 'shadowing',   // 'shadowing' | 'continuous'
      rate: 1.0,               // 0.75 | 1.0 | 1.15
      pauseSec: 4,             // 2 | 4 | 6
      shuffle: false,
      loop: false,
      showTranslation: true,

      tracks: [],
      currentIndex: 0,
      isPlaying: false,
      phase: 'STANDBY',        // 'STANDBY' | 'PLAYING' | 'PAUSE_REPEAT'
      shadowPass: 1,           // 1 | 2
      progressPct: 0,
      countdownText: 'SPREMNO ZA REPRODUKCIJU'
    };

    let audioEl = null;
    let pauseTimer = null;
    let progressInterval = null;
    let runToken = 0;
    let keyHandler = null;

    function buildTrackPool() {
      const list = [];

      if (state.sourceType === 'sentences') {
        enabledLevelIds.forEach((lvlId) => {
          if (state.levelFilter !== 'all' && state.levelFilter !== lvlId) return;
          const course = coursesByLevel[lvlId];
          if (!course || !Array.isArray(course.modules)) return;
          const mods = course.modules.slice().sort((a, b) => a.order - b.order);
          mods.forEach((mod) => {
            const modCode = mod.code || `M_${String(mod.order).padStart(2, '0')}`;
            (mod.items || []).forEach((item) => {
              const exs = getItemExamples(item);
              exs.forEach((ex, idx) => {
                if (!ex || !ex.text || !ex.audioKey) return;
                list.push({
                  id: `${item.id}-ex-${idx + 1}`,
                  audioKey: ex.audioKey,
                  text: ex.text,
                  hr: ex.hr || '',
                  levelId: lvlId,
                  code: modCode,
                  subtitle: `${modCode} · ${mod.title}`
                });
              });
            });
          });
        });
      } else {
        (dialogues || []).forEach((dlg) => {
          const dlgLvl = dlg.level || 'A1';
          if (state.levelFilter !== 'all' && state.levelFilter !== dlgLvl) return;
          const dlgCode = dlg.code || dlg.id;
          const speakers = dlg.speakers || {};
          (dlg.lines || []).forEach((line) => {
            const txt = getDialogueLineText(line);
            if (!line || !line.id || !txt) return;
            const spkName = speakers[line.speaker] || line.speaker || '';
            list.push({
              id: line.id,
              audioKey: line.id,
              text: txt,
              hr: line.translationHr || '',
              levelId: dlgLvl,
              code: dlgCode,
              subtitle: `${dlgCode} · ${dlg.title}${spkName ? ` (${spkName})` : ''}`
            });
          });
        });
      }

      state.tracks = state.shuffle ? shuffleArray(list) : list;
      state.currentIndex = 0;
    }

    function clearTimersAndAudio() {
      runToken += 1;
      if (pauseTimer) {
        clearTimeout(pauseTimer);
        pauseTimer = null;
      }
      if (progressInterval) {
        clearInterval(progressInterval);
        progressInterval = null;
      }
      if (audioEl) {
        try {
          audioEl.onended = null;
          audioEl.onerror = null;
          audioEl.ontimeupdate = null;
          audioEl.onloadedmetadata = null;
          audioEl.pause();
          audioEl.currentTime = 0;
        } catch (_) {}
        audioEl = null;
      }
    }

    function updateMediaSession() {
      if (!('mediaSession' in global.navigator)) return;
      const ms = global.navigator.mediaSession;
      const track = state.tracks[state.currentIndex];
      try {
        if (track && typeof global.MediaMetadata === 'function') {
          ms.metadata = new global.MediaMetadata({
            title: track.text,
            artist: `${shortCode} // ${track.code} (${track.levelId})`,
            album: `KORAK AUDIO_DECK · ${state.playMode === 'shadowing' ? 'SHADOWING' : 'KONTINUIRANO'}`
          });
        }
        ms.playbackState = state.isPlaying ? 'playing' : 'paused';
      } catch (_) {}
    }

    function bindMediaSessionHandlers() {
      if (!('mediaSession' in global.navigator)) return;
      const ms = global.navigator.mediaSession;
      const safeSet = (action, handler) => {
        try {
          ms.setActionHandler(action, handler);
        } catch (_) {}
      };
      safeSet('play', () => {
        if (!state.isPlaying) startPlayback();
      });
      safeSet('pause', () => {
        if (state.isPlaying) stopPlayback();
      });
      safeSet('previoustrack', () => {
        stepTrack(-1);
      });
      safeSet('nexttrack', () => {
        stepTrack(1);
      });
    }

    function clearMediaSession() {
      if (!('mediaSession' in global.navigator)) return;
      const ms = global.navigator.mediaSession;
      ['play', 'pause', 'previoustrack', 'nexttrack'].forEach((act) => {
        try {
          ms.setActionHandler(act, null);
        } catch (_) {}
      });
      try {
        ms.playbackState = 'none';
      } catch (_) {}
    }

    function updateLcdLiveOnly() {
      const statusBadge = container.querySelector('#ad-status-badge');
      const statusLed = container.querySelector('#ad-status-led');
      const progressFill = container.querySelector('#ad-progress-fill');
      const countdownEl = container.querySelector('#ad-countdown-text');

      if (statusBadge) {
        statusBadge.textContent = state.phase;
        statusBadge.className = `ad-status-tag ${state.phase === 'PAUSE_REPEAT' ? 'is-repeat' : (state.phase === 'PLAYING' ? 'is-playing' : '')}`;
      }
      if (statusLed) {
        statusLed.className = `hw-led ${state.phase === 'PAUSE_REPEAT' ? 'daily-mix-led-active' : (state.phase === 'PLAYING' ? 'is-on' : '')}`;
      }
      if (progressFill) {
        progressFill.style.width = `${Math.max(0, Math.min(100, state.progressPct))}%`;
        progressFill.classList.toggle('is-repeat-phase', state.phase === 'PAUSE_REPEAT');
      }
      if (countdownEl) {
        countdownEl.textContent = state.countdownText;
      }
    }

    function stopPlayback() {
      clearTimersAndAudio();
      state.isPlaying = false;
      state.phase = 'STANDBY';
      state.shadowPass = 1;
      state.progressPct = 0;
      state.countdownText = 'PAUZIRANO // PRITISNI PLAY';
      updateMediaSession();
      draw();
    }

    function advanceOrLoop(myToken) {
      if (myToken !== runToken || !state.isPlaying) return;
      if (!state.tracks.length) {
        stopPlayback();
        return;
      }
      if (!state.loop) {
        state.currentIndex = (state.currentIndex + 1) % state.tracks.length;
      }
      state.shadowPass = 1;
      playCurrentTrack(myToken);
    }

    function startCountdownPhase(durationMs, labelPrefix, isRepeatPhase, onComplete, myToken) {
      const startTs = Date.now();
      state.phase = isRepeatPhase ? 'PAUSE_REPEAT' : 'PLAYING';
      state.progressPct = 0;

      const tick = () => {
        if (myToken !== runToken || !state.isPlaying) return;
        const elapsed = Date.now() - startTs;
        const remainMs = Math.max(0, durationMs - elapsed);
        const remainSec = Math.ceil(remainMs / 1000);
        state.progressPct = Math.min(100, (elapsed / durationMs) * 100);
        state.countdownText = isRepeatPhase
          ? `${labelPrefix} ${remainSec}s`
          : `${labelPrefix} ${(remainMs / 1000).toFixed(1)}s`;
        updateLcdLiveOnly();
      };

      tick();
      progressInterval = setInterval(tick, 100);
      pauseTimer = setTimeout(() => {
        if (progressInterval) {
          clearInterval(progressInterval);
          progressInterval = null;
        }
        pauseTimer = null;
        if (myToken !== runToken || !state.isPlaying) return;
        onComplete();
      }, durationMs);
    }

    function playCurrentTrack(existingToken) {
      if (!state.tracks.length) {
        stopPlayback();
        return;
      }

      if (onStopAudio) onStopAudio();
      clearTimersAndAudio();
      const myToken = existingToken !== undefined ? (runToken = existingToken) : runToken;

      const track = state.tracks[state.currentIndex];
      const base = String(audioBaseDir || './public/audio').replace(/\/+$/, '');
      const mp3Url = `${base}/${encodeURIComponent(track.audioKey)}.mp3`;

      state.isPlaying = true;
      state.phase = 'PLAYING';
      state.progressPct = 0;
      state.countdownText = state.playMode === 'shadowing'
        ? (state.shadowPass === 1 ? 'SLUŠANJE (1/2) · POZORNO SLUŠAJ' : 'PONAVLJANJE (2/2) · PROVJERA IZGOVORA')
        : 'KONTINUIRANO SLUŠANJE';

      draw();
      updateMediaSession();

      const audio = new global.Audio(mp3Url);
      audio.preload = 'auto';
      audio.defaultPlaybackRate = state.rate;
      audio.playbackRate = state.rate;
      if ('preservesPitch' in audio) audio.preservesPitch = true;
      if ('webkitPreservesPitch' in audio) audio.webkitPreservesPitch = true;
      audioEl = audio;

      audio.onloadedmetadata = () => {
        if (myToken !== runToken) return;
        audio.playbackRate = state.rate;
      };

      audio.ontimeupdate = () => {
        if (myToken !== runToken || !state.isPlaying) return;
        if (audio.duration && isFinite(audio.duration) && audio.duration > 0) {
          state.progressPct = Math.min(100, (audio.currentTime / audio.duration) * 100);
          updateLcdLiveOnly();
        }
      };

      audio.onended = () => {
        if (myToken !== runToken || !state.isPlaying) return;
        audioEl = null;
        state.progressPct = 100;
        updateLcdLiveOnly();
        if ((state.playMode !== 'shadowing' || state.shadowPass === 1) && global.KorakServices && global.KorakServices.storage && global.KorakServices.storage.logActivityPoints) {
          global.KorakServices.storage.logActivityPoints(1);
        }

        if (state.playMode === 'shadowing') {
          if (state.shadowPass === 1) {
            startCountdownPhase(
              state.pauseSec * 1000,
              'PONOVI NAGLAS...',
              true,
              () => {
                state.shadowPass = 2;
                playCurrentTrack(myToken);
              },
              myToken
            );
          } else {
            startCountdownPhase(
              900,
              'SLJEDEĆA ZA',
              false,
              () => advanceOrLoop(myToken),
              myToken
            );
          }
        } else {
          startCountdownPhase(
            1500,
            'PAUZA · SLJEDEĆA ZA',
            false,
            () => advanceOrLoop(myToken),
            myToken
          );
        }
      };

      audio.onerror = () => {
        if (myToken !== runToken || !state.isPlaying) return;
        audioEl = null;
        state.countdownText = 'AUDIO NEDOSTAJE · PRESKAČEM...';
        updateLcdLiveOnly();
        pauseTimer = setTimeout(() => {
          if (myToken !== runToken || !state.isPlaying) return;
          if (state.tracks.length <= 1) {
            stopPlayback();
            return;
          }
          state.currentIndex = (state.currentIndex + 1) % state.tracks.length;
          state.shadowPass = 1;
          playCurrentTrack(myToken);
        }, 500);
      };

      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch((err) => {
          if (myToken !== runToken) return;
          if (err && err.name === 'NotAllowedError') {
            stopPlayback();
          }
        });
      }
    }

    function startPlayback() {
      if (!state.tracks.length) return;
      state.isPlaying = true;
      state.shadowPass = 1;
      playCurrentTrack();
    }

    function togglePlayPause() {
      playSfx('click');
      if (state.isPlaying) {
        stopPlayback();
      } else {
        startPlayback();
      }
    }

    function stepTrack(delta) {
      if (!state.tracks.length) return;
      playSfx('click');
      const wasPlaying = state.isPlaying;
      clearTimersAndAudio();
      state.currentIndex = (state.currentIndex + delta + state.tracks.length) % state.tracks.length;
      state.shadowPass = 1;
      state.progressPct = 0;
      if (wasPlaying) {
        playCurrentTrack();
      } else {
        state.phase = 'STANDBY';
        state.countdownText = 'SPREMNO ZA REPRODUKCIJU';
        updateMediaSession();
        draw();
      }
    }

    function rebuildAndReset() {
      const wasPlaying = state.isPlaying;
      clearTimersAndAudio();
      buildTrackPool();
      state.shadowPass = 1;
      state.progressPct = 0;
      if (wasPlaying && state.tracks.length > 0) {
        playCurrentTrack();
      } else {
        state.isPlaying = false;
        state.phase = 'STANDBY';
        state.countdownText = state.tracks.length ? 'SPREMNO ZA REPRODUKCIJU' : 'NEMA DOSTUPNIH AUDIO ZAPISA';
        updateMediaSession();
        draw();
      }
    }

    function bindKeys() {
      keyHandler = (e) => {
        if (!container.isConnected) {
          cleanupAudioDeck();
          return;
        }
        const tag = (e.target && e.target.tagName) ? e.target.tagName.toUpperCase() : '';
        if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;

        if (e.code === 'Space' && !e.repeat) {
          e.preventDefault();
          togglePlayPause();
        } else if (e.code === 'ArrowRight' && !e.repeat) {
          e.preventDefault();
          stepTrack(1);
        } else if (e.code === 'ArrowLeft' && !e.repeat) {
          e.preventDefault();
          stepTrack(-1);
        }
      };
      global.document.addEventListener('keydown', keyHandler);
    }

    activeCleanupFn = () => {
      clearTimersAndAudio();
      clearMediaSession();
      if (keyHandler) {
        global.document.removeEventListener('keydown', keyHandler);
        keyHandler = null;
      }
    };

    function draw() {
      const total = state.tracks.length;
      const track = total > 0 ? state.tracks[state.currentIndex] : null;
      const padCur = String(total > 0 ? state.currentIndex + 1 : 0).padStart(3, '0');
      const padTot = String(total).padStart(3, '0');

      const statusClass = state.phase === 'PAUSE_REPEAT'
        ? 'is-repeat'
        : (state.phase === 'PLAYING' ? 'is-playing' : '');
      const ledClass = state.phase === 'PAUSE_REPEAT'
        ? 'daily-mix-led-active'
        : (state.phase === 'PLAYING' ? 'is-on' : '');

      container.innerHTML = `
        <div class="lesson-nav-bar">
          <button type="button" class="hw-key" data-ad-action="back">
            ${Icons.arrowLeft}
            <span>NAZAD</span>
          </button>

          <div class="mono" style="font-size: 0.78rem; font-weight: 700; color: var(--text-primary); letter-spacing: 0.06em;">
            ${escapeHtml(shortCode)} // AUDIO_DECK
          </div>
        </div>

        <section class="hw-chassis" style="padding: 18px;">
          ${renderScrews()}

          <div class="ad-filters-grid">
            <div class="ad-filter-group">
              <span class="mono ad-filter-label">RAZINA</span>
              <div class="mode-key-group" role="group" aria-label="Filter razine">
                ${enabledLevelIds.map((lv) => `
                  <button type="button" class="hw-key hw-key--sm ${state.levelFilter === lv ? 'hw-key--accent' : ''}" data-ad-lvl="${escapeHtml(lv)}">[ ${escapeHtml(lv)} ]</button>
                `).join('')}
                <button type="button" class="hw-key hw-key--sm ${state.levelFilter === 'all' ? 'hw-key--accent' : ''}" data-ad-lvl="all">[ SVE ]</button>
              </div>
            </div>

            <div class="ad-filter-group">
              <span class="mono ad-filter-label">SADRŽAJ</span>
              <div class="mode-key-group" role="group" aria-label="Izvor sadržaja">
                <button type="button" class="hw-key hw-key--sm ${state.sourceType === 'sentences' ? 'hw-key--accent' : ''}" data-ad-source="sentences">[ REČENICE ]</button>
                <button type="button" class="hw-key hw-key--sm ${state.sourceType === 'dialogues' ? 'hw-key--accent' : ''}" data-ad-source="dialogues">[ DIJALOZI ]</button>
              </div>
            </div>

            <div class="ad-filter-group">
              <span class="mono ad-filter-label">NAČIN RADA</span>
              <div class="mode-key-group" role="group" aria-label="Način rada reprodukcije">
                <button type="button" class="hw-key hw-key--sm ${state.playMode === 'shadowing' ? 'hw-key--accent' : ''}" data-ad-mode="shadowing">[ SHADOWING ]</button>
                <button type="button" class="hw-key hw-key--sm ${state.playMode === 'continuous' ? 'hw-key--accent' : ''}" data-ad-mode="continuous">[ KONTINUIRANO ]</button>
              </div>
            </div>
          </div>
        </section>

        <section class="hw-chassis ad-deck-chassis">
          ${renderScrews()}

          <!-- UDUBLJENI LCD ZASLON -->
          <div class="audiodeck-lcd ${state.phase === 'PAUSE_REPEAT' ? 'is-repeat-border' : ''}">
            <div class="audiodeck-lcd-top mono">
              <span>TRK ${padCur} / ${padTot}</span>
              <span>${track ? `${escapeHtml(track.code)} · ${escapeHtml(track.levelId)}` : 'EMPTY'}</span>
              <span class="ad-status-wrap">
                <span id="ad-status-led" class="hw-led ${ledClass}"></span>
                <span id="ad-status-badge" class="ad-status-tag ${statusClass}">${escapeHtml(state.phase)}</span>
              </span>
            </div>

            <div class="audiodeck-lcd-body">
              ${track ? `
                <div class="audiodeck-sentence" lang="${escapeHtml(langId)}" style="${langId === 'de' ? 'font-family: var(--font-sans);' : ''}">
                  ${formatTermHtml(track.text, langId, settings && settings.highlightGermanArticles)}
                </div>
                ${state.showTranslation
                  ? `<div class="audiodeck-translation">${escapeHtml(track.hr)}</div>`
                  : `<div class="audiodeck-translation is-hidden mono">[ PRIJEVOD SKRIVEN · SLUŠNI TRENING ]</div>`}
                <div class="audiodeck-sub mono">${escapeHtml(track.subtitle)}</div>
              ` : `
                <div class="mono" style="color: var(--lcd-dim); padding: 20px 0;">
                  NEMA AUDIO ZAPISA ZA ODABRANI FILTER.
                </div>
              `}
            </div>

            <div class="audiodeck-lcd-bottom">
              <div class="audiodeck-progress-track">
                <div
                  id="ad-progress-fill"
                  class="audiodeck-progress-fill ${state.phase === 'PAUSE_REPEAT' ? 'is-repeat-phase' : ''}"
                  style="width: ${Math.max(0, Math.min(100, state.progressPct))}%;"
                ></div>
              </div>
              <div id="ad-countdown-text" class="audiodeck-countdown mono">
                ${escapeHtml(state.countdownText)}
              </div>
            </div>
          </div>

          <!-- PODEŠAVANJA ISPOD LCD-A -->
          <div class="ad-controls-rack">
            <div class="ad-ctrl-group">
              <span class="mono ad-filter-label">BRZINA</span>
              <div class="mode-key-group">
                ${[0.75, 1.0, 1.15].map((r) => `
                  <button type="button" class="hw-key hw-key--sm ${state.rate === r ? 'hw-key--accent' : ''}" data-ad-rate="${r}">[ ${r === 1 ? '1.0' : r}x ]</button>
                `).join('')}
              </div>
            </div>

            <div class="ad-ctrl-group ${state.playMode !== 'shadowing' ? 'is-dimmed' : ''}">
              <span class="mono ad-filter-label">PAUZA (SHADOWING)</span>
              <div class="mode-key-group">
                ${[2, 4, 6].map((sec) => `
                  <button type="button" class="hw-key hw-key--sm ${state.pauseSec === sec ? 'hw-key--accent' : ''}" data-ad-pause="${sec}" ${state.playMode !== 'shadowing' ? 'disabled' : ''}>[ ${sec}s ]</button>
                `).join('')}
              </div>
            </div>

            <div class="ad-ctrl-group">
              <span class="mono ad-filter-label">OPCIJE</span>
              <div class="mode-key-group">
                <button type="button" class="hw-key hw-key--sm ${state.shuffle ? 'hw-key--accent' : ''}" data-ad-toggle="shuffle">
                  <span class="hw-led ${state.shuffle ? 'is-on' : ''}"></span>
                  <span>SHUFFLE</span>
                </button>
                <button type="button" class="hw-key hw-key--sm ${state.loop ? 'hw-key--accent' : ''}" data-ad-toggle="loop">
                  <span class="hw-led ${state.loop ? 'is-on' : ''}"></span>
                  <span>LOOP</span>
                </button>
                ${renderHardwareToggle({
                  idAttr: 'ad-translation',
                  label: 'PRIJEVOD',
                  checked: state.showTranslation
                })}
              </div>
            </div>
          </div>

          <!-- VELIKE MEHANIČKE TRANSPORT TIPKE -->
          <div class="ad-transport-bar" role="group" aria-label="Transport kontrole">
            <button type="button" class="hw-key ad-transport-btn" data-ad-action="prev" ${total === 0 ? 'disabled' : ''} aria-label="Prethodna rečenica">
              <span class="ad-transport-icon">⏮</span>
              <span class="mono ad-transport-sub">PRETHODNA</span>
            </button>

            <button type="button" class="hw-key hw-key--accent ad-transport-play" data-ad-action="toggle-play" ${total === 0 ? 'disabled' : ''} aria-label="${state.isPlaying ? 'Pauziraj' : 'Pokreni reprodukciju'}">
              <span class="ad-transport-icon">${state.isPlaying ? '⏸' : '▶'}</span>
              <span class="mono ad-transport-sub">${state.isPlaying ? 'PAUZA [SPACE]' : 'PLAY [SPACE]'}</span>
            </button>

            <button type="button" class="hw-key ad-transport-btn" data-ad-action="next" ${total === 0 ? 'disabled' : ''} aria-label="Sljedeća rečenica">
              <span class="ad-transport-icon">⏭</span>
              <span class="mono ad-transport-sub">SLJEDEĆA</span>
            </button>
          </div>
        </section>
      `;

      const backBtn = container.querySelector('[data-ad-action="back"]');
      if (backBtn) {
        backBtn.addEventListener('click', () => {
          cleanupAudioDeck();
          if (onBackToDashboard) onBackToDashboard();
        });
      }

      container.querySelectorAll('[data-ad-lvl]').forEach((btn) => {
        btn.addEventListener('click', () => {
          playSfx('click');
          state.levelFilter = btn.getAttribute('data-ad-lvl') || 'all';
          rebuildAndReset();
        });
      });

      container.querySelectorAll('[data-ad-source]').forEach((btn) => {
        btn.addEventListener('click', () => {
          playSfx('click');
          state.sourceType = btn.getAttribute('data-ad-source') || 'sentences';
          rebuildAndReset();
        });
      });

      container.querySelectorAll('[data-ad-mode]').forEach((btn) => {
        btn.addEventListener('click', () => {
          playSfx('click');
          const nextMode = btn.getAttribute('data-ad-mode') || 'shadowing';
          if (nextMode === state.playMode) return;
          state.playMode = nextMode;
          if (state.isPlaying) {
            state.shadowPass = 1;
            playCurrentTrack();
          } else {
            draw();
          }
        });
      });

      container.querySelectorAll('[data-ad-rate]').forEach((btn) => {
        btn.addEventListener('click', () => {
          playSfx('click');
          state.rate = Number(btn.getAttribute('data-ad-rate')) || 1.0;
          if (audioEl) {
            audioEl.playbackRate = state.rate;
          }
          draw();
        });
      });

      container.querySelectorAll('[data-ad-pause]').forEach((btn) => {
        btn.addEventListener('click', () => {
          playSfx('click');
          state.pauseSec = Number(btn.getAttribute('data-ad-pause')) || 4;
          draw();
        });
      });

      container.querySelectorAll('[data-ad-toggle]').forEach((btn) => {
        btn.addEventListener('click', () => {
          playSfx('click');
          const key = btn.getAttribute('data-ad-toggle');
          if (key === 'shuffle') {
            state.shuffle = !state.shuffle;
            rebuildAndReset();
          } else if (key === 'loop') {
            state.loop = !state.loop;
            draw();
          }
        });
      });

      const trToggle = container.querySelector('[data-toggle-id="ad-translation"]');
      if (trToggle) {
        trToggle.addEventListener('click', () => {
          playSfx('click');
          state.showTranslation = !state.showTranslation;
          draw();
        });
      }

      const prevBtn = container.querySelector('[data-ad-action="prev"]');
      if (prevBtn) prevBtn.addEventListener('click', () => stepTrack(-1));

      const nextBtn = container.querySelector('[data-ad-action="next"]');
      if (nextBtn) nextBtn.addEventListener('click', () => stepTrack(1));

      const playBtn = container.querySelector('[data-ad-action="toggle-play"]');
      if (playBtn) playBtn.addEventListener('click', togglePlayPause);
    }

    buildTrackPool();
    bindMediaSessionHandlers();
    bindKeys();
    updateMediaSession();
    draw();
  }

  global.KorakComponents = global.KorakComponents || {};
  global.KorakComponents.renderAudioDeckView = renderAudioDeckView;
  global.KorakComponents.cleanupAudioDeck = cleanupAudioDeck;
})(window);
