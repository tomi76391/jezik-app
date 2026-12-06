/**
 * Pomoćne funkcije i generatori taktilnih hardverskih elemenata (vijci, klizni prekidači, ikone).
 */
(function (global) {
  'use strict';

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function shuffleArray(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  /**
   * Osigurava da su blokovi za slaganje rečenice promiješani tako da ne budu odmah u točnom poretku.
   */
  function shuffleSentenceBlocks(blocks, correctOrder) {
    if (!blocks || blocks.length <= 1) return (blocks || []).slice();
    let shuffled = shuffleArray(blocks);
    const targetSig = (correctOrder || []).join('||');
    let guard = 0;
    while (shuffled.join('||') === targetSig && guard < 8) {
      shuffled = shuffleArray(blocks);
      guard += 1;
    }
    if (shuffled.join('||') === targetSig && shuffled.length >= 2) {
      const copy = shuffled.slice();
      const first = copy[0];
      copy[0] = copy[copy.length - 1];
      copy[copy.length - 1] = first;
      return copy;
    }
    return shuffled;
  }

  function renderScrews() {
    return `
      <span class="hw-screw tl" aria-hidden="true"></span>
      <span class="hw-screw tr" aria-hidden="true"></span>
      <span class="hw-screw bl" aria-hidden="true"></span>
      <span class="hw-screw br" aria-hidden="true"></span>
    `;
  }

  function renderHardwareToggle({ idAttr, label, checked }) {
    const isOn = Boolean(checked);
    return `
      <button
        type="button"
        role="switch"
        aria-checked="${isOn}"
        class="hw-toggle-unit"
        data-toggle-id="${escapeHtml(idAttr)}"
      >
        <span class="hw-led ${isOn ? 'is-on' : ''}"></span>
        <span class="hw-toggle-label">${escapeHtml(label)}</span>
        <span class="hw-switch-track" aria-hidden="true">
          <span class="hw-switch-knob"></span>
        </span>
        <span class="hw-toggle-state">${isOn ? 'ON' : 'OFF'}</span>
      </button>
    `;
  }

  const Icons = {
    speaker: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path></svg>`,
    sliders: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" y1="21" x2="4" y2="14"></line><line x1="4" y1="10" x2="4" y2="3"></line><line x1="12" y1="21" x2="12" y2="12"></line><line x1="12" y1="8" x2="12" y2="3"></line><line x1="20" y1="21" x2="20" y2="16"></line><line x1="20" y1="12" x2="20" y2="3"></line><line x1="1" y1="14" x2="7" y2="14"></line><line x1="9" y1="8" x2="15" y2="8"></line><line x1="17" y1="16" x2="23" y2="16"></line></svg>`,
    home: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5L12 3l9 7.5"></path><path d="M5 9.5V20h14V9.5"></path></svg>`,
    cards: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="14" height="14" rx="2"></rect><path d="M7 6V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-2"></path></svg>`,
    chat: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>`,
    book: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>`,
    play: `<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"></polygon></svg>`,
    arrowLeft: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>`,
    check: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>`,
    close: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`
  };

  function getTermText(item) {
    if (!item) return '';
    return item.korean || item.german || '';
  }

  function getSubMetaText(item) {
    if (!item) return '';
    return item.romanization || item.meta || '';
  }

  function getExampleText(item) {
    if (!item) return '';
    if (Array.isArray(item.examples) && item.examples.length && item.examples[0].text) {
      return item.examples[0].text;
    }
    return item.exampleKorean || item.exampleGerman || '';
  }

  function getItemExamples(item) {
    if (!item) return [];
    if (Array.isArray(item.examples) && item.examples.length) {
      return item.examples
        .map((ex, idx) => ({
          text: (ex && ex.text) ? String(ex.text) : '',
          hr: (ex && ex.hr) ? String(ex.hr) : '',
          audioKey: idx === 0 ? `${item.id}_example` : `${item.id}_example_${idx + 1}`
        }))
        .filter((ex) => ex.text);
    }
    const singleText = item.exampleKorean || item.exampleGerman || '';
    if (!singleText) return [];
    return [{
      text: singleText,
      hr: item.exampleHr || '',
      audioKey: `${item.id}_example`
    }];
  }

  function getDialogueLineText(line) {
    if (!line) return '';
    return line.korean || line.german || '';
  }

  /**
   * Za njemački jezik suptilno boji članove (der = plava, die = crvena, das = zelena)
   * i oznake roda [M], [F], [N] kada je uključen prekidač ČLANOVI U BOJI.
   */
  function formatTermHtml(text, langId, highlightArticles) {
    const safe = escapeHtml(text);
    if (langId !== 'de' || !highlightArticles) {
      return safe;
    }

    return safe
      .replace(/\[M\]/g, '<span class="gender-badge gender-m">[M]</span>')
      .replace(/\[F\]/g, '<span class="gender-badge gender-f">[F]</span>')
      .replace(/\[N\]/g, '<span class="gender-badge gender-n">[N]</span>')
      .replace(/\b(der|Der|den|Den)\b/g, '<span class="art-m">$1</span>')
      .replace(/\b(die|Die)\b/g, '<span class="art-f">$1</span>')
      .replace(/\b(das|Das)\b/g, '<span class="art-n">$1</span>');
  }

  let sfxCtx = null;

  function playSfx(kind) {
    try {
      const AudioCtx = global.AudioContext || global.webkitAudioContext;
      if (!AudioCtx) return;
      if (!sfxCtx) sfxCtx = new AudioCtx();
      if (sfxCtx.state === 'suspended') sfxCtx.resume();

      const now = sfxCtx.currentTime;
      const osc = sfxCtx.createOscillator();
      const gain = sfxCtx.createGain();
      osc.connect(gain);
      gain.connect(sfxCtx.destination);

      if (kind === 'again') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.exponentialRampToValueAtTime(150, now + 0.08);
        gain.gain.setValueAtTime(0.035, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.085);
        osc.start(now);
        osc.stop(now + 0.09);
      } else if (kind === 'hard') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(360, now);
        gain.gain.setValueAtTime(0.035, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
        osc.start(now);
        osc.stop(now + 0.065);
      } else if (kind === 'easy') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(660, now);
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.07);
        gain.gain.setValueAtTime(0.04, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
        osc.start(now);
        osc.stop(now + 0.085);
      } else if (kind === 'good') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(640, now + 0.055);
        gain.gain.setValueAtTime(0.035, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.065);
        osc.start(now);
        osc.stop(now + 0.07);
      } else {
        // 'flip' / 'click'
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(480, now);
        osc.frequency.exponentialRampToValueAtTime(300, now + 0.03);
        gain.gain.setValueAtTime(0.025, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);
        osc.start(now);
        osc.stop(now + 0.04);
      }
    } catch (_) {}
  }

  function formatNextDueHr(nextDueTs, nowTs) {
    if (!nextDueTs) return '—';
    const diffMs = Math.max(0, nextDueTs - (typeof nowTs === 'number' ? nowTs : Date.now()));
    const mins = Math.ceil(diffMs / 60000);
    if (mins < 60) return `${Math.max(1, mins)}M`;
    const hours = Math.round(diffMs / 3600000);
    if (hours < 24) return `${hours}H`;
    const days = Math.round(diffMs / 86400000);
    return `${days}D`;
  }

  global.KorakUtils = {
    escapeHtml,
    shuffleArray,
    shuffleSentenceBlocks,
    renderScrews,
    renderHardwareToggle,
    getTermText,
    getSubMetaText,
    getExampleText,
    getItemExamples,
    getDialogueLineText,
    formatTermHtml,
    playSfx,
    formatNextDueHr,
    Icons
  };
})(window);
