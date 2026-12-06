/**
 * Hardverski Flashcards modul s lokalnim MP3 izgovorom ({id}_word.mp3 i {id}_example.mp3),
 * brzinama 1.0x / 0.7x i LED indikatorom na tipkama.
 */
(function (global) {
  'use strict';

  const { escapeHtml, shuffleArray, getTermText, getSubMetaText, getExampleText, getItemExamples, formatTermHtml, Icons } = global.KorakUtils;

  function renderFlashcards(container, props) {
    const {
      langId,
      levelId,
      moduleData,
      settings,
      progress,
      onPlayAudio,
      onToggleMastered,
      onGoToQuiz
    } = props;

    const activeLang = langId || 'ko';
    const usesRom = activeLang === 'ko';
    const storage = global.KorakServices.storage;

    let deck = (moduleData.items || []).slice();
    let currentIndex = 0;
    let isFlipped = false;

    function maybeAutoSpeak() {
      const item = deck[currentIndex];
      if (settings.autoAudio && item) {
        const sp10Btn = container.querySelector('[data-action="speak-10"]');
        onPlayAudio({
          audioKey: `${item.id}_word`,
          fallbackText: item.korean,
          rate: 1.0,
          buttonEl: sp10Btn
        });
      }
    }

    function draw() {
      if (!deck.length) {
        container.innerHTML = `<p class="mono">NEMA KARTICA U MODULU.</p>`;
        return;
      }

      const item = deck[currentIndex];
      const termText = getTermText(item);
      const subMeta = getSubMetaText(item);
      const exText = getExampleText(item);
      const bucket = storage.getLevelBucket(progress, levelId || 'A1');
      const isMastered = Boolean(bucket.masteredItems[item.id]);
      const masteredInMod = (moduleData.items || []).filter((it) => Boolean(bucket.masteredItems[it.id])).length;

      container.innerHTML = `
        <div class="flashcard-console">
          <div class="tech-strip" style="margin-bottom: 10px;">
            <span class="tech-code">DECK_POS // ${String(currentIndex + 1).padStart(2, '0')} / ${String(deck.length).padStart(2, '0')}</span>
            <span>SAVLADANO U MODULU: <strong style="color: var(--signal-orange);">${masteredInMod}/${(moduleData.items || []).length}</strong></span>
          </div>

          <div
            class="flashcard-viewport"
            role="button"
            tabindex="0"
            data-action="flip"
            aria-label="Kartica za ponavljanje. Klikni za okretanje."
          >
            ${!isFlipped ? `
              <span class="mono" style="font-size: 0.68rem; color: var(--text-muted); letter-spacing: 0.08em;">STRANA_A // ${activeLang === 'de' ? 'DEUTSCH' : 'HANGUL'}</span>
              <div class="flashcard-big-ko" lang="${escapeHtml(activeLang)}" style="${activeLang === 'de' ? 'font-family: var(--font-sans); font-size: 2rem;' : ''}">
                ${formatTermHtml(termText, activeLang, settings.highlightGermanArticles)}
              </div>
              ${usesRom
                ? (settings.showRomanization
                  ? `<div class="mono rom-tag" style="font-size: 0.88rem;">${escapeHtml(subMeta)}</div>`
                  : `<div class="mono rom-masked" style="font-size: 0.74rem;">[ROMANIZACIJA_OFF]</div>`)
                : `<div class="mono rom-tag" style="font-size: 0.82rem;">${formatTermHtml(subMeta, activeLang, settings.highlightGermanArticles)}</div>`
              }
              <div class="mono" style="margin-top: 22px; font-size: 0.7rem; color: var(--text-muted);">
                [KLIKNI ILI PRITISNI SPACE ZA PRIJEVOD]
              </div>
            ` : `
              <span class="mono" style="font-size: 0.68rem; color: var(--signal-orange); letter-spacing: 0.08em;">STRANA_B // HRVATSKI PRIJEVOD &amp; PRIMJER</span>
              <div style="font-size: 1.45rem; font-weight: 700; margin: 10px 0 6px;">${escapeHtml(item.translationHr)}</div>
              <div class="mono" style="font-size: 0.78rem; color: var(--text-secondary); margin-bottom: 12px;">
                ${escapeHtml(subMeta)} · HR: ${escapeHtml(item.pronunciationHr)}
              </div>
              ${getItemExamples(item).map((ex, exIdx) => `
                <div class="example-well" style="width: 100%; max-width: 440px; text-align: left; margin-bottom: 6px;">
                  <div>
                    <div class="example-ko" lang="${escapeHtml(activeLang)}" style="${activeLang === 'de' ? 'font-family: var(--font-sans);' : ''}">
                      ${formatTermHtml(ex.text, activeLang, settings.highlightGermanArticles)}
                    </div>
                    <div class="example-hr">${escapeHtml(ex.hr)}</div>
                  </div>
                  <button type="button" class="hw-key hw-key--sm" data-fc-lesson-ex="${escapeHtml(ex.audioKey)}" data-fc-lesson-text="${escapeHtml(ex.text)}" title="Poslušaj primjer ${exIdx + 1}">
                    <span class="hw-led is-audio-led"></span>
                    ${Icons.speaker}
                  </button>
                </div>
              `).join('')}
              <p class="vocab-note-text" style="max-width: 440px;">${escapeHtml(item.note)}</p>
            `}
          </div>

          <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-top: 12px; flex-wrap: wrap;">
            <div class="audio-pair">
              <button type="button" class="hw-key hw-key--sm" data-action="speak-10">
                <span class="hw-led is-audio-led"></span>
                ${Icons.speaker} <span>1.0x</span>
              </button>
              <button type="button" class="hw-key hw-key--sm" data-action="speak-07">
                <span class="hw-led is-audio-led"></span>
                ${Icons.speaker} <span>0.7x</span>
              </button>
              ${exText ? `
                <button type="button" class="hw-key hw-key--sm" data-action="speak-ex" title="Poslušaj primjer u rečenici">
                  <span class="hw-led is-audio-led"></span>
                  ${Icons.speaker} <span>PRIMJER</span>
                </button>
              ` : ''}
            </div>

            <button type="button" class="hw-key hw-key--sm" data-action="toggle-mastered">
              <span class="hw-led ${isMastered ? 'is-on' : ''}"></span>
              <span>${isMastered ? 'SAVLADANO' : 'OZNAČI SAVLADANO'}</span>
            </button>
          </div>

          <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-top: 14px; padding-top: 14px; border-top: 1px solid var(--border-hairline); flex-wrap: wrap;">
            <div style="display: flex; gap: 6px;">
              <button type="button" class="hw-key" data-action="prev" ${currentIndex === 0 ? 'disabled' : ''}>
                ← PRETHODNA
              </button>
              <button type="button" class="hw-key" data-action="next" ${currentIndex === deck.length - 1 ? 'disabled' : ''}>
                SLJEDEĆA →
              </button>
              <button type="button" class="hw-key" data-action="shuffle">
                PROMIJEŠAJ
              </button>
            </div>

            <button type="button" class="hw-key hw-key--accent" data-action="go-quiz">
              POKRENI KVIZ →
            </button>
          </div>
        </div>
      `;

      const viewport = container.querySelector('[data-action="flip"]');
      if (viewport) {
        viewport.addEventListener('click', () => {
          isFlipped = !isFlipped;
          draw();
        });
        viewport.addEventListener('keydown', (e) => {
          if (e.key === ' ' || e.key === 'Enter') {
            e.preventDefault();
            isFlipped = !isFlipped;
            draw();
          }
        });
      }

      const sp10 = container.querySelector('[data-action="speak-10"]');
      if (sp10) {
        sp10.addEventListener('click', () => {
          onPlayAudio({
            audioKey: `${item.id}_word`,
            fallbackText: item.korean,
            rate: 1.0,
            buttonEl: sp10
          });
        });
      }

      const sp07 = container.querySelector('[data-action="speak-07"]');
      if (sp07) {
        sp07.addEventListener('click', () => {
          onPlayAudio({
            audioKey: `${item.id}_word`,
            fallbackText: item.korean,
            rate: 0.7,
            buttonEl: sp07
          });
        });
      }

      const spEx = container.querySelector('[data-action="speak-ex"]');
      if (spEx) {
        spEx.addEventListener('click', () => {
          onPlayAudio({
            audioKey: `${item.id}_example`,
            fallbackText: item.exampleKorean,
            rate: 1.0,
            buttonEl: spEx
          });
        });
      }

      container.querySelectorAll('[data-fc-lesson-ex]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          onPlayAudio({
            audioKey: btn.getAttribute('data-fc-lesson-ex'),
            fallbackText: btn.getAttribute('data-fc-lesson-text') || '',
            rate: 1.0,
            buttonEl: btn
          });
        });
      });

      const mastBtn = container.querySelector('[data-action="toggle-mastered"]');
      if (mastBtn) {
        mastBtn.addEventListener('click', () => {
          onToggleMastered(item.id, !isMastered);
          draw();
        });
      }

      const prevBtn = container.querySelector('[data-action="prev"]');
      if (prevBtn) {
        prevBtn.addEventListener('click', () => {
          if (currentIndex > 0) {
            currentIndex -= 1;
            isFlipped = false;
            draw();
            maybeAutoSpeak();
          }
        });
      }

      const nextBtn = container.querySelector('[data-action="next"]');
      if (nextBtn) {
        nextBtn.addEventListener('click', () => {
          if (currentIndex < deck.length - 1) {
            currentIndex += 1;
            isFlipped = false;
            draw();
            maybeAutoSpeak();
          }
        });
      }

      const shufBtn = container.querySelector('[data-action="shuffle"]');
      if (shufBtn) {
        shufBtn.addEventListener('click', () => {
          deck = shuffleArray(deck);
          currentIndex = 0;
          isFlipped = false;
          draw();
          maybeAutoSpeak();
        });
      }

      const quizBtn = container.querySelector('[data-action="go-quiz"]');
      if (quizBtn) quizBtn.addEventListener('click', onGoToQuiz);
    }

    draw();
    maybeAutoSpeak();
  }

  global.KorakComponents = global.KorakComponents || {};
  global.KorakComponents.renderFlashcards = renderFlashcards;
})(window);
