/**
 * Prikaz pojedinog modula (M_01 – M_08):
 * - Uvodno gramatičko/metodičko objašnjenje na hrvatskom (introHr)
 * - Kartice pojmova s lokalnim MP3 izgovorom ({id}_word.mp3 i {id}_example.mp3), 1.0x / 0.7x tipkama i LED indikatorom
 * - Ugrađeni Hangul sintesajzer slogova za Modul 01
 * - Načini rada: Kartice lekcije / Flashcards / Interaktivni kviz
 */
(function (global) {
  'use strict';

  const {
    escapeHtml,
    renderScrews,
    getTermText,
    getSubMetaText,
    getExampleText,
    getItemExamples,
    formatTermHtml,
    Icons
  } = global.KorakUtils;

  function renderLessonView(container, props) {
    const {
      course,
      moduleData,
      activeTab, // 'review' | 'flashcards' | 'quiz'
      settings,
      progress,
      onChangeTab,
      onToggleMastered,
      onMarkAllMasteredInModule,
      onPlayAudio,
      onSaveQuizResult,
      onBackToDashboard,
      onOpenModule,
      onOpenRef
    } = props;

    const sortedModules = (course.modules || []).slice().sort((a, b) => a.order - b.order);
    const idx = sortedModules.findIndex((m) => m.id === moduleData.id);
    const prevModule = idx > 0 ? sortedModules[idx - 1] : null;
    const nextModule = idx >= 0 && idx < sortedModules.length - 1 ? sortedModules[idx + 1] : null;

    const bucket = global.KorakServices.storage.getLevelBucket(progress, course.level);
    const items = moduleData.items || [];
    const masteredCount = items.filter((it) => Boolean(bucket.masteredItems[it.id])).length;
    const allMastered = items.length > 0 && masteredCount === items.length;
    const quizEntry = bucket.quizScores[moduleData.id];
    const quizStatusText = quizEntry
      ? `KVIZ: ${quizEntry.bestPercent}% ${quizEntry.passed ? '[OK]' : '[<80%]'}`
      : 'KVIZ: NIJE RIJEŠEN';

    const headerDotsHtml = items.map((it) => `
      <span class="matrix-dot ${bucket.masteredItems[it.id] ? 'is-done' : ''}"></span>
    `).join('') + `<span class="matrix-dot is-quiz-dot ${quizEntry && quizEntry.passed ? 'is-done' : ''}"></span>`;

    container.innerHTML = `
      <div class="lesson-nav-bar">
        <div class="back-bar-left">
          <button type="button" class="hw-key" data-action="back-dash">
            ${Icons.arrowLeft}
            <span>NAZAD</span>
          </button>
          <span class="back-bar-title mono">${escapeHtml(moduleData.code)} · ${escapeHtml(moduleData.title)}</span>
        </div>

        <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
          <div class="dots-cluster" title="Napredak unutar modula">${headerDotsHtml}</div>
          <span class="mono" style="font-size: 0.72rem; color: var(--text-secondary);">
            POJMOVI: ${masteredCount}/${items.length} · ${escapeHtml(quizStatusText)}
          </span>
          <button type="button" class="hw-key hw-key--sm" data-action="lesson-open-ref" title="Otvori gramatički šalabahter">
            ${Icons.book}
            <span>REF</span>
          </button>
        </div>
      </div>

      <section class="hw-chassis">
        ${renderScrews()}

        <div class="tech-strip">
          <span class="tech-code">
            <span class="hw-led ${allMastered && quizEntry && quizEntry.passed ? 'is-on' : ''}"></span>
            UNIT // ${escapeHtml(moduleData.code)} (${String(moduleData.order).padStart(2, '0')} / ${String(sortedModules.length).padStart(2, '0')})
          </span>
          <span>RAZINA ${escapeHtml(course.level)} · ${escapeHtml(course.languageName.toUpperCase())}</span>
        </div>

        <h1 style="margin: 0 0 6px; font-size: 1.5rem; font-weight: 700; letter-spacing: -0.02em;">
          ${escapeHtml(moduleData.title)}
        </h1>
        <p style="margin: 0; font-size: 0.9rem; color: var(--text-secondary);">
          ${escapeHtml(moduleData.description)}
        </p>

        ${moduleData.introHr ? `
          <div class="lesson-intro-box">
            <strong class="mono" style="font-size: 0.72rem; color: var(--signal-orange); display: block; margin-bottom: 3px;">
              UPUTA // GRAMATIČKI KONTEKST
            </strong>
            ${escapeHtml(moduleData.introHr)}
          </div>
        ` : ''}
      </section>

      <div class="mode-selector-bar">
        <div class="mode-key-group" role="tablist" aria-label="Način rada u modulu">
          <button
            type="button"
            role="tab"
            aria-selected="${activeTab === 'review'}"
            class="hw-key ${activeTab === 'review' ? 'hw-key--accent' : ''}"
            data-tab="review"
          >
            [01] KARTICE LEKCIJE (${items.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected="${activeTab === 'flashcards'}"
            class="hw-key ${activeTab === 'flashcards' ? 'hw-key--accent' : ''}"
            data-tab="flashcards"
          >
            [02] FLASHCARDS
          </button>
          <button
            type="button"
            role="tab"
            aria-selected="${activeTab === 'quiz'}"
            class="hw-key ${activeTab === 'quiz' ? 'hw-key--accent' : ''}"
            data-tab="quiz"
          >
            [03] KVIZ MODULA
          </button>
        </div>

        ${activeTab === 'review' ? `
          <button type="button" class="hw-key hw-key--sm" data-action="mark-all">
            <span class="hw-led ${allMastered ? 'is-on' : ''}"></span>
            <span>${allMastered ? 'PONIŠTI SVE OZNAKE' : 'OZNAČI SVE SAVLADANO'}</span>
          </button>
        ` : ''}
      </div>

      <div id="module-mode-slot"></div>
    `;

    const backBtn = container.querySelector('[data-action="back-dash"]');
    if (backBtn) backBtn.addEventListener('click', onBackToDashboard);

    const refBtn = container.querySelector('[data-action="lesson-open-ref"]');
    if (refBtn && onOpenRef) refBtn.addEventListener('click', onOpenRef);

    container.querySelectorAll('[data-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextTab = btn.getAttribute('data-tab');
        if (nextTab) onChangeTab(nextTab);
      });
    });

    const markAllBtn = container.querySelector('[data-action="mark-all"]');
    if (markAllBtn) {
      markAllBtn.addEventListener('click', () => {
        onMarkAllMasteredInModule(items.map((i) => i.id), !allMastered);
      });
    }

    const slot = container.querySelector('#module-mode-slot');

    if (activeTab === 'review') {
      const langId = course.languageId || 'ko';
      const usesRom = langId === 'ko';
      const cardsHtml = items.map((item, i) => {
        const isMastered = Boolean(bucket.masteredItems[item.id]);
        const termText = getTermText(item);
        const subMeta = getSubMetaText(item);
        const examplesList = getItemExamples(item);

        const examplesHtml = examplesList.map((ex, exIdx) => `
          <div class="example-well" style="margin-top: ${exIdx === 0 ? '8px' : '6px'};">
            <div>
              ${examplesList.length > 1 ? `<span class="mono" style="font-size: 0.62rem; color: var(--signal-orange); font-weight: 700; display: block; margin-bottom: 2px;">EX_0${exIdx + 1}</span>` : ''}
              <div class="example-ko" lang="${escapeHtml(langId)}" style="${langId === 'de' ? 'font-family: var(--font-sans);' : ''}">
                ${formatTermHtml(ex.text, langId, settings.highlightGermanArticles)}
              </div>
              <div class="example-hr">${escapeHtml(ex.hr)}</div>
            </div>
            <div class="audio-pair">
              <button
                type="button"
                class="hw-key hw-key--sm"
                data-audio-key="${escapeHtml(ex.audioKey)}"
                data-fallback-text="${escapeHtml(ex.text)}"
                data-audio-rate="1"
                title="Poslušaj primjer ${exIdx + 1} (1.0x)"
                aria-label="Poslušaj primjer ${exIdx + 1}"
              >
                <span class="hw-led is-audio-led"></span>
                ${Icons.speaker}
              </button>
              <button
                type="button"
                class="hw-key hw-key--sm"
                data-audio-key="${escapeHtml(ex.audioKey)}"
                data-fallback-text="${escapeHtml(ex.text)}"
                data-audio-rate="0.7"
                title="Usporeni primjer ${exIdx + 1} (0.7x)"
                aria-label="Usporeno poslušaj primjer ${exIdx + 1}"
              >
                <span class="hw-led is-audio-led"></span>
                <span>0.7x</span>
              </button>
            </div>
          </div>
        `).join('');

        return `
          <article class="vocab-hw-card ${isMastered ? 'is-mastered' : ''}">
            <div>
              <div class="vocab-card-header">
                <span>CARD // ${escapeHtml(moduleData.code)}_${String(i + 1).padStart(2, '0')}</span>
                <span style="display:inline-flex; align-items:center; gap:5px;">
                  <span class="hw-led ${isMastered ? 'is-on' : ''}"></span>
                  <span>${isMastered ? 'SAVLADANO' : 'UČENJE'}</span>
                </span>
              </div>

              <div class="vocab-hangul-main" lang="${escapeHtml(langId)}" style="${langId === 'de' ? 'font-family: var(--font-sans); font-size: 1.42rem;' : ''}">
                ${formatTermHtml(termText, langId, settings.highlightGermanArticles)}
              </div>

              <div class="vocab-phonetic-strip">
                ${usesRom
                  ? (settings.showRomanization
                    ? `<span class="rom-tag">${escapeHtml(subMeta)}</span>`
                    : `<span class="rom-masked">[ROM_OFF]</span>`)
                  : `<span class="rom-tag">${formatTermHtml(subMeta, langId, settings.highlightGermanArticles)}</span>`
                }
                <span class="hr-pron-tag">HR: ${escapeHtml(item.pronunciationHr)}</span>
              </div>
            </div>

            <div>
              <div class="vocab-hr-meaning">${escapeHtml(item.translationHr)}</div>

              ${examplesHtml}

              ${item.note ? `<p class="vocab-note-text" style="margin-top: 8px;">${escapeHtml(item.note)}</p>` : ''}
            </div>

            <div class="vocab-card-controls">
              <div class="audio-pair">
                <button
                  type="button"
                  class="hw-key hw-key--sm"
                  data-audio-key="${escapeHtml(item.id)}_word"
                  data-fallback-text="${escapeHtml(termText)}"
                  data-audio-rate="1"
                  title="Normalni izgovor (1.0x)"
                >
                  <span class="hw-led is-audio-led"></span>
                  ${Icons.speaker} <span>1.0x</span>
                </button>
                <button
                  type="button"
                  class="hw-key hw-key--sm"
                  data-audio-key="${escapeHtml(item.id)}_word"
                  data-fallback-text="${escapeHtml(termText)}"
                  data-audio-rate="0.7"
                  title="Usporeni izgovor za početnike (0.7x)"
                >
                  <span class="hw-led is-audio-led"></span>
                  ${Icons.speaker} <span>0.7x</span>
                </button>
              </div>

              <button
                type="button"
                class="hw-key hw-key--sm"
                data-master-id="${escapeHtml(item.id)}"
                data-master-next="${!isMastered}"
              >
                <span class="hw-led ${isMastered ? 'is-on' : ''}"></span>
                <span>SAVLADANO</span>
              </button>
            </div>
          </article>
        `;
      }).join('');

      slot.innerHTML = `
        <div class="cards-deck-grid">
          ${cardsHtml}
        </div>

        <div id="hangul-lab-slot"></div>

        <div class="hw-chassis" style="margin-top: 20px; display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap;">
          <div style="display: flex; gap: 8px; flex-wrap: wrap;">
            ${prevModule ? `
              <button type="button" class="hw-key" data-nav-mod="${escapeHtml(prevModule.id)}">
                ← ${escapeHtml(prevModule.code)}
              </button>
            ` : ''}
            ${nextModule ? `
              <button type="button" class="hw-key" data-nav-mod="${escapeHtml(nextModule.id)}">
                ${escapeHtml(nextModule.code)} →
              </button>
            ` : ''}
          </div>

          <div style="display: flex; gap: 8px; flex-wrap: wrap;">
            <button type="button" class="hw-key" data-action="jump-flashcards">
              VJEŽBAJ FLASHCARDS →
            </button>
            <button type="button" class="hw-key hw-key--accent" data-action="jump-quiz">
              POKRENI KVIZ MODULA →
            </button>
          </div>
        </div>
      `;

      slot.querySelectorAll('[data-audio-key]').forEach((btn) => {
        btn.addEventListener('click', () => {
          onPlayAudio({
            audioKey: btn.getAttribute('data-audio-key'),
            fallbackText: btn.getAttribute('data-fallback-text'),
            rate: Number(btn.getAttribute('data-audio-rate')) || 1.0,
            buttonEl: btn
          });
        });
      });

      slot.querySelectorAll('[data-master-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const itemId = btn.getAttribute('data-master-id');
          const nextState = btn.getAttribute('data-master-next') === 'true';
          onToggleMastered(itemId, nextState);
        });
      });

      slot.querySelectorAll('[data-nav-mod]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const targetId = btn.getAttribute('data-nav-mod');
          if (targetId) onOpenModule(targetId);
        });
      });

      const jf = slot.querySelector('[data-action="jump-flashcards"]');
      if (jf) jf.addEventListener('click', () => onChangeTab('flashcards'));

      const jq = slot.querySelector('[data-action="jump-quiz"]');
      if (jq) jq.addEventListener('click', () => onChangeTab('quiz'));

      if (moduleData.id === 'ko-a1-m01') {
        const labSlot = slot.querySelector('#hangul-lab-slot');
        global.KorakComponents.renderHangulSyllableGuide(labSlot, {
          showRomanization: settings.showRomanization,
          onPlayAudio
        });
      }
      return;
    }

    if (activeTab === 'flashcards') {
      global.KorakComponents.renderFlashcards(slot, {
        langId: course.languageId || 'ko',
        levelId: course.level,
        moduleData,
        settings,
        progress,
        onPlayAudio,
        onToggleMastered,
        onGoToQuiz: () => onChangeTab('quiz')
      });
      return;
    }

    if (activeTab === 'quiz') {
      global.KorakComponents.renderQuiz(slot, {
        langId: course.languageId || 'ko',
        moduleData,
        nextModule,
        onPlayAudio,
        onSaveResult: onSaveQuizResult,
        onBackToDashboard,
        onOpenNextModule: onOpenModule,
        onSwitchToCards: () => onChangeTab('review')
      });
    }
  }

  global.KorakComponents = global.KorakComponents || {};
  global.KorakComponents.renderLessonView = renderLessonView;
})(window);
