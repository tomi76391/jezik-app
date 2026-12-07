/**
 * Rječnik / Banka riječi (LEXICON) s filterom za razinu (SVE / A1 / A2),
 * real-time pretragom, filterom statusa (SVE / SAVLADANO / ZA PONAVLJANJE) i dropdownom modula.
 */
(function (global) {
  'use strict';

  const { escapeHtml, renderScrews, getTermText, getSubMetaText, formatTermHtml, Icons } = global.KorakUtils;

  function normalizeSearch(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  function renderLexiconView(container, props) {
    const {
      languageConfig,
      coursesByLevel,
      vocabPacks = [],
      initialLevelFilter,
      settings,
      getProgress,
      getTelemetryByLevel,
      onToggleMastered,
      onPlayAudio,
      onBackToDashboard
    } = props;

    const langId = (languageConfig && languageConfig.id) || 'ko';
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

    const uiState = {
      query: '',
      levelFilter: enabledLevelIds.length > 1 ? (initialLevelFilter || 'all') : (enabledLevelIds[0] || 'A1'),
      sourceFilter: 'all',
      statusFilter: 'all',
      moduleFilter: 'all'
    };

    const levelFilterButtonsHtml = enabledLevelIds.length > 1
      ? `
        <div class="mode-key-group" role="group" aria-label="Filtriraj po razini">
          <button type="button" class="hw-key hw-key--sm" data-lex-level="all">RAZINA: SVE</button>
          ${enabledLevelIds.map((lv) => `<button type="button" class="hw-key hw-key--sm" data-lex-level="${escapeHtml(lv)}">${escapeHtml(lv)}</button>`).join('')}
        </div>
      `
      : `<span class="mono" style="font-size: 0.72rem; color: var(--signal-orange); font-weight: 700;">RAZINA: ${escapeHtml(enabledLevelIds[0] || 'A1')}</span>`;

    container.innerHTML = `
      <div class="lesson-nav-bar">
        <button type="button" class="hw-key" data-action="lex-back">
          ${Icons.arrowLeft}
          <span>NADZORNA PLOČA</span>
        </button>

        <div class="mono" id="lex-lvl-readout" style="font-size: 0.74rem; color: var(--text-secondary);"></div>
      </div>

      <section class="hw-chassis" aria-label="Rječnik i banka riječi">
        ${renderScrews()}

        <div class="tech-strip">
          <span class="tech-code">
            <span class="hw-led is-on"></span>
            LEXICON // ${escapeHtml((languageConfig && languageConfig.nameHr || 'Korejski').toUpperCase())} (${escapeHtml(enabledLevelIds.join(' + '))})
          </span>
          <span id="lex-entries-counter" class="mono" style="font-weight: 700; color: var(--text-primary);"></span>
        </div>

        <div class="lexicon-controls">
          <div class="lexicon-filter-row">
            ${levelFilterButtonsHtml}

            ${hasVocabPacks ? `
              <div class="mode-key-group" role="group" aria-label="Izvor riječi">
                <button type="button" class="hw-key hw-key--sm hw-key--accent" data-lex-source="all">SVE</button>
                <button type="button" class="hw-key hw-key--sm" data-lex-source="modules">MODULI</button>
                <button type="button" class="hw-key hw-key--sm" data-lex-source="vocab_packs">VOCAB_PACKS (${vocabPacks.length})</button>
              </div>
            ` : ''}

            <div class="mode-key-group" role="group" aria-label="Filtriraj po statusu učenja">
              <button type="button" class="hw-key hw-key--sm hw-key--accent" data-lex-filter="all">SVE</button>
              <button type="button" class="hw-key hw-key--sm" data-lex-filter="mastered">SAVLADANO</button>
              <button type="button" class="hw-key hw-key--sm" data-lex-filter="review">ZA PONAVLJANJE</button>
            </div>
          </div>

          <div class="lexicon-search-row">
            <div class="hw-search-well">
              <span class="mono" style="font-size: 0.72rem; color: var(--signal-orange); font-weight: 700;">&gt;_</span>
              <input
                type="text"
                id="lex-search-input"
                class="hw-search-input"
                placeholder="SEARCH_TERM... (${usesRom ? 'Hangul, romanizacija ili hrvatski' : 'Njemački, članovi ili hrvatski'})"
                autocomplete="off"
                spellcheck="false"
                aria-label="Pretraži rječnik"
              />
              <button type="button" id="lex-clear-btn" class="hw-key hw-key--sm" style="display: none;" aria-label="Očisti pretragu">
                ×
              </button>
            </div>

            <select id="lex-module-select" class="hw-select" aria-label="Filtriraj po modulu"></select>
          </div>
        </div>

        <div id="lex-list-slot" class="lexicon-table"></div>
      </section>
    `;

    const backBtn = container.querySelector('[data-action="lex-back"]');
    if (backBtn) backBtn.addEventListener('click', onBackToDashboard);

    const searchInput = container.querySelector('#lex-search-input');
    const clearBtn = container.querySelector('#lex-clear-btn');
    const moduleSelect = container.querySelector('#lex-module-select');
    const levelButtons = container.querySelectorAll('[data-lex-level]');
    const sourceButtons = container.querySelectorAll('[data-lex-source]');
    const filterButtons = container.querySelectorAll('[data-lex-filter]');
    const listSlot = container.querySelector('#lex-list-slot');
    const counterEl = container.querySelector('#lex-entries-counter');
    const lvlReadoutEl = container.querySelector('#lex-lvl-readout');

    function rebuildModuleDropdown() {
      const visibleMods = allModules.filter((m) => {
        if (uiState.levelFilter !== 'all' && m.levelId !== uiState.levelFilter) return false;
        if (uiState.sourceFilter === 'modules' && m.isVocabPack) return false;
        if (uiState.sourceFilter === 'vocab_packs' && !m.isVocabPack) return false;
        return true;
      });
      const validIds = new Set(visibleMods.map((m) => m.mod.id));
      if (uiState.moduleFilter !== 'all' && !validIds.has(uiState.moduleFilter)) {
        uiState.moduleFilter = 'all';
      }

      const allLabel = uiState.sourceFilter === 'vocab_packs'
        ? `SVE TEME VOCAB_PACKS (${uiState.levelFilter === 'all' ? enabledLevelIds.join('+') : uiState.levelFilter})`
        : `SVI MODULI I TEME (${uiState.levelFilter === 'all' ? enabledLevelIds.join('+') : uiState.levelFilter})`;

      moduleSelect.innerHTML = `<option value="all">${escapeHtml(allLabel)}</option>` +
        visibleMods.map((entry) => `
          <option value="${escapeHtml(entry.mod.id)}" ${entry.mod.id === uiState.moduleFilter ? 'selected' : ''}>
            [${escapeHtml(entry.levelId)}] ${escapeHtml(entry.mod.code)} — ${escapeHtml(entry.mod.title)}
          </option>
        `).join('');
    }

    function updateToggleButtons() {
      levelButtons.forEach((btn) => {
        btn.classList.toggle('hw-key--accent', btn.getAttribute('data-lex-level') === uiState.levelFilter);
      });
      sourceButtons.forEach((btn) => {
        btn.classList.toggle('hw-key--accent', btn.getAttribute('data-lex-source') === uiState.sourceFilter);
      });
      filterButtons.forEach((btn) => {
        btn.classList.toggle('hw-key--accent', btn.getAttribute('data-lex-filter') === uiState.statusFilter);
      });
    }

    function renderRows() {
      const progress = getProgress();
      const tByLvl = getTelemetryByLevel();
      const qNorm = normalizeSearch(uiState.query.trim());
      const qRaw = uiState.query.trim().toLowerCase();

      const levelTotalCount = allEntries.filter(
        (e) => uiState.levelFilter === 'all' || e.levelId === uiState.levelFilter
      ).length;

      const filtered = allEntries.filter((entry) => {
        if (uiState.levelFilter !== 'all' && entry.levelId !== uiState.levelFilter) return false;
        if (uiState.sourceFilter === 'modules' && entry.isVocabPack) return false;
        if (uiState.sourceFilter === 'vocab_packs' && !entry.isVocabPack) return false;
        if (uiState.moduleFilter !== 'all' && entry.moduleId !== uiState.moduleFilter) return false;

        const bucket = storage.getLevelBucket(progress, entry.levelId);
        const isMastered = Boolean(bucket.masteredItems[entry.item.id]);
        if (uiState.statusFilter === 'mastered' && !isMastered) return false;
        if (uiState.statusFilter === 'review' && isMastered) return false;

        if (qRaw) {
          const termRaw = getTermText(entry.item);
          const subRaw = getSubMetaText(entry.item);
          const termMatch = normalizeSearch(termRaw).includes(qNorm) || termRaw.toLowerCase().includes(qRaw);
          const subMatch = normalizeSearch(subRaw).includes(qNorm);
          const hrMatch = normalizeSearch(entry.item.translationHr).includes(qNorm);
          const pronMatch = normalizeSearch(entry.item.pronunciationHr).includes(qNorm);
          const modMatch = entry.moduleCode.toLowerCase().includes(qRaw);
          if (!termMatch && !subMatch && !hrMatch && !pronMatch && !modMatch) return false;
        }

        return true;
      });

      if (counterEl) {
        counterEl.textContent = `ENTRIES: ${String(filtered.length).padStart(2, '0')} / ${levelTotalCount}`;
      }
      if (lvlReadoutEl) {
        lvlReadoutEl.innerHTML = enabledLevelIds.map((lv) => {
          const pct = tByLvl[lv] ? tByLvl[lv].overallPercent : 0;
          return `${escapeHtml(lv)}_LVL: <strong style="color: var(--signal-orange);">${pct}%</strong>`;
        }).join(' &nbsp;|&nbsp; ');
      }

      if (!filtered.length) {
        listSlot.innerHTML = `
          <div class="sub-panel" style="text-align: center; padding: 26px 16px;">
            <div class="mono" style="font-size: 0.8rem; color: var(--text-secondary);">
              NEMA REZULTATA ZA ODABRANI FILTER ILI POJAM PRETRAGE.
            </div>
          </div>
        `;
        return;
      }

      listSlot.innerHTML = filtered.map((entry) => {
        const it = entry.item;
        const termText = getTermText(it);
        const subMeta = getSubMetaText(it);
        const bucket = storage.getLevelBucket(progress, entry.levelId);
        const isMastered = Boolean(bucket.masteredItems[it.id]);

        return `
          <div class="lexicon-row ${isMastered ? 'is-mastered' : ''}">
            <div style="display:flex; flex-direction:column; gap:3px; align-items:flex-start;">
              <span class="module-code-tag">${escapeHtml(entry.moduleCode)}</span>
              <span class="mono" style="font-size:0.62rem; color: var(--text-muted);">${escapeHtml(entry.levelId)}</span>
            </div>

            <div>
              <div class="lexicon-hangul" lang="${escapeHtml(langId)}" style="${langId === 'de' ? 'font-family: var(--font-sans); font-size: 1.08rem;' : ''}">
                ${formatTermHtml(termText, langId, settings.highlightGermanArticles)}
              </div>
              <div class="lexicon-rom">
                ${usesRom
                  ? (settings.showRomanization
                    ? `<span class="rom-tag">${escapeHtml(subMeta)}</span>`
                    : `<span class="rom-masked">[ROM_OFF]</span>`)
                  : `<span class="rom-tag">${formatTermHtml(subMeta, langId, settings.highlightGermanArticles)}</span>`
                }
              </div>
            </div>

            <div class="lexicon-col-hr">
              <div class="lexicon-hr">${escapeHtml(it.translationHr)}</div>
              <div class="lexicon-pron">HR: ${escapeHtml(it.pronunciationHr)}</div>
            </div>

            <div class="lexicon-col-audio audio-pair">
              <button
                type="button"
                class="hw-key hw-key--sm"
                data-lex-audio="${escapeHtml(it.id)}_word"
                data-lex-fallback="${escapeHtml(termText)}"
                data-lex-rate="1"
                title="Poslušaj (1.0x)"
              >
                <span class="hw-led is-audio-led"></span>
                ${Icons.speaker} <span>1.0x</span>
              </button>
              <button
                type="button"
                class="hw-key hw-key--sm"
                data-lex-audio="${escapeHtml(it.id)}_word"
                data-lex-fallback="${escapeHtml(termText)}"
                data-lex-rate="0.7"
                title="Usporeno (0.7x)"
              >
                <span class="hw-led is-audio-led"></span>
                <span>0.7x</span>
              </button>
            </div>

            <div class="lexicon-col-status">
              <button
                type="button"
                class="hw-key led-toggle-btn ${isMastered ? 'is-mastered' : ''}"
                data-lex-toggle-lvl="${escapeHtml(entry.levelId)}"
                data-lex-toggle-id="${escapeHtml(it.id)}"
                data-lex-next="${!isMastered}"
                title="${isMastered ? 'Savladano — klikni za vraćanje na ponavljanje' : 'Za ponavljanje — klikni za oznaku Savladano'}"
                aria-label="${isMastered ? 'Označi za ponavljanje' : 'Označi kao savladano'}"
                aria-pressed="${isMastered}"
              >
                <span class="hw-led ${isMastered ? 'is-on' : ''}"></span>
              </button>
            </div>
          </div>
        `;
      }).join('');

      listSlot.querySelectorAll('[data-lex-audio]').forEach((btn) => {
        btn.addEventListener('click', () => {
          onPlayAudio({
            audioKey: btn.getAttribute('data-lex-audio'),
            fallbackText: btn.getAttribute('data-lex-fallback'),
            rate: Number(btn.getAttribute('data-lex-rate')) || 1.0,
            buttonEl: btn
          });
        });
      });

      listSlot.querySelectorAll('[data-lex-toggle-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const lvl = btn.getAttribute('data-lex-toggle-lvl');
          const itemId = btn.getAttribute('data-lex-toggle-id');
          const nextMastered = btn.getAttribute('data-lex-next') === 'true';
          onToggleMastered(lvl, itemId, nextMastered);
          renderRows();
        });
      });
    }

    searchInput.addEventListener('input', () => {
      uiState.query = searchInput.value;
      clearBtn.style.display = uiState.query ? 'inline-flex' : 'none';
      renderRows();
    });

    clearBtn.addEventListener('click', () => {
      uiState.query = '';
      searchInput.value = '';
      clearBtn.style.display = 'none';
      searchInput.focus();
      renderRows();
    });

    moduleSelect.addEventListener('change', () => {
      uiState.moduleFilter = moduleSelect.value;
      renderRows();
    });

    levelButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        uiState.levelFilter = btn.getAttribute('data-lex-level');
        updateToggleButtons();
        rebuildModuleDropdown();
        renderRows();
      });
    });

    sourceButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        uiState.sourceFilter = btn.getAttribute('data-lex-source') || 'all';
        uiState.moduleFilter = 'all';
        updateToggleButtons();
        rebuildModuleDropdown();
        renderRows();
      });
    });

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        uiState.statusFilter = btn.getAttribute('data-lex-filter');
        updateToggleButtons();
        renderRows();
      });
    });

    updateToggleButtons();
    rebuildModuleDropdown();
    renderRows();
  }

  global.KorakComponents = global.KorakComponents || {};
  global.KorakComponents.renderLexiconView = renderLexiconView;
})(window);
