/**
 * Dnevni miks (DAILY_MIX // 10Q):
 * - Izvlači 10 nasumičnih pitanja iz svih A1 modula s prioritetom za započete/završene module.
 * - Do 50% pitanja (maks. 5) prioritizira iz `localStorage` (`wrongAnswers`) dok ih korisnik ne riješi točno.
 * - Podržava multiple_choice, listening (lokalni MP3) i sentence_build.
 * - Na kraju prikazuje LCD rezultat (SCORE: XX / 10), popis grešaka i tipku PONOVI GREŠKE.
 */
(function (global) {
  'use strict';

  const { escapeHtml, shuffleArray, shuffleSentenceBlocks, renderScrews, Icons } = global.KorakUtils;

  const MIX_SIZE = 10;

  function prepareQuestion(rawQ, mod) {
    const q = Object.assign({}, rawQ, {
      moduleCode: mod.code || `M_0${mod.order}`,
      moduleTitle: mod.title
    });
    if (q.type === 'sentence_build') {
      const bank = shuffleSentenceBlocks(q.blocks || [], q.correctOrder || []);
      q.audioKey = q.id;
      q.shuffledBank = bank.map((word, i) => ({ tokenId: `dm-tok-${i}`, word }));
    } else if (q.type === 'listening') {
      q.audioKey = q.id;
    }
    return q;
  }

  function buildDailyMixDeck(coursesByLevel, levelFilter, progress) {
    const storage = global.KorakServices.storage;
    const wrongMap = (progress && progress.wrongAnswers) || {};
    const availableLevels = Object.keys(coursesByLevel || {});
    const targetLevels = levelFilter === 'all' ? availableLevels : [levelFilter];

    const startedModuleIds = new Set();
    const allQuestions = [];
    const startedQuestions = [];
    const otherQuestions = [];

    targetLevels.forEach((lvlId) => {
      const course = coursesByLevel && coursesByLevel[lvlId];
      if (!course) return;
      const bucket = storage.getLevelBucket(progress, lvlId);

      (course.modules || []).forEach((mod) => {
        const hasMastered = (mod.items || []).some((it) => Boolean(bucket.masteredItems[it.id]));
        const hasQuiz = Boolean(bucket.quizScores[mod.id]);
        if (hasMastered || hasQuiz) startedModuleIds.add(mod.id);

        (mod.quiz || []).forEach((rawQ) => {
          const prepared = prepareQuestion(rawQ, mod);
          prepared.levelId = lvlId;
          allQuestions.push(prepared);
        });
      });
    });

    allQuestions.forEach((q) => {
      if (startedModuleIds.size > 0) {
        const parentModId = targetLevels.reduce((acc, lvlId) => {
          if (acc) return acc;
          const c = coursesByLevel[lvlId];
          const found = c && (c.modules || []).find((m) => (m.quiz || []).some((x) => x.id === q.id));
          return found ? found.id : null;
        }, null);
        if (parentModId && startedModuleIds.has(parentModId)) {
          startedQuestions.push(q);
        } else {
          otherQuestions.push(q);
        }
      }
    });

    const picked = [];
    const usedIds = new Set();

    function addFromPool(pool, limit) {
      const shuffled = shuffleArray(pool);
      for (let i = 0; i < shuffled.length && picked.length < limit; i += 1) {
        if (!usedIds.has(shuffled[i].id)) {
          usedIds.add(shuffled[i].id);
          picked.push(shuffled[i]);
        }
      }
    }

    const maxWrong = Math.floor(MIX_SIZE * 0.5);
    const wrongPool = allQuestions.filter((q) => Boolean(wrongMap[q.id]));
    const wrongToTake = Math.min(maxWrong, wrongPool.length);
    addFromPool(wrongPool, wrongToTake);

    if (startedModuleIds.size > 0) {
      addFromPool(startedQuestions, MIX_SIZE);
      addFromPool(otherQuestions, MIX_SIZE);
    } else {
      addFromPool(allQuestions, MIX_SIZE);
    }

    return {
      deck: shuffleArray(picked),
      prioritizedWrongCount: wrongToTake,
      usedStartedFilter: startedModuleIds.size > 0
    };
  }

  function renderDailyMix(container, props) {
    const {
      coursesByLevel,
      initialLevelFilter,
      progress,
      onPlayAudio,
      onSaveDailyMix,
      onBackToDashboard,
      onOpenRef
    } = props;

    const enabledLevels = Object.keys(coursesByLevel || {});
    let activeLevelFilter = enabledLevels.length > 1 ? (initialLevelFilter || 'all') : (enabledLevels[0] || 'A1');
    let sessionMeta = buildDailyMixDeck(coursesByLevel, activeLevelFilter, progress);
    let questions = sessionMeta.deck;
    let isRetryMistakesMode = false;

    let currentIdx = 0;
    let score = 0;
    let finished = false;
    let mistakes = [];
    let sessionWrongIds = [];
    let sessionCorrectIds = [];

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
          const btn10 = container.querySelector('[data-action="dm-listen-10"]');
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

    function startFreshMix(nextFilter) {
      if (nextFilter) activeLevelFilter = nextFilter;
      sessionMeta = buildDailyMixDeck(coursesByLevel, activeLevelFilter, global.KorakServices.storage.getProgress());
      questions = sessionMeta.deck;
      isRetryMistakesMode = false;
      currentIdx = 0;
      score = 0;
      finished = false;
      mistakes = [];
      sessionWrongIds = [];
      sessionCorrectIds = [];
      resetQuestionStateSync();
      lockTransitionBriefly();
      draw();
      autoPlayListeningIfNeeded();
    }

    function startRetryMistakes() {
      const retryQuestions = mistakes.map((m) => {
        const cloneQ = Object.assign({}, m.questionObj);
        if (cloneQ.type === 'sentence_build') {
          const bank = shuffleSentenceBlocks(cloneQ.blocks || [], cloneQ.correctOrder || []);
          cloneQ.shuffledBank = bank.map((word, i) => ({ tokenId: `dm-retry-${i}`, word }));
        }
        return cloneQ;
      });
      questions = shuffleArray(retryQuestions);
      isRetryMistakesMode = true;
      currentIdx = 0;
      score = 0;
      finished = false;
      mistakes = [];
      sessionWrongIds = [];
      sessionCorrectIds = [];
      resetQuestionStateSync();
      lockTransitionBriefly();
      draw();
      autoPlayListeningIfNeeded();
    }

    function draw() {
      if (!questions.length) {
        container.innerHTML = `
          <section class="hw-chassis">
            ${renderScrews()}
            <p class="mono">NEMA DOSTUPNIH PITANJA ZA DAILY_MIX.</p>
            <button type="button" class="hw-key" data-action="dm-back">${Icons.arrowLeft} <span>NADZORNA PLOČA</span></button>
          </section>
        `;
        const b = container.querySelector('[data-action="dm-back"]');
        if (b) b.addEventListener('click', onBackToDashboard);
        return;
      }

      if (finished) {
        const total = questions.length;
        const padScore = String(score).padStart(2, '0');
        const padTotal = String(total).padStart(2, '0');
        const percent = Math.round((score / total) * 100);

        const mistakesHtml = mistakes.length > 0
          ? `
            <div class="tech-strip" style="margin-top: 20px; margin-bottom: 10px;">
              <span class="tech-code" style="color: var(--status-err);">PREGLED GREŠAKA (${mistakes.length})</span>
              <span>SPREMLJENO ZA BUDUĆI PRIORITET</span>
            </div>
            <div class="mistakes-list">
              ${mistakes.map((m, idx) => `
                <div class="mistake-row">
                  <div style="flex: 1;">
                    <div class="mistake-meta">${escapeHtml(m.moduleCode)} · ${escapeHtml(getTypeBadge(m.type))}</div>
                    <div class="mistake-q">${escapeHtml(m.question)}</div>
                    <div class="mistake-meta" style="color: var(--status-err);">Tvoj odgovor: ${escapeHtml(m.userAnswer)}</div>
                    <div class="mistake-meta" style="color: var(--status-pass); font-weight: 700;">Točan odgovor: ${escapeHtml(m.correctAnswer)}</div>
                  </div>
                  ${m.audioKey ? `
                    <button
                      type="button"
                      class="hw-key hw-key--sm"
                      data-mistake-audio="${idx}"
                      title="Poslušaj točan izgovor"
                    >
                      <span class="hw-led is-audio-led"></span>
                      ${Icons.speaker} <span>1.0x</span>
                    </button>
                  ` : ''}
                </div>
              `).join('')}
            </div>
          `
          : `
            <div class="lesson-intro-box" style="border-left-color: var(--status-pass); margin: 16px 0 20px;">
              <strong class="mono" style="font-size: 0.74rem; color: var(--status-pass); display: block; margin-bottom: 2px;">
                SAVRŠEN REZULTAT // 0 GREŠAKA
              </strong>
              Sva pitanja su točno riješena! Eventualne ranije greške iz ovog skupa uklonjene su iz liste prioriteta.
            </div>
          `;

        container.innerHTML = `
          <div class="lesson-nav-bar">
            <button type="button" class="hw-key" data-action="dm-back">
              ${Icons.arrowLeft}
              <span>NADZORNA PLOČA</span>
            </button>
            <span class="mono" style="font-size: 0.72rem; color: var(--signal-orange); font-weight: 700;">
              STREAK_SYNC // DANAS AKTIVNO
            </span>
          </div>

          <section class="hw-chassis">
            ${renderScrews()}
            <div class="tech-strip">
              <span class="tech-code">
                <span class="hw-led is-on"></span>
                ${isRetryMistakesMode ? 'DAILY_MIX // PONAVLJANJE GREŠAKA ZAVRŠENO' : 'DAILY_MIX // 10Q ZAVRŠEN'}
              </span>
              <span>TOČNOST: ${percent}%</span>
            </div>

            <div class="lcd-bezel" style="text-align: center; padding: 24px 18px;">
              <div class="lcd-caption" style="justify-content: center;">
                <span>REZULTAT DNEVNOG MIKSA</span>
              </div>
              <div style="font-size: 2.6rem; font-weight: 700; letter-spacing: 0.04em; margin: 6px 0;">
                SCORE: <span class="accent">${padScore}</span> / ${padTotal}
              </div>
              <div style="font-size: 0.78rem; color: var(--lcd-dim);">
                DANAŠNJI DAN OZNAČEN AKTIVNIM U TJEDNOJ MATRICI (P U S Č P S N)
              </div>
            </div>

            ${mistakesHtml}

            <div style="display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap;">
              <button type="button" class="hw-key" data-action="dm-back">
                ${Icons.arrowLeft} <span>POVRATAK NA PLOČU</span>
              </button>

              <div style="display: flex; gap: 8px; flex-wrap: wrap;">
                ${mistakes.length > 0 ? `
                  <button type="button" class="hw-key hw-key--accent" data-action="dm-retry-mistakes">
                    PONOVI GREŠKE (${mistakes.length}) →
                  </button>
                ` : ''}
                <button type="button" class="hw-key ${mistakes.length === 0 ? 'hw-key--accent' : ''}" data-action="dm-new-mix">
                  NOVI DAILY_MIX // 10Q
                </button>
              </div>
            </div>
          </section>
        `;

        container.querySelectorAll('[data-action="dm-back"]').forEach((btn) => {
          btn.addEventListener('click', onBackToDashboard);
        });
        const retryBtn = container.querySelector('[data-action="dm-retry-mistakes"]');
        if (retryBtn) retryBtn.addEventListener('click', startRetryMistakes);

        const newBtn = container.querySelector('[data-action="dm-new-mix"]');
        if (newBtn) newBtn.addEventListener('click', startFreshMix);

        container.querySelectorAll('[data-mistake-audio]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const m = mistakes[Number(btn.getAttribute('data-mistake-audio'))];
            if (m) {
              onPlayAudio({
                audioKey: m.audioKey,
                fallbackText: m.audioFallback || '',
                rate: 1.0,
                buttonEl: btn
              });
            }
          });
        });
        return;
      }

      const q = questions[currentIdx];
      const questionKey = `q-${currentIdx}-${q.id}`;
      const isPreviouslyWrong = Boolean(progress.wrongAnswers && progress.wrongAnswers[q.id]);
      let taskBodyHtml = '';

      if (q.type === 'listening') {
        taskBodyHtml += `
          <div class="listening-deck">
            <div>
              <div class="listening-wave-label">AUDIO_CH // ${escapeHtml(q.id.toUpperCase())}.MP3</div>
              <div class="mono" style="font-size: 0.68rem; color: var(--lcd-dim);">Poslušaj korejski audio normalnom ili usporenom brzinom:</div>
            </div>
            <div class="audio-pair">
              <button type="button" class="hw-key hw-key--sm" data-action="dm-listen-10" style="background:#2A2A28; color:#E8E8E3; border-color:#555;">
                <span class="hw-led is-audio-led"></span>
                ${Icons.speaker} <span>PLAY 1.0x</span>
              </button>
              <button type="button" class="hw-key hw-key--sm" data-action="dm-listen-07" style="background:#2A2A28; color:#E8E8E3; border-color:#555;">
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
              data-opt-key="${escapeHtml(questionKey)}-opt-${idx}"
              data-dm-opt="${idx}"
              ${answered ? 'disabled' : ''}
            >
              <span><strong class="mono" style="margin-right: 8px;">[${keyLetters[idx] || idx + 1}]</strong> ${escapeHtml(opt)}</span>
              ${answered && idx === q.correctIndex ? Icons.check : ''}
            </button>
          `;
        }).join('');

        taskBodyHtml += `<div class="quiz-options-stack ${isTransitioning ? 'is-transitioning' : ''}" data-q-key="${escapeHtml(questionKey)}">${optionsHtml}</div>`;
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
                data-dm-rem="${escapeHtml(tok.tokenId)}"
                ${answered ? 'disabled' : ''}
              >${escapeHtml(tok.word)}</button>
            `).join('')
          : `<span class="sentence-placeholder">[KLIKNI NA BLOKOVE ISPOD ZA SLAGANJE REČENICE]</span>`;

        const bankHtml = remainingTokens.map((tok) => `
          <button
            type="button"
            class="hw-key word-block-key"
            data-dm-add="${escapeHtml(tok.tokenId)}"
            ${answered ? 'disabled' : ''}
          >${escapeHtml(tok.word)}</button>
        `).join('');

        taskBodyHtml += `
          <div class="sentence-slot-well ${isTransitioning ? 'is-transitioning' : ''}" data-q-key="${escapeHtml(questionKey)}">${slotHtml}</div>
          <div class="word-blocks-bank ${isTransitioning ? 'is-transitioning' : ''}">${bankHtml}</div>
          ${!answered ? `
            <div style="display: flex; justify-content: space-between; gap: 8px;">
              <button type="button" class="hw-key hw-key--sm" data-action="dm-clear" ${selectedTokenIds.length === 0 ? 'disabled' : ''}>
                PONIŠTI
              </button>
              <button type="button" class="hw-key hw-key--accent" data-action="dm-submit-sent" ${selectedTokenIds.length === 0 ? 'disabled' : ''}>
                PROVJERI REČENICU
              </button>
            </div>
          ` : ''}
        `;
      }

      let correctDisplay = '';
      if (answered && !isCurrentCorrect) {
        correctDisplay = q.type === 'sentence_build'
          ? (q.correctOrder || []).join(' ')
          : (q.options ? q.options[q.correctIndex] : '');
      }

      // Segmenti napretka unutar sesije (10 točkica)
      const sessionDotsHtml = questions.map((_, i) => {
        const isLit = i < currentIdx || (i === currentIdx && answered);
        return `<span class="matrix-dot ${isLit ? 'is-done' : ''}"></span>`;
      }).join('');

      container.innerHTML = `
        <div class="lesson-nav-bar">
          <div class="back-bar-left">
            <button type="button" class="hw-key" data-action="dm-back">
              ${Icons.arrowLeft}
              <span>NAZAD</span>
            </button>
            <span class="back-bar-title mono">DAILY_MIX // ${isRetryOnly ? 'PONAVLJANJE GREŠAKA' : '10 PITANJA'}</span>
          </div>

          ${enabledLevels.length > 1 ? `
            <div class="mode-key-group" role="group" aria-label="Filter razine za Dnevni miks">
              <button type="button" class="hw-key hw-key--sm ${activeLevelFilter === 'all' ? 'hw-key--accent' : ''}" data-dm-lvl="all">SVE (${enabledLevels.join('+')})</button>
              ${enabledLevels.map((lv) => `<button type="button" class="hw-key hw-key--sm ${activeLevelFilter === lv ? 'hw-key--accent' : ''}" data-dm-lvl="${escapeHtml(lv)}">SAMO ${escapeHtml(lv)}</button>`).join('')}
            </div>
          ` : `<span class="mono" style="font-size: 0.72rem; color: var(--signal-orange); font-weight: 700;">RAZINA: ${escapeHtml(enabledLevels[0] || 'A1')}</span>`}

          <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
            <div class="dots-cluster">${sessionDotsHtml}</div>
            <span class="mono" style="font-size: 0.72rem; color: var(--text-secondary);">
              SCORE: ${String(score).padStart(2, '0')} / ${String(questions.length).padStart(2, '0')}
            </span>
            <button type="button" class="hw-key hw-key--sm" data-action="dm-open-ref" title="Otvori gramatički šalabahter">
              ${Icons.book}
              <span>REF</span>
            </button>
          </div>
        </div>

        <section class="hw-chassis">
          ${renderScrews()}

          <div class="tech-strip">
            <span class="tech-code">
              <span class="hw-led is-on"></span>
              ${isRetryMistakesMode ? 'DAILY_MIX // PONOVI GREŠKE' : 'DAILY_MIX // 10Q'} · [${escapeHtml(q.levelId || 'A1')}] ${escapeHtml(q.moduleCode)}
            </span>
            <span>
              ${isPreviouslyWrong ? '<strong style="color: var(--signal-orange);">[PRIORITET: RANIJA GREŠKA]</strong> · ' : ''}
              ${String(currentIdx + 1).padStart(2, '0')} / ${String(questions.length).padStart(2, '0')}
            </span>
          </div>

          <div class="quiz-console" data-q-key="${escapeHtml(questionKey)}">
            <div class="mono" style="font-size: 0.7rem; color: var(--text-muted); margin-bottom: 4px;">
              ${escapeHtml(getTypeBadge(q.type))} · ${escapeHtml(q.moduleTitle || '')}
            </div>
            <h2 class="quiz-question-title">${escapeHtml(q.question)}</h2>

            ${taskBodyHtml}

            ${answered ? `
              <div class="quiz-feedback-bar">
                <div>
                  <div class="mono" style="font-size: 0.82rem; font-weight: 700; color: ${isCurrentCorrect ? 'var(--status-pass)' : 'var(--status-err)'};">
                    ${isCurrentCorrect
                      ? 'TOČNO // +1 BOD'
                      : `NETOČNO // TOČAN ODGOVOR: ${escapeHtml(correctDisplay)}`}
                  </div>
                  ${q.type === 'listening' && q.audioText ? `<div class="ko-script" style="font-size: 0.86rem; color: var(--text-secondary); margin-top: 2px;">Izvorni zapis: <strong>${escapeHtml(q.audioText)}</strong></div>` : ''}
                </div>

                <button type="button" class="hw-key hw-key--accent" data-action="dm-next">
                  ${currentIdx < questions.length - 1 ? 'SLJEDEĆE →' : 'PRIKAŽI REZULTAT →'}
                </button>
              </div>
            ` : ''}
          </div>
        </section>
      `;

      const backBtn = container.querySelector('[data-action="dm-back"]');
      if (backBtn) backBtn.addEventListener('click', onBackToDashboard);

      const refBtn = container.querySelector('[data-action="dm-open-ref"]');
      if (refBtn && onOpenRef) refBtn.addEventListener('click', onOpenRef);

      container.querySelectorAll('[data-dm-lvl]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const nextLvl = btn.getAttribute('data-dm-lvl');
          if (nextLvl && nextLvl !== activeLevelFilter) {
            startFreshMix(nextLvl);
          }
        });
      });

      const l10 = container.querySelector('[data-action="dm-listen-10"]');
      if (l10) {
        l10.addEventListener('click', () => {
          onPlayAudio({ audioKey: q.audioKey || q.id, fallbackText: q.audioText || '', rate: 1.0, buttonEl: l10 });
        });
      }

      const l07 = container.querySelector('[data-action="dm-listen-07"]');
      if (l07) {
        l07.addEventListener('click', () => {
          onPlayAudio({ audioKey: q.audioKey || q.id, fallbackText: q.audioText || '', rate: 0.7, buttonEl: l07 });
        });
      }

      container.querySelectorAll('[data-dm-opt]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          if (answered || isTransitioning) return;
          chosenOptionIdx = Number(btn.getAttribute('data-dm-opt'));
          answered = true;
          isCurrentCorrect = chosenOptionIdx === q.correctIndex;
          if (isCurrentCorrect) {
            score += 1;
            sessionCorrectIds.push(q.id);
          } else {
            sessionWrongIds.push(q.id);
            mistakes.push({
              questionObj: q,
              moduleCode: q.moduleCode,
              type: q.type,
              question: q.question,
              userAnswer: q.options[chosenOptionIdx],
              correctAnswer: q.options[q.correctIndex],
              audioKey: q.type === 'listening' ? (q.audioKey || q.id) : null,
              audioFallback: q.audioText || ''
            });
          }
          draw();
        });
      });

      container.querySelectorAll('[data-dm-add]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          if (answered || isTransitioning) return;
          const tid = btn.getAttribute('data-dm-add');
          if (tid && !selectedTokenIds.includes(tid)) {
            selectedTokenIds.push(tid);
            draw();
          }
        });
      });

      container.querySelectorAll('[data-dm-rem]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          if (answered || isTransitioning) return;
          const tid = btn.getAttribute('data-dm-rem');
          selectedTokenIds = selectedTokenIds.filter((id) => id !== tid);
          draw();
        });
      });

      const clearBtn = container.querySelector('[data-action="dm-clear"]');
      if (clearBtn) {
        clearBtn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          if (isTransitioning) return;
          selectedTokenIds = [];
          draw();
        });
      }

      const submitSent = container.querySelector('[data-action="dm-submit-sent"]');
      if (submitSent) {
        submitSent.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          if (answered || isTransitioning || !selectedTokenIds.length) return;
          const bank = q.shuffledBank || [];
          const built = selectedTokenIds.map((tid) => {
            const f = bank.find((b) => b.tokenId === tid);
            return f ? f.word : '';
          });
          const userStr = built.join(' ');
          const correctStr = (q.correctOrder || []).join(' ');
          answered = true;
          isCurrentCorrect = userStr === correctStr;
          if (isCurrentCorrect) {
            score += 1;
            sessionCorrectIds.push(q.id);
          } else {
            sessionWrongIds.push(q.id);
            mistakes.push({
              questionObj: q,
              moduleCode: q.moduleCode,
              type: q.type,
              question: q.question,
              userAnswer: userStr,
              correctAnswer: correctStr,
              audioKey: q.audioKey || q.id,
              audioFallback: correctStr
            });
          }
          onPlayAudio({
            audioKey: q.audioKey || q.id,
            fallbackText: correctStr,
            rate: 1.0,
            buttonEl: null
          });
          draw();
        });
      }

      const nextBtn = container.querySelector('[data-action="dm-next"]');
      if (nextBtn) {
        nextBtn.addEventListener('click', (e) => {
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
            onSaveDailyMix(score, questions.length, sessionWrongIds, sessionCorrectIds, !isRetryMistakesMode);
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
  global.KorakComponents.renderDailyMix = renderDailyMix;
})(window);
