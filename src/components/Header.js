/**
 * Pojednostavljena fiksna gornja statusna traka (Top Bar) + 5-tab glavna navigacija:
 * - Top Bar lijevo: monospace Breadcrumb lokacije (npr. DE // A2 // POČETNA)
 * - Top Bar desno: kompaktni preklopnik jezika [ KR ] [ DE ] i razine [ A1 ] [ A2 ]
 * - Glavna navigacija: 5 jasnih tabova na hrvatskom (POČETNA, KARTICE, RAZGOVORI, RJEČNIK, POSTAVKE)
 *   -> na desktopu ispod Top Bara, na mobitelu kao fiksna donja traka (Bottom Nav).
 */
(function (global) {
  'use strict';

  const { escapeHtml, Icons } = global.KorakUtils;

  const NAV_TABS = [
    { id: 'dashboard', label: 'POČETNA', icon: 'home' },
    { id: 'flashcards', label: 'KARTICE', icon: 'cards' },
    { id: 'dialogues', label: 'RAZGOVORI', icon: 'chat' },
    { id: 'lexicon', label: 'RJEČNIK', icon: 'book' },
    { id: 'settings', label: 'POSTAVKE', icon: 'sliders' }
  ];

  function resolveActiveTabId(activeView) {
    if (activeView === 'flashcards') return 'flashcards';
    if (activeView === 'dialogues') return 'dialogues';
    if (activeView === 'lexicon') return 'lexicon';
    if (activeView === 'settings') return 'settings';
    return 'dashboard';
  }

  function renderNavButtonsHtml(activeTabId, isMobile) {
    return NAV_TABS.map((tab) => {
      const isActive = tab.id === activeTabId;
      return `
        <button
          type="button"
          class="${isMobile ? 'bottom-nav-tab' : 'desktop-nav-tab'} ${isActive ? 'is-active' : ''}"
          data-nav-tab="${tab.id}"
          aria-current="${isActive ? 'page' : 'false'}"
        >
          <span class="nav-tab-led ${isActive ? 'is-on' : ''}"></span>
          <span class="nav-tab-icon">${Icons[tab.icon] || ''}</span>
          <span class="nav-tab-label">${tab.label}</span>
        </button>
      `;
    }).join('');
  }

  function renderHeader(container, props) {
    const {
      bottomNavContainer,
      languages,
      selectedLanguageId,
      selectedLevelId,
      activeView,
      breadcrumbLabel,
      refOpen,
      onSelectLanguage,
      onSelectLevel,
      onNavigateTab,
      onOpenRef
    } = props;

    const activeLang = languages.find((l) => l.id === selectedLanguageId) || languages[0];
    const activeTabId = resolveActiveTabId(activeView);
    const shortLang = (activeLang && activeLang.shortCode) || 'KR';
    const activeLvl = selectedLevelId || 'A1';
    const crumb = breadcrumbLabel || `${shortLang} // ${activeLvl} // POČETNA`;

    // Kompaktni preklopnik jezika: [ KR ] [ DE ]
    const enabledLangs = (languages || []).filter((l) => l.enabled);
    const langSwitchHtml = enabledLangs.map((lang) => {
      const isActive = lang.id === selectedLanguageId;
      return `
        <button
          type="button"
          class="compact-switch-btn ${isActive ? 'is-active' : ''}"
          data-lang-slot="${escapeHtml(lang.id)}"
          aria-pressed="${isActive}"
          title="${escapeHtml(lang.nameHr)} (${escapeHtml(lang.nativeName)})"
        >
          <span class="switch-pip ${isActive ? 'is-on' : ''}"></span>
          <span>${escapeHtml(lang.shortCode)}</span>
        </button>
      `;
    }).join('');

    // Kompaktni preklopnik razine: [ A1 ] [ A2 ] (+ [ B1 ] kad je otključan)
    const mainLevels = ((activeLang && activeLang.levels) || []).filter(
      (lv) => lv.id === 'A1' || lv.id === 'A2' || (lv.id === 'B1' && lv.enabled)
    );
    const levelSwitchHtml = mainLevels.map((lv) => {
      const isCurrent = lv.id === activeLvl && lv.enabled;
      return `
        <button
          type="button"
          class="compact-switch-btn ${isCurrent ? 'is-active' : ''}"
          data-level-slot="${escapeHtml(lv.id)}"
          ${lv.enabled ? '' : 'disabled title="Razina u pripremi"'}
          aria-pressed="${isCurrent}"
        >
          <span>${escapeHtml(lv.id)}</span>
        </button>
      `;
    }).join('');

    container.innerHTML = `
      <div class="topbar-row">
        <div class="topbar-inner">
          <button type="button" class="breadcrumb-unit" data-action="go-home" title="Povratak na Početnu">
            <span class="brand-led"></span>
            <span class="breadcrumb-code">${escapeHtml(crumb)}</span>
          </button>

          <div class="topbar-controls">
            <button
              type="button"
              class="hw-key hw-key--sm ${refOpen ? 'hw-key--accent' : ''}"
              data-action="open-ref"
              title="Gramatički šalabahter (REF)"
              aria-expanded="${Boolean(refOpen)}"
            >
              ${Icons.book}
              <span>REF</span>
            </button>

            <div class="compact-switch-group" role="group" aria-label="Odabir jezika">
              ${langSwitchHtml}
            </div>

            <div class="compact-switch-group" role="group" aria-label="Odabir razine">
              ${levelSwitchHtml}
            </div>
          </div>
        </div>
      </div>

      <nav class="desktop-nav-row" aria-label="Glavna navigacija">
        <div class="desktop-nav-inner">
          ${renderNavButtonsHtml(activeTabId, false)}
        </div>
      </nav>
    `;

    if (bottomNavContainer) {
      bottomNavContainer.innerHTML = renderNavButtonsHtml(activeTabId, true);
    }

    const bindNav = (rootEl) => {
      if (!rootEl) return;
      rootEl.querySelectorAll('[data-nav-tab]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const tabId = btn.getAttribute('data-nav-tab');
          if (tabId && onNavigateTab) onNavigateTab(tabId);
        });
      });
    };

    bindNav(container);
    bindNav(bottomNavContainer);

    const homeBtn = container.querySelector('[data-action="go-home"]');
    if (homeBtn && onNavigateTab) {
      homeBtn.addEventListener('click', () => onNavigateTab('dashboard'));
    }

    const refBtn = container.querySelector('[data-action="open-ref"]');
    if (refBtn && onOpenRef) {
      refBtn.addEventListener('click', onOpenRef);
    }

    container.querySelectorAll('[data-lang-slot]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-lang-slot');
        if (id && onSelectLanguage) onSelectLanguage(id);
      });
    });

    container.querySelectorAll('[data-level-slot]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const lvl = btn.getAttribute('data-level-slot');
        if (lvl && !btn.disabled && onSelectLevel) onSelectLevel(lvl);
      });
    });
  }

  global.KorakComponents = global.KorakComponents || {};
  global.KorakComponents.renderHeader = renderHeader;
})(window);
