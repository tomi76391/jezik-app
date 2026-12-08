/**
 * LEVEL_EXAM // Završni ispit s tajmerom (15:00 min, 25 pitanja, prolaz 80%)
 * za razine A1, A2 i B1 na oba jezika (DE i KR):
 * - Uravnotežen miks: ~10x multiple_choice, ~8x listening (lokalni MP3), ~7x sentence_build.
 * - Tijekom ispita ne otkriva točan odgovor; automatska predaja ako vrijeme istekne.
 * - Po završetku prikazuje rezultat, status PASSED // CERTIFIED ili FAILED // TRY_AGAIN
 *   te detaljnu listu grešaka (Tvoj odgovor vs. Točan odgovor + audio za listening).
 * - iOS Safe Area zaglavlje + min-height 44px tipka PREKINI s potvrdom.
 */
(function (global) {
  'use strict';

  const {
    escapeHtml,
    shuffleArray,
    shuffleSentenceBlocks,
    renderScrews,
    playSfx,
    Icons
  } = global.KorakUtils;

  const EXAM_TOTAL_QUESTIONS = 25;
  const EXAM_DURATION_SEC = 15 * 60; // 15:00
  const EXAM_PASS_PERCENT = 80;

  let activeTimerId = null;

  function cleanupLevelExam() {
    if (activeTimerId) {
      clearInterval(activeTimerId);
      activeTimerId = null;
    }
  }

  function formatMMSS(totalSec) {
    const s = Math.max(0, Math.floor(totalSec));
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  function buildExamQuestions(course) {
    const mcPool = [];
    const lsPool = [];
    const sbPool = [];
    const seenIds = new Set();

    ((course && course.modules) || []).forEach((mod) => {
      const modCode = mod.code || `M_${String(mod.order).padStart(2, '0')}`;
      (mod.quiz || []).forEach((q) => {
        if (!q || !q.id || seenIds.has(q.id)) return;
        seenIds.add(q.id);
        const enriched = Object.assign({}, q, {
          moduleCode: modCode,
          moduleTitle: mod.title || ''
        });
        if (q.type === 'multiple_choice') mcPool.push(enriched);
        else if (q.type === 'listening') lsPool.push(enriched);
        else if (q.type === 'sentence_build') sbPool.push(enriched);
      });
    });

    const shMc = shuffleArray(mcPool);
    const shLs = shuffleArray(lsPool);
    const shSb = shuffleArray(sbPool);

    const chosen = [
      ...shMc.slice(0, 10),
      ...shLs.slice(0, 8),
      ...shSb.slice(0, 7)
    ];

    if (chosen.length < EXAM_TOTAL_QUESTIONS) {
      const chosenIds = new Set(chosen.map((q) => q.id));
      const rest = shuffleArray([
        ...shMc.slice(10),
        ...shLs.slice(8),
        ...shSb.slice(7)
      ]).filter((q) => !chosenIds.has(q.id));
      while (chosen.length < EXAM_TOTAL_QUESTIONS && rest.length > 0) {
        chosen.push(rest.shift());
      }
    }

    return shuffleArray(chosen).map((q) => {
      if (q.type === 'sentence_build') {
        return Object.assign({}, q, {
          shuffledBlocks: shuffleSentenceBlocks(q.blocks || [], q.correctOrder || [])
        });
      }
      return q;
    });
  }

  function renderLevelExamView(container, props) {
    cleanupLevelExam();

    const {
      languageConfig,
      course,
      levelId,
      existingResult,
      onPlayAudio,
      onStopAudio,
      onSaveExamResult,
      onBackToDashboard
    } = props;

    const langId = (languageConfig && languageConfig.id) || 'ko';
    const shortCode = (languageConfig && languageConfig.shortCode) || 'KR';
    const activeLvl = levelId || (course && course.level) || 'A1';

    let phase = 'intro'; // 'intro' | 'running' | 'finished'
    let questions = [];
    let currentIdx = 0;
    let remainingSec = EXAM_DURATION_SEC;
    let elapsedSec = 0;
    let confirmAbort = false;

    // Odgovor za trenutno pitanje
    let selectedOptionIdx = null;
    let selectedBlockIndices = [];

    // Spremljeni odgovori po indeksu pitanja: { question, isCorrect, userAnswerText, correctAnswerText }
    let responses = [];
    let finalRecord = null;
    let timedOut = false;

    function resetCurrentInput() {
      selectedOptionIdx = null;
      selectedBlockIndices = [];
    }

    function updateTimerDomOnly() {
      const timerEl = container.querySelector('#exam-timer-val');
      const timerBox = container.querySelector('#exam-timer-box');
      if (timerEl) timerEl.textContent = formatMMSS(remainingSec);
      if (timerBox) timerBox.classList.toggle('is-low-time', remainingSec < 120);
    }

    function finishExam(wasTimeout) {
      cleanupLevelExam();
      if (onStopAudio) onStopAudio();
      timedOut = Boolean(wasTimeout);
      elapsedSec = EXAM_DURATION_SEC - remainingSec;

      // Za eventualna neodgovorena pitanja (ako je isteklo vrijeme) zabilježi kao neodgovoreno
      for (let i = responses.length; i < questions.length; i += 1) {
        const q = questions[i];
        const correctText = q.type === 'sentence_build'
          ? (q.correctOrder || []).join(' ')
          : ((q.options && q.options[q.correctIndex]) || '');
        responses.push({
          question: q,
          isCorrect: false,
          userAnswerText: '— (isteklo vrijeme)',
          correctAnswerText: correctText
        });
      }

      const correctCount = responses.filter((r) => r.isCorrect).length;
      const totalCount = questions.length;
      const percent = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;

      if (onSaveExamResult) {
        finalRecord = onSaveExamResult(activeLvl, correctCount, totalCount);
      }

      const storage = global.KorakServices && global.KorakServices.storage;
      if (storage && storage.recordVaultError) {
        responses.filter((r) => !r.isCorrect).forEach((m) => {
          storage.recordVaultError({
            id: m.question.id,
            langId,
            level: activeLvl,
            source: 'LEVEL_EXAM',
            prompt: m.question.question,
            answer: m.correctAnswerText,
            audio: m.question.type === 'listening' ? m.question.id : ''
          });
        });
      }

      playSfx(percent >= EXAM_PASS_PERCENT ? 'easy' : 'again');
      phase = 'finished';
      confirmAbort = false;
      draw();
    }

    function startExam() {
      playSfx('click');
      questions = buildExamQuestions(course);
      if (!questions.length) return;
      currentIdx = 0;
      remainingSec = EXAM_DURATION_SEC;
      elapsedSec = 0;
      responses = [];
      finalRecord = null;
      timedOut = false;
      confirmAbort = false;
      resetCurrentInput();
      phase = 'running';

      cleanupLevelExam();
      activeTimerId = setInterval(() => {
        if (!container.isConnected || phase !== 'running') {
          cleanupLevelExam();
          return;
        }
        remainingSec -= 1;
        if (remainingSec <= 0) {
          remainingSec = 0;
          updateTimerDomOnly();
          finishExam(true);
        } else {
          updateTimerDomOnly();
        }
      }, 1000);

      draw();
    }

    function submitCurrentQuestion() {
      const q = questions[currentIdx];
      if (!q) return;

      let isCorrect = false;
      let userAnswerText = '';
      let correctAnswerText = '';

      if (q.type === 'sentence_build') {
        const blocks = q.shuffledBlocks || [];
        const built = selectedBlockIndices.map((idx) => blocks[idx]);
        if (built.length !== (q.correctOrder || []).length) return;
        userAnswerText = built.join(' ');
        correctAnswerText = (q.correctOrder || []).join(' ');
        isCorrect = userAnswerText === correctAnswerText;
      } else {
        if (selectedOptionIdx === null) return;
        userAnswerText = (q.options && q.options[selectedOptionIdx]) || '';
        correctAnswerText = (q.options && q.options[q.correctIndex]) || '';
        isCorrect = selectedOptionIdx === q.correctIndex;
      }

      playSfx('click');
      if (onStopAudio) onStopAudio();

      responses.push({
        question: q,
        isCorrect,
        userAnswerText,
        correctAnswerText
      });

      if (currentIdx + 1 >= questions.length) {
        finishExam(false);
      } else {
        currentIdx += 1;
        resetCurrentInput();
        draw();
      }
    }

    function drawIntro() {
      const isCert = Boolean(existingResult && existingResult.certified);
      const bestText = existingResult ? `${existingResult.bestScore}%` : '—';
      const poolPreview = buildExamQuestions(course);

      container.innerHTML = `
        <div class="exam-safe-header">
          <button type="button" class="hw-key exam-exit-btn" data-exam-action="back">
            ${Icons.arrowLeft}
            <span>NAZAD</span>
          </button>
          <span class="mono" style="font-size: 0.76rem; font-weight: 700;">
            ${escapeHtml(shortCode)}_${escapeHtml(activeLvl)} // LEVEL_EXAM
          </span>
        </div>

        <section class="hw-chassis">
          ${renderScrews()}

          <div class="lcd-bezel exam-intro-lcd">
            <div class="lcd-caption" style="justify-content: space-between;">
              <span>ZAVRŠNI ISPIT // ${escapeHtml(shortCode)}_${escapeHtml(activeLvl)}</span>
              <span class="exam-cert-badge ${isCert ? 'is-certified' : ''}">
                ${isCert ? `${escapeHtml(activeLvl)}_CERTIFIED ✓` : 'NIJE POLOŽENO'}
              </span>
            </div>

            <div class="exam-intro-rules mono">
              ${poolPreview.length} PITANJA // 15:00 MIN // PROLAZ: ${EXAM_PASS_PERCENT}%
            </div>

            <p class="exam-intro-desc">
              Nasumičan ispit iz svih modula razine <strong>${escapeHtml(activeLvl)}</strong>
              (višestruki izbor, slušanje i slaganje rečenica). Tijekom ispita odgovori se ne otkrivaju odmah —
              potpuna analiza grešaka prikazuje se po predaji ispita.
            </p>

            <div class="exam-intro-meta mono">
              <span>NAJBOLJI REZULTAT: <strong style="color: var(--signal-orange);">${escapeHtml(bestText)}</strong></span>
              <span>POKUŠAJA: <strong>${existingResult ? existingResult.attempts || 1 : 0}</strong></span>
            </div>
          </div>

          <div style="display: flex; justify-content: center; margin-top: 18px;">
            <button type="button" class="hw-key hw-key--accent exam-start-btn" data-exam-action="start" ${poolPreview.length === 0 ? 'disabled' : ''}>
              ${Icons.play}
              <span>ZAPOČNI ISPIT (${poolPreview.length} PITANJA)</span>
            </button>
          </div>
        </section>
      `;

      const backBtn = container.querySelector('[data-exam-action="back"]');
      if (backBtn) backBtn.addEventListener('click', () => {
        cleanupLevelExam();
        if (onStopAudio) onStopAudio();
        onBackToDashboard();
      });

      const startBtn = container.querySelector('[data-exam-action="start"]');
      if (startBtn) startBtn.addEventListener('click', startExam);
    }

    function drawRunning() {
      const q = questions[currentIdx];
      const padCur = String(currentIdx + 1).padStart(2, '0');
      const padTot = String(questions.length).padStart(2, '0');
      const isLow = remainingSec < 120;
      const isLast = currentIdx + 1 >= questions.length;

      let canSubmit = false;
      let bodyHtml = '';

      if (q.type === 'sentence_build') {
        const blocks = q.shuffledBlocks || [];
        const expectedLen = (q.correctOrder || []).length;
        canSubmit = selectedBlockIndices.length === expectedLen;

        const chosenHtml = selectedBlockIndices.length > 0
          ? selectedBlockIndices.map((bIdx, pos) => `
              <button type="button" class="hw-key hw-key--sm hw-key--accent" data-exam-remove-pos="${pos}">
                ${escapeHtml(blocks[bIdx])}
              </button>
            `).join('')
          : `<span class="mono" style="font-size: 0.72rem; color: var(--text-muted);">KLIKNI BLOKOVE ISPOD ZA SLAGANJE REČENICE...</span>`;

        const bankHtml = blocks.map((blk, bIdx) => {
          const used = selectedBlockIndices.includes(bIdx);
          return `
            <button type="button" class="hw-key hw-key--sm" data-exam-add-block="${bIdx}" ${used ? 'disabled' : ''}>
              ${escapeHtml(blk)}
            </button>
          `;
        }).join('');

        bodyHtml = `
          <div class="exam-q-type mono">SLAGANJE REČENICE · ${escapeHtml(q.moduleCode)}</div>
          <div class="exam-q-prompt">${escapeHtml(q.question)}</div>

          <div class="exam-sb-tray">${chosenHtml}</div>

          <div class="exam-sb-bank">${bankHtml}</div>

          ${selectedBlockIndices.length > 0 ? `
            <div style="margin-top: 10px;">
              <button type="button" class="hw-key hw-key--sm" data-exam-clear-blocks>PONIŠTI REČENICU</button>
            </div>
          ` : ''}
        `;
      } else {
        canSubmit = selectedOptionIdx !== null;
        const isListening = q.type === 'listening';

        bodyHtml = `
          <div class="exam-q-type mono">${isListening ? 'SLUŠANJE (AUDIO)' : 'VIŠESTRUKI IZBOR'} · ${escapeHtml(q.moduleCode)}</div>
          <div class="exam-q-prompt">${escapeHtml(q.question)}</div>

          ${isListening ? `
            <div class="exam-audio-well">
              <button type="button" class="hw-key hw-key--accent" data-exam-audio="1">
                <span class="hw-led is-audio-led"></span>
                ${Icons.speaker} <span>POSLUŠAJ 1.0x</span>
              </button>
              <button type="button" class="hw-key" data-exam-audio="0.7">
                <span class="hw-led is-audio-led"></span>
                ${Icons.speaker} <span>0.7x</span>
              </button>
            </div>
          ` : ''}

          <div class="exam-options-grid">
            ${(q.options || []).map((opt, idx) => `
              <button
                type="button"
                class="hw-key exam-option-btn ${selectedOptionIdx === idx ? 'is-selected' : ''}"
                data-exam-opt="${idx}"
              >
                <span class="mono exam-opt-letter">${String.fromCharCode(65 + idx)}</span>
                <span class="exam-opt-text">${escapeHtml(opt)}</span>
              </button>
            `).join('')}
          </div>
        `;
      }

      container.innerHTML = `
        <div class="exam-safe-header">
          <button type="button" class="hw-key exam-exit-btn" data-exam-action="ask-abort" aria-label="Prekini ispit">
            ${Icons.close}
            <span>PREKINI</span>
          </button>

          <div id="exam-timer-box" class="exam-timer-lcd mono ${isLow ? 'is-low-time' : ''}">
            <span class="hw-led ${isLow ? 'daily-mix-led-active' : 'is-on'}"></span>
            <span id="exam-timer-val">${formatMMSS(remainingSec)}</span>
          </div>

          <span class="mono exam-q-counter">Q ${padCur} / ${padTot}</span>
        </div>

        ${confirmAbort ? `
          <div class="exam-abort-bar">
            <span class="mono" style="font-size: 0.74rem;">PREKINUTI ISPIT? TRENUTNI NAPREDAK NEĆE BITI SPREMLJEN.</span>
            <div style="display: flex; gap: 8px; flex-wrap: wrap;">
              <button type="button" class="hw-key hw-key--accent" data-exam-action="confirm-abort">DA, PREKINI</button>
              <button type="button" class="hw-key" data-exam-action="cancel-abort">NASTAVI ISPIT</button>
            </div>
          </div>
        ` : ''}

        <section class="hw-chassis">
          ${renderScrews()}

          <div class="exam-progress-track">
            <div class="exam-progress-fill" style="width: ${Math.round(((currentIdx + 1) / questions.length) * 100)}%;"></div>
          </div>

          <div class="exam-question-stage">
            ${bodyHtml}
          </div>

          <div class="exam-footer-actions">
            <button
              type="button"
              class="hw-key hw-key--accent exam-next-btn"
              data-exam-action="submit-q"
              ${canSubmit ? '' : 'disabled'}
            >
              <span>${isLast ? 'PREDAJ ISPIT →' : 'SLJEDEĆE →'}</span>
            </button>
          </div>
        </section>
      `;

      const askAbortBtn = container.querySelector('[data-exam-action="ask-abort"]');
      if (askAbortBtn) {
        askAbortBtn.addEventListener('click', () => {
          playSfx('click');
          confirmAbort = !confirmAbort;
          drawRunning();
        });
      }

      const confirmAbortBtn = container.querySelector('[data-exam-action="confirm-abort"]');
      if (confirmAbortBtn) {
        confirmAbortBtn.addEventListener('click', () => {
          cleanupLevelExam();
          if (onStopAudio) onStopAudio();
          onBackToDashboard();
        });
      }

      const cancelAbortBtn = container.querySelector('[data-exam-action="cancel-abort"]');
      if (cancelAbortBtn) {
        cancelAbortBtn.addEventListener('click', () => {
          confirmAbort = false;
          drawRunning();
        });
      }

      container.querySelectorAll('[data-exam-audio]').forEach((btn) => {
        btn.addEventListener('click', () => {
          onPlayAudio({
            audioKey: q.id,
            fallbackText: q.audioText || '',
            rate: Number(btn.getAttribute('data-exam-audio')) || 1.0,
            buttonEl: btn
          });
        });
      });

      container.querySelectorAll('[data-exam-opt]').forEach((btn) => {
        btn.addEventListener('click', () => {
          playSfx('click');
          selectedOptionIdx = Number(btn.getAttribute('data-exam-opt'));
          drawRunning();
        });
      });

      container.querySelectorAll('[data-exam-add-block]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const bIdx = Number(btn.getAttribute('data-exam-add-block'));
          if (!selectedBlockIndices.includes(bIdx)) {
            playSfx('click');
            selectedBlockIndices.push(bIdx);
            drawRunning();
          }
        });
      });

      container.querySelectorAll('[data-exam-remove-pos]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const pos = Number(btn.getAttribute('data-exam-remove-pos'));
          playSfx('click');
          selectedBlockIndices.splice(pos, 1);
          drawRunning();
        });
      });

      const clearBlkBtn = container.querySelector('[data-exam-clear-blocks]');
      if (clearBlkBtn) {
        clearBlkBtn.addEventListener('click', () => {
          playSfx('click');
          selectedBlockIndices = [];
          drawRunning();
        });
      }

      const submitBtn = container.querySelector('[data-exam-action="submit-q"]');
      if (submitBtn) {
        submitBtn.addEventListener('click', submitCurrentQuestion);
      }
    }

    function drawFinished() {
      const correctCount = responses.filter((r) => r.isCorrect).length;
      const totalCount = questions.length;
      const percent = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;
      const passed = percent >= EXAM_PASS_PERCENT;
      const mistakes = responses.filter((r) => !r.isCorrect);

      const mistakesHtml = mistakes.length === 0
        ? `
          <div class="sub-panel mono" style="text-align: center; padding: 20px; color: var(--status-pass);">
            SAVRŠEN REZULTAT // 0 GREŠAKA!
          </div>
        `
        : `
          <div class="exam-mistakes-list">
            ${mistakes.map((m, i) => `
              <div class="exam-mistake-card">
                <div class="exam-mistake-head">
                  <span class="mono" style="font-size: 0.68rem; color: var(--text-muted);">
                    GREŠKA #${i + 1} · ${escapeHtml(m.question.moduleCode)}
                  </span>
                  ${m.question.type === 'listening' ? `
                    <button type="button" class="hw-key hw-key--sm" data-exam-review-audio="${escapeHtml(m.question.id)}" data-exam-review-text="${escapeHtml(m.question.audioText || '')}">
                      <span class="hw-led is-audio-led"></span>
                      ${Icons.speaker} <span>SLUŠAJ</span>
                    </button>
                  ` : ''}
                </div>
                <div class="exam-mistake-q">${escapeHtml(m.question.question)}</div>
                <div class="exam-mistake-compare">
                  <div class="exam-ans-wrong">
                    <span class="mono">TVOJ ODGOVOR:</span> ${escapeHtml(m.userAnswerText)}
                  </div>
                  <div class="exam-ans-right">
                    <span class="mono">TOČAN ODGOVOR:</span> ${escapeHtml(m.correctAnswerText)}
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        `;

      container.innerHTML = `
        <div class="exam-safe-header">
          <button type="button" class="hw-key exam-exit-btn" data-exam-action="back">
            ${Icons.arrowLeft}
            <span>POČETNA</span>
          </button>
          <span class="mono" style="font-size: 0.76rem; font-weight: 700;">
            ${escapeHtml(shortCode)}_${escapeHtml(activeLvl)} // IZVJEŠTAJ ISPITA
          </span>
        </div>

        <section class="hw-chassis">
          ${renderScrews()}

          <div class="lcd-bezel exam-result-lcd ${passed ? 'is-passed' : 'is-failed'}">
            <div class="lcd-caption" style="justify-content: center;">
              <span>${passed ? 'PASSED // CERTIFIED' : 'FAILED // TRY_AGAIN'}${timedOut ? ' (ISTEKLO VRIJEME)' : ''}</span>
            </div>

            <div class="exam-result-pct ${passed ? 'is-passed' : 'is-failed'}">${percent}%</div>
            <div class="exam-result-score mono">${correctCount} / ${totalCount} TOČNIH · VRIJEME: ${formatMMSS(elapsedSec)}</div>

            ${finalRecord ? `
              <div class="exam-result-sub mono">
                NAJBOLJI REZULTAT: ${finalRecord.bestScore}% · STATUS: ${finalRecord.certified ? `${escapeHtml(activeLvl)}_CERTIFIED ✓` : 'NIJE POLOŽENO'}
              </div>
            ` : ''}
          </div>

          <div style="display: flex; justify-content: center; gap: 10px; margin: 16px 0 20px; flex-wrap: wrap;">
            <button type="button" class="hw-key" data-exam-action="back">
              ${Icons.arrowLeft} <span>POČETNA</span>
            </button>
            <button type="button" class="hw-key hw-key--accent" data-exam-action="retry">
              PONOVI ISPIT →
            </button>
          </div>

          <div class="tech-strip">
            <span class="tech-code">
              <span class="hw-led ${mistakes.length > 0 ? 'is-on' : ''}"></span>
              ANALIZA GREŠAKA (${mistakes.length})
            </span>
          </div>

          ${mistakesHtml}
        </section>
      `;

      container.querySelectorAll('[data-exam-action="back"]').forEach((btn) => {
        btn.addEventListener('click', () => {
          cleanupLevelExam();
          if (onStopAudio) onStopAudio();
          onBackToDashboard();
        });
      });

      const retryBtn = container.querySelector('[data-exam-action="retry"]');
      if (retryBtn) retryBtn.addEventListener('click', startExam);

      container.querySelectorAll('[data-exam-review-audio]').forEach((btn) => {
        btn.addEventListener('click', () => {
          onPlayAudio({
            audioKey: btn.getAttribute('data-exam-review-audio'),
            fallbackText: btn.getAttribute('data-exam-review-text') || '',
            rate: 1.0,
            buttonEl: btn
          });
        });
      });
    }

    function draw() {
      if (phase === 'intro') drawIntro();
      else if (phase === 'running') drawRunning();
      else drawFinished();
    }

    draw();
  }

  global.KorakComponents = global.KorakComponents || {};
  global.KorakComponents.renderLevelExamView = renderLevelExamView;
  global.KorakComponents.cleanupLevelExam = cleanupLevelExam;
})(window);
