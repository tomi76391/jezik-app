/**
 * ERROR_VAULT // Trezor slabih točaka za oba jezika (DE i KR):
 * - Automatski prikuplja pogrešno odgovorene stavke iz INPUT_LAB, LEVEL_EXAM i SRS KARTICA.
 * - Dva načina rada:
 *   1) POPIS GREŠAKA: sortirano po broju grešaka, s audiom i 2-LED indikatorom čišćenja.
 *   2) VJEŽBAJ TREZOR: aktivno ponavljanje (tipkanje ili samoprocjena); 2 uzastopna točna
 *      odgovora (streak === 2) automatski uklanjaju stavku iz trezora!
 */
(function (global) {
  'use strict';

  const { escapeHtml, shuffleArray, renderScrews, playSfx, Icons } = global.KorakUtils;

  function normalizeCheck(str) {
    return String(str || '')
      .toLowerCase()
      .replace(/[.,?!;:"'„“()\[\]—–-]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function renderErrorVaultView(container, props) {
    const {
      languageConfig,
      onPlayAudio,
      onStopAudio,
      onBackToDashboard
    } = props;

    const langId = (languageConfig && languageConfig.id) || 'ko';
    const shortCode = (languageConfig && languageConfig.shortCode) || 'KR';
    const storage = global.KorakServices.storage;

    let viewMode = 'list'; // 'list' | 'practice'
    let levelFilter = 'all'; // 'all' | 'A1' | 'A2' | 'B1'
    let practiceQueue = [];
    let practiceIdx = 0;
    let revealed = false;
    let typedInput = '';
    let lastFeedback = null; // null | { isCorrect, cleared, userText }
    let confirmClearAll = false;

    function getFilteredItems() {
      const all = storage.getErrorVaultForLang(langId);
      return all.filter((it) => levelFilter === 'all' || it.level === levelFilter);
    }

    function startPractice() {
      const items = getFilteredItems();
      practiceQueue = shuffleArray(items);
      practiceIdx = 0;
      revealed = false;
      typedInput = '';
      lastFeedback = null;
      viewMode = 'practice';
      draw();
    }

    function submitPracticeOutcome(isCorrect, userText) {
      const item = practiceQueue[practiceIdx];
      if (!item || lastFeedback) return;

      const res = storage.recordVaultPracticeResult(item.id, isCorrect);
      playSfx(isCorrect ? 'easy' : 'again');
      revealed = true;
      lastFeedback = {
        isCorrect,
        cleared: res.cleared,
        userText: userText || ''
      };

      if (res.entry) {
        practiceQueue[practiceIdx] = res.entry;
      }

      draw();

      if (isCorrect && item.audio) {
        setTimeout(() => {
          if (!container.isConnected) return;
          const btn = container.querySelector('[data-ev-audio]');
          onPlayAudio({
            audioKey: item.audio,
            fallbackText: item.answer,
            rate: 1.0,
            buttonEl: btn
          });
        }, 70);
      }
    }

    function nextPracticeCard() {
      if (onStopAudio) onStopAudio();
      const remaining = getFilteredItems();
      if (!remaining.length) {
        viewMode = 'list';
        lastFeedback = null;
        draw();
        return;
      }
      practiceIdx += 1;
      if (practiceIdx >= practiceQueue.length) {
        practiceQueue = shuffleArray(remaining);
        practiceIdx = 0;
      } else {
        // Ako je prethodna obrisana ili promijenjena, sinkroniziraj s aktualnim stanjem
        const nextId = practiceQueue[practiceIdx] && practiceQueue[practiceIdx].id;
        const fresh = remaining.find((r) => r.id === nextId);
        if (!fresh) {
          practiceQueue = shuffleArray(remaining);
          practiceIdx = 0;
        } else {
          practiceQueue[practiceIdx] = fresh;
        }
      }
      revealed = false;
      typedInput = '';
      lastFeedback = null;
      draw();
    }

    function draw() {
      const allLangItems = storage.getErrorVaultForLang(langId);
      const items = getFilteredItems();

      let stageHtml = '';

      if (items.length === 0) {
        stageHtml = `
          <div class="lcd-bezel" style="padding: 28px 18px; text-align: center;">
            <div class="lcd-caption" style="justify-content: center;">
              <span>VAULT_CLEAR // TREZOR JE PRAZAN</span>
            </div>
            <div style="font-size: 1.25rem; font-weight: 700; color: #5EE37D; margin: 10px 0 6px;">
              0 SLABIH TOČAKA
            </div>
            <p style="font-size: 0.84rem; color: #BDBDB6; margin: 0;">
              Sve pogrešno odgovorene stavke iz INPUT_LAB, LEVEL_EXAM i SRS KARTICA automatski će se pojaviti ovdje za ciljano ponavljanje.
            </p>
          </div>
        `;
      } else if (viewMode === 'practice') {
        const current = practiceQueue[practiceIdx] || items[0];
        const padCur = String(Math.min(practiceIdx + 1, practiceQueue.length)).padStart(2, '0');
        const padTot = String(practiceQueue.length).padStart(2, '0');
        const st = Number(current.streak) || 0;

        stageHtml = `
          <div class="tech-strip" style="margin-bottom: 12px;">
            <span class="tech-code">DRILL // ${padCur} / ${padTot} · ${escapeHtml(current.level)} · ${escapeHtml(current.source)}</span>
            <span class="mono" style="font-size: 0.7rem;">
              ČIŠĆENJE:
              <span class="matrix-dot ${st >= 1 ? 'is-done' : ''}" style="display:inline-block; vertical-align:middle;"></span>
              <span class="matrix-dot ${st >= 2 ? 'is-done' : ''}" style="display:inline-block; vertical-align:middle;"></span>
              (${st}/2)
            </span>
          </div>

          <div class="sd-prompt-lcd">
            <div class="mono sd-prompt-tag">GREŠAKA: ×${current.mistakes || 1} · 2× TOČNO = UKLANJA IZ TREZORA</div>
            <div class="sd-prompt-hr">${escapeHtml(current.prompt)}</div>
            ${current.audio ? `
              <button type="button" class="hw-key hw-key--sm" data-ev-audio="${escapeHtml(current.audio)}" data-ev-text="${escapeHtml(current.answer)}" style="margin-top: 6px; background:#2A2A28; color:#E8E8E3; border-color:#555;">
                <span class="hw-led is-audio-led"></span>
                ${Icons.speaker} <span>POSLUŠAJ POMOĆ</span>
              </button>
            ` : ''}
          </div>

          ${!lastFeedback ? `
            <div class="sd-type-box">
              <input
                type="text"
                id="ev-type-input"
                class="sd-type-input"
                value="${escapeHtml(typedInput)}"
                placeholder="Upiši točan odgovor ili klikni OTKRIJ..."
                autocomplete="off"
                autocorrect="off"
                autocapitalize="off"
                spellcheck="false"
              />
            </div>

            ${revealed ? `
              <div class="ev-reveal-box">
                <div class="mono" style="font-size: 0.66rem; color: var(--signal-orange); margin-bottom: 4px;">TOČAN ODGOVOR:</div>
                <div style="font-size: 1.15rem; font-weight: 700;" lang="${escapeHtml(langId)}">${escapeHtml(current.answer)}</div>
              </div>
              <div class="ev-self-rate-row">
                <button type="button" class="hw-key fc-rate-again" data-ev-rate="wrong">✕ OPET POGRIJEŠIO</button>
                <button type="button" class="hw-key hw-key--accent" data-ev-rate="right">✓ ZNAO SAM (${st + 1}/2)</button>
              </div>
            ` : `
              <div class="sd-action-row">
                <button type="button" class="hw-key" data-ev-reveal>OTKRIJ ODGOVOR</button>
                <button type="button" class="hw-key hw-key--accent" data-ev-check>PROVJERI UNOS</button>
              </div>
            `}
          ` : `
            <div class="sd-feedback-box ${lastFeedback.isCorrect ? 'is-ok' : 'is-err'}">
              <div class="sd-feedback-head">
                <span class="mono" style="font-weight: 700;">
                  ${lastFeedback.cleared
                    ? '✓ CLEARED // UKLONJENO IZ TREZORA (2/2)!'
                    : (lastFeedback.isCorrect ? '✓ TOČNO! JOŠ JEDNOM ZA UKLANJANJE (1/2)' : '✕ NETOČNO · NIZ RESETIRAN NA 0/2')}
                </span>
                ${current.audio ? `
                  <button type="button" class="hw-key hw-key--sm" data-ev-audio="${escapeHtml(current.audio)}" data-ev-text="${escapeHtml(current.answer)}">
                    <span class="hw-led is-audio-led"></span>
                    ${Icons.speaker} <span>SLUŠAJ</span>
                  </button>
                ` : ''}
              </div>
              ${lastFeedback.userText && !lastFeedback.isCorrect ? `
                <div class="exam-mistake-compare" style="margin-top: 6px;">
                  <div class="exam-ans-wrong"><span class="mono">TVOJ UNOS:</span> ${escapeHtml(lastFeedback.userText)}</div>
                  <div class="exam-ans-right"><span class="mono">TOČAN ODGOVOR:</span> ${escapeHtml(current.answer)}</div>
                </div>
              ` : `
                <div style="font-size: 1rem; font-weight: 600; margin-top: 4px;" lang="${escapeHtml(langId)}">${escapeHtml(current.answer)}</div>
              `}
              <div style="display: flex; justify-content: flex-end; margin-top: 10px;">
                <button type="button" class="hw-key hw-key--accent" data-ev-next>SLJEDEĆA →</button>
              </div>
            </div>
          `}
        `;
      } else {
        // viewMode === 'list'
        stageHtml = `
          <div class="ev-list">
            ${items.map((it) => {
              const st = Number(it.streak) || 0;
              return `
                <div class="ev-row">
                  <div class="ev-row-main">
                    <div class="ev-row-meta mono">
                      <span class="module-code-tag">${escapeHtml(it.level)}</span>
                      <span>${escapeHtml(it.source)}</span>
                      <span style="color: var(--signal-orange); font-weight: 700;">×${it.mistakes || 1} GREŠAKA</span>
                      <span title="2 uzastopna točna odgovora brišu stavku">
                        <span class="matrix-dot ${st >= 1 ? 'is-done' : ''}" style="display:inline-block; vertical-align:middle;"></span>
                        <span class="matrix-dot ${st >= 2 ? 'is-done' : ''}" style="display:inline-block; vertical-align:middle;"></span>
                      </span>
                    </div>
                    <div class="ev-row-prompt">${escapeHtml(it.prompt)}</div>
                    <div class="ev-row-answer" lang="${escapeHtml(langId)}">${escapeHtml(it.answer)}</div>
                  </div>
                  <div class="ev-row-actions">
                    ${it.audio ? `
                      <button type="button" class="hw-key hw-key--sm" data-ev-audio="${escapeHtml(it.audio)}" data-ev-text="${escapeHtml(it.answer)}" title="Poslušaj">
                        <span class="hw-led is-audio-led"></span>
                        ${Icons.speaker}
                      </button>
                    ` : ''}
                    <button type="button" class="hw-key hw-key--sm" data-ev-remove="${escapeHtml(it.id)}" title="Označi savladano i ukloni iz trezora">
                      ${Icons.check}
                    </button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        `;
      }

      container.innerHTML = `
        <div class="il-safe-header">
          <button type="button" class="hw-key exam-exit-btn" data-ev-action="back">
            ${Icons.arrowLeft}
            <span>NAZAD</span>
          </button>
          <span class="mono" style="font-size: 0.76rem; font-weight: 700;">
            ${escapeHtml(shortCode)} // ERROR_VAULT (${allLangItems.length})
          </span>
        </div>

        <section class="hw-chassis" style="padding: 16px;">
          ${renderScrews()}

          <div class="sd-top-bar">
            <div class="mode-key-group" role="group" aria-label="Filter razine trezora">
              ${['A1', 'A2', 'B1', 'all'].map((lv) => `
                <button type="button" class="hw-key hw-key--sm ${levelFilter === lv ? 'hw-key--accent' : ''}" data-ev-lvl="${lv}">[ ${lv === 'all' ? 'SVE' : lv} ]</button>
              `).join('')}
            </div>

            <div class="mode-key-group">
              <button type="button" class="hw-key hw-key--sm ${viewMode === 'list' ? 'hw-key--accent' : ''}" data-ev-mode="list">
                POPIS (${items.length})
              </button>
              <button type="button" class="hw-key hw-key--sm ${viewMode === 'practice' ? 'hw-key--accent' : ''}" data-ev-mode="practice" ${items.length === 0 ? 'disabled' : ''}>
                VJEŽBAJ TREZOR →
              </button>
              ${allLangItems.length > 0 ? `
                <button type="button" class="hw-key hw-key--sm" data-ev-action="ask-clear" style="color: var(--status-err);">
                  ISPRAZNI
                </button>
              ` : ''}
            </div>
          </div>

          ${confirmClearAll ? `
            <div class="exam-abort-bar" style="margin-bottom: 12px;">
              <span class="mono" style="font-size: 0.72rem;">ISPRAZNITI CIJELI TREZOR ZA ${escapeHtml(shortCode)}?</span>
              <div style="display:flex; gap:6px;">
                <button type="button" class="hw-key hw-key--sm hw-key--accent" data-ev-action="confirm-clear">DA, ISPRAZNI</button>
                <button type="button" class="hw-key hw-key--sm" data-ev-action="cancel-clear">ODUSTANI</button>
              </div>
            </div>
          ` : ''}

          ${stageHtml}
        </section>
      `;

      const backBtn = container.querySelector('[data-ev-action="back"]');
      if (backBtn) {
        backBtn.addEventListener('click', () => {
          if (onStopAudio) onStopAudio();
          onBackToDashboard();
        });
      }

      container.querySelectorAll('[data-ev-lvl]').forEach((btn) => {
        btn.addEventListener('click', () => {
          playSfx('click');
          levelFilter = btn.getAttribute('data-ev-lvl') || 'all';
          if (viewMode === 'practice') startPractice();
          else draw();
        });
      });

      container.querySelectorAll('[data-ev-mode]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const next = btn.getAttribute('data-ev-mode');
          if (!next) return;
          playSfx('click');
          if (next === 'practice') startPractice();
          else {
            viewMode = 'list';
            lastFeedback = null;
            draw();
          }
        });
      });

      const askClear = container.querySelector('[data-ev-action="ask-clear"]');
      if (askClear) askClear.addEventListener('click', () => { confirmClearAll = true; draw(); });

      const cancelClear = container.querySelector('[data-ev-action="cancel-clear"]');
      if (cancelClear) cancelClear.addEventListener('click', () => { confirmClearAll = false; draw(); });

      const confirmClear = container.querySelector('[data-ev-action="confirm-clear"]');
      if (confirmClear) {
        confirmClear.addEventListener('click', () => {
          storage.clearErrorVaultForLang(langId);
          confirmClearAll = false;
          viewMode = 'list';
          draw();
        });
      }

      container.querySelectorAll('[data-ev-audio]').forEach((btn) => {
        btn.addEventListener('click', () => {
          onPlayAudio({
            audioKey: btn.getAttribute('data-ev-audio'),
            fallbackText: btn.getAttribute('data-ev-text') || '',
            rate: 1.0,
            buttonEl: btn
          });
        });
      });

      container.querySelectorAll('[data-ev-remove]').forEach((btn) => {
        btn.addEventListener('click', () => {
          playSfx('easy');
          storage.removeVaultItem(btn.getAttribute('data-ev-remove'));
          draw();
        });
      });

      const typeEl = container.querySelector('#ev-type-input');
      if (typeEl) {
        typeEl.addEventListener('input', () => { typedInput = typeEl.value; });
        typeEl.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' && typedInput.trim()) {
            e.preventDefault();
            const current = practiceQueue[practiceIdx];
            if (current) {
              const ok = normalizeCheck(typedInput) === normalizeCheck(current.answer);
              submitPracticeOutcome(ok, typedInput.trim());
            }
          }
        });
      }

      const revealBtn = container.querySelector('[data-ev-reveal]');
      if (revealBtn) {
        revealBtn.addEventListener('click', () => {
          playSfx('click');
          revealed = true;
          draw();
        });
      }

      const checkBtn = container.querySelector('[data-ev-check]');
      if (checkBtn) {
        checkBtn.addEventListener('click', () => {
          const current = practiceQueue[practiceIdx];
          if (!current) return;
          if (!typedInput.trim()) {
            revealed = true;
            draw();
            return;
          }
          const ok = normalizeCheck(typedInput) === normalizeCheck(current.answer);
          submitPracticeOutcome(ok, typedInput.trim());
        });
      }

      container.querySelectorAll('[data-ev-rate]').forEach((btn) => {
        btn.addEventListener('click', () => {
          submitPracticeOutcome(btn.getAttribute('data-ev-rate') === 'right', typedInput.trim());
        });
      });

      const nextBtn = container.querySelector('[data-ev-next]');
      if (nextBtn) nextBtn.addEventListener('click', nextPracticeCard);
    }

    draw();
  }

  global.KorakComponents = global.KorakComponents || {};
  global.KorakComponents.renderErrorVaultView = renderErrorVaultView;
})(window);
