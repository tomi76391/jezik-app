/**
 * Sekcija Postavki (POSTAVKE — 5. tab glavne navigacije) + kompatibilnost s modalom:
 * - TAMNA TEMA ON/OFF
 * - ROMANIZACIJA ON/OFF (Korejski) ili ČLANOVI U BOJI ON/OFF (Njemački)
 * - AUTO-AUDIO ON/OFF
 * - BACKUP: Izvoz i uvoz napretka u JSON datoteku (localStorage)
 * - RST // RESET napretka za aktivni jezik (uz dvostupanjsku potvrdu)
 */
(function (global) {
  'use strict';

  const { escapeHtml, renderScrews, renderHardwareToggle, Icons } = global.KorakUtils;

  function renderSettingsContent(container, props, isModal) {
    const {
      languageConfig,
      settings,
      onUpdateSettings,
      onResetProgress,
      onExportBackup,
      onImportBackup,
      onClose
    } = props;

    const usesRom = !languageConfig || languageConfig.usesRomanization;
    const langName = (languageConfig && languageConfig.nameHr) || 'Korejski';
    let confirmReset = false;

    function draw() {
      const innerHtml = `
        <div class="${isModal ? 'modal-chassis' : 'hw-chassis'}" ${isModal ? 'role="dialog" aria-modal="true" aria-labelledby="cfg-modal-title"' : 'aria-label="Postavke aplikacije"'}>
          ${renderScrews()}

          <div class="tech-strip">
            <span id="cfg-modal-title" class="tech-code">
              <span class="hw-led is-on"></span>
              SYS_CFG // POSTAVKE (${escapeHtml(langName.toUpperCase())})
            </span>
            ${isModal ? `
              <button type="button" class="hw-key hw-key--sm" data-action="close-cfg" aria-label="Zatvori postavke">
                ${Icons.close}
                <span>ZATVORI</span>
              </button>
            ` : `<span class="mono">LOKALNA POHRANA // PWA READY</span>`}
          </div>

          <div class="setting-row">
            <div>
              <span class="setting-title">TAMNA TEMA (MAT CRNI HARDVER)</span>
              <div class="setting-sub">Prebacuje kućište u anodizirani tamni aluminij (#161616).</div>
            </div>
            ${renderHardwareToggle({
              idAttr: 'cfg-dark-theme',
              label: 'TAMNA TEMA',
              checked: settings.theme === 'dark'
            })}
          </div>

          ${usesRom ? `
            <div class="setting-row">
              <div>
                <span class="setting-title">PRIKAZ ROMANIZACIJE</span>
                <div class="setting-sub">Isključi latinični zapis za izravno čitanje Hangula.</div>
              </div>
              ${renderHardwareToggle({
                idAttr: 'cfg-lang-helper',
                label: 'ROMANIZACIJA',
                checked: settings.showRomanization
              })}
            </div>
          ` : `
            <div class="setting-row">
              <div>
                <span class="setting-title">ČLANOVI U BOJI (DER / DIE / DAS)</span>
                <div class="setting-sub">Suptilno bojanje roda: <span class="art-m">der [M]</span> · <span class="art-f">die [F]</span> · <span class="art-n">das [N]</span>.</div>
              </div>
              ${renderHardwareToggle({
                idAttr: 'cfg-lang-helper',
                label: 'ČLANOVI',
                checked: settings.highlightGermanArticles
              })}
            </div>
          `}

          <div class="setting-row">
            <div>
              <span class="setting-title">AUTO-AUDIO IZGOVOR</span>
              <div class="setting-sub">Automatski reproduciraj lokalni MP3 izgovor na karticama i u slušnim zadacima.</div>
            </div>
            ${renderHardwareToggle({
              idAttr: 'cfg-auto-audio',
              label: 'AUTO-AUDIO',
              checked: settings.autoAudio
            })}
          </div>

          <div class="setting-row">
            <div>
              <span class="setting-title">BACKUP NAPRETKA (JSON IZVOZ / UVOZ)</span>
              <div class="setting-sub">Spremi sigurnosnu kopiju napretka za sve jezike ili je učitaj na drugom uređaju.</div>
            </div>
            <div style="display: flex; gap: 6px; flex-wrap: wrap;">
              <button type="button" class="hw-key hw-key--sm" data-action="export-backup">
                <span>IZVEZI JSON</span>
              </button>
              <label class="hw-key hw-key--sm" style="cursor: pointer;">
                <span>UVEZI JSON</span>
                <input type="file" accept="application/json,.json" data-action="import-backup" style="display: none;" />
              </label>
            </div>
          </div>

          <div class="setting-row">
            <div>
              <span class="setting-title">MEMORIJA JEZIKA (${escapeHtml(langName.toUpperCase())})</span>
              <div class="setting-sub">Briše napredak, kvizove i niz dana samo za ${escapeHtml(langName.toLowerCase())}.</div>
            </div>
            ${!confirmReset ? `
              <button type="button" class="hw-key" data-action="ask-rst" style="border-color: var(--status-err); color: var(--status-err);">
                <span>RST // RESET</span>
              </button>
            ` : `
              <div style="display: flex; gap: 6px; flex-wrap: wrap;">
                <button type="button" class="hw-key hw-key--accent" data-action="confirm-rst">
                  <span>POTVRDI RST</span>
                </button>
                <button type="button" class="hw-key hw-key--sm" data-action="cancel-rst">
                  <span>ODUSTANI</span>
                </button>
              </div>
            `}
          </div>
        </div>
      `;

      container.innerHTML = isModal
        ? `<div class="modal-backdrop" data-action="backdrop-close">${innerHtml}</div>`
        : innerHtml;

      if (isModal) {
        const backdrop = container.querySelector('[data-action="backdrop-close"]');
        if (backdrop && onClose) {
          backdrop.addEventListener('click', (e) => {
            if (e.target === backdrop) onClose();
          });
        }
        const closeBtn = container.querySelector('[data-action="close-cfg"]');
        if (closeBtn && onClose) closeBtn.addEventListener('click', onClose);
      }

      const themeSwitch = container.querySelector('[data-toggle-id="cfg-dark-theme"]');
      if (themeSwitch) {
        themeSwitch.addEventListener('click', () => {
          onUpdateSettings({ theme: settings.theme === 'dark' ? 'light' : 'dark' });
        });
      }

      const helperSwitch = container.querySelector('[data-toggle-id="cfg-lang-helper"]');
      if (helperSwitch) {
        helperSwitch.addEventListener('click', () => {
          if (usesRom) {
            onUpdateSettings({ showRomanization: !settings.showRomanization });
          } else {
            onUpdateSettings({ highlightGermanArticles: !settings.highlightGermanArticles });
          }
        });
      }

      const autoSwitch = container.querySelector('[data-toggle-id="cfg-auto-audio"]');
      if (autoSwitch) {
        autoSwitch.addEventListener('click', () => {
          onUpdateSettings({ autoAudio: !settings.autoAudio });
        });
      }

      const exportBtn = container.querySelector('[data-action="export-backup"]');
      if (exportBtn && onExportBackup) {
        exportBtn.addEventListener('click', onExportBackup);
      }

      const importInput = container.querySelector('[data-action="import-backup"]');
      if (importInput && onImportBackup) {
        importInput.addEventListener('change', (e) => {
          const file = e.target.files && e.target.files[0];
          if (!file) return;
          const reader = new FileReader();
          reader.onload = () => {
            onImportBackup(String(reader.result || ''));
          };
          reader.readAsText(file, 'utf-8');
        });
      }

      const askRst = container.querySelector('[data-action="ask-rst"]');
      if (askRst) {
        askRst.addEventListener('click', () => {
          confirmReset = true;
          draw();
        });
      }

      const cancelRst = container.querySelector('[data-action="cancel-rst"]');
      if (cancelRst) {
        cancelRst.addEventListener('click', () => {
          confirmReset = false;
          draw();
        });
      }

      const confirmRst = container.querySelector('[data-action="confirm-rst"]');
      if (confirmRst) {
        confirmRst.addEventListener('click', () => {
          onResetProgress();
          confirmReset = false;
          if (isModal && onClose) onClose();
          else draw();
        });
      }
    }

    draw();
  }

  function renderSettingsView(container, props) {
    renderSettingsContent(container, props, false);
  }

  function renderSettingsModal(container, props) {
    if (!props.isOpen) {
      container.innerHTML = '';
      return;
    }
    renderSettingsContent(container, props, true);
  }

  global.KorakComponents = global.KorakComponents || {};
  global.KorakComponents.renderSettingsView = renderSettingsView;
  global.KorakComponents.renderSettingsModal = renderSettingsModal;
})(window);
