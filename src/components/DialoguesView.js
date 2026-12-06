/**
 * Sekcija Kratki razgovori (DIALOGUES):
 * - Filter za razine (SVE / A1 / A2) preko 6 realnih dijaloga.
 * - Komunikacijski log s oznakama SPK_A (ženski glas SunHi) i SPK_B (muški glas InJoon).
 * - Hardverski klizni prekidači PRIJEVOD ON/OFF i ROMANIZACIJA ON/OFF.
 * - Velika tipka PLAY_ALL (sekvencijalna reprodukcija s pauzom 0.6s i isticanjem aktivne replike)
 *   + klik na pojedinu repliku (1.0x / 0.7x).
 * - 2 pitanja za razumijevanje na dnu dijaloga i spremanje završenosti u localStorage.
 */
(function (global) {
  'use strict';

  const { escapeHtml, renderScrews, renderHardwareToggle, getDialogueLineText, formatTermHtml, Icons } = global.KorakUtils;

  function renderDialoguesView(container, props) {
    const {
      languageConfig,
      dialogues,
      initialLevelFilter,
      settings,
      getProgress,
      onUpdateSettings,
      onMarkDialogueCompleted,
      onPlayAudio,
      onStopAudio,
      onBackToDashboard
    } = props;

    const langId = (languageConfig && languageConfig.id) || 'ko';
    const usesRom = !languageConfig || languageConfig.usesRomanization;
    const availableLevels = Array.from(new Set((dialogues || []).map((d) => d.level)));
    let levelFilter = (initialLevelFilter && availableLevels.includes(initialLevelFilter)) ? initialLevelFilter : 'all';
    let activeDialogueId = dialogues.length ? dialogues[0].id : null;
    let playbackRate = 1.0;

    // Stanje za PLAY_ALL sekvencu
    let isPlayingAll = false;
    let sequenceToken = 0;
    let sequenceTimer = null;
    let activeLineId = null;

    // Odgovori na pitanja razumijevanja za trenutni dijalog { [qId]: chosenIdx }
    let compAnswers = {};

    function stopSequence() {
      sequenceToken += 1;
      isPlayingAll = false;
      activeLineId = null;
      if (sequenceTimer) {
        clearTimeout(sequenceTimer);
        sequenceTimer = null;
      }
      onStopAudio();
      highlightActiveLine(null);
      updatePlayAllButton();
    }

    function highlightActiveLine(lineId) {
      activeLineId = lineId;
      container.querySelectorAll('[data-dlg-line-id]').forEach((row) => {
        const isThis = Boolean(lineId && row.getAttribute('data-dlg-line-id') === lineId);
        row.classList.toggle('is-speaking', isThis);
        const led = row.querySelector('.dlg-line-led');
        if (led) led.classList.toggle('is-on', isThis);
      });
    }

    function updatePlayAllButton() {
      const btn = container.querySelector('[data-action="dlg-play-all"]');
      if (!btn) return;
      btn.classList.toggle('is-playing', isPlayingAll);
      btn.innerHTML = isPlayingAll
        ? `<span class="hw-led is-on" style="background:#fff;"></span><span>STOP_PLAYBACK</span>`
        : `<span class="hw-led"></span>${Icons.speaker} <span>PLAY_ALL (${playbackRate === 0.7 ? '0.7x' : '1.0x'})</span>`;
    }

    function playSingleLine(line, rate, triggerBtn) {
      stopSequence();
      const myToken = sequenceToken;
      highlightActiveLine(line.id);
      onPlayAudio({
        audioKey: line.id,
        fallbackText: getDialogueLineText(line),
        rate: rate || playbackRate,
        buttonEl: triggerBtn || null,
        onEnd() {
          if (myToken === sequenceToken) {
            highlightActiveLine(null);
          }
        }
      });
    }

    function startPlayAll(dlg) {
      if (isPlayingAll) {
        stopSequence();
        return;
      }
      const lines = (dlg && dlg.lines) || [];
      if (!lines.length) return;

      stopSequence();
      isPlayingAll = true;
      const myToken = sequenceToken;
      updatePlayAllButton();

      function step(index) {
        if (!isPlayingAll || myToken !== sequenceToken) return;
        if (index >= lines.length) {
          isPlayingAll = false;
          highlightActiveLine(null);
          updatePlayAllButton();
          return;
        }

        const line = lines[index];
        highlightActiveLine(line.id);
        const rowEl = container.querySelector(`[data-dlg-line-id="${line.id}"]`);
        if (rowEl && typeof rowEl.scrollIntoView === 'function') {
          rowEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }

        onPlayAudio({
          audioKey: line.id,
          fallbackText: getDialogueLineText(line),
          rate: playbackRate,
          buttonEl: null,
          onEnd() {
            if (!isPlayingAll || myToken !== sequenceToken) return;
            // Pauza ~0.6s (600ms) između replika
            sequenceTimer = setTimeout(() => {
              step(index + 1);
            }, 600);
          }
        });
      }

      step(0);
    }

    function draw() {
      const progress = getProgress();
      const completedMap = progress.completedDialogues || {};

      const filteredList = dialogues.filter(
        (d) => levelFilter === 'all' || d.level === levelFilter
      );
      if (filteredList.length && !filteredList.some((d) => d.id === activeDialogueId)) {
        activeDialogueId = filteredList[0].id;
        compAnswers = {};
      }

      const activeDlg = filteredList.find((d) => d.id === activeDialogueId) || filteredList[0] || null;
      const completedCount = dialogues.filter((d) => Boolean(completedMap[d.id])).length;

      const selectorCardsHtml = filteredList.map((d) => {
        const isSelected = activeDlg && d.id === activeDlg.id;
        const isDone = Boolean(completedMap[d.id]);
        return `
          <button
            type="button"
            class="dlg-selector-card ${isSelected ? 'is-selected' : ''}"
            data-select-dlg="${escapeHtml(d.id)}"
          >
            <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; width:100%;">
              <span class="module-code-tag" style="${isSelected ? 'background:var(--signal-orange); color:#fff;' : ''}">
                ${escapeHtml(d.code)} · ${escapeHtml(d.level)}
              </span>
              <span class="hw-led ${isDone ? 'is-on' : ''}" title="${isDone ? 'Dijalog završen' : 'Nije završeno'}"></span>
            </div>
            <div style="font-weight:700; font-size:0.88rem; margin-top:6px; text-align:left;">
              ${escapeHtml(d.title)}
            </div>
          </button>
        `;
      }).join('');

      let activeSectionHtml = '';
      if (activeDlg) {
        const isDone = Boolean(completedMap[activeDlg.id]);
        const linesHtml = (activeDlg.lines || []).map((line) => {
          const isSpkB = line.speaker === 'SPK_B';
          const spkName = (activeDlg.speakers && activeDlg.speakers[line.speaker]) || line.speaker;
          const isSpeaking = activeLineId === line.id;

          return `
            <div
              class="dialogue-line ${isSpkB ? 'is-spk-b' : 'is-spk-a'} ${isSpeaking ? 'is-speaking' : ''}"
              data-dlg-line-id="${escapeHtml(line.id)}"
            >
              <div class="dlg-line-head">
                <div style="display:inline-flex; align-items:center; gap:8px;">
                  <span class="hw-led dlg-line-led ${isSpeaking ? 'is-on' : ''}"></span>
                  <span class="spk-tag ${isSpkB ? 'is-b' : 'is-a'}">${escapeHtml(line.speaker)}</span>
                  <span class="mono" style="font-size: 0.7rem; color: var(--text-secondary);">${escapeHtml(spkName)}</span>
                </div>

                <div class="audio-pair">
                  <button
                    type="button"
                    class="hw-key hw-key--sm"
                    data-line-play="${escapeHtml(line.id)}"
                    data-line-rate="1"
                    title="Poslušaj repliku (1.0x)"
                  >
                    ${Icons.speaker} <span>1.0x</span>
                  </button>
                  <button
                    type="button"
                    class="hw-key hw-key--sm"
                    data-line-play="${escapeHtml(line.id)}"
                    data-line-rate="0.7"
                    title="Usporeno (0.7x)"
                  >
                    <span>0.7x</span>
                  </button>
                </div>
              </div>

              <div class="dlg-line-body" data-line-click="${escapeHtml(line.id)}" role="button" tabindex="0" title="Klikni za izgovor ove rečenice">
                <div class="dlg-korean" lang="${escapeHtml(langId)}" style="${langId === 'de' ? 'font-family: var(--font-sans); font-size: 1.08rem;' : ''}">
                  ${formatTermHtml(getDialogueLineText(line), langId, settings.highlightGermanArticles)}
                </div>
                ${usesRom
                  ? (settings.showRomanization
                    ? `<div class="mono rom-tag" style="font-size: 0.75rem; margin-top: 3px;">${escapeHtml(line.romanization || '')}</div>`
                    : `<div class="mono rom-masked" style="font-size: 0.7rem; margin-top: 3px;">[ROMANIZACIJA_OFF]</div>`)
                  : ''
                }
                ${settings.showDialogueTranslation
                  ? `<div class="dlg-translation">${escapeHtml(line.translationHr)}</div>`
                  : `<div class="mono rom-masked" style="font-size: 0.7rem; margin-top: 4px;">[PRIJEVOD_OFF — SLUŠAJ I ČITAJ]</div>`
                }
              </div>
            </div>
          `;
        }).join('');

        const questionsHtml = (activeDlg.questions || []).map((q, qIdx) => {
          const chosen = compAnswers[q.id];
          const isAnswered = typeof chosen === 'number';
          const optsHtml = (q.options || []).map((opt, oIdx) => {
            let cls = '';
            if (isAnswered) {
              if (oIdx === q.correctIndex) cls = 'is-correct';
              else if (oIdx === chosen) cls = 'is-wrong';
            }
            return `
              <button
                type="button"
                class="hw-key quiz-option-key ${cls}"
                data-dq-id="${escapeHtml(q.id)}"
                data-dq-opt="${oIdx}"
                style="padding: 9px 12px; font-size: 0.86rem;"
              >
                <span>${escapeHtml(opt)}</span>
                ${isAnswered && oIdx === q.correctIndex ? Icons.check : ''}
              </button>
            `;
          }).join('');

          return `
            <div class="sub-panel" style="margin-bottom: 10px;">
              <div class="mono" style="font-size: 0.68rem; color: var(--text-muted); margin-bottom: 4px;">
                PROVJERA RAZUMIJEVANJA // Q_0${qIdx + 1}
              </div>
              <div style="font-weight: 700; font-size: 0.92rem; margin-bottom: 10px;">${escapeHtml(q.question)}</div>
              <div class="quiz-options-stack">${optsHtml}</div>
            </div>
          `;
        }).join('');

        activeSectionHtml = `
          <section class="hw-chassis">
            ${renderScrews()}

            <div class="tech-strip">
              <span class="tech-code">
                <span class="hw-led ${isDone ? 'is-on' : ''}"></span>
                COMM_LOG // ${escapeHtml(activeDlg.code)} [${escapeHtml(activeDlg.level)}] — ${escapeHtml(activeDlg.title.toUpperCase())}
              </span>
              <button type="button" class="hw-key hw-key--sm" data-action="dlg-toggle-done">
                <span class="hw-led ${isDone ? 'is-on' : ''}"></span>
                <span>${isDone ? 'DIJALOG ZAVRŠEN' : 'OZNAČI ZAVRŠENO'}</span>
              </button>
            </div>

            <p style="margin: 0 0 14px; font-size: 0.86rem; color: var(--text-secondary);">
              ${escapeHtml(activeDlg.settingHr)} · <span class="mono" style="font-size: 0.74rem;">${escapeHtml((languageConfig && languageConfig.voiceMetaHr) || '')}</span>
            </p>

            <div class="dlg-control-deck">
              <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
                <button type="button" class="hw-key hw-key--accent daily-mix-key" data-action="dlg-play-all">
                  <span class="hw-led"></span>
                  ${Icons.speaker} <span>PLAY_ALL (${playbackRate === 0.7 ? '0.7x' : '1.0x'})</span>
                </button>

                <div class="audio-pair">
                  <button type="button" class="hw-key hw-key--sm ${playbackRate === 1.0 ? 'hw-key--dark' : ''}" data-dlg-rate="1">1.0x</button>
                  <button type="button" class="hw-key hw-key--sm ${playbackRate === 0.7 ? 'hw-key--dark' : ''}" data-dlg-rate="0.7">0.7x</button>
                </div>
              </div>

              <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
                ${renderHardwareToggle({
                  idAttr: 'dlg-trans',
                  label: 'PRIJEVOD',
                  checked: settings.showDialogueTranslation
                })}
                ${usesRom
                  ? renderHardwareToggle({
                      idAttr: 'dlg-helper',
                      label: 'ROMANIZACIJA',
                      checked: settings.showRomanization
                    })
                  : renderHardwareToggle({
                      idAttr: 'dlg-helper',
                      label: 'ČLANOVI U BOJI',
                      checked: settings.highlightGermanArticles
                    })
                }
              </div>
            </div>

            <div class="dialogue-log">
              ${linesHtml}
            </div>

            <div class="tech-strip" style="margin-top: 22px; margin-bottom: 12px;">
              <span class="tech-code">COMPREHENSION_CHECK // 2 PITANJA</span>
              <span>TOČNI ODGOVORI AUTOMATSKI OZNAČAVAJU DIJALOG ZAVRŠENIM</span>
            </div>

            ${questionsHtml}
          </section>
        `;
      }

      container.innerHTML = `
        <div class="lesson-nav-bar">
          <div class="back-bar-left">
            <button type="button" class="hw-key" data-action="dlg-back">
              ${Icons.arrowLeft}
              <span>NAZAD</span>
            </button>
            ${activeDlg ? `<span class="back-bar-title mono">${escapeHtml(activeDlg.code)} · ${escapeHtml(activeDlg.title)}</span>` : ''}
          </div>

          ${availableLevels.length > 1 ? `
            <div class="mode-key-group" role="group" aria-label="Filter razine za dijaloge">
              <button type="button" class="hw-key hw-key--sm ${levelFilter === 'all' ? 'hw-key--accent' : ''}" data-dlg-lvl="all">SVE (${dialogues.length})</button>
              ${availableLevels.map((lv) => `
                <button type="button" class="hw-key hw-key--sm ${levelFilter === lv ? 'hw-key--accent' : ''}" data-dlg-lvl="${escapeHtml(lv)}">${escapeHtml(lv)} (${dialogues.filter((d) => d.level === lv).length})</button>
              `).join('')}
            </div>
          ` : `<span class="mono" style="font-size: 0.72rem; color: var(--signal-orange); font-weight: 700;">RAZINA: ${escapeHtml(availableLevels[0] || 'A1')} (${dialogues.length})</span>`}

          <span class="mono" style="font-size: 0.72rem; color: var(--text-secondary);">
            ZAVRŠENO: <strong style="color: var(--signal-orange);">${completedCount}/${dialogues.length}</strong>
          </span>
        </div>

        <section class="hw-chassis" style="padding: 16px;">
          ${renderScrews()}
          <div class="tech-strip" style="margin-bottom: 12px;">
            <span class="tech-code">DIALOGUES // ODABIR SCENARIJA</span>
            <span>KLIKNI KARTICU ZA OTVARANJE KOMUNIKACIJSKOG LOGA</span>
          </div>
          <div class="dlg-selector-grid">
            ${selectorCardsHtml}
          </div>
        </section>

        ${activeSectionHtml}
      `;

      const backBtn = container.querySelector('[data-action="dlg-back"]');
      if (backBtn) {
        backBtn.addEventListener('click', () => {
          stopSequence();
          onBackToDashboard();
        });
      }

      container.querySelectorAll('[data-dlg-lvl]').forEach((btn) => {
        btn.addEventListener('click', () => {
          stopSequence();
          levelFilter = btn.getAttribute('data-dlg-lvl');
          draw();
        });
      });

      container.querySelectorAll('[data-select-dlg]').forEach((btn) => {
        btn.addEventListener('click', () => {
          stopSequence();
          activeDialogueId = btn.getAttribute('data-select-dlg');
          compAnswers = {};
          draw();
        });
      });

      if (!activeDlg) return;

      const playAllBtn = container.querySelector('[data-action="dlg-play-all"]');
      if (playAllBtn) {
        playAllBtn.addEventListener('click', () => startPlayAll(activeDlg));
      }

      container.querySelectorAll('[data-dlg-rate]').forEach((btn) => {
        btn.addEventListener('click', () => {
          playbackRate = Number(btn.getAttribute('data-dlg-rate')) || 1.0;
          if (isPlayingAll) stopSequence();
          draw();
        });
      });

      const transToggle = container.querySelector('[data-toggle-id="dlg-trans"]');
      if (transToggle) {
        transToggle.addEventListener('click', () => {
          onUpdateSettings({ showDialogueTranslation: !settings.showDialogueTranslation });
        });
      }

      const helperToggle = container.querySelector('[data-toggle-id="dlg-helper"]');
      if (helperToggle) {
        helperToggle.addEventListener('click', () => {
          if (usesRom) {
            onUpdateSettings({ showRomanization: !settings.showRomanization });
          } else {
            onUpdateSettings({ highlightGermanArticles: !settings.highlightGermanArticles });
          }
        });
      }

      const doneToggle = container.querySelector('[data-action="dlg-toggle-done"]');
      if (doneToggle) {
        doneToggle.addEventListener('click', () => {
          const currentlyDone = Boolean((getProgress().completedDialogues || {})[activeDlg.id]);
          onMarkDialogueCompleted(activeDlg.id, !currentlyDone);
          draw();
        });
      }

      container.querySelectorAll('[data-line-play]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const lid = btn.getAttribute('data-line-play');
          const rate = Number(btn.getAttribute('data-line-rate')) || 1.0;
          const line = (activeDlg.lines || []).find((l) => l.id === lid);
          if (line) playSingleLine(line, rate, btn);
        });
      });

      container.querySelectorAll('[data-line-click]').forEach((body) => {
        body.addEventListener('click', () => {
          const lid = body.getAttribute('data-line-click');
          const line = (activeDlg.lines || []).find((l) => l.id === lid);
          if (line) playSingleLine(line, playbackRate, null);
        });
      });

      container.querySelectorAll('[data-dq-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const qid = btn.getAttribute('data-dq-id');
          const optIdx = Number(btn.getAttribute('data-dq-opt'));
          compAnswers[qid] = optIdx;

          // Provjeri jesu li oba pitanja točno odgovorena -> automatski označi dijalog završenim
          const allCorrect = (activeDlg.questions || []).every(
            (q) => compAnswers[q.id] === q.correctIndex
          );
          if (allCorrect) {
            onMarkDialogueCompleted(activeDlg.id, true);
          }
          draw();
        });
      });
    }

    draw();
  }

  global.KorakComponents = global.KorakComponents || {};
  global.KorakComponents.renderDialoguesView = renderDialoguesView;
})(window);
