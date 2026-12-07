/**
 * Čista i pregledna početna stranica (POČETNA):
 * - Na vrhu samo 3 ključna bloka u kompaktnom rasporedu:
 *   1) Segmentirani LED mjerač napretka (A1_LVL / A2_LVL)
 *   2) STREAK + gumb DAILY_MIX // 10Q
 *   3) Brzi gumb NASTAVI: [sljedeći nezavršeni modul]
 * - Ispod toga čist, pregledan popis modula s postotkom i statusnim točkicama.
 */
(function (global) {
  'use strict';

  const { escapeHtml, renderScrews, formatNextDueHr, Icons } = global.KorakUtils;

  function renderCourseOverview(container, props) {
    const {
      languageConfig,
      course,
      selectedLevelId,
      telemetry,
      srsStats,
      vocabPackSummary,
      examResult,
      onOpenModule,
      onOpenDailyMix,
      onOpenInputLab,
      onOpenSrsReview,
      onOpenAudioDeck,
      onOpenVocabPack,
      onOpenLevelExam
    } = props;

    const isGerman = languageConfig && languageConfig.id === 'de';
    const inputLabLabel = isGerman ? 'DER / DIE / DAS' : 'WRITE_PAD (HANGUL)';

    const streakFormatted = `${String(telemetry.streakDays).padStart(2, '0')}D`;
    const activeLvl = selectedLevelId || course.level || 'A1';

    let segmentsHtml = '';
    for (let i = 0; i < telemetry.totalSegments; i += 1) {
      const isLit = i < telemetry.litSegments;
      segmentsHtml += `<span class="led-seg ${isLit ? 'is-lit' : ''}"></span>`;
    }

    const weekDotsHtml = telemetry.weekMatrix.map((day) => `
      <span
        class="week-mini-cell ${day.isToday ? 'is-today' : ''}"
        title="${escapeHtml(day.fullName)}: ${day.isActive ? 'Aktivno' : 'Bez aktivnosti'}"
      >
        <span class="week-mini-letter">${escapeHtml(day.shortLabel)}</span>
        <span class="matrix-dot ${day.isActive ? 'is-done' : ''}"></span>
      </span>
    `).join('');

    const modulesById = {};
    (course.modules || []).forEach((m) => { modulesById[m.id] = m; });

    // Pronađi sljedeći nezavršeni modul za brzi gumb NASTAVI
    const nextUnfinishedStat =
      telemetry.moduleStats.find((ms) => !ms.isFullyComplete) ||
      telemetry.moduleStats[0] ||
      null;
    const nextUnfinishedMod = nextUnfinishedStat ? modulesById[nextUnfinishedStat.moduleId] : null;
    const allModulesComplete = telemetry.moduleStats.length > 0 && telemetry.moduleStats.every((ms) => ms.isFullyComplete);

    const firstModOrder = telemetry.moduleStats.length
      ? String(telemetry.moduleStats[0].order).padStart(2, '0')
      : '01';
    const lastModOrder = telemetry.moduleStats.length
      ? String(telemetry.moduleStats[telemetry.moduleStats.length - 1].order).padStart(2, '0')
      : '08';

    const moduleCardsHtml = telemetry.moduleStats.map((mStat) => {
      const mod = modulesById[mStat.moduleId];
      const padOrder = String(mStat.order).padStart(2, '0');

      const itemDotsHtml = mStat.itemDots.map((d, idx) => `
        <span
          class="matrix-dot ${d.done ? 'is-done' : ''}"
          title="Pojam ${idx + 1}: ${escapeHtml(d.label)} — ${d.done ? 'Savladano' : 'Nije savladano'}"
        ></span>
      `).join('');

      const quizDotHtml = `
        <span
          class="matrix-dot is-quiz-dot ${mStat.quizPassed ? 'is-done' : ''}"
          title="Kviz modula: ${mStat.quizPassed ? `Položen (${mStat.bestQuizPercent}%)` : (mStat.bestQuizPercent !== null ? `Najbolje ${mStat.bestQuizPercent}%` : 'Nije riješen')}"
        ></span>
      `;

      const quizLabel = mStat.quizPassed
        ? `KVIZ ${mStat.bestQuizPercent}%`
        : (mStat.bestQuizPercent !== null ? `KVIZ ${mStat.bestQuizPercent}%` : 'KVIZ ČEKA');

      return `
        <button
          type="button"
          class="module-unit ${mStat.isFullyComplete ? 'is-complete' : ''}"
          data-open-module="${escapeHtml(mStat.moduleId)}"
        >
          <div>
            <div class="module-unit-top">
              <span class="module-code-tag">${escapeHtml(mStat.code)} // ${escapeHtml(activeLvl)}_${padOrder}</span>
              <span class="module-pct-tag">${mStat.modulePercent}%</span>
            </div>
            <h3 class="module-unit-title">${escapeHtml(mod.title)}</h3>
            <p class="module-unit-desc">${escapeHtml(mod.description)}</p>
          </div>

          <div class="module-dots-strip">
            <div class="dots-cluster" aria-label="Status pojmova i kviza">
              ${itemDotsHtml}
              ${quizDotHtml}
            </div>
            <span class="quiz-badge-mini ${mStat.quizPassed ? 'is-passed' : ''}">
              ${mStat.masteredItems}/${mStat.totalItems} · ${escapeHtml(quizLabel)}
            </span>
          </div>
        </button>
      `;
    }).join('');

    container.innerHTML = `
      <section class="hw-chassis dash-summary-chassis" aria-label="Sažetak napretka">
        ${renderScrews()}

        <div class="dash-top-3col">
          <!-- BLOK 1: Segmentirani LED mjerač napretka -->
          <div class="dash-card-block">
            <div class="dash-block-head">
              <span class="mono" style="display:inline-flex; align-items:center; gap:6px; flex-wrap:wrap;">
                <span>${escapeHtml(languageConfig.shortCode)}_${escapeHtml(activeLvl)}_LVL</span>
                ${examResult && examResult.certified ? `<span class="cert-mini-pill">${escapeHtml(activeLvl)} ✓</span>` : ''}
              </span>
              <span class="mono" style="color: var(--signal-orange); font-weight: 700;">${telemetry.overallPercent}%</span>
            </div>

            <div
              class="led-segments-row"
              role="progressbar"
              aria-valuenow="${telemetry.overallPercent}"
              aria-valuemin="0"
              aria-valuemax="100"
              aria-label="Napredak razine ${escapeHtml(activeLvl)}"
            >
              ${segmentsHtml}
            </div>

            <div class="dash-block-meta mono">
              <span>RIJEČI: ${telemetry.masteredCount}/${telemetry.totalItems}</span>
              <span>KVIZOVI: ${telemetry.passedQuizzesCount}/${telemetry.totalModules}</span>
            </div>
          </div>

          <!-- BLOK 2: STREAK + DAILY_MIX + INPUT_LAB -->
          <div class="dash-card-block">
            <div class="dash-block-head">
              <span class="mono">STREAK // ${streakFormatted}</span>
              <div class="week-mini-strip">${weekDotsHtml}</div>
            </div>

            <div class="dash-action-pair">
              <button
                type="button"
                class="hw-key hw-key--dark daily-mix-key"
                data-action="open-daily-mix"
              >
                <span class="hw-led ${!telemetry.dailyMixDoneToday ? 'daily-mix-led-active' : ''}"></span>
                <span>DAILY_MIX</span>
              </button>

              <button
                type="button"
                class="hw-key"
                data-action="open-input-lab"
                title="Specijalizirani trening za ${escapeHtml(languageConfig.nameHr)}"
              >
                <span class="hw-led is-on"></span>
                <span>${escapeHtml(inputLabLabel)}</span>
              </button>
            </div>

            <div class="dash-block-meta mono">
              <span>${telemetry.dailyMixDoneToday && telemetry.todayDailyMix
                ? `MIKS ODRAĐEN (${telemetry.todayDailyMix.score}/${telemetry.todayDailyMix.total})`
                : (telemetry.wrongCount > 0 ? `PRIORITET: ${telemetry.wrongCount} GREŠAKA` : 'ČEKA DANAŠNJI MIKS')}</span>
            </div>
          </div>

          <!-- BLOK 3: Brzi gumb NASTAVI -->
          <div class="dash-card-block">
            <div class="dash-block-head">
              <span class="mono">${allModulesComplete ? 'RAZINA ZAVRŠENA' : 'SLJEDEĆI KORAK'}</span>
              <span class="mono" style="color: var(--text-secondary);">
                ${nextUnfinishedStat ? `${escapeHtml(nextUnfinishedStat.code)} · ${nextUnfinishedStat.modulePercent}%` : ''}
              </span>
            </div>

            ${nextUnfinishedMod ? `
              <button
                type="button"
                class="hw-key hw-key--accent dash-continue-btn"
                data-open-module="${escapeHtml(nextUnfinishedMod.id)}"
              >
                ${Icons.play}
                <span class="dash-continue-text">NASTAVI: ${escapeHtml(nextUnfinishedMod.title)}</span>
              </button>
            ` : ''}

            <div class="dash-block-meta mono">
              <span>${allModulesComplete ? 'SVI MODULI SU SAVLADANI' : `${escapeHtml(languageConfig.nameHr.toUpperCase())} // ${escapeHtml(activeLvl)}`}</span>
            </div>
          </div>
        </div>

        ${srsStats ? `
          <div class="dash-srs-strip" aria-label="Status pametnog ponavljanja (SRS)">
            <div class="dash-srs-metrics mono">
              <span class="dash-srs-title">
                <span class="hw-led ${srsStats.dueCount > 0 ? 'daily-mix-led-active' : 'is-on'}"></span>
                SRS // PAMETNO PONAVLJANJE (${escapeHtml(languageConfig.shortCode)})
              </span>
              <span class="dash-srs-counters">
                <span>DOSPJELO: <strong style="color: ${srsStats.dueCount > 0 ? 'var(--signal-orange)' : 'var(--text-primary)'};">${srsStats.dueCount}</strong></span>
                <span>U UČENJU: <strong>${srsStats.learningCount}</strong></span>
                <span>ZAPAMĆENO: <strong>${srsStats.matureCount}</strong></span>
                ${srsStats.dueCount === 0 && srsStats.nextDueAt ? `<span>SLJEDEĆE: <strong>${escapeHtml(formatNextDueHr(srsStats.nextDueAt))}</strong></span>` : ''}
              </span>
            </div>
            <div class="dash-srs-actions">
              <button
                type="button"
                class="hw-key hw-key--sm ${srsStats.dueCount > 0 ? 'hw-key--accent' : ''}"
                data-action="open-srs-review"
              >
                ${Icons.cards}
                <span>${srsStats.dueCount > 0 ? `PONOVI SRS (${srsStats.dueCount}) →` : `SRS KARTICE →`}</span>
              </button>
              <button
                type="button"
                class="hw-key hw-key--sm hw-key--dark"
                data-action="open-audio-deck"
                title="Hands-free / Shadowing audio player"
              >
                <span class="hw-led is-on"></span>
                ${Icons.speaker}
                <span>AUDIO_DECK</span>
              </button>
            </div>
          </div>
        ` : ''}
      </section>

      <section class="hw-chassis" aria-label="Popis modula razine ${escapeHtml(activeLvl)}">
        ${renderScrews()}
        <div class="tech-strip">
          <span class="tech-code">
            <span class="hw-led is-on"></span>
            MODULI // ${escapeHtml(languageConfig.nameHr.toUpperCase())} ${escapeHtml(activeLvl)} (${firstModOrder}–${lastModOrder})
          </span>
          <span>● CRNA = ČEKA &nbsp;|&nbsp; <strong style="color: var(--signal-orange);">● NARANČASTA = SAVLADANO</strong> &nbsp;|&nbsp; ◎ KVIZ</span>
        </div>

        <div class="modules-rack">
          ${moduleCardsHtml}
        </div>

        ${vocabPackSummary && vocabPackSummary.total > 0 ? `
          <div class="vp-dash-card">
            <div class="vp-dash-info">
              <div class="mono vp-dash-tag">
                <span class="hw-led is-on"></span>
                VOCAB_PACK // ${vocabPackSummary.total} RIJEČI (${escapeHtml(languageConfig.shortCode)} ${escapeHtml(activeLvl)})
              </div>
              <div class="vp-dash-desc">
                Tematski paketi: ${escapeHtml(vocabPackSummary.topics.join(' · '))}
              </div>
              <div class="mono vp-dash-meta">
                SAVLADANO: <strong style="color: var(--signal-orange);">${vocabPackSummary.mastered}/${vocabPackSummary.total}</strong>
                &nbsp;·&nbsp; SRS + AUDIO + DER/DIE/DAS
              </div>
            </div>
            <button type="button" class="hw-key hw-key--accent" data-action="open-vocab-pack">
              ${Icons.cards}
              <span>OTVORI KARTICE (${vocabPackSummary.total}) →</span>
            </button>
          </div>
        ` : ''}

        <div class="exam-dash-card ${examResult && examResult.certified ? 'is-certified' : ''}">
          <div class="vp-dash-info">
            <div class="mono vp-dash-tag">
              <span class="hw-led ${examResult && examResult.certified ? 'exam-led-pass' : 'is-on'}"></span>
              ZAVRŠNI ISPIT // ${escapeHtml(languageConfig.shortCode)}_${escapeHtml(activeLvl)}
              ${examResult && examResult.certified
                ? `<span class="cert-mini-pill">${escapeHtml(activeLvl)}_CERTIFIED</span>`
                : ''}
            </div>
            <div class="vp-dash-desc">
              25 nasumičnih pitanja iz svih modula razine ${escapeHtml(activeLvl)} · Tajmer 15:00 min · Prolaz 80%
            </div>
            <div class="mono vp-dash-meta">
              ${examResult && examResult.certified
                ? `STATUS: <strong style="color: var(--status-pass);">${escapeHtml(activeLvl)}_CERTIFIED</strong> &nbsp;·&nbsp; BEST: <strong>${examResult.bestScore}%</strong>`
                : (examResult
                  ? `STATUS: <strong style="color: var(--signal-orange);">NIJE POLOŽENO</strong> &nbsp;·&nbsp; BEST: <strong>${examResult.bestScore}%</strong>`
                  : `STATUS: <strong>NIJE POLOŽENO</strong> &nbsp;·&nbsp; LEVEL_EXAM`)}
            </div>
          </div>
          <button type="button" class="hw-key ${examResult && examResult.certified ? '' : 'hw-key--dark'}" data-action="open-level-exam">
            ${Icons.play}
            <span>${examResult && examResult.certified ? 'PONOVI ISPIT →' : 'POKRENI ISPIT →'}</span>
          </button>
        </div>
      </section>
    `;

    const dailyMixBtn = container.querySelector('[data-action="open-daily-mix"]');
    if (dailyMixBtn && onOpenDailyMix) {
      dailyMixBtn.addEventListener('click', onOpenDailyMix);
    }

    const inputLabBtn = container.querySelector('[data-action="open-input-lab"]');
    if (inputLabBtn && onOpenInputLab) {
      inputLabBtn.addEventListener('click', onOpenInputLab);
    }

    const srsBtn = container.querySelector('[data-action="open-srs-review"]');
    if (srsBtn && onOpenSrsReview) {
      srsBtn.addEventListener('click', onOpenSrsReview);
    }

    const audioDeckBtn = container.querySelector('[data-action="open-audio-deck"]');
    if (audioDeckBtn && onOpenAudioDeck) {
      audioDeckBtn.addEventListener('click', onOpenAudioDeck);
    }

    const vocabPackBtn = container.querySelector('[data-action="open-vocab-pack"]');
    if (vocabPackBtn && onOpenVocabPack) {
      vocabPackBtn.addEventListener('click', () => onOpenVocabPack(activeLvl));
    }

    const levelExamBtn = container.querySelector('[data-action="open-level-exam"]');
    if (levelExamBtn && onOpenLevelExam) {
      levelExamBtn.addEventListener('click', onOpenLevelExam);
    }

    container.querySelectorAll('[data-open-module]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const modId = btn.getAttribute('data-open-module');
        if (modId) onOpenModule(modId);
      });
    });
  }

  global.KorakComponents = global.KorakComponents || {};
  global.KorakComponents.renderCourseOverview = renderCourseOverview;
})(window);
