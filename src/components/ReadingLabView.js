/**
 * READING_LAB // Kratki tekstovi za čitanje s audiom, interaktivnim pojmovnikom (glossary tooltip)
 * i pitanjima za razumijevanje:
 * - Izbor teksta: [ A1 ] | [ A2 ] | [ B1 ] | [ SVE ] sa statusom PROČITANO ✓ ili NOVO.
 * - Čitač: kompaktni audio player (▶/⏸ + 0.75x / 1.0x + traka napretka), podcrtane ključne riječi
 *   koje na dodir/klik otvaraju mali hardverski tooltip s hrvatskim prijevodom, prekidač PRIJEVOD ON/OFF
 *   te 3 pitanja za razumijevanje (pogrešni odgovori idu u ERROR_VAULT).
 */
(function (global) {
  'use strict';

  const { escapeHtml, renderScrews, renderHardwareToggle, playSfx, Icons } = global.KorakUtils;

  let activeAudioEl = null;

  function cleanupReadingLab() {
    if (activeAudioEl) {
      try {
        activeAudioEl.onended = null;
        activeAudioEl.ontimeupdate = null;
        activeAudioEl.pause();
        activeAudioEl.currentTime = 0;
      } catch (_) {}
      activeAudioEl = null;
    }
  }

  function escapeRegex(str) {
    return String(str).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function highlightGlossaryInParagraph(rawParagraph, glossary) {
    const safeText = escapeHtml(rawParagraph);
    if (!Array.isArray(glossary) || !glossary.length) return safeText;

    const sorted = glossary
      .map((g, idx) => ({ term: String(g.term || '').trim(), hr: String(g.hr || '').trim(), idx }))
      .filter((g) => g.term.length > 0)
      .sort((a, b) => b.term.length - a.term.length);

    if (!sorted.length) return safeText;

    const pattern = new RegExp(`(${sorted.map((g) => escapeRegex(escapeHtml(g.term))).join('|')})`, 'gi');
    const lookup = {};
    sorted.forEach((g) => {
      lookup[escapeHtml(g.term).toLowerCase()] = g;
    });

    return safeText.replace(pattern, (matched) => {
      const hit = lookup[matched.toLowerCase()];
      if (!hit) return matched;
      return `<button type="button" class="rl-gloss-word" data-rl-gloss-idx="${hit.idx}">${matched}</button>`;
    });
  }

  function countWords(textArr) {
    const joined = Array.isArray(textArr) ? textArr.join(' ') : String(textArr || '');
    return joined.trim().split(/\s+/).filter(Boolean).length;
  }

  function renderReadingLabView(container, props) {
    cleanupReadingLab();

    const {
      languageConfig,
      readingTexts = [],
      initialLevelFilter,
      onStopAudio,
      onMarkReadingCompleted,
      onBackToDashboard
    } = props;

    const langId = (languageConfig && languageConfig.id) || 'de';
    const shortCode = (languageConfig && languageConfig.shortCode) || 'DE';
    const storage = global.KorakServices.storage;

    let levelFilter = (initialLevelFilter && ['A1', 'A2', 'B1'].includes(initialLevelFilter)) ? initialLevelFilter : 'all';
    let activeTextId = null;
    let showTranslation = false;
    let activeGlossaryIdx = null;

    // Audio stanje za otvoreni tekst
    let isPlaying = false;
    let rate = 1.0;
    let progressPct = 0;

    // Kviz razumijevanja za otvoreni tekst
    let answers = {}; // { qId: optionIdx }
    let quizChecked = false;

    function stopTextAudio() {
      cleanupReadingLab();
      isPlaying = false;
      progressPct = 0;
    }

    function updateAudioUiOnly() {
      const playBtn = container.querySelector('#rl-play-btn');
      const fillEl = container.querySelector('#rl-audio-fill');
      const ledEl = container.querySelector('#rl-audio-led');
      if (playBtn) playBtn.innerHTML = `${isPlaying ? '⏸' : '▶'} <span>${isPlaying ? 'PAUZA' : 'SLUŠAJ TEKST'}</span>`;
      if (fillEl) fillEl.style.width = `${Math.max(0, Math.min(100, progressPct))}%`;
      if (ledEl) ledEl.className = `hw-led ${isPlaying ? 'is-on' : ''}`;
    }

    function toggleTextAudio(textObj) {
      if (!textObj || !textObj.audio) return;
      if (onStopAudio) onStopAudio();

      if (activeAudioEl) {
        if (isPlaying) {
          activeAudioEl.pause();
          isPlaying = false;
          updateAudioUiOnly();
        } else {
          activeAudioEl.playbackRate = rate;
          activeAudioEl.play().catch(() => {});
          isPlaying = true;
          updateAudioUiOnly();
        }
        return;
      }

      const audio = new global.Audio(textObj.audio);
      audio.preload = 'auto';
      audio.defaultPlaybackRate = rate;
      audio.playbackRate = rate;
      if ('preservesPitch' in audio) audio.preservesPitch = true;
      if ('webkitPreservesPitch' in audio) audio.webkitPreservesPitch = true;
      activeAudioEl = audio;

      audio.onloadedmetadata = () => {
        if (activeAudioEl === audio) audio.playbackRate = rate;
      };
      audio.ontimeupdate = () => {
        if (activeAudioEl !== audio) return;
        if (audio.duration && isFinite(audio.duration) && audio.duration > 0) {
          progressPct = Math.min(100, (audio.currentTime / audio.duration) * 100);
          updateAudioUiOnly();
        }
      };
      audio.onended = () => {
        if (activeAudioEl !== audio) return;
        isPlaying = false;
        progressPct = 100;
        activeAudioEl = null;
        updateAudioUiOnly();
      };

      isPlaying = true;
      updateAudioUiOnly();
      audio.play().catch(() => {
        isPlaying = false;
        updateAudioUiOnly();
      });
    }

    function openText(id) {
      stopTextAudio();
      activeTextId = id;
      showTranslation = false;
      activeGlossaryIdx = null;
      answers = {};
      quizChecked = false;
      draw();
      global.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function drawList() {
      const completedMap = storage.getCompletedReadings(langId);
      const filtered = readingTexts.filter((t) => levelFilter === 'all' || t.level === levelFilter);
      const doneTotal = readingTexts.filter((t) => Boolean(completedMap[t.id])).length;

      container.innerHTML = `
        <div class="il-safe-header">
          <button type="button" class="hw-key exam-exit-btn" data-rl-action="back-dash">
            ${Icons.arrowLeft}
            <span>NAZAD</span>
          </button>
          <span class="mono" style="font-size: 0.76rem; font-weight: 700;">
            ${escapeHtml(shortCode)} // READING_LAB (${doneTotal}/${readingTexts.length})
          </span>
        </div>

        <section class="hw-chassis" style="padding: 16px;">
          ${renderScrews()}

          <div class="sd-top-bar">
            <div class="mode-key-group" role="group" aria-label="Filter razine tekstova">
              ${['A1', 'A2', 'B1', 'all'].map((lv) => `
                <button type="button" class="hw-key hw-key--sm ${levelFilter === lv ? 'hw-key--accent' : ''}" data-rl-lvl="${lv}">[ ${lv === 'all' ? 'SVE' : lv} ]</button>
              `).join('')}
            </div>

            <span class="mono" style="font-size: 0.72rem; color: var(--text-secondary);">
              PROČITANO: <strong style="color: var(--signal-orange);">${doneTotal}/${readingTexts.length}</strong>
            </span>
          </div>

          ${filtered.length === 0 ? `
            <div class="sub-panel mono" style="text-align: center; padding: 26px;">
              NEMA TEKSTOVA ZA ODABRANI JEZIK / RAZINU.
            </div>
          ` : `
            <div class="rl-cards-grid">
              ${filtered.map((t) => {
                const isDone = Boolean(completedMap[t.id]);
                const wc = countWords(t.text);
                return `
                  <button type="button" class="rl-text-card ${isDone ? 'is-done' : ''}" data-rl-open="${escapeHtml(t.id)}">
                    <div class="rl-card-top mono">
                      <span class="module-code-tag">${escapeHtml(t.level)} // ${escapeHtml(t.category)}</span>
                      <span class="rl-status-pill ${isDone ? 'is-done' : ''}">
                        <span class="hw-led ${isDone ? 'exam-led-pass' : ''}"></span>
                        ${isDone ? 'PROČITANO ✓' : 'NOVO'}
                      </span>
                    </div>
                    <h3 class="rl-card-title">${escapeHtml(t.title)}</h3>
                    <div class="rl-card-sub">${escapeHtml(t.titleHr)}</div>
                    <div class="rl-card-meta mono">
                      <span>~${wc} RIJEČI</span>
                      <span>AUDIO + 3 PITANJA</span>
                    </div>
                  </button>
                `;
              }).join('')}
            </div>
          `}
        </section>
      `;

      const backBtn = container.querySelector('[data-rl-action="back-dash"]');
      if (backBtn) {
        backBtn.addEventListener('click', () => {
          stopTextAudio();
          onBackToDashboard();
        });
      }

      container.querySelectorAll('[data-rl-lvl]').forEach((btn) => {
        btn.addEventListener('click', () => {
          playSfx('click');
          levelFilter = btn.getAttribute('data-rl-lvl') || 'all';
          draw();
        });
      });

      container.querySelectorAll('[data-rl-open]').forEach((btn) => {
        btn.addEventListener('click', () => {
          playSfx('click');
          openText(btn.getAttribute('data-rl-open'));
        });
      });
    }

    function drawReader(textObj) {
      const completedMap = storage.getCompletedReadings(langId);
      const isDone = Boolean(completedMap[textObj.id]);
      const paragraphs = Array.isArray(textObj.text) ? textObj.text : [String(textObj.text || '')];
      const hrParagraphs = Array.isArray(textObj.translationHr) ? textObj.translationHr : [String(textObj.translationHr || '')];
      const activeGloss = (activeGlossaryIdx !== null && textObj.glossary && textObj.glossary[activeGlossaryIdx])
        ? textObj.glossary[activeGlossaryIdx]
        : null;

      const questions = textObj.questions || [];
      const allAnswered = questions.length > 0 && questions.every((q) => answers[q.id] !== undefined);
      const correctCount = quizChecked
        ? questions.filter((q) => answers[q.id] === q.correctIndex).length
        : 0;

      container.innerHTML = `
        <div class="il-safe-header">
          <button type="button" class="hw-key exam-exit-btn" data-rl-action="back-list">
            ${Icons.arrowLeft}
            <span>TEKSTOVI</span>
          </button>
          <span class="mono" style="font-size: 0.74rem; font-weight: 700;">
            ${escapeHtml(textObj.level)} // ${escapeHtml(textObj.category)}
          </span>
        </div>

        <section class="hw-chassis" style="padding: 16px;">
          ${renderScrews()}

          <div class="rl-reader-head">
            <div>
              <h2 class="rl-reader-title">${escapeHtml(textObj.title)}</h2>
              <div class="rl-reader-subtitle">${escapeHtml(textObj.titleHr)}</div>
            </div>
            <span class="rl-status-pill ${isDone ? 'is-done' : ''}">
              <span class="hw-led ${isDone ? 'exam-led-pass' : ''}"></span>
              ${isDone ? 'PROČITANO ✓' : 'NOVO'}
            </span>
          </div>

          <!-- KOMPAKTNI AUDIO PLAYER -->
          <div class="rl-audio-deck">
            <div class="rl-audio-controls">
              <button type="button" id="rl-play-btn" class="hw-key hw-key--accent" data-rl-audio-toggle>
                ${isPlaying ? '⏸' : '▶'} <span>${isPlaying ? 'PAUZA' : 'SLUŠAJ TEKST'}</span>
              </button>
              <div class="mode-key-group">
                <button type="button" class="hw-key hw-key--sm ${rate === 0.75 ? 'hw-key--accent' : ''}" data-rl-rate="0.75">[ 0.75x ]</button>
                <button type="button" class="hw-key hw-key--sm ${rate === 1.0 ? 'hw-key--accent' : ''}" data-rl-rate="1.0">[ 1.0x ]</button>
              </div>
              <span id="rl-audio-led" class="hw-led ${isPlaying ? 'is-on' : ''}"></span>
            </div>
            <div class="audiodeck-progress-track">
              <div id="rl-audio-fill" class="audiodeck-progress-fill" style="width: ${progressPct}%;"></div>
            </div>
          </div>

          <!-- HARDVERSKI TOOLTIP ZA POJMOVNIK -->
          <div class="rl-gloss-bar" role="status" aria-live="polite">
            ${activeGloss ? `
              <div class="rl-gloss-active">
                <span class="mono" style="color: var(--signal-orange); font-weight: 700;">${escapeHtml(activeGloss.term)}</span>
                <span class="mono" style="color: var(--text-muted);">→</span>
                <strong>${escapeHtml(activeGloss.hr)}</strong>
              </div>
              <button type="button" class="hw-key hw-key--sm" data-rl-gloss-close aria-label="Zatvori objašnjenje">×</button>
            ` : `
              <span class="mono" style="font-size: 0.68rem; color: var(--text-muted);">
                DODIRNI PODCRTANU RIJEČ U TEKSTU ZA HRVATSKI PRIJEVOD
              </span>
            `}
          </div>

          <!-- TEKST ČLANKA -->
          <article class="rl-article-body" lang="${escapeHtml(langId)}">
            ${paragraphs.map((p) => `<p>${highlightGlossaryInParagraph(p, textObj.glossary)}</p>`).join('')}
          </article>

          <!-- PREKIDAČ PRIJEVODA -->
          <div style="display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; margin: 14px 0;">
            ${renderHardwareToggle({
              idAttr: 'rl-translation',
              label: 'HRVATSKI PRIJEVOD',
              checked: showTranslation
            })}

            <button type="button" class="hw-key hw-key--sm" data-rl-toggle-done>
              <span class="hw-led ${isDone ? 'exam-led-pass' : ''}"></span>
              <span>${isDone ? 'PROČITANO ✓' : 'OZNAČI PROČITANO'}</span>
            </button>
          </div>

          ${showTranslation ? `
            <div class="rl-translation-box">
              <div class="mono" style="font-size: 0.66rem; color: var(--signal-orange); font-weight: 700; margin-bottom: 6px;">HRVATSKI PRIJEVOD</div>
              ${hrParagraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
            </div>
          ` : ''}

          <!-- PITANJA ZA RAZUMIJEVANJE -->
          <div class="tech-strip" style="margin-top: 18px;">
            <span class="tech-code">
              <span class="hw-led is-on"></span>
              PROVJERA RAZUMIJEVANJA (${questions.length} PITANJA)
            </span>
            ${quizChecked ? `<span class="mono" style="font-weight:700; color: ${correctCount === questions.length ? 'var(--status-pass)' : 'var(--signal-orange)'};">REZULTAT: ${correctCount}/${questions.length}</span>` : ''}
          </div>

          <div class="rl-quiz-list">
            ${questions.map((q, qIdx) => {
              const picked = answers[q.id];
              return `
                <div class="rl-q-card">
                  <div class="rl-q-prompt">
                    <span class="mono" style="color: var(--signal-orange);">Q${qIdx + 1}.</span> ${escapeHtml(q.question)}
                  </div>
                  <div class="rl-q-opts">
                    ${(q.options || []).map((opt, optIdx) => {
                      let cls = '';
                      if (quizChecked) {
                        if (optIdx === q.correctIndex) cls = 'is-cloze-right';
                        else if (picked === optIdx) cls = 'is-cloze-wrong';
                      } else if (picked === optIdx) {
                        cls = 'is-selected';
                      }
                      return `
                        <button
                          type="button"
                          class="hw-key exam-option-btn ${cls}"
                          data-rl-qid="${escapeHtml(q.id)}"
                          data-rl-opt="${optIdx}"
                          ${quizChecked ? 'disabled' : ''}
                        >
                          <span class="mono exam-opt-letter">${String.fromCharCode(65 + optIdx)}</span>
                          <span>${escapeHtml(opt)}</span>
                        </button>
                      `;
                    }).join('')}
                  </div>
                </div>
              `;
            }).join('')}
          </div>

          <div style="display: flex; justify-content: flex-end; gap: 8px; margin-top: 14px; flex-wrap: wrap;">
            ${!quizChecked ? `
              <button type="button" class="hw-key hw-key--accent" data-rl-check-quiz ${allAnswered ? '' : 'disabled'}>
                PROVJERI ODGOVORE →
              </button>
            ` : `
              <button type="button" class="hw-key" data-rl-reset-quiz>PONOVI PITANJA</button>
              <button type="button" class="hw-key hw-key--accent" data-rl-action="back-list">SVI TEKSTOVI →</button>
            `}
          </div>
        </section>
      `;

      container.querySelectorAll('[data-rl-action="back-list"]').forEach((btn) => {
        btn.addEventListener('click', () => {
          stopTextAudio();
          activeTextId = null;
          draw();
        });
      });

      const playBtn = container.querySelector('[data-rl-audio-toggle]');
      if (playBtn) playBtn.addEventListener('click', () => toggleTextAudio(textObj));

      container.querySelectorAll('[data-rl-rate]').forEach((btn) => {
        btn.addEventListener('click', () => {
          playSfx('click');
          rate = Number(btn.getAttribute('data-rl-rate')) || 1.0;
          if (activeAudioEl) activeAudioEl.playbackRate = rate;
          draw();
        });
      });

      container.querySelectorAll('[data-rl-gloss-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          playSfx('click');
          activeGlossaryIdx = Number(btn.getAttribute('data-rl-gloss-idx'));
          draw();
        });
      });

      const closeGlossBtn = container.querySelector('[data-rl-gloss-close]');
      if (closeGlossBtn) {
        closeGlossBtn.addEventListener('click', () => {
          activeGlossaryIdx = null;
          draw();
        });
      }

      const trToggle = container.querySelector('[data-toggle-id="rl-translation"]');
      if (trToggle) {
        trToggle.addEventListener('click', () => {
          playSfx('click');
          showTranslation = !showTranslation;
          draw();
        });
      }

      const doneBtn = container.querySelector('[data-rl-toggle-done]');
      if (doneBtn) {
        doneBtn.addEventListener('click', () => {
          playSfx('easy');
          if (onMarkReadingCompleted) onMarkReadingCompleted(textObj.id, !isDone);
          else storage.markReadingCompleted(langId, textObj.id, !isDone);
          draw();
        });
      }

      container.querySelectorAll('[data-rl-qid]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (quizChecked) return;
          playSfx('click');
          answers[btn.getAttribute('data-rl-qid')] = Number(btn.getAttribute('data-rl-opt'));
          draw();
        });
      });

      const checkQuizBtn = container.querySelector('[data-rl-check-quiz]');
      if (checkQuizBtn) {
        checkQuizBtn.addEventListener('click', () => {
          quizChecked = true;
          const right = questions.filter((q) => answers[q.id] === q.correctIndex).length;
          playSfx(right === questions.length ? 'easy' : 'hard');

          // Spremi pogrešna pitanja u ERROR_VAULT
          if (storage && storage.recordVaultError) {
            questions.forEach((q) => {
              if (answers[q.id] !== q.correctIndex) {
                storage.recordVaultError({
                  id: q.id,
                  langId,
                  level: textObj.level,
                  source: 'READING_LAB',
                  prompt: `${textObj.title}: ${q.question}`,
                  answer: (q.options && q.options[q.correctIndex]) || '',
                  audio: ''
                });
              }
            });
          }

          if (right >= 2) {
            if (onMarkReadingCompleted) onMarkReadingCompleted(textObj.id, true);
            else storage.markReadingCompleted(langId, textObj.id, true);
          }
          draw();
        });
      }

      const resetQuizBtn = container.querySelector('[data-rl-reset-quiz]');
      if (resetQuizBtn) {
        resetQuizBtn.addEventListener('click', () => {
          answers = {};
          quizChecked = false;
          draw();
        });
      }
    }

    function draw() {
      if (activeTextId) {
        const found = readingTexts.find((t) => t.id === activeTextId);
        if (found) {
          drawReader(found);
          return;
        }
        activeTextId = null;
      }
      drawList();
    }

    draw();
  }

  global.KorakComponents = global.KorakComponents || {};
  global.KorakComponents.renderReadingLabView = renderReadingLabView;
  global.KorakComponents.cleanupReadingLab = cleanupReadingLab;
})(window);
