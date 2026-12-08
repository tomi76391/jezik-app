/**
 * Glavna sekcija Kartice za ponavljanje (FLASHCARDS + SRS SM-2) za sve omogućene razine (A1, A2, B1):
 * - Fizički složeni špil (Stacked Deck) s 2 pozadinske kartice (+6px i +12px).
 * - Glatka 3D flip animacija (perspective: 1000px, rotateY(180deg), backface-visibility: hidden).
 * - Pametno ponavljanje (SRS SM-2) spremljeno po ID-u stavke u `localStorage['srs_progress_v1']`.
 * - 4 taktilne SRS tipke s pregledom intervala (`[1] OPET`, `[2] TEŠKO`, `[3] DOBRO`, `[4] LAKO`) + tipkovničke kratice.
 * - Audio tipke koriste e.stopPropagation() da klik na zvuk ne okreće karticu.
 */
(function (global) {
  'use strict';

  const {
    escapeHtml,
    shuffleArray,
    renderScrews,
    renderHardwareToggle,
    getTermText,
    getSubMetaText,
    getExampleText,
    getItemExamples,
    formatTermHtml,
    playSfx,
    formatNextDueHr,
    Icons
  } = global.KorakUtils;

  let activeKeyHandler = null;

  function clearGlobalSpaceListener() {
    if (activeKeyHandler) {
      global.document.removeEventListener('keydown', activeKeyHandler);
      activeKeyHandler = null;
    }
  }

  function renderFlashcardsDeckView(container, props) {
    const {
      languageConfig,
      coursesByLevel,
      vocabPacks = [],
      initialLevelFilter,
      initialDeckSource,
      initialModuleFilter,
      settings,
      getProgress,
      getTelemetryByLevel,
      onReviewSrs,
      onPlayAudio,
      onStopAudio,
      onBackToDashboard
    } = props;

    const langId = (languageConfig && languageConfig.id) || 'ko';
    const shortCode = (languageConfig && languageConfig.shortCode) || 'KR';
    const usesRom = !languageConfig || languageConfig.usesRomanization;
    const enabledLevelIds = Object.keys(coursesByLevel || {});
    const storage = global.KorakServices.storage;
    const allModules = [];
    const allEntries = [];
    const hasVocabPacks = Array.isArray(vocabPacks) && vocabPacks.length > 0;

    enabledLevelIds.forEach((lvlId) => {
      const course = coursesByLevel && coursesByLevel[lvlId];
      if (!course) return;
      const mods = (course.modules || []).slice().sort((a, b) => a.order - b.order);
      mods.forEach((mod) => {
        allModules.push({ levelId: lvlId, isVocabPack: false, mod });
        (mod.items || []).forEach((item) => {
          allEntries.push({
            levelId: lvlId,
            isVocabPack: false,
            moduleId: mod.id,
            moduleCode: mod.code || `M_${String(mod.order).padStart(2, '0')}`,
            moduleTitle: mod.title,
            item
          });
        });
      });
    });

    if (hasVocabPacks) {
      const vpTopicsMap = {};
      vocabPacks.forEach((vp) => {
        const lvlId = vp.level || 'A1';
        const topic = vp.topic || 'Vokabular';
        const topicModId = `vp::${lvlId}::${topic}`;
        if (!vpTopicsMap[topicModId]) {
          vpTopicsMap[topicModId] = {
            levelId: lvlId,
            isVocabPack: true,
            mod: {
              id: topicModId,
              code: `VP_${lvlId}`,
              title: topic
            }
          };
          allModules.push(vpTopicsMap[topicModId]);
        }
        allEntries.push({
          levelId: lvlId,
          isVocabPack: true,
          moduleId: topicModId,
          moduleCode: `VP_${lvlId}`,
          moduleTitle: topic,
          item: vp
        });
      });
    }

    const initialSrsStats = storage.getSrsStatsForCourses(coursesByLevel, Date.now(), vocabPacks);
    const defaultSource = initialDeckSource
      || (initialModuleFilter ? 'all' : (initialSrsStats.dueCount > 0 ? 'srs_due' : 'all'));

    const config = {
      levelFilter: initialDeckSource === 'srs_due'
        ? 'all'
        : ((initialLevelFilter && enabledLevelIds.includes(initialLevelFilter))
          ? initialLevelFilter
          : (enabledLevelIds.length > 1 ? 'all' : (enabledLevelIds[0] || 'A1'))),
      moduleFilter: initialModuleFilter || 'all',
      deckSource: defaultSource, // 'srs_due' | 'new' | 'all'
      mode: 'hangul' // 'hangul' (KR/DE -> HR) | 'audio' (AUDIO -> HR)
    };

    let deck = [];
    let currentIdx = 0;
    let isFlipped = false;
    let sessionFinished = false;
    let sessionStats = { again: 0, hard: 0, good: 0, easy: 0 };

    function getScopeEntries() {
      return allEntries.filter((entry) => {
        if (config.levelFilter !== 'all' && entry.levelId !== config.levelFilter) return false;
        if (config.moduleFilter === '__vocab_packs__') return Boolean(entry.isVocabPack);
        if (config.moduleFilter !== 'all' && entry.moduleId !== config.moduleFilter) return false;
        return true;
      });
    }

    function computeScopeCounts() {
      const now = Date.now();
      const srsMap = storage.getSrsMap();
      const scope = getScopeEntries();
      let due = 0;
      let fresh = 0;
      let nextDueAt = null;

      scope.forEach((entry) => {
        const rec = srsMap[entry.item.id];
        if (!rec) {
          fresh += 1;
        } else {
          const nextRev = Number(rec.nextReview) || 0;
          if (nextRev <= now) {
            due += 1;
          } else if (nextDueAt === null || nextRev < nextDueAt) {
            nextDueAt = nextRev;
          }
        }
      });

      return { total: scope.length, due, fresh, nextDueAt };
    }

    function buildDeck() {
      const now = Date.now();
      const srsMap = storage.getSrsMap();
      const scope = getScopeEntries();

      let filtered = scope;
      if (config.deckSource === 'srs_due') {
        filtered = scope
          .filter((entry) => {
            const rec = srsMap[entry.item.id];
            return Boolean(rec && (Number(rec.nextReview) || 0) <= now);
          })
          .sort((a, b) => {
            const ra = srsMap[a.item.id];
            const rb = srsMap[b.item.id];
            return (Number(ra && ra.nextReview) || 0) - (Number(rb && rb.nextReview) || 0);
          });
      } else if (config.deckSource === 'new') {
        filtered = shuffleArray(scope.filter((entry) => !srsMap[entry.item.id]));
      } else {
        filtered = shuffleArray(scope);
      }

      deck = filtered;
      currentIdx = 0;
      isFlipped = false;
      sessionFinished = false;
      sessionStats = { again: 0, hard: 0, good: 0, easy: 0 };
    }

    function toggleFlipSmooth() {
      if (sessionFinished || !deck.length) return;
      isFlipped = !isFlipped;
      playSfx('flip');
      const card3d = container.querySelector('#fc-card-3d');
      if (card3d) {
        card3d.classList.toggle('is-flipped', isFlipped);
        card3d.setAttribute('aria-pressed', String(isFlipped));
      }
      const ratingBar = container.querySelector('#fc-rating-bar');
      const flipCta = container.querySelector('#fc-flip-cta');
      if (ratingBar) ratingBar.style.display = isFlipped ? 'grid' : 'none';
      if (flipCta) flipCta.style.display = isFlipped ? 'none' : 'flex';
    }

    function autoPlayIfNeeded() {
      const current = deck[currentIdx];
      if (!current || sessionFinished || isFlipped) return;
      if (config.mode === 'audio' || settings.autoAudio) {
        setTimeout(() => {
          const btn10 = container.querySelector('[data-fc-audio="word-10"]');
          onPlayAudio({
            audioKey: `${current.item.id}_word`,
            fallbackText: getTermText(current.item),
            rate: 1.0,
            buttonEl: btn10
          });
        }, 40);
      }
    }

    function advanceCard() {
      onStopAudio();
      if (global.document.activeElement && typeof global.document.activeElement.blur === 'function') {
        global.document.activeElement.blur();
      }
      if (currentIdx + 1 >= deck.length) {
        sessionFinished = true;
        isFlipped = false;
        draw();
      } else {
        currentIdx += 1;
        isFlipped = false;
        draw();
        autoPlayIfNeeded();
      }
    }

    function handleRate(rating) {
      const card = deck[currentIdx];
      if (!card) return;

      playSfx(rating);
      if (onReviewSrs) {
        onReviewSrs(card.levelId, card.item.id, rating);
      } else {
        storage.reviewSrsItem(langId, card.levelId, card.item.id, rating);
      }

      if (sessionStats[rating] !== undefined) {
        sessionStats[rating] += 1;
      }

      if (rating === 'again') {
        if (storage && storage.recordVaultError) {
          storage.recordVaultError({
            id: card.item.id,
            langId,
            level: card.levelId,
            source: 'SRS_CARDS',
            prompt: card.item.translationHr || '',
            answer: getTermText(card.item),
            audio: `${card.item.id}_word`
          });
        }
        const remaining = deck.length - 1 - currentIdx;
        const offset = remaining >= 3 ? 3 : remaining + 1;
        const insertAt = Math.min(currentIdx + offset, deck.length);
        deck.splice(insertAt, 0, card);
      }

      advanceCard();
    }

    function bindSpaceKey() {
      clearGlobalSpaceListener();
      activeKeyHandler = (e) => {
        if (!container.isConnected) {
          clearGlobalSpaceListener();
          return;
        }
        const tag = (e.target && e.target.tagName) ? e.target.tagName.toUpperCase() : '';
        if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;

        if (e.code === 'Space' && !e.repeat && !sessionFinished && deck.length > 0) {
          e.preventDefault();
          toggleFlipSmooth();
          return;
        }

        if (isFlipped && !e.repeat && !sessionFinished && deck.length > 0) {
          if (e.key === '1') {
            e.preventDefault();
            handleRate('again');
          } else if (e.key === '2') {
            e.preventDefault();
            handleRate('hard');
          } else if (e.key === '3') {
            e.preventDefault();
            handleRate('good');
          } else if (e.key === '4') {
            e.preventDefault();
            handleRate('easy');
          }
        }
      };
      global.document.addEventListener('keydown', activeKeyHandler);
    }

    function buildSrsBadgeHtml(itemId) {
      const rec = storage.getSrsItem(itemId);
      if (!rec) {
        return `<span class="srs-pill srs-pill--new">SRS // NOVO</span>`;
      }
      const now = Date.now();
      const isDue = (Number(rec.nextReview) || 0) <= now;
      const intVal = Number(rec.interval) || 0;
      const easeVal = (Number(rec.ease) || 2.5).toFixed(2);
      if (isDue) {
        return `<span class="srs-pill srs-pill--due">SRS // DOSPJELO · R${rec.reps || 0}</span>`;
      }
      return `<span class="srs-pill">SRS // INT ${intVal}D · E${easeVal}</span>`;
    }

    function draw() {
      const tByLvl = getTelemetryByLevel();
      const lvlSummaryHtml = enabledLevelIds.map((lv) => {
        const pct = tByLvl[lv] ? tByLvl[lv].overallPercent : 0;
        return `${escapeHtml(lv)}_LVL: <strong style="color: var(--signal-orange);">${pct}%</strong>`;
      }).join(' &nbsp;|&nbsp; ');
      const lvlSummaryPlain = enabledLevelIds.map((lv) => `${lv}_LVL: ${tByLvl[lv] ? tByLvl[lv].overallPercent : 0}%`).join(' | ');

      const visibleMods = allModules.filter(
        (m) => config.levelFilter === 'all' || m.levelId === config.levelFilter
      );
      const validModIds = new Set(visibleMods.map((m) => m.mod.id));
      if (config.moduleFilter !== 'all' && config.moduleFilter !== '__vocab_packs__' && !validModIds.has(config.moduleFilter)) {
        config.moduleFilter = 'all';
      }

      const scopeCounts = computeScopeCounts();
      const globalSrs = storage.getSrsStatsForCourses(coursesByLevel, Date.now(), vocabPacks);
      const vpInScopeCount = allEntries.filter(
        (e) => e.isVocabPack && (config.levelFilter === 'all' || e.levelId === config.levelFilter)
      ).length;

      const moduleOptionsHtml = `<option value="all">SVI MODULI I PAKETI (${config.levelFilter === 'all' ? enabledLevelIds.join('+') : config.levelFilter})</option>` +
        (vpInScopeCount > 0
          ? `<option value="__vocab_packs__" ${config.moduleFilter === '__vocab_packs__' ? 'selected' : ''}>★ VOCAB_PACKS (${vpInScopeCount} RIJEČI · ${config.levelFilter === 'all' ? enabledLevelIds.join('+') : config.levelFilter})</option>`
          : '') +
        visibleMods.map((m) => `
          <option value="${escapeHtml(m.mod.id)}" ${m.mod.id === config.moduleFilter ? 'selected' : ''}>
            [${escapeHtml(m.levelId)}] ${escapeHtml(m.mod.code)} — ${escapeHtml(m.mod.title)}
          </option>
        `).join('');

      let stageHtml = '';

      if (deck.length === 0) {
        const isDueEmpty = config.deckSource === 'srs_due';
        const isNewEmpty = config.deckSource === 'new';
        const nextDueLabel = scopeCounts.nextDueAt ? formatNextDueHr(scopeCounts.nextDueAt) : null;

        stageHtml = `
          <div class="sub-panel" style="text-align: center; padding: 30px 18px;">
            <div class="mono" style="font-size: 0.86rem; font-weight: 700; margin-bottom: 8px; color: ${isDueEmpty ? 'var(--signal-orange)' : 'var(--text-primary)'};">
              ${isDueEmpty
                ? 'SRS_QUEUE // NEMA DOSPJELIH KARTICA'
                : (isNewEmpty ? 'SRS_NEW // SVE KARTICE SU VEĆ U SRS SUSTAVU' : 'ŠPIL JE PRAZAN // NEMA KARTICA')}
            </div>
            <p style="font-size: 0.86rem; color: var(--text-secondary); margin: 0 0 16px;">
              ${isDueEmpty
                ? (nextDueLabel
                  ? `Odlično! Sve dospjele kartice u ovom odabiru su ponovljene. Sljedeće ponavljanje za: <strong>${escapeHtml(nextDueLabel)}</strong>.`
                  : 'Još nemaš kartica zakazanih za ponavljanje. Pokreni „NOVE” ili „SVE” kartice i ocijeni ih kako bi ih SRS rasporedio.')
                : (isNewEmpty
                  ? 'Svaki pojam u ovom odabiru već ima aktivan SRS raspored.'
                  : 'Odaberi drugu razinu ili modul iznad.')}
            </p>
            <div style="display: flex; justify-content: center; gap: 8px; flex-wrap: wrap;">
              ${scopeCounts.fresh > 0 && !isNewEmpty ? `
                <button type="button" class="hw-key hw-key--accent" data-fc-source-jump="new">
                  UČI NOVE KARTICE (${scopeCounts.fresh}) →
                </button>
              ` : ''}
              <button type="button" class="hw-key" data-fc-source-jump="all">
                PRIKAŽI SVE KARTICE (${scopeCounts.total})
              </button>
            </div>
          </div>
        `;
      } else if (sessionFinished) {
        const rememberedTotal = sessionStats.good + sessionStats.easy;
        const retryTotal = sessionStats.again + sessionStats.hard;

        stageHtml = `
          <div class="flashcard-console">
            <div class="lcd-bezel" style="padding: 24px 18px; text-align: center; margin-bottom: 16px;">
              <div class="lcd-caption" style="justify-content: center;">
                <span>SRS_SESSION_COMPLETE // SAŽETAK PONAVLJANJA</span>
              </div>
              <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin: 14px 0 12px;">
                <div>
                  <div style="font-size: 0.66rem; color: var(--lcd-dim);">DOBRO / LAKO</div>
                  <div style="font-size: 1.95rem; font-weight: 700; color: var(--signal-orange);">${String(rememberedTotal).padStart(2, '0')}</div>
                </div>
                <div>
                  <div style="font-size: 0.66rem; color: var(--lcd-dim);">OPET / TEŠKO</div>
                  <div style="font-size: 1.95rem; font-weight: 700; color: #E8E8E3;">${String(retryTotal).padStart(2, '0')}</div>
                </div>
                <div>
                  <div style="font-size: 0.66rem; color: var(--lcd-dim);">PREOSTALO SRS_DUE</div>
                  <div style="font-size: 1.95rem; font-weight: 700; color: ${globalSrs.dueCount > 0 ? 'var(--signal-orange)' : '#5EE37D'};">${String(globalSrs.dueCount).padStart(2, '0')}</div>
                </div>
              </div>
              <div style="font-size: 0.72rem; color: var(--lcd-dim); border-top: 1px solid #2A2A28; padding-top: 10px;">
                NAPREDAK → ${escapeHtml(lvlSummaryPlain)}
              </div>
            </div>

            <div style="display: flex; justify-content: center; gap: 10px; flex-wrap: wrap;">
              <button type="button" class="hw-key" data-action="fc-back">
                ${Icons.arrowLeft} <span>POČETNA</span>
              </button>
              <button type="button" class="hw-key hw-key--accent" data-action="fc-new-deck">
                NOVI ŠPIL →
              </button>
            </div>
          </div>
        `;
      } else {
        const card = deck[currentIdx];
        const it = card.item;
        const termText = getTermText(it);
        const subMeta = getSubMetaText(it);
        const padCur = String(currentIdx + 1).padStart(2, '0');
        const padTot = String(deck.length).padStart(2, '0');
        const bucket = storage.getLevelBucket(getProgress(), card.levelId);
        const isCurrentlyMastered = Boolean(bucket.masteredItems[it.id]);
        const remainingCount = deck.length - 1 - currentIdx;
        const intervals = storage.previewSrsIntervals(it.id);
        const srsBadgeHtml = buildSrsBadgeHtml(it.id);

        const frontCenterHtml = config.mode === 'audio'
          ? `
            <div class="lcd-bezel" style="width: 100%; max-width: 390px; padding: 18px;">
              <div class="lcd-caption" style="justify-content: center;">
                <span>AUDIO → HR // SLUŠNI MOD</span>
              </div>
              <div style="font-size: 0.88rem; color: #E8E8E3; margin: 8px 0 14px;">
                Poslušaj izgovor i prisjeti se zapisa i prijevoda.
              </div>
              <div class="audio-pair" style="justify-content: center;">
                <button type="button" class="hw-key hw-key--sm hw-key--accent" data-fc-audio="word-10">
                  <span class="hw-led is-audio-led"></span>
                  ${Icons.speaker} <span>PLAY 1.0x</span>
                </button>
                <button type="button" class="hw-key hw-key--sm" data-fc-audio="word-07" style="background:#2A2A28; color:#E8E8E3; border-color:#555;">
                  <span class="hw-led is-audio-led"></span>
                  ${Icons.speaker} <span>0.7x</span>
                </button>
              </div>
            </div>
          `
          : `
            <div class="flashcard-big-ko" lang="${escapeHtml(langId)}" style="${langId === 'de' ? 'font-family: var(--font-sans); font-size: 1.95rem;' : ''}">
              ${formatTermHtml(termText, langId, settings.highlightGermanArticles)}
            </div>
            ${usesRom
              ? (settings.showRomanization
                ? `<div class="mono rom-tag" style="font-size: 0.9rem;">${escapeHtml(subMeta)}</div>`
                : `<div class="mono rom-masked" style="font-size: 0.74rem;">[ROMANIZACIJA_OFF]</div>`)
              : `<div class="mono rom-tag" style="font-size: 0.82rem;">${formatTermHtml(subMeta, langId, settings.highlightGermanArticles)}</div>`
            }
            <div class="audio-pair" style="margin-top: 18px;">
              <button type="button" class="hw-key hw-key--sm" data-fc-audio="word-10">
                <span class="hw-led is-audio-led"></span>
                ${Icons.speaker} <span>1.0x</span>
              </button>
              <button type="button" class="hw-key hw-key--sm" data-fc-audio="word-07">
                <span class="hw-led is-audio-led"></span>
                ${Icons.speaker} <span>0.7x</span>
              </button>
            </div>
          `;

        const examplesList = getItemExamples(it);
        const examplesHtml = examplesList.map((ex, exIdx) => `
          <div class="example-well" style="width: 100%; max-width: 470px; text-align: left; margin-bottom: 6px;">
            <div>
              ${examplesList.length > 1 ? `<span class="mono" style="font-size: 0.6rem; color: var(--signal-orange); font-weight: 700; display: block;">EX_0${exIdx + 1}</span>` : ''}
              <div class="example-ko" lang="${escapeHtml(langId)}" style="${langId === 'de' ? 'font-family: var(--font-sans);' : ''}">
                ${formatTermHtml(ex.text, langId, settings.highlightGermanArticles)}
              </div>
              <div class="example-hr">${escapeHtml(ex.hr)}</div>
            </div>
            <div class="audio-pair">
              <button type="button" class="hw-key hw-key--sm" data-fc-ex-key="${escapeHtml(ex.audioKey)}" data-fc-ex-text="${escapeHtml(ex.text)}" data-fc-ex-rate="1" title="Poslušaj primjer (1.0x)">
                <span class="hw-led is-audio-led"></span>
                ${Icons.speaker}
              </button>
              <button type="button" class="hw-key hw-key--sm" data-fc-ex-key="${escapeHtml(ex.audioKey)}" data-fc-ex-text="${escapeHtml(ex.text)}" data-fc-ex-rate="0.7" title="Usporeni primjer (0.7x)">
                <span class="hw-led is-audio-led"></span>
                <span>0.7x</span>
              </button>
            </div>
          </div>
        `).join('');

        const backCenterHtml = `
          <div class="ko-script" lang="${escapeHtml(langId)}" style="font-size: ${langId === 'de' ? '1.35rem; font-family: var(--font-sans);' : '1.55rem;'} font-weight: 700; margin-bottom: 4px;">
            ${formatTermHtml(termText, langId, settings.highlightGermanArticles)}
          </div>
          <div style="font-size: 1.32rem; font-weight: 700; margin-bottom: 4px;">${escapeHtml(it.translationHr)}</div>
          <div class="mono" style="font-size: 0.74rem; color: var(--text-secondary); margin-bottom: 10px;">
            ${escapeHtml(subMeta)} · HR: ${escapeHtml(it.pronunciationHr)}
          </div>

          ${examplesHtml}

          ${it.note ? `<p class="vocab-note-text" style="max-width: 470px;">${escapeHtml(it.note)}</p>` : ''}
        `;

        stageHtml = `
          <div class="flashcard-console">
            <div class="tech-strip" style="margin-bottom: 12px;">
              <span class="tech-code">CARD: ${padCur} / ${padTot}</span>
              <span>
                DOBRO/LAKO: <strong style="color: var(--signal-orange);">${sessionStats.good + sessionStats.easy}</strong>
                &nbsp;|&nbsp; OPET/TEŠKO: <strong>${sessionStats.again + sessionStats.hard}</strong>
              </span>
            </div>

            <div class="fc-deck-stack">
              ${remainingCount >= 2 ? `<div class="fc-stack-layer fc-stack-layer--2" aria-hidden="true"></div>` : ''}
              ${remainingCount >= 1 ? `<div class="fc-stack-layer fc-stack-layer--1" aria-hidden="true"></div>` : ''}

              <div class="fc-scene">
                <div
                  id="fc-card-3d"
                  class="fc-card-3d ${isFlipped ? 'is-flipped' : ''}"
                  role="button"
                  tabindex="0"
                  aria-pressed="${isFlipped}"
                  aria-label="Fizička kartica za ponavljanje. Klikni ili pritisni Space za okretanje."
                >
                  <!-- PREDNJA STRANA -->
                  <div class="fc-face fc-face--front">
                    <div class="fc-face-top">
                      <span class="fc-side-tag">SIDE_A // ${escapeHtml(shortCode)}</span>
                      <span style="display:inline-flex; align-items:center; gap:7px; flex-wrap:wrap; justify-content:flex-end;">
                        ${srsBadgeHtml}
                        <span class="module-code-tag">${escapeHtml(card.levelId)} // ${escapeHtml(card.moduleCode)}</span>
                        <span class="hw-led ${isCurrentlyMastered ? 'is-on' : ''}" title="${isCurrentlyMastered ? 'Savladano' : 'U učenju'}"></span>
                      </span>
                    </div>

                    <div class="fc-face-center">
                      ${frontCenterHtml}
                    </div>

                    <div class="fc-face-footer">
                      ↻ KLIKNI ZA OKRETANJE &nbsp;·&nbsp; [SPACE]
                    </div>
                  </div>

                  <!-- STRAŽNJA STRANA (SIDE_B // HR) -->
                  <div class="fc-face fc-face--back">
                    <div class="fc-face-top">
                      <span class="fc-side-tag">SIDE_B // HR</span>
                      <span style="display:inline-flex; align-items:center; gap:7px; flex-wrap:wrap; justify-content:flex-end;">
                        ${srsBadgeHtml}
                        <span class="module-code-tag" style="background: var(--signal-orange); color:#fff;">
                          ${escapeHtml(card.levelId)} // ${escapeHtml(card.moduleCode)}
                        </span>
                      </span>
                    </div>

                    <div class="fc-face-center">
                      ${backCenterHtml}
                    </div>

                    <div class="fc-face-footer">
                      ↻ VRATI NA PREDNJU STRANU &nbsp;·&nbsp; SRS OCJENA: [1] [2] [3] [4]
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div id="fc-rating-bar" class="fc-rating-bar fc-rating-bar--srs" role="group" aria-label="SRS ocjena poznavanja pojma" style="display: ${isFlipped ? 'grid' : 'none'};">
              <button type="button" class="hw-key fc-rate-again" data-fc-rate="again">
                <span class="srs-rate-head"><span class="hw-led is-on"></span> [1] OPET</span>
                <span class="srs-rate-int">${escapeHtml(intervals.again)}</span>
              </button>
              <button type="button" class="hw-key fc-rate-hard" data-fc-rate="hard">
                <span class="srs-rate-head">[2] TEŠKO</span>
                <span class="srs-rate-int">${escapeHtml(intervals.hard)}</span>
              </button>
              <button type="button" class="hw-key fc-rate-good" data-fc-rate="good">
                <span class="srs-rate-head">[3] DOBRO</span>
                <span class="srs-rate-int">${escapeHtml(intervals.good)}</span>
              </button>
              <button type="button" class="hw-key hw-key--dark fc-rate-easy" data-fc-rate="easy">
                <span class="srs-rate-head">${Icons.check} [4] LAKO</span>
                <span class="srs-rate-int">${escapeHtml(intervals.easy)}</span>
              </button>
            </div>

            <div id="fc-flip-cta" style="display: ${isFlipped ? 'none' : 'flex'}; justify-content: center; margin-top: 14px;">
              <button type="button" class="hw-key hw-key--accent" data-action="fc-flip-btn" style="min-width: 220px;">
                ↻ OKRENI KARTICU [SPACE]
              </button>
            </div>
          </div>
        `;
      }

      container.innerHTML = `
        <div class="lesson-nav-bar">
          <button type="button" class="hw-key" data-action="fc-back">
            ${Icons.arrowLeft}
            <span>POČETNA</span>
          </button>

          <div class="mono" style="font-size: 0.74rem; color: var(--text-secondary);">
            ${lvlSummaryHtml}
          </div>
        </div>

        <section class="hw-chassis" style="padding: 18px;">
          ${renderScrews()}
          <div class="tech-strip" style="margin-bottom: 12px;">
            <span class="tech-code">
              <span class="hw-led is-on"></span>
              SRS_FLASHCARDS // ${escapeHtml((languageConfig && languageConfig.nameHr || 'Korejski').toUpperCase())}
            </span>
            <button type="button" class="hw-key hw-key--sm" data-action="fc-new-deck">
              PROMIJEŠAJ / NOVI ŠPIL
            </button>
          </div>

          <div class="fc-setup-grid">
            <div class="mode-key-group" role="group" aria-label="Filter razine špila">
              ${enabledLevelIds.map((lv) => `
                <button type="button" class="hw-key hw-key--sm ${config.levelFilter === lv ? 'hw-key--accent' : ''}" data-fc-lvl="${escapeHtml(lv)}">[ ${escapeHtml(lv)} ]</button>
              `).join('')}
              ${enabledLevelIds.length > 1 ? `
                <button type="button" class="hw-key hw-key--sm ${config.levelFilter === 'all' ? 'hw-key--accent' : ''}" data-fc-lvl="all">[ SVE ]</button>
              ` : ''}
            </div>

            <select id="fc-module-select" class="hw-select" aria-label="Filter modula">
              ${moduleOptionsHtml}
            </select>

            <div class="srs-source-strip" role="group" aria-label="SRS filter kartica">
              <button type="button" class="hw-key hw-key--sm ${config.deckSource === 'srs_due' ? 'hw-key--accent' : ''}" data-fc-source="srs_due">
                <span class="hw-led ${scopeCounts.due > 0 ? 'is-on' : ''}"></span>
                <span>SRS_DUE (${scopeCounts.due})</span>
              </button>
              <button type="button" class="hw-key hw-key--sm ${config.deckSource === 'new' ? 'hw-key--accent' : ''}" data-fc-source="new">
                <span>NOVE (${scopeCounts.fresh})</span>
              </button>
              <button type="button" class="hw-key hw-key--sm ${config.deckSource === 'all' ? 'hw-key--accent' : ''}" data-fc-source="all">
                <span>SVE (${scopeCounts.total})</span>
              </button>
              ${renderHardwareToggle({
                idAttr: 'fc-audio-mode',
                label: config.mode === 'audio' ? 'AUDIO → HR' : `${shortCode} → HR`,
                checked: config.mode === 'audio'
              })}
            </div>
          </div>
        </section>

        <section class="hw-chassis">
          ${renderScrews()}
          ${stageHtml}
        </section>
      `;

      container.querySelectorAll('[data-action="fc-back"]').forEach((btn) => {
        btn.addEventListener('click', () => {
          clearGlobalSpaceListener();
          onStopAudio();
          onBackToDashboard();
        });
      });

      container.querySelectorAll('[data-action="fc-new-deck"]').forEach((btn) => {
        btn.addEventListener('click', () => {
          playSfx('click');
          onStopAudio();
          buildDeck();
          draw();
          autoPlayIfNeeded();
        });
      });

      container.querySelectorAll('[data-fc-source], [data-fc-source-jump]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const nextSrc = btn.getAttribute('data-fc-source') || btn.getAttribute('data-fc-source-jump');
          if (!nextSrc) return;
          playSfx('click');
          config.deckSource = nextSrc;
          onStopAudio();
          buildDeck();
          draw();
          autoPlayIfNeeded();
        });
      });

      container.querySelectorAll('[data-fc-lvl]').forEach((btn) => {
        btn.addEventListener('click', () => {
          playSfx('click');
          config.levelFilter = btn.getAttribute('data-fc-lvl');
          config.moduleFilter = 'all';
          onStopAudio();
          buildDeck();
          draw();
          autoPlayIfNeeded();
        });
      });

      const modSel = container.querySelector('#fc-module-select');
      if (modSel) {
        modSel.addEventListener('change', () => {
          config.moduleFilter = modSel.value;
          onStopAudio();
          buildDeck();
          draw();
          autoPlayIfNeeded();
        });
      }

      const modeToggle = container.querySelector('[data-toggle-id="fc-audio-mode"]');
      if (modeToggle) {
        modeToggle.addEventListener('click', () => {
          playSfx('click');
          config.mode = config.mode === 'audio' ? 'hangul' : 'audio';
          isFlipped = false;
          onStopAudio();
          draw();
          autoPlayIfNeeded();
        });
      }

      const card3d = container.querySelector('#fc-card-3d');
      if (card3d) {
        card3d.addEventListener('click', () => {
          toggleFlipSmooth();
        });
      }

      const flipBtn = container.querySelector('[data-action="fc-flip-btn"]');
      if (flipBtn) {
        flipBtn.addEventListener('click', () => {
          toggleFlipSmooth();
        });
      }

      const currentCard = deck[currentIdx];
      if (currentCard) {
        container.querySelectorAll('[data-fc-audio]').forEach((btn) => {
          btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const kind = btn.getAttribute('data-fc-audio');
            if (kind === 'word-10' || kind === 'word-07') {
              onPlayAudio({
                audioKey: `${currentCard.item.id}_word`,
                fallbackText: getTermText(currentCard.item),
                rate: kind === 'word-07' ? 0.7 : 1.0,
                buttonEl: btn
              });
            } else if (kind === 'ex-10' || kind === 'ex-07') {
              onPlayAudio({
                audioKey: `${currentCard.item.id}_example`,
                fallbackText: getExampleText(currentCard.item),
                rate: kind === 'ex-07' ? 0.7 : 1.0,
                buttonEl: btn
              });
            }
          });
        });
        container.querySelectorAll('[data-fc-ex-key]').forEach((btn) => {
          btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            onPlayAudio({
              audioKey: btn.getAttribute('data-fc-ex-key'),
              fallbackText: btn.getAttribute('data-fc-ex-text') || '',
              rate: Number(btn.getAttribute('data-fc-ex-rate')) || 1.0,
              buttonEl: btn
            });
          });
        });
      }

      container.querySelectorAll('[data-fc-rate]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          handleRate(btn.getAttribute('data-fc-rate'));
        });
      });
    }

    buildDeck();
    bindSpaceKey();
    draw();
    autoPlayIfNeeded();
  }

  global.KorakComponents = global.KorakComponents || {};
  global.KorakComponents.renderFlashcardsDeckView = renderFlashcardsDeckView;
})(window);
