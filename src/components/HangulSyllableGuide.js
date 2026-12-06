/**
 * Hardverski sintesajzer Hangul slogova za Modul 01 (CV i CVC blokovi).
 * Za gotove slogove koristi lokalni MP3 iz `public/audio/`, a za ostale Web Speech API fallback.
 */
(function (global) {
  'use strict';

  const { escapeHtml, renderScrews, Icons } = global.KorakUtils;

  const PRESET_MP3_MAP = {
    '한': 'preset_han',
    '글': 'preset_geul',
    '차': 'preset_cha',
    '밥': 'preset_bap',
    '우': 'preset_u'
  };

  function renderHangulSyllableGuide(container, props) {
    const { showRomanization, onPlayAudio } = props;
    const builder = global.KorakData.hangulBuilder;
    if (!builder) return;

    let selectedInitial = 'ㅎ';
    let selectedVowel = 'ㅏ';
    let selectedFinal = 'ㄴ';

    function draw() {
      const composed = builder.composeSyllable(selectedInitial, selectedVowel, selectedFinal);
      const mappedAudioKey = PRESET_MP3_MAP[composed.char] || null;

      const patternsHtml = builder.patterns.map((p) => `
        <div class="pattern-plate">
          <div class="mono" style="font-size: 0.68rem; color: var(--text-muted);">${escapeHtml(p.code)}</div>
          <div style="font-weight: 700; font-size: 0.86rem; margin-top: 2px;">${escapeHtml(p.title)}</div>
          <div class="pattern-formula-ko" lang="ko">
            ${escapeHtml(p.exampleParts.join(' + '))} = <strong>${escapeHtml(p.exampleBlock)}</strong>
          </div>
          <div style="font-size: 0.78rem; color: var(--text-secondary);">${escapeHtml(p.explanation)}</div>
        </div>
      `).join('');

      const initialsHtml = builder.initials.map((it) => `
        <button
          type="button"
          class="jamo-key ${it.jamo === selectedInitial ? 'is-selected' : ''}"
          data-role="init"
          data-jamo="${escapeHtml(it.jamo)}"
          title="Početni suglasnik ${escapeHtml(it.jamo)} (${escapeHtml(it.hr)})"
        >${escapeHtml(it.jamo)}</button>
      `).join('');

      const vowelsHtml = builder.vowels.map((it) => `
        <button
          type="button"
          class="jamo-key ${it.jamo === selectedVowel ? 'is-selected' : ''}"
          data-role="vowel"
          data-jamo="${escapeHtml(it.jamo)}"
          title="Samoglasnik ${escapeHtml(it.jamo)} (${escapeHtml(it.hr)})"
        >${escapeHtml(it.jamo)}</button>
      `).join('');

      const finalsHtml = builder.finals.map((it) => `
        <button
          type="button"
          class="jamo-key ${it.jamo === selectedFinal ? 'is-selected' : ''}"
          data-role="final"
          data-jamo="${escapeHtml(it.jamo)}"
          title="${escapeHtml(it.hr)}"
        >${escapeHtml(it.jamo)}</button>
      `).join('');

      const presetsHtml = builder.presets.map((pr, idx) => `
        <button type="button" class="hw-key hw-key--sm" data-preset="${idx}">
          <span class="hw-led is-audio-led"></span>
          <span>${escapeHtml(pr.label)}</span>
        </button>
      `).join('');

      container.innerHTML = `
        <section class="hw-chassis syllable-lab" aria-label="Sintesajzer Hangul slogova">
          ${renderScrews()}
          <div class="tech-strip">
            <span class="tech-code">HANGUL_LAB // SLAGANJE BLOKOVA (CV &amp; CVC)</span>
            <span>14 SUGLASNIKA × 10 SAMOGLASNIKA × BATCHIM</span>
          </div>

          <div class="patterns-row">
            ${patternsHtml}
          </div>

          <div class="builder-console">
            <div>
              <div class="mono" style="font-size: 0.7rem; color: var(--text-secondary); margin-bottom: 5px;">01 // POČETNI SUGLASNIK</div>
              <div class="jamo-keypad">${initialsHtml}</div>

              <div class="mono" style="font-size: 0.7rem; color: var(--text-secondary); margin-bottom: 5px;">02 // SAMOGLASNIK</div>
              <div class="jamo-keypad">${vowelsHtml}</div>

              <div class="mono" style="font-size: 0.7rem; color: var(--text-secondary); margin-bottom: 5px;">03 // BATCHIM (ZAVRŠNI SUGLASNIK — IZBORNO)</div>
              <div class="jamo-keypad">${finalsHtml}</div>

              <div style="display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px;">
                ${presetsHtml}
              </div>
            </div>

            <div class="lcd-syllable-screen">
              <div class="lcd-caption">
                <span>${escapeHtml(composed.modeCode)}</span>
                <span>OUT</span>
              </div>
              <div class="lcd-big-hangul" lang="ko">${escapeHtml(composed.char)}</div>
              <div class="mono" style="font-size: 0.78rem; color: var(--lcd-dim); margin-bottom: 4px;">
                [${escapeHtml(composed.parts.join(' + '))}]
              </div>
              <div class="mono" style="font-size: 0.8rem; color: var(--signal-orange); margin-bottom: 12px;">
                ${showRomanization ? `${escapeHtml(composed.romanization || '-')} · ` : ''}HR: ${escapeHtml(composed.pronunciationHr)}
              </div>
              <div style="display: flex; gap: 6px; justify-content: center;">
                <button type="button" class="hw-key hw-key--sm" data-speak-rate="1" style="background:#2A2A28; color:#E8E8E3; border-color:#555;">
                  <span class="hw-led is-audio-led"></span>
                  ${Icons.speaker} <span>1.0x</span>
                </button>
                <button type="button" class="hw-key hw-key--sm" data-speak-rate="0.7" style="background:#2A2A28; color:#E8E8E3; border-color:#555;">
                  <span class="hw-led is-audio-led"></span>
                  ${Icons.speaker} <span>0.7x</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      `;

      container.querySelectorAll('[data-role]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const role = btn.getAttribute('data-role');
          const val = btn.getAttribute('data-jamo');
          if (role === 'init') selectedInitial = val;
          if (role === 'vowel') selectedVowel = val;
          if (role === 'final') selectedFinal = val;
          draw();
        });
      });

      container.querySelectorAll('[data-preset]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.getAttribute('data-preset'));
          const pr = builder.presets[idx];
          if (pr) {
            selectedInitial = pr.initial;
            selectedVowel = pr.vowel;
            selectedFinal = pr.final;
            draw();
            const next = builder.composeSyllable(selectedInitial, selectedVowel, selectedFinal);
            const refreshedBtn = container.querySelector(`[data-preset="${idx}"]`);
            onPlayAudio({
              audioKey: PRESET_MP3_MAP[next.char] || null,
              fallbackText: next.char,
              rate: 1.0,
              buttonEl: refreshedBtn
            });
          }
        });
      });

      container.querySelectorAll('[data-speak-rate]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const rate = Number(btn.getAttribute('data-speak-rate')) || 1.0;
          onPlayAudio({
            audioKey: mappedAudioKey,
            fallbackText: composed.char,
            rate,
            buttonEl: btn
          });
        });
      });
    }

    draw();
  }

  global.KorakComponents = global.KorakComponents || {};
  global.KorakComponents.renderHangulSyllableGuide = renderHangulSyllableGuide;
})(window);
