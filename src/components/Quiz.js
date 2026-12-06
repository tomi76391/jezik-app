/**
 * Interaktivni hardverski kviz modula (prag prolaza >= 80%).
 * Koristi lokalne MP3 datoteke `public/audio/{quizId}.mp3` i `{itemId}_word.mp3`
 * s podrškom za 1.0x / 0.7x i LED indikatorom aktivne tipke.
 */
(function (global) {
  'use strict';

  const { escapeHtml, shuffleArray, shuffleSentenceBlocks, getTermText, getSubMetaText, Icons } = global.KorakUtils;

  function buildFullQuizDeck(moduleData, langId) {
    const isDe = langId === 'de';
    const authored = (moduleData.quiz || []).map((q) => {
      if (q.type === 'sentence_build') {
        const bank = shuffleSentenceBlocks(q.blocks || [], q.correctOrder || []);
        return Object.assign({}, q, {
          audioKey: q.id,
          shuffledBank: bank.map((word, i) => ({ tokenId: `tok-${i}`, word }))
        });
      }
      if (q.type === 'listening') {
        return Object.assign({}, q, { audioKey: q.id });
      }
      return Object.assign({}, q);
    });

    const eligibleItems = (moduleData.items || []).filter((it) => getTermText(it) && it.translationHr);
    if (eligibleItems.length >= 4) {
      const picked = shuffleArray(eligibleItems).slice(0, 2);
      picked.forEach((target, idx) => {
        const distractors = shuffleArray(eligibleItems.filter((x) => x.id !== target.id)).slice(0, 3);
        const pool = shuffleArray([target, ...distractors]);
        const targetTerm = getTermText(target);
        if (idx === 0) {
          authored.push({
            id: `dyn-term-hr-${target.id}`,
            type: 'multiple_choice',
            question: `Što znači ${isDe ? 'njemački' : 'korejski'} izraz: „${targetTerm}”?`,
            options: pool.map((p) => p.translationHr),
            correctIndex: pool.findIndex((p) => p.id === target.id),
            afterAudioKey: `${target.id}_word`,
            afterFallbackText: targetTerm,
            noteAfter: `${targetTerm} (${getSubMetaText(target)})`
          });
        } else {
          authored.push({
            id: `dyn-hr-term-${target.id}`,
            type: 'multiple_choice',
            question: `Odaberi točan ${isDe ? 'njemački izraz' : 'Hangul'} za: „${target.translationHr}”`,
            options: pool.map((p) => getTermText(p)),
            correctIndex: pool.findIndex((p) => p.id === target.id),
            afterAudioKey: `${target.id}_word`,
            afterFallbackText: targetTerm,
            noteAfter: `Izgovor: ${target.pronunciationHr}`
          });
        }
      });
    }

    return authored;
  }

  function renderQuiz(container, props) {
    const {
      langId,
      moduleData,
      nextModule,
      onPlayAudio,
      onSaveResult,
      onBackToDashboard,
      onOpenNextModule,
      onSwitchToCards
    } = props;

    let questions = buildFullQuizDeck(moduleData, langId);
    let currentIdx = 0;
    let score = 0;
    let finished = false;
    let quizWrongIds = [];
    let quizCorrectIds = [];

    let answered = false;
    let isCurrentCorrect = false;
    let chosenOptionIdx = null;
    let selectedTokenIds = [];
    let isTransitioning = false;
    let transitionTimer = null;

    function lockTransitionBriefly() {
      isTransitioning = true;
      if (transitionTimer) clearTimeout(transitionTimer);
      transitionTimer = setTimeout(() => {
        isTransitioning = false;
        container.querySelectorAll('.is-transitioning').forEach((el) => {
          el.classList.remove('is-transitioning');
        });
      }, 200);
    }

    function resetQuestionStateSync() {
      answered = false;
      isCurrentCorrect = false;
      chosenOptionIdx = null;
      selectedTokenIds = [];
      if (global.document.activeElement && typeof global.document.activeElement.blur === 'function') {
        global.document.activeElement.blur();
      }
    }

    function autoPlayListeningIfNeeded() {
      const q = questions[currentIdx];
      if (q && q.type === 'listening') {
        setTimeout(() => {
          const btn10 = container.querySelector('[data-action="listen-10"]');
          onPlayAudio({
            audioKey: q.audioKey || q.id,
            fallbackText: q.audioText || '',
            rate: 1.0,
            buttonEl: btn10
          });
        }, 40);
      }
    }

    function getTypeBadge(type) {
      if (type === 'listening') return 'TASK // SLUŠNI ZADATAK';
      if (type === 'sentence_build') return 'TASK // SLAGANJE REČENICE';
      return 'TASK // VIŠESTRUKI IZBOR';
    }

    function draw() {
      if (!questions.length) {
        container.innerHTML = `<p class="mono">NEMA PITANJA U KVIZU.</p>`;
        return;
      }

      if (finished) {
        const total = questions.length;
        const percent = Math.round((score / total) * 100);
        const passed = percent >= 80;

        container.innerHTML = `
          <div class="quiz-console">
            <div class="lcd-bezel" style="text-align: center; padding: 24px 18px; margin-bottom: 16px;">
              <div class="lcd-caption" style="justify-content: center;">
                <span>${passed ? 'STATUS // KVIZ POLOŽEN (≥80%)' : 'STATUS // POTREBNO PONAVLJANJE (<80%)'}</span>
              </div>
              <div style="font-size: 3.1rem; font-weight: 700; color: ${passed ? 'var(--signal-orange)' : '#E8E8E3'}; margin: 6px 0;">
                ${percent}%
              </div>
              <div style="font-size: 0.84rem; color: var(--lcd-dim);">
                TOČNIH ODGOVORA: ${score} / ${total} · PRAG PROLAZA: 80%
              </div>
            </div>

            <p style="font-size: 0.9rem; color: var(--text-secondary); text-align: center; margin: 0 0 18px;">
              ${passed
                ? 'Kviz modula je položen! Narančasti indikator kviza upaljen je u matrici i uračunat u ukupni A1 postotak.'
                : 'Za paljenje indikatora kviza u A1 matrici potrebno je ostvariti najmanje 80% točnosti. Ponovi kartice ili pokušaj ponovno!'}
            </p>

            <div style="display: flex; justify-content: center; gap: 8px; flex-wrap: wrap;">
              <button type="button" class="hw-key" data-action="retry">
                PONOVI KVIZ
              </button>
              <button type="button" class="hw-key" data-action="back-cards">
                KARTICE LEKCIJE
              </button>
              ${nextModule ? `
                <button type="button" class="hw-key hw-key--accent" data-action="next-mod">
                  SLJEDEĆI: ${escapeHtml(nextModule.code)} →
                </button>
              ` : `
                <button type="button" class="hw-key hw-key--accent" data-action="go-dash">
                  NADZORNA PLOČA
                </button>
              `}
            </div>
          </div>
        `;

        const retryBtn = container.querySelector('[data-action="retry"]');
        if (retryBtn) {
          retryBtn.addEventListener('click', () => {
            questions = buildFullQuizDeck(moduleData, langId);
            currentIdx = 0;
            score = 0;
            finished = false;
            quizWrongIds = [];
            quizCorrectIds = [];
            resetQuestionStateSync();
            lockTransitionBriefly();
            draw();
            autoPlayListeningIfNeeded();
          });
        }

        const cardsBtn = container.querySelector('[data-action="back-cards"]');
        if (cardsBtn) cardsBtn.addEventListener('click', onSwitchToCards);

        const nextModBtn = container.querySelector('[data-action="next-mod"]');
        if (nextModBtn && nextModule) {
          nextModBtn.addEventListener('click', () => onOpenNextModule(nextModule.id));
        }

        const dashBtn = container.querySelector('[data-action="go-dash"]');
        if (dashBtn) dashBtn.addEventListener('click', onBackToDashboard);
        return;
      }

      const q = questions[currentIdx];
      let taskBodyHtml = '';

      if (q.type === 'listening') {
        taskBodyHtml += `
          <div class="listening-deck">
            <div>
              <div class="listening-wave-label">AUDIO_CH // ${escapeHtml(q.id.toUpperCase())}.MP3</div>
              <div class="mono" style="font-size: 0.68rem; color: var(--lcd-dim);">Poslušaj korejski audio normalnom ili usporenom brzinom:</div>
            </div>
            <div class="audio-pair">
              <button type="button" class="hw-key hw-key--sm" data-action="listen-10" style="background:#2A2A28; color:#E8E8E3; border-color:#555;">
                <span class="hw-led is-audio-led"></span>
                ${Icons.speaker} <span>PLAY 1.0x</span>
              </button>
              <button type="button" class="hw-key hw-key--sm" data-action="listen-07" style="background:#2A2A28; color:#E8E8E3; border-color:#555;">
                <span class="hw-led is-audio-led"></span>
                ${Icons.speaker} <span>SLOW 0.7x</span>
              </button>
            </div>
          </div>
        `;
      }

      if (q.type === 'multiple_choice' || q.type === 'listening') {
        const keyLetters = ['A', 'B', 'C', 'D'];
        const optionsHtml = (q.options || []).map((opt, idx) => {
          let cls = '';
          if (answered) {
            if (idx === q.correctIndex) cls = 'is-correct';
            else if (idx === chosenOptionIdx) cls = 'is-wrong';
          }
          return `
            <button
              type="button"
              class="hw-key quiz-option-key ${cls}"
              data-opt-idx="${idx}"
              ${answered ? 'disabled' : ''}
            >
              <span><strong class="mono" style="margin-right: 8px;">[${keyLetters[idx] || idx + 1}]</strong> ${escapeHtml(opt)}</span>
              ${answered && idx === q.correctIndex ? Icons.check : ''}
            </button>
          `;
        }).join('');

        taskBodyHtml += `<div class="quiz-options-stack ${isTransitioning ? 'is-transitioning' : ''}" data-q-key="q-${currentIdx}-${escapeHtml(q.id)}">${optionsHtml}</div>`;
      } else if (q.type === 'sentence_build') {
        const bank = q.shuffledBank || [];
        const placedTokens = selectedTokenIds
          .map((tid) => bank.find((b) => b.tokenId === tid))
          .filter(Boolean);
        const remainingTokens = bank.filter((b) => !selectedTokenIds.includes(b.tokenId));

        const slotHtml = placedTokens.length
          ? placedTokens.map((tok) => `
              <button
                type="button"
                class="hw-key word-block-key"
                data-remove-token="${escapeHtml(tok.tokenId)}"
                ${answered ? 'disabled' : ''}
              >${escapeHtml(tok.word)}</button>
            `).join('')
          : `<span class="sentence-placeholder">[KLIKNI NA BLOKOVE ISPOD ZA SLAGANJE REČENICE]</span>`;

        const bankHtml = remainingTokens.map((tok) => `
          <button
            type="button"
            class="hw-key word-block-key"
            data-add-token="${escapeHtml(tok.tokenId)}"
            ${answered ? 'disabled' : ''}
          >${escapeHtml(tok.word)}</button>
        `).join('');

        taskBodyHtml += `
          <div class="sentence-slot-well" aria-label="Složena rečenica">
            ${slotHtml}
          </div>

          <div class="word-blocks-bank" aria-label="Ponuđeni blokovi riječi">
            ${bankHtml}
          </div>

          ${!answered ? `
            <div style="display: flex; justify-content: space-between; gap: 8px;">
              <button type="button" class="hw-key hw-key--sm" data-action="clear-blocks" ${selectedTokenIds.length === 0 ? 'disabled' : ''}>
                PONIŠTI
              </button>
              <button type="button" class="hw-key hw-key--accent" data-action="submit-sentence" ${selectedTokenIds.length === 0 ? 'disabled' : ''}>
                PROVJERI REČENICU
              </button>
            </div>
          ` : ''}
        `;
      }

      let correctDisplay = '';
      if (answered && !isCurrentCorrect) {
        if (q.type === 'sentence_build') {
          correctDisplay = (q.correctOrder || []).join(' ');
        } else if (q.options) {
          correctDisplay = q.options[q.correctIndex];
        }
      }

      container.innerHTML = `
        <div class="quiz-console">
          <div class="tech-strip">
            <span class="tech-code">PITANJE // ${String(currentIdx + 1).padStart(2, '0')} / ${String(questions.length).padStart(2, '0')}</span>
            <span>${escapeHtml(getTypeBadge(q.type))}</span>
          </div>

          <h3 class="quiz-question-title">${escapeHtml(q.question)}</h3>

          ${taskBodyHtml}

          ${answered ? `
            <div class="quiz-feedback-bar">
              <div>
                <div class="mono" style="font-size: 0.82rem; font-weight: 700; color: ${isCurrentCorrect ? 'var(--status-pass)' : 'var(--status-err)'};">
                  ${isCurrentCorrect
                    ? 'TOČNO // +1 BOD'
                    : `NETOČNO // TOČAN ODGOVOR: ${escapeHtml(correctDisplay)}`}
                </div>
                ${q.noteAfter ? `<div style="font-size: 0.78rem; color: var(--text-secondary); margin-top: 2px;">${escapeHtml(q.noteAfter)}</div>` : ''}
                ${q.type === 'listening' && q.audioText ? `<div class="ko-script" style="font-size: 0.86rem; color: var(--text-secondary); margin-top: 2px;">Izvorni zapis: <strong>${escapeHtml(q.audioText)}</strong></div>` : ''}
              </div>

              <button type="button" class="hw-key hw-key--accent" data-action="next-q">
                ${currentIdx < questions.length - 1 ? 'SLJEDEĆE →' : 'ZAVRŠI KVIZ →'}
              </button>
            </div>
          ` : ''}
        </div>
      `;

      const l10 = container.querySelector('[data-action="listen-10"]');
      if (l10) {
        l10.addEventListener('click', () => {
          onPlayAudio({
            audioKey: q.audioKey || q.id,
            fallbackText: q.audioText || '',
            rate: 1.0,
            buttonEl: l10
          });
        });
      }

      const l07 = container.querySelector('[data-action="listen-07"]');
      if (l07) {
        l07.addEventListener('click', () => {
          onPlayAudio({
            audioKey: q.audioKey || q.id,
            fallbackText: q.audioText || '',
            rate: 0.7,
            buttonEl: l07
          });
        });
      }

      container.querySelectorAll('[data-opt-idx]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          if (answered || isTransitioning) return;
          chosenOptionIdx = Number(btn.getAttribute('data-opt-idx'));
          answered = true;
          isCurrentCorrect = chosenOptionIdx === q.correctIndex;
          if (isCurrentCorrect) {
            score += 1;
            if (!q.id.startsWith('dyn-')) quizCorrectIds.push(q.id);
          } else if (!q.id.startsWith('dyn-')) {
            quizWrongIds.push(q.id);
          }
          if (q.afterAudioKey) {
            onPlayAudio({
              audioKey: q.afterAudioKey,
              fallbackText: q.afterFallbackText || '',
              rate: 1.0,
              buttonEl: null
            });
          }
          draw();
        });
      });

      container.querySelectorAll('[data-add-token]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (answered) return;
          const tid = btn.getAttribute('data-add-token');
          if (tid && !selectedTokenIds.includes(tid)) {
            selectedTokenIds.push(tid);
            draw();
          }
        });
      });

      container.querySelectorAll('[data-remove-token]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (answered) return;
          const tid = btn.getAttribute('data-remove-token');
          selectedTokenIds = selectedTokenIds.filter((id) => id !== tid);
          draw();
        });
      });

      const clearBtn = container.querySelector('[data-action="clear-blocks"]');
      if (clearBtn) {
        clearBtn.addEventListener('click', () => {
          selectedTokenIds = [];
          draw();
        });
      }

      const submitSentBtn = container.querySelector('[data-action="submit-sentence"]');
      if (submitSentBtn) {
        submitSentBtn.addEventListener('click', () => {
          if (answered || !selectedTokenIds.length) return;
          const bank = q.shuffledBank || [];
          const builtWords = selectedTokenIds.map((tid) => {
            const found = bank.find((b) => b.tokenId === tid);
            return found ? found.word : '';
          });
          answered = true;
          isCurrentCorrect = builtWords.join(' ') === (q.correctOrder || []).join(' ');
          if (isCurrentCorrect) {
            score += 1;
            quizCorrectIds.push(q.id);
          } else {
            quizWrongIds.push(q.id);
          }
          onPlayAudio({
            audioKey: q.audioKey || q.id,
            fallbackText: (q.correctOrder || []).join(' '),
            rate: 1.0,
            buttonEl: null
          });
          draw();
        });
      }

      const nextQ = container.querySelector('[data-action="next-q"]');
      if (nextQ) {
        nextQ.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          if (isTransitioning) return;

          if (currentIdx < questions.length - 1) {
            resetQuestionStateSync();
            currentIdx += 1;
            lockTransitionBriefly();
            draw();
            autoPlayListeningIfNeeded();
          } else {
            resetQuestionStateSync();
            finished = true;
            onSaveResult(moduleData.id, score, questions.length, quizWrongIds, quizCorrectIds);
            draw();
          }
        });
      }
    }

    resetQuestionStateSync();
    draw();
    autoPlayListeningIfNeeded();
  }

  global.KorakComponents = global.KorakComponents || {};
  global.KorakComponents.renderQuiz = renderQuiz;
})(window);
