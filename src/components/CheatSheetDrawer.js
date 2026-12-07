/**
 * Klizni hardverski panel — Gramatički šalabahter (CHEAT_SHEET / GRAMMAR_REF):
 * - Otvara se iznad trenutnog ekrana (u #modal-root) bez gubljenja stanja lekcije, kartica ili kviza.
 * - Automatski prikazuje pravila za aktivni jezik:
 *   - KR // GRAMMAR_REF: ČESTICE | VREMENA | OBRASCI
 *   - DE // GRAMMAR_REF: PADEŽI  | GLAGOLI | RED RIJEČI
 * - Zatvara se klikom na ✕ ZATVORI, klikom na pozadinu ili tipkom Esc.
 */
(function (global) {
  'use strict';

  const { escapeHtml, renderScrews, Icons } = global.KorakUtils;

  const TABS_BY_LANG = {
    ko: [
      { id: 'particles', label: 'ČESTICE' },
      { id: 'tenses', label: 'VREMENA' },
      { id: 'patterns', label: 'OBRASCI' }
    ],
    de: [
      { id: 'cases', label: 'PADEŽI' },
      { id: 'verbs', label: 'GLAGOLI' },
      { id: 'wordorder', label: 'RED RIJEČI' }
    ]
  };

  function renderKoreanContent(tabId) {
    if (tabId === 'particles') {
      return `
        <div class="ref-note-box">
          <span class="mono ref-accent">PRAVILO BATCHIMA:</span>
          Prvi oblik ide iza <strong>suglasnika (batchim)</strong>, a drugi iza <strong>samoglasnika</strong> (npr. 책<strong>은</strong> / 나<strong>는</strong>).
        </div>

        <div class="ref-table-wrap">
          <table class="ref-table">
            <thead>
              <tr>
                <th>ČESTICA</th>
                <th>ULOGA</th>
                <th>PRIMJER</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong class="ref-accent">은 / 는</strong></td>
                <td>Tema rečenice (kontrast)</td>
                <td>저는 학생이에요.</td>
              </tr>
              <tr>
                <td><strong class="ref-accent">이 / 가</strong></td>
                <td>Subjekt (tko / što)</td>
                <td>날씨가 좋아요.</td>
              </tr>
              <tr>
                <td><strong class="ref-accent">을 / 를</strong></td>
                <td>Direktni objekt (koga / što)</td>
                <td>커피를 마셔요.</td>
              </tr>
              <tr>
                <td><strong class="ref-accent">에</strong></td>
                <td>Mjesto mirovanja / vrijeme / smjer</td>
                <td>집에 있어요 · 학교에 가요.</td>
              </tr>
              <tr>
                <td><strong class="ref-accent">에서</strong></td>
                <td>Mjesto radnje / „iz“</td>
                <td>카페에서 공부해요.</td>
              </tr>
              <tr>
                <td><strong class="ref-accent">의</strong></td>
                <td>Posvojno („od“)</td>
                <td>친구의 책 (knjiga prijatelja)</td>
              </tr>
              <tr>
                <td><strong class="ref-accent">도</strong></td>
                <td>Također / i</td>
                <td>저도 한국어를 배워요.</td>
              </tr>
              <tr>
                <td><strong class="ref-accent">만</strong></td>
                <td>Samo</td>
                <td>물만 마셔요.</td>
              </tr>
              <tr>
                <td><strong class="ref-accent">(으)로</strong></td>
                <td>Smjer / sredstvo („s / prema“)</td>
                <td>버스로 가요 (autobusom)</td>
              </tr>
            </tbody>
          </table>
        </div>
      `;
    }

    if (tabId === 'tenses') {
      return `
        <div class="ref-block">
          <div class="ref-block-title mono">1. SADAŠNJE VRIJEME (<span class="ref-accent">-아요 / -어요</span>)</div>
          <div class="ref-table-wrap">
            <table class="ref-table">
              <thead>
                <tr>
                  <th>UVJET OSNOVE</th>
                  <th>NASTAVAK</th>
                  <th>PRIMJERI</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Zadnji samoglasnik <strong class="ref-accent">ㅏ / ㅗ</strong></td>
                  <td><strong class="ref-accent">-아요</strong></td>
                  <td>가다 → 가요 · 보다 → 봐요</td>
                </tr>
                <tr>
                  <td>Svi ostali samoglasnici</td>
                  <td><strong class="ref-accent">-어요</strong></td>
                  <td>먹다 → 먹어요 · 마시다 → 마셔요</td>
                </tr>
                <tr>
                  <td>Glagoli na <strong class="ref-accent">하다</strong></td>
                  <td><strong class="ref-accent">해요</strong></td>
                  <td>공부하다 → 공부해요</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="ref-block">
          <div class="ref-block-title mono">2. PROŠLO, BUDUĆE I TRAJNO VRIJEME</div>
          <div class="ref-table-wrap">
            <table class="ref-table">
              <thead>
                <tr>
                  <th>VRIJEME</th>
                  <th>OBRAZAC</th>
                  <th>PRIMJERI</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Prošlo</strong></td>
                  <td><strong class="ref-accent">-았어요 / -었어요</strong></td>
                  <td>갔어요 · 먹었어요 · 했어요</td>
                </tr>
                <tr>
                  <td><strong>Buduće</strong></td>
                  <td><strong class="ref-accent">-(으)ㄹ 거예요</strong></td>
                  <td>갈 거예요 · 먹을 거예요</td>
                </tr>
                <tr>
                  <td><strong>Trajno</strong> („upravo“)</td>
                  <td><strong class="ref-accent">-고 있다</strong></td>
                  <td>먹고 있어요 (upravo jedem)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      `;
    }

    // patterns
    return `
      <div class="ref-block">
        <div class="ref-block-title mono">1. NEGACIJA I ZABRANA</div>
        <div class="ref-table-wrap">
          <table class="ref-table">
            <tbody>
              <tr>
                <td><strong class="ref-accent">안 + glagol</strong> / <strong class="ref-accent">-지 않다</strong></td>
                <td>Ne (voljna negacija)</td>
                <td>안 먹어요 · 가지 않아요</td>
              </tr>
              <tr>
                <td><strong class="ref-accent">못 + glagol</strong></td>
                <td>Ne mogu (nemogućnost)</td>
                <td>못 가요 (ne mogu ići)</td>
              </tr>
              <tr>
                <td><strong class="ref-accent">-지 마세요</strong></td>
                <td>Nemoj / Nemojte</td>
                <td>걱정하지 마세요 (ne brinite)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="ref-block">
        <div class="ref-block-title mono">2. ŽELJA I SPOSOBNOST</div>
        <div class="ref-table-wrap">
          <table class="ref-table">
            <tbody>
              <tr>
                <td><strong class="ref-accent">-고 싶다</strong></td>
                <td>Želim (+ glagol)</td>
                <td>한국에 가고 싶어요.</td>
              </tr>
              <tr>
                <td><strong class="ref-accent">-(으)ㄹ 수 있다/없다</strong></td>
                <td>Mogu / Ne mogu</td>
                <td>수영할 수 있어요.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="ref-block">
        <div class="ref-block-title mono">3. SPAJANJE REČENICA (A1/A2)</div>
        <div class="ref-table-wrap">
          <table class="ref-table">
            <tbody>
              <tr>
                <td><strong class="ref-accent">-고</strong></td>
                <td>i (nabrajanje / redoslijed)</td>
                <td>밥을 먹고 커피를 마셔요.</td>
              </tr>
              <tr>
                <td><strong class="ref-accent">-지만</strong></td>
                <td>ali</td>
                <td>비싸지만 맛있어요.</td>
              </tr>
              <tr>
                <td><strong class="ref-accent">-아/어서</strong></td>
                <td>jer / pa (razlog)</td>
                <td>피곤해서 집에 있어요.</td>
              </tr>
              <tr>
                <td><strong class="ref-accent">-(으)면</strong></td>
                <td>ako / kad</td>
                <td>시간이 있으면 만나요.</td>
              </tr>
              <tr>
                <td><strong class="ref-accent">-(으)ㄹ 때</strong></td>
                <td>kad (u trenutku)</td>
                <td>시간이 있을 때 공부해요.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderGermanContent(tabId) {
    if (tabId === 'cases') {
      return `
        <div class="ref-block">
          <div class="ref-block-title mono">1. ODREĐENI I NEODREĐENI ČLANOVI</div>
          <div class="ref-table-wrap">
            <table class="ref-table">
              <thead>
                <tr>
                  <th>PADEŽ</th>
                  <th><span class="art-m">MUŠKI [M]</span></th>
                  <th><span class="art-f">ŽENSKI [F]</span></th>
                  <th><span class="art-n">SREDNJI [N]</span></th>
                  <th>MNOŽINA [PL]</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>NOM</strong></td>
                  <td>der / ein</td>
                  <td>die / eine</td>
                  <td>das / ein</td>
                  <td>die / —</td>
                </tr>
                <tr>
                  <td><strong>AKK</strong></td>
                  <td><strong class="ref-accent">den / einen</strong></td>
                  <td>die / eine</td>
                  <td>das / ein</td>
                  <td>die / —</td>
                </tr>
                <tr>
                  <td><strong>DAT</strong></td>
                  <td><strong class="ref-accent">dem / einem</strong></td>
                  <td><strong class="ref-accent">der / einer</strong></td>
                  <td><strong class="ref-accent">dem / einem</strong></td>
                  <td><strong class="ref-accent">den (+ -n)</strong></td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="ref-note-box" style="margin-top: 8px;">
            <span class="mono ref-accent">BRZO PRAVILO:</span> U Akuzativu se mijenja <strong>samo muški rod</strong> (<code>der → den</code>, <code>ein → einen</code>). U Dativu se mijenjaju svi!
          </div>
        </div>

        <div class="ref-block">
          <div class="ref-block-title mono">2. OSOBNE ZAMJENICE (NOM / AKK / DAT)</div>
          <div class="ref-table-wrap">
            <table class="ref-table">
              <thead>
                <tr>
                  <th>NOM</th>
                  <th>AKK (koga/što)</th>
                  <th>DAT (kome/čemu)</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>ich</td><td>mich</td><td><strong class="ref-accent">mir</strong></td></tr>
                <tr><td>du</td><td>dich</td><td><strong class="ref-accent">dir</strong></td></tr>
                <tr><td>er</td><td><strong class="ref-accent">ihn</strong></td><td><strong class="ref-accent">ihm</strong></td></tr>
                <tr><td>sie</td><td>sie</td><td><strong class="ref-accent">ihr</strong></td></tr>
                <tr><td>wir</td><td>uns</td><td>uns</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      `;
    }

    if (tabId === 'verbs') {
      return `
        <div class="ref-block">
          <div class="ref-block-title mono">1. NASTAVCI U PREZENTU</div>
          <div class="ref-table-wrap">
            <table class="ref-table">
              <tbody>
                <tr><td>ich</td><td><strong class="ref-accent">-e</strong></td><td>wir</td><td><strong class="ref-accent">-en</strong></td></tr>
                <tr><td>du</td><td><strong class="ref-accent">-st</strong></td><td>ihr</td><td><strong class="ref-accent">-t</strong></td></tr>
                <tr><td>er / sie / es</td><td><strong class="ref-accent">-t</strong></td><td>sie / Sie</td><td><strong class="ref-accent">-en</strong></td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="ref-block">
          <div class="ref-block-title mono">2. SEIN &amp; HABEN (PREZENT → PRÄTERITUM)</div>
          <div class="ref-table-wrap">
            <table class="ref-table">
              <thead>
                <tr>
                  <th>LICE</th>
                  <th>SEIN (biti)</th>
                  <th>HABEN (imati)</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>ich</td><td>bin → <strong class="ref-accent">war</strong></td><td>habe → <strong class="ref-accent">hatte</strong></td></tr>
                <tr><td>du</td><td>bist → warst</td><td>hast → hattest</td></tr>
                <tr><td>er/sie/es</td><td>ist → <strong class="ref-accent">war</strong></td><td>hat → <strong class="ref-accent">hatte</strong></td></tr>
                <tr><td>wir/sie/Sie</td><td>sind → waren</td><td>haben → hatten</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="ref-block">
          <div class="ref-block-title mono">3. PERFEKT (PROŠLOST U GOVORU)</div>
          <div class="ref-note-box">
            <strong>2. mjesto:</strong> <code class="ref-accent">haben</code> ili <code class="ref-accent">sein</code> + <strong>KRAJ rečenice:</strong> <code>Partizip II</code> (npr. <em>gemacht, gegessen, studiert</em>).<br/>
            <span class="mono ref-accent">SEIN:</span> kretanje (<em>gehen, fahren, fliegen</em>) i promjena stanja (<em>aufstehen, bleiben</em>).
          </div>
        </div>
      `;
    }

    // wordorder
    return `
      <div class="ref-block">
        <div class="ref-block-title mono">1. RED RIJEČI U REČENICI</div>
        <div class="ref-table-wrap">
          <table class="ref-table">
            <tbody>
              <tr>
                <td><strong>Glavna rečenica</strong></td>
                <td>Konjugirani glagol je UVIJEK na <strong class="ref-accent">2. MJESTU</strong>.</td>
              </tr>
              <tr>
                <td><strong>Pozicija 0</strong> (ne mijenjaju red)</td>
                <td><code>und, aber, oder, denn</code></td>
              </tr>
              <tr>
                <td><strong>Zavisne rečenice</strong></td>
                <td><code>weil, dass, wenn, ob, als</code> → glagol ide na <strong class="ref-accent">SAM KRAJ!</strong></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="ref-block">
        <div class="ref-block-title mono">2. PRIJEDLOZI S DATIVOM (UVIJEK DATIV!)</div>
        <div class="ref-note-box">
          <strong class="ref-accent">mit, nach, aus, zu, von, bei, seit</strong><br/>
          Kratica: <code>zum</code> (zu+dem), <code>zur</code> (zu+der), <code>beim</code> (bei+dem), <code>vom</code> (von+dem).
        </div>
      </div>

      <div class="ref-block">
        <div class="ref-block-title mono">3. DVOSMJERNI PRIJEDLOZI (WECHSELPRÄPOSITIONEN)</div>
        <div class="ref-note-box">
          <code>in, auf, an, über, unter, vor, hinter, neben, zwischen</code><br/>
          • <strong class="ref-accent">WO?</strong> (Gdje? – mirovanje: <em>stehen, liegen</em>) = <strong>DATIV</strong> (<em>auf dem Tisch</em>)<br/>
          • <strong class="ref-accent">WOHIN?</strong> (Kamo? – kretanje: <em>stellen, legen</em>) = <strong>AKKUSATIV</strong> (<em>auf den Tisch</em>)
        </div>
      </div>
    `;
  }

  function renderCheatSheetDrawer(container, props) {
    const { isOpen, languageConfig, onClose } = props;

    if (!isOpen) {
      container.innerHTML = '';
      return;
    }

    const langId = (languageConfig && languageConfig.id === 'de') ? 'de' : 'ko';
    const shortLang = langId === 'de' ? 'DE' : 'KR';
    const tabs = TABS_BY_LANG[langId];
    let activeTabId = tabs[0].id;

    function draw() {
      const tabsHtml = tabs.map((t) => `
        <button
          type="button"
          class="hw-key hw-key--sm ${t.id === activeTabId ? 'hw-key--accent' : ''}"
          data-ref-tab="${t.id}"
          aria-pressed="${t.id === activeTabId}"
        >
          <span>${t.label}</span>
        </button>
      `).join('');

      const bodyHtml = langId === 'de'
        ? renderGermanContent(activeTabId)
        : renderKoreanContent(activeTabId);

      container.innerHTML = `
        <div class="drawer-backdrop" data-action="ref-backdrop">
          <aside class="ref-drawer" role="dialog" aria-modal="true" aria-label="Gramatički šalabahter">
            ${renderScrews()}

            <div class="ref-drawer-head">
              <div class="tech-code">
                <span class="hw-led is-on"></span>
                <span>${shortLang} // GRAMMAR_REF</span>
              </div>
              <button type="button" class="hw-key hw-key--sm ref-close-btn" data-action="ref-close" aria-label="Zatvori šalabahter">
                ${Icons.close}
                <span>ZATVORI</span>
              </button>
            </div>

            <div class="ref-tabs-bar" role="tablist">
              ${tabsHtml}
            </div>

            <div class="ref-drawer-body">
              ${bodyHtml}
            </div>
          </aside>
        </div>
      `;

      const backdrop = container.querySelector('[data-action="ref-backdrop"]');
      if (backdrop) {
        backdrop.addEventListener('click', (e) => {
          if (e.target === backdrop) onClose();
        });
      }

      const closeBtn = container.querySelector('[data-action="ref-close"]');
      if (closeBtn) {
        let closedHandled = false;
        const triggerClose = (e) => {
          if (closedHandled) return;
          closedHandled = true;
          if (e) {
            e.preventDefault();
            e.stopPropagation();
          }
          onClose();
        };
        closeBtn.addEventListener('touchend', triggerClose, { passive: false });
        closeBtn.addEventListener('click', triggerClose);
      }

      container.querySelectorAll('[data-ref-tab]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const next = btn.getAttribute('data-ref-tab');
          if (next && next !== activeTabId) {
            activeTabId = next;
            draw();
          }
        });
      });
    }

    draw();
  }

  global.KorakComponents = global.KorakComponents || {};
  global.KorakComponents.renderCheatSheetDrawer = renderCheatSheetDrawer;
})(window);
