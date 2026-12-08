/**
 * Specijalizirani trening INPUT_LAB:
 * - Za Njemački (DE): DER / DIE / DAS Blitz-Kviz s automatskim izvlačenjem imenica iz A1 i A2,
 *   filterima [ A1 ] | [ A2 ] | [ SVE ], STREAK / BEST (localStorage), audio izgovorom i
 *   tipkovničkim prečacima (1/2/3 ili A/S/D).
 * - Za Korejski (KR): WRITE_PAD (HTML5 Canvas za pisanje Hangula) s dot-grid mrežom,
 *   Pointer Events + touch-action: none, prekidačem VODIČ ON/OFF, OTKRIJ, PONIŠTI, OBRIŠI, SLUŠAJ, SLJEDEĆE.
 */
(function (global) {
  'use strict';

  const { escapeHtml, shuffleArray, renderScrews, renderHardwareToggle, getItemExamples, playSfx, Icons } = global.KorakUtils;

  const BEST_STORAGE_KEY = 'korak_hw_de_article_best_v1';

  // 14 osnovnih suglasnika + 10 osnovnih samoglasnika Hangula (s lokalnim MP3 jamo_01–jamo_24)
  const HANGUL_LETTERS = [
    { char: 'ㄱ', hr: 'Suglasnik g / k', pronunciationHr: 'kijok (g / k)', audioKey: 'jamo_01' },
    { char: 'ㄴ', hr: 'Suglasnik n', pronunciationHr: 'niun (n)', audioKey: 'jamo_02' },
    { char: 'ㄷ', hr: 'Suglasnik d / t', pronunciationHr: 'tigut (d / t)', audioKey: 'jamo_03' },
    { char: 'ㄹ', hr: 'Suglasnik r / l', pronunciationHr: 'riul (r / l)', audioKey: 'jamo_04' },
    { char: 'ㅁ', hr: 'Suglasnik m', pronunciationHr: 'mium (m)', audioKey: 'jamo_05' },
    { char: 'ㅂ', hr: 'Suglasnik b / p', pronunciationHr: 'piup (b / p)', audioKey: 'jamo_06' },
    { char: 'ㅅ', hr: 'Suglasnik s / š', pronunciationHr: 'šiot (s / š)', audioKey: 'jamo_07' },
    { char: 'ㅇ', hr: 'Nijem na početku / ng na kraju', pronunciationHr: 'iung (tiho / ng)', audioKey: 'jamo_08' },
    { char: 'ㅈ', hr: 'Suglasnik dž / č', pronunciationHr: 'džiut (dž / č)', audioKey: 'jamo_09' },
    { char: 'ㅊ', hr: 'Aspirirani čh', pronunciationHr: 'čhiut (čh)', audioKey: 'jamo_10' },
    { char: 'ㅋ', hr: 'Aspirirani kh', pronunciationHr: 'khiuk (kh)', audioKey: 'jamo_11' },
    { char: 'ㅌ', hr: 'Aspirirani th', pronunciationHr: 'thiut (th)', audioKey: 'jamo_12' },
    { char: 'ㅍ', hr: 'Aspirirani ph', pronunciationHr: 'phiup (ph)', audioKey: 'jamo_13' },
    { char: 'ㅎ', hr: 'Suglasnik h', pronunciationHr: 'hiut (h)', audioKey: 'jamo_14' },
    { char: 'ㅏ', hr: 'Samoglasnik a', pronunciationHr: 'a', audioKey: 'jamo_15' },
    { char: 'ㅑ', hr: 'Samoglasnik ja', pronunciationHr: 'ja', audioKey: 'jamo_16' },
    { char: 'ㅓ', hr: 'Samoglasnik o (otvoreno)', pronunciationHr: 'o (eo)', audioKey: 'jamo_17' },
    { char: 'ㅕ', hr: 'Samoglasnik jo (otvoreno)', pronunciationHr: 'jo (yeo)', audioKey: 'jamo_18' },
    { char: 'ㅗ', hr: 'Samoglasnik o (zaobljeno)', pronunciationHr: 'o', audioKey: 'jamo_19' },
    { char: 'ㅛ', hr: 'Samoglasnik jo (zaobljeno)', pronunciationHr: 'jo', audioKey: 'jamo_20' },
    { char: 'ㅜ', hr: 'Samoglasnik u', pronunciationHr: 'u', audioKey: 'jamo_21' },
    { char: 'ㅠ', hr: 'Samoglasnik ju', pronunciationHr: 'ju', audioKey: 'jamo_22' },
    { char: 'ㅡ', hr: 'Samoglasnik eu (ravne usne)', pronunciationHr: 'eu', audioKey: 'jamo_23' },
    { char: 'ㅣ', hr: 'Samoglasnik i', pronunciationHr: 'i', audioKey: 'jamo_24' }
  ];

  let activeKeyHandler = null;
  let activeAutoTimer = null;

  function cleanupInputLabListeners() {
    if (activeKeyHandler) {
      global.document.removeEventListener('keydown', activeKeyHandler);
      activeKeyHandler = null;
    }
    if (activeAutoTimer) {
      clearTimeout(activeAutoTimer);
      activeAutoTimer = null;
    }
  }

  function readBestStreak() {
    try {
      const val = parseInt(global.localStorage.getItem(BEST_STORAGE_KEY) || '0', 10);
      return Number.isFinite(val) && val > 0 ? val : 0;
    } catch (_) {
      return 0;
    }
  }

  function saveBestStreak(val) {
    try {
      global.localStorage.setItem(BEST_STORAGE_KEY, String(val));
    } catch (_) {}
  }

  /**
   * Izvlači sve pojedinačne njemačke imenice koje počinju s der / die / das iz A1 i A2,
   * uklanja oznake množine (, -e, , -̈er, , -n, ...) i ignorira množine (Pl.).
   */
  function extractGermanNouns(coursesByLevel, vocabPacks = []) {
    const out = [];
    const seen = new Set();

    function processItem(lvlId, moduleCode, item) {
      const rawDe = String(item.german || item.word || '');
      const rawHr = String(item.translationHr || '');
      const deParts = rawDe.split('/').map((s) => s.trim()).filter(Boolean);
      const hrParts = rawHr.split('/').map((s) => s.trim()).filter(Boolean);

      deParts.forEach((part, idx) => {
        if (/\(Pl\.?\)/i.test(part) || /→/.test(part) || /\|/.test(part)) return;
        const match = part.match(/^(der|die|das)\s+(.+)$/i);
        if (!match) return;

        const article = match[1].toLowerCase();
        let noun = match[2].trim();
        noun = noun.replace(/,\s*[-–—\u0308a-zA-ZäöüÄÖÜß]+.*$/, '').trim();
        noun = noun.replace(/\s*\([^)]*\)\s*/g, '').trim();
        if (!noun || !/^[A-ZÄÖÜ]/.test(noun) || /[?!.]/.test(noun) || noun.includes(' ')) return;

        const dedupKey = `${article}:${noun.toLowerCase()}`;
        if (seen.has(dedupKey)) return;
        seen.add(dedupKey);

        const translationHr = (hrParts.length === deParts.length && hrParts[idx])
          ? hrParts[idx]
          : rawHr;

        out.push({
          id: `${item.id}-n${idx}`,
          levelId: lvlId,
          moduleCode,
          article,
          noun,
          translationHr,
          audioKey: `${item.id}_word`,
          fallbackText: `${article} ${noun}`
        });
      });
    }

    Object.keys(coursesByLevel || {}).forEach((lvlId) => {
      const course = coursesByLevel[lvlId];
      if (!course) return;
      (course.modules || []).forEach((mod) => {
        (mod.items || []).forEach((item) => processItem(lvlId, mod.code, item));
      });
    });

    (vocabPacks || []).forEach((vp) => {
      if (!vp) return;
      const lvlId = vp.level || 'A1';
      processItem(lvlId, `VP_${lvlId}`, vp);
    });

    return out;
  }

  /**
   * Izvlači kratke korejske riječi iz A1 i A2 za vježbu pisanja u WRITE_PAD-u.
   */
  function extractKoreanWords(coursesByLevel, levelId, vocabPacks = []) {
    const course = coursesByLevel && coursesByLevel[levelId];
    const out = [];
    const seen = new Set();

    function processKoItem(moduleCode, item) {
      const rawKo = String(item.korean || item.word || '');
      const rawHr = String(item.translationHr || '');
      const koParts = rawKo.split('/').map((s) => s.trim()).filter(Boolean);
      const hrParts = rawHr.split('/').map((s) => s.trim()).filter(Boolean);

      koParts.forEach((part, idx) => {
        let clean = part.replace(/\([^)]*\)/g, '').replace(/\[[^\]]*\]/g, '').trim();
        if (/[→~+]/.test(clean)) return;
        clean = clean.replace(/[^가-힣\s]/g, '').replace(/\s+/g, ' ').trim();
        const hangulOnly = clean.replace(/\s/g, '');
        if (!hangulOnly || hangulOnly.length < 1 || hangulOnly.length > 5) return;
        if (seen.has(clean)) return;
        seen.add(clean);

        const hr = (hrParts.length === koParts.length && hrParts[idx]) ? hrParts[idx] : rawHr;
        out.push({
          char: clean,
          hr,
          romanization: item.romanization || '',
          pronunciationHr: item.pronunciationHr || item.romanization || '',
          audioKey: `${item.id}_word`,
          moduleCode
        });
      });
    }

    if (course) {
      (course.modules || []).forEach((mod) => {
        (mod.items || []).forEach((item) => processKoItem(mod.code, item));
      });
    }

    (vocabPacks || []).forEach((vp) => {
      if (!vp || (vp.level || 'A1') !== levelId) return;
      processKoItem(`VP_${levelId}`, vp);
    });

    return out;
  }

  /* ========================================================================
     1. NJEMAČKI TRENING: DER / DIE / DAS BLITZ-KVIZ
     ======================================================================== */
  function renderGermanArticleBlitz(container, props) {
    const { coursesByLevel, vocabPacks = [], initialLevelFilter, onPlayAudio, onStopAudio, onBackToDashboard } = props;

    const allNouns = extractGermanNouns(coursesByLevel, vocabPacks);
    const courseLevels = Object.keys(coursesByLevel || {});
    const availableLevels = courseLevels.length ? courseLevels : Array.from(new Set(allNouns.map((n) => n.levelId))).sort();
    let levelFilter = (initialLevelFilter && availableLevels.includes(initialLevelFilter)) ? initialLevelFilter : 'all';

    let pool = [];
    let currentIdx = 0;
    let streak = 0;
    let best = readBestStreak();
    let answeredState = null; // null | { chosen, isCorrect }

    function rebuildPool() {
      const filtered = allNouns.filter((n) => levelFilter === 'all' || n.levelId === levelFilter);
      pool = shuffleArray(filtered);
      currentIdx = 0;
      answeredState = null;
    }

    function nextNoun() {
      if (activeAutoTimer) {
        clearTimeout(activeAutoTimer);
        activeAutoTimer = null;
      }
      if (!pool.length) return;
      currentIdx += 1;
      if (currentIdx >= pool.length) {
        pool = shuffleArray(pool);
        currentIdx = 0;
      }
      answeredState = null;
      draw();
    }

    function handleAnswer(chosenArticle) {
      if (answeredState || !pool.length) return;
      const current = pool[currentIdx];
      const isCorrect = chosenArticle === current.article;

      if (isCorrect) {
        streak += 1;
        if (streak > best) {
          best = streak;
          saveBestStreak(best);
        }
      } else {
        streak = 0;
      }

      answeredState = { chosen: chosenArticle, isCorrect };
      draw();

      const delay = isCorrect ? 600 : 1200;
      activeAutoTimer = setTimeout(() => {
        activeAutoTimer = null;
        nextNoun();
      }, delay);
    }

    function attachKeyShortcuts() {
      cleanupInputLabListeners();
      activeKeyHandler = (e) => {
        const tag = (e.target && e.target.tagName) || '';
        if (tag === 'INPUT' || tag === 'TEXTAREA') return;
        const k = e.key.toLowerCase();
        if (k === '1' || k === 'a') {
          e.preventDefault();
          handleAnswer('der');
        } else if (k === '2' || k === 's') {
          e.preventDefault();
          handleAnswer('die');
        } else if (k === '3' || k === 'd') {
          e.preventDefault();
          handleAnswer('das');
        }
      };
      global.document.addEventListener('keydown', activeKeyHandler);
    }

    function draw() {
      const current = pool[currentIdx] || null;
      const flashClass = answeredState
        ? (answeredState.isCorrect ? 'is-flash-ok' : 'is-flash-err')
        : '';

      const articleColorClass = current
        ? (current.article === 'der' ? 'art-m' : (current.article === 'die' ? 'art-f' : 'art-n'))
        : '';

      container.innerHTML = `
        <div class="lesson-nav-bar">
          <div class="back-bar-left">
            <button type="button" class="hw-key" data-action="lab-back">
              ${Icons.arrowLeft}
              <span>NAZAD</span>
            </button>
            <span class="back-bar-title mono">DE // INPUT_LAB · DER / DIE / DAS</span>
          </div>

          <div class="mode-key-group" role="group" aria-label="Filter razine za imenice">
            ${availableLevels.map((lv) => `
              <button type="button" class="hw-key hw-key--sm ${levelFilter === lv ? 'hw-key--accent' : ''}" data-blitz-lvl="${escapeHtml(lv)}">${escapeHtml(lv)}</button>
            `).join('')}
            <button type="button" class="hw-key hw-key--sm ${levelFilter === 'all' ? 'hw-key--accent' : ''}" data-blitz-lvl="all">SVE (${allNouns.length})</button>
          </div>
        </div>

        <section class="hw-chassis">
          ${renderScrews()}

          <div class="tech-strip">
            <span class="tech-code">
              <span class="hw-led is-on"></span>
              BLITZ_QUIZ // ROD IMENICA (${pool.length} IMENICA)
            </span>
            <div style="display: inline-flex; gap: 12px; align-items: center;">
              <span class="mono" style="color: var(--signal-orange); font-weight: 700;">STREAK: ${String(streak).padStart(2, '0')}</span>
              <span class="mono" style="color: var(--text-primary); font-weight: 700;">BEST: ${String(best).padStart(2, '0')}</span>
            </div>
          </div>

          ${current ? `
            <div class="blitz-lcd ${flashClass}">
              <div class="blitz-lcd-top mono">
                <span>${escapeHtml(current.levelId)} · ${escapeHtml(current.moduleCode)}</span>
                <button type="button" class="hw-key hw-key--sm" data-action="blitz-audio" title="Poslušaj izgovor">
                  <span class="hw-led is-audio-led"></span>
                  ${Icons.speaker}
                  <span>AUDIO</span>
                </button>
              </div>

              <div class="blitz-noun-display" lang="de">
                ${answeredState
                  ? `<span class="${articleColorClass}" style="margin-right: 10px;">${escapeHtml(current.article)}</span>${escapeHtml(current.noun)}`
                  : escapeHtml(current.noun)
                }
              </div>

              <div class="blitz-translation">${escapeHtml(current.translationHr)}</div>

              <div class="blitz-status-line mono">
                ${answeredState
                  ? (answeredState.isCorrect
                    ? `<span style="color: var(--status-pass);">TOČNO // ${escapeHtml(current.article.toUpperCase())} ${escapeHtml(current.noun.toUpperCase())}</span>`
                    : `<span style="color: var(--signal-orange);">NETOČNO → TOČNO JE: ${escapeHtml(current.article.toUpperCase())} ${escapeHtml(current.noun.toUpperCase())}</span>`)
                  : `<span>ODABERI ČLAN · TIPKOVNICA: [1/A] DER · [2/S] DIE · [3/D] DAS</span>`
                }
              </div>
            </div>

            <div class="blitz-keys-grid">
              <button
                type="button"
                class="hw-key blitz-art-key blitz-art-der ${answeredState && current.article === 'der' ? 'is-correct' : ''} ${answeredState && answeredState.chosen === 'der' && !answeredState.isCorrect ? 'is-wrong' : ''}"
                data-art-btn="der"
                ${answeredState ? 'disabled' : ''}
              >
                <span class="blitz-art-main">DER</span>
                <span class="blitz-art-sub mono">[M] · 1 / A</span>
              </button>

              <button
                type="button"
                class="hw-key blitz-art-key blitz-art-die ${answeredState && current.article === 'die' ? 'is-correct' : ''} ${answeredState && answeredState.chosen === 'die' && !answeredState.isCorrect ? 'is-wrong' : ''}"
                data-art-btn="die"
                ${answeredState ? 'disabled' : ''}
              >
                <span class="blitz-art-main">DIE</span>
                <span class="blitz-art-sub mono">[F] · 2 / S</span>
              </button>

              <button
                type="button"
                class="hw-key blitz-art-key blitz-art-das ${answeredState && current.article === 'das' ? 'is-correct' : ''} ${answeredState && answeredState.chosen === 'das' && !answeredState.isCorrect ? 'is-wrong' : ''}"
                data-art-btn="das"
                ${answeredState ? 'disabled' : ''}
              >
                <span class="blitz-art-main">DAS</span>
                <span class="blitz-art-sub mono">[N] · 3 / D</span>
              </button>
            </div>
          ` : `
            <div class="sub-panel" style="text-align: center; padding: 28px;">
              <p class="mono" style="margin: 0;">Nema pronađenih imenica za odabrani filter.</p>
            </div>
          `}
        </section>
      `;

      const backBtn = container.querySelector('[data-action="lab-back"]');
      if (backBtn) {
        backBtn.addEventListener('click', () => {
          cleanupInputLabListeners();
          onStopAudio();
          onBackToDashboard();
        });
      }

      container.querySelectorAll('[data-blitz-lvl]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const nextLvl = btn.getAttribute('data-blitz-lvl');
          if (nextLvl && nextLvl !== levelFilter) {
            if (activeAutoTimer) {
              clearTimeout(activeAutoTimer);
              activeAutoTimer = null;
            }
            levelFilter = nextLvl;
            rebuildPool();
            draw();
          }
        });
      });

      const audioBtn = container.querySelector('[data-action="blitz-audio"]');
      if (audioBtn && current) {
        audioBtn.addEventListener('click', () => {
          onPlayAudio({
            audioKey: current.audioKey,
            fallbackText: current.fallbackText,
            rate: 1.0,
            buttonEl: audioBtn
          });
        });
      }

      container.querySelectorAll('[data-art-btn]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const art = btn.getAttribute('data-art-btn');
          if (art) handleAnswer(art);
        });
      });
    }

    rebuildPool();
    attachKeyShortcuts();
    draw();
  }

  /* ========================================================================
     2. KOREJSKI TRENING: WRITE_PAD ([ VJEŽBA ] & [ DIKTAT ])
     ======================================================================== */
  function renderKoreanWritePad(container, props) {
    const { coursesByLevel, vocabPacks = [], onPlayAudio, onStopAudio, onBackToDashboard } = props;

    cleanupInputLabListeners();

    const wordsA1 = extractKoreanWords(coursesByLevel, 'A1', vocabPacks);
    const wordsA2 = extractKoreanWords(coursesByLevel, 'A2', vocabPacks);
    const wordsB1 = extractKoreanWords(coursesByLevel, 'B1', vocabPacks);

    let labMode = 'practice'; // 'practice' (VJEŽBA) | 'dictation' (DIKTAT)
    let contentFilter = 'letters'; // 'letters' | 'a1' | 'a2' | 'b1'
    let showGuide = true;
    let revealed = false;

    // Stanje za DIKTAT
    let isRevealed = false;
    let dictationCount = 0;

    let queue = HANGUL_LETTERS.slice();
    let idx = 0;

    // Potezi za crtanje: niz poligona [{ points: [{x, y}] }]
    let strokes = [];
    let activeStroke = null;

    function getCurrentItem() {
      return queue[idx] || { char: '한', hr: 'Hangul', pronunciationHr: 'han', audioKey: null };
    }

    function playCurrentAudio(rate, buttonEl) {
      const current = getCurrentItem();
      onPlayAudio({
        audioKey: current.audioKey || null,
        fallbackText: current.char,
        rate: rate || 1.0,
        buttonEl: buttonEl || null
      });
    }

    function rebuildQueue(shouldAutoPlay) {
      if (contentFilter === 'letters') {
        queue = labMode === 'dictation' ? shuffleArray(HANGUL_LETTERS) : HANGUL_LETTERS.slice();
      } else if (contentFilter === 'a1') {
        queue = shuffleArray(wordsA1);
      } else if (contentFilter === 'a2') {
        queue = shuffleArray(wordsA2);
      } else {
        queue = shuffleArray(wordsB1);
      }
      idx = 0;
      revealed = false;
      isRevealed = false;
      strokes = [];
      activeStroke = null;
      draw();
      if (shouldAutoPlay && labMode === 'dictation') {
        setTimeout(() => playCurrentAudio(1.0, null), 120);
      }
    }

    function handleDictationPrimaryAction() {
      if (labMode !== 'dictation') return;
      if (!isRevealed) {
        // Korak 1 -> Otkrij točan znak gore desno (ne briši crtež!) i pusti zvuk za potvrdu
        isRevealed = true;
        draw();
        playCurrentAudio(1.0, null);
      } else {
        // Korak 2 -> Očisti platno, sakrij znak gore desno, učitaj sljedeće i pusti novi zvuk
        onStopAudio();
        dictationCount += 1;
        idx += 1;
        if (idx >= queue.length) {
          queue = shuffleArray(
            contentFilter === 'letters'
              ? HANGUL_LETTERS
              : (contentFilter === 'a1' ? wordsA1 : (contentFilter === 'a2' ? wordsA2 : wordsB1))
          );
          idx = 0;
        }
        isRevealed = false;
        strokes = [];
        activeStroke = null;
        draw();
        setTimeout(() => playCurrentAudio(1.0, null), 120);
      }
    }

    function attachDictationKeyShortcuts() {
      cleanupInputLabListeners();
      activeKeyHandler = (e) => {
        if (labMode !== 'dictation') return;
        const tag = (e.target && e.target.tagName) || '';
        if (tag === 'INPUT' || tag === 'TEXTAREA') return;
        if (e.code === 'Space' || e.key === 'Enter') {
          e.preventDefault();
          handleDictationPrimaryAction();
        }
      };
      global.document.addEventListener('keydown', activeKeyHandler);
    }

    function setupCanvas() {
      const canvas = container.querySelector('#write-pad-canvas');
      if (!canvas) return;

      const ctx = canvas.getContext('2d');
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(global.devicePixelRatio || 1, 2);
      const cssW = Math.max(260, Math.floor(rect.width));
      const cssH = Math.max(240, Math.floor(rect.height));

      canvas.width = Math.floor(cssW * dpr);
      canvas.height = Math.floor(cssH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      function getStrokeColor() {
        const theme = global.document.documentElement.getAttribute('data-theme');
        return theme === 'dark' ? '#F3F3F0' : '#1A1A1A';
      }

      function redrawStrokes() {
        ctx.clearRect(0, 0, cssW, cssH);
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.lineWidth = 6;
        ctx.strokeStyle = getStrokeColor();

        strokes.forEach((stroke) => {
          const pts = stroke.points;
          if (!pts || !pts.length) return;
          ctx.beginPath();
          if (pts.length === 1) {
            ctx.arc(pts[0].x, pts[0].y, 3, 0, Math.PI * 2);
            ctx.fillStyle = getStrokeColor();
            ctx.fill();
            return;
          }
          ctx.moveTo(pts[0].x, pts[0].y);
          for (let i = 1; i < pts.length; i += 1) {
            ctx.lineTo(pts[i].x, pts[i].y);
          }
          ctx.stroke();
        });
      }

      function getCanvasPoint(e) {
        const b = canvas.getBoundingClientRect();
        return {
          x: e.clientX - b.left,
          y: e.clientY - b.top
        };
      }

      canvas.addEventListener('pointerdown', (e) => {
        if (labMode === 'dictation' && isRevealed) return;
        e.preventDefault();
        if (canvas.setPointerCapture) {
          try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
        }
        const pt = getCanvasPoint(e);
        activeStroke = { points: [pt] };
        strokes.push(activeStroke);
        redrawStrokes();
      });

      canvas.addEventListener('pointermove', (e) => {
        if (!activeStroke) return;
        e.preventDefault();
        const pt = getCanvasPoint(e);
        activeStroke.points.push(pt);
        redrawStrokes();
      });

      const endStroke = (e) => {
        if (!activeStroke) return;
        e.preventDefault();
        activeStroke = null;
      };

      canvas.addEventListener('pointerup', endStroke);
      canvas.addEventListener('pointercancel', endStroke);
      canvas.addEventListener('pointerleave', (e) => {
        if (activeStroke && e.buttons === 0) activeStroke = null;
      });

      redrawStrokes();
    }

    function draw() {
      const current = getCurrentItem();
      const isDictation = labMode === 'dictation';
      const showPracticeGhost = !isDictation && (showGuide || revealed);
      const showDictationOverlay = isDictation && isRevealed;

      const charFontSize = current.char.length <= 1
        ? 'clamp(7.5rem, 22vw, 10.5rem)'
        : (current.char.length <= 3 ? 'clamp(4.5rem, 14vw, 6.8rem)' : 'clamp(3rem, 9vw, 4.6rem)');

      container.innerHTML = `
        <div class="lesson-nav-bar">
          <div class="back-bar-left">
            <button type="button" class="hw-key" data-action="lab-back">
              ${Icons.arrowLeft}
              <span>NAZAD</span>
            </button>
            <span class="back-bar-title mono">KR // INPUT_LAB · WRITE_PAD (${isDictation ? 'DIKTAT' : 'VJEŽBA'})</span>
          </div>

          <div class="mode-key-group" role="group" aria-label="Način rada WRITE_PAD">
            <button type="button" class="hw-key hw-key--sm ${!isDictation ? 'hw-key--accent' : ''}" data-wp-labmode="practice">
              <span class="hw-led ${!isDictation ? 'is-on' : ''}" style="${!isDictation ? 'background:#fff;' : ''}"></span>
              <span>VJEŽBA</span>
            </button>
            <button type="button" class="hw-key hw-key--sm ${isDictation ? 'hw-key--accent' : ''}" data-wp-labmode="dictation">
              <span class="hw-led ${isDictation ? 'is-on' : ''}" style="${isDictation ? 'background:#fff;' : ''}"></span>
              <span>DIKTAT</span>
            </button>
          </div>
        </div>

        <section class="hw-chassis">
          ${renderScrews()}

          <div class="tech-strip">
            <div class="mode-key-group" role="group" aria-label="Odabir vježbe pisanja">
              <button type="button" class="hw-key hw-key--sm ${contentFilter === 'letters' ? 'hw-key--dark' : ''}" data-wp-filter="letters">SLOVA (${HANGUL_LETTERS.length})</button>
              <button type="button" class="hw-key hw-key--sm ${contentFilter === 'a1' ? 'hw-key--dark' : ''}" data-wp-filter="a1">RIJEČI A1 (${wordsA1.length})</button>
              <button type="button" class="hw-key hw-key--sm ${contentFilter === 'a2' ? 'hw-key--dark' : ''}" data-wp-filter="a2">RIJEČI A2 (${wordsA2.length})</button>
              ${wordsB1.length ? `<button type="button" class="hw-key hw-key--sm ${contentFilter === 'b1' ? 'hw-key--dark' : ''}" data-wp-filter="b1">RIJEČI B1 (${wordsB1.length})</button>` : ''}
            </div>

            ${isDictation ? `
              <div style="display: inline-flex; gap: 12px; align-items: center;">
                <span class="mono" style="color: var(--signal-orange); font-weight: 700;">ODRAĐENO: ${String(dictationCount).padStart(2, '0')}</span>
                <span class="mono" style="font-size: 0.68rem; color: var(--text-muted);">[SPACE / ENTER]</span>
              </div>
            ` : `
              <div style="display: inline-flex; align-items: center; gap: 8px; flex-wrap: wrap;">
                ${renderHardwareToggle({
                  idAttr: 'wp-guide-toggle',
                  label: 'VODIČ',
                  checked: showGuide
                })}
                ${!showGuide ? `
                  <button type="button" class="hw-key hw-key--sm ${revealed ? 'hw-key--accent' : ''}" data-action="wp-reveal">
                    <span>${revealed ? 'SAKRIJ' : 'OTKRIJ'}</span>
                  </button>
                ` : ''}
              </div>
            `}
          </div>

          ${isDictation ? `
            <div class="dictation-audio-bar">
              <div style="min-width: 0;">
                <div class="mono" style="font-size: 0.66rem; color: var(--signal-orange); font-weight: 700;">
                  AUDIO DIKTAT // ${String(idx + 1).padStart(2, '0')} / ${String(queue.length).padStart(2, '0')}
                </div>
                <div class="wp-prompt-hr">
                  ${contentFilter === 'letters'
                    ? 'Poslušaj glas i napiši Hangul slovo iz glave'
                    : `Značenje: ${escapeHtml(current.hr)}`
                  }
                </div>
              </div>

              <div class="audio-pair">
                <button type="button" class="hw-key hw-key--dark" data-action="wp-listen-normal">
                  <span class="hw-led is-audio-led"></span>
                  ${Icons.speaker}
                  <span>PONOVI ZVUK</span>
                </button>
                <button type="button" class="hw-key hw-key--sm" data-action="wp-listen-slow" title="Usporeni izgovor 0.7x">
                  <span>0.7x</span>
                </button>
              </div>
            </div>
          ` : `
            <div class="wp-prompt-bar">
              <div>
                <div class="mono" style="font-size: 0.66rem; color: var(--text-muted); margin-bottom: 2px;">
                  ${showGuide ? 'PRECRTAJ HANGUL NA PLATNU' : 'NAPIŠI IZ GLAVE (VODIČ ISKLJUČEN)'} · ${String(idx + 1).padStart(2, '0')} / ${String(queue.length).padStart(2, '0')}
                </div>
                <div class="wp-prompt-hr">${escapeHtml(current.hr)}</div>
                ${(showGuide || revealed) ? `
                  <div class="wp-prompt-target" lang="ko">
                    ${escapeHtml(current.char)}
                    ${current.pronunciationHr ? `<span class="mono" style="font-size: 0.78rem; color: var(--text-secondary); margin-left: 8px;">[${escapeHtml(current.pronunciationHr)}]</span>` : ''}
                  </div>
                ` : ''}
              </div>
            </div>
          `}

          <div class="write-pad-well ${showDictationOverlay ? 'is-checked' : ''}">
            <div class="write-pad-crosshair" aria-hidden="true"></div>
            ${showPracticeGhost ? `
              <div class="write-pad-ghost ${revealed && !showGuide ? 'is-revealed' : ''}" lang="ko" style="font-size: ${charFontSize};" aria-hidden="true">
                ${escapeHtml(current.char)}
              </div>
            ` : ''}
            <canvas id="write-pad-canvas" class="write-pad-canvas"></canvas>
            ${showDictationOverlay ? `
              <div class="write-pad-answer-box" role="status" aria-live="polite">
                <span class="write-pad-answer-tag mono">TOČNO</span>
                <div class="write-pad-answer-char" lang="ko">${escapeHtml(current.char)}</div>
                <div class="write-pad-answer-pron mono">${escapeHtml(current.pronunciationHr || current.romanization || current.hr)}</div>
                ${contentFilter !== 'letters'
                  ? `<div class="write-pad-answer-hr">${escapeHtml(current.hr)}</div>`
                  : ''
                }
              </div>
            ` : ''}
          </div>

          ${isDictation ? `
            <div class="wp-controls-row wp-controls-3">
              <button type="button" class="hw-key" data-action="wp-undo" ${isRevealed ? 'disabled' : ''}>
                <span>PONIŠTI</span>
              </button>
              <button type="button" class="hw-key" data-action="wp-clear" ${isRevealed ? 'disabled' : ''}>
                <span>OBRIŠI</span>
              </button>
              <button
                type="button"
                class="hw-key ${isRevealed ? 'hw-key--accent' : 'hw-key--dark'}"
                data-action="wp-dictation-primary"
              >
                <span>${isRevealed ? 'SLJEDEĆE →' : 'PROVJERI'}</span>
              </button>
            </div>
          ` : `
            <div class="wp-controls-row">
              <button type="button" class="hw-key" data-action="wp-undo">
                <span>PONIŠTI</span>
              </button>

              <button type="button" class="hw-key" data-action="wp-clear">
                <span>OBRIŠI</span>
              </button>

              <button type="button" class="hw-key" data-action="wp-listen-normal">
                <span class="hw-led is-audio-led"></span>
                ${Icons.speaker}
                <span>SLUŠAJ</span>
              </button>

              <button type="button" class="hw-key hw-key--accent" data-action="wp-next">
                <span>SLJEDEĆE →</span>
              </button>
            </div>
          `}
        </section>
      `;

      setupCanvas();

      const backBtn = container.querySelector('[data-action="lab-back"]');
      if (backBtn) {
        backBtn.addEventListener('click', () => {
          onStopAudio();
          onBackToDashboard();
        });
      }

      container.querySelectorAll('[data-wp-labmode]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const next = btn.getAttribute('data-wp-labmode');
          if (next && next !== labMode) {
            onStopAudio();
            labMode = next;
            rebuildQueue(true);
          }
        });
      });

      container.querySelectorAll('[data-wp-filter]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const nextFilter = btn.getAttribute('data-wp-filter');
          if (nextFilter && nextFilter !== contentFilter) {
            onStopAudio();
            contentFilter = nextFilter;
            rebuildQueue(true);
          }
        });
      });

      const guideToggle = container.querySelector('[data-toggle-id="wp-guide-toggle"]');
      if (guideToggle) {
        guideToggle.addEventListener('click', () => {
          showGuide = !showGuide;
          revealed = false;
          draw();
        });
      }

      const revealBtn = container.querySelector('[data-action="wp-reveal"]');
      if (revealBtn) {
        revealBtn.addEventListener('click', () => {
          revealed = !revealed;
          draw();
        });
      }

      const undoBtn = container.querySelector('[data-action="wp-undo"]');
      if (undoBtn) {
        undoBtn.addEventListener('click', () => {
          if (strokes.length) {
            strokes.pop();
            setupCanvas();
          }
        });
      }

      const clearBtn = container.querySelector('[data-action="wp-clear"]');
      if (clearBtn) {
        clearBtn.addEventListener('click', () => {
          strokes = [];
          activeStroke = null;
          setupCanvas();
        });
      }

      const listenNormal = container.querySelector('[data-action="wp-listen-normal"]');
      if (listenNormal) {
        listenNormal.addEventListener('click', () => playCurrentAudio(1.0, listenNormal));
      }

      const listenSlow = container.querySelector('[data-action="wp-listen-slow"]');
      if (listenSlow) {
        listenSlow.addEventListener('click', () => playCurrentAudio(0.7, listenSlow));
      }

      const primaryBtn = container.querySelector('[data-action="wp-dictation-primary"]');
      if (primaryBtn) {
        primaryBtn.addEventListener('click', handleDictationPrimaryAction);
      }

      const nextBtn = container.querySelector('[data-action="wp-next"]');
      if (nextBtn) {
        nextBtn.addEventListener('click', () => {
          onStopAudio();
          idx = (idx + 1) % Math.max(1, queue.length);
          revealed = false;
          strokes = [];
          activeStroke = null;
          draw();
        });
      }
    }

    attachDictationKeyShortcuts();
    draw();
  }

  /* ========================================================================
     3. BESKONAČNI TRENING REČENICA (SLAGANJE / DOPUNI / DIKTAT / TIPKAJ)
     ======================================================================== */

  function stripPunct(token) {
    return String(token || '').replace(/^[.,?!;:"'„“()\[\]]+|[.,?!;:"'„“()\[\]]+$/g, '').trim();
  }

  function normalizeSentenceForCheck(str) {
    return String(str || '')
      .toLowerCase()
      .replace(/[.,?!;:"'„“()\[\]—–-]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function extractSentencePairs(coursesByLevel, vocabPacks = []) {
    const out = [];
    const seen = new Set();

    function pushSentence(levelId, moduleCode, text, hr, audioKey) {
      const cleanText = String(text || '').trim();
      const cleanHr = String(hr || '').trim();
      if (!cleanText || !cleanHr || !audioKey) return;
      const tokens = cleanText.split(/\s+/).map(stripPunct).filter(Boolean);
      if (tokens.length < 2) return;

      const dedupKey = normalizeSentenceForCheck(cleanText);
      if (!dedupKey || seen.has(dedupKey)) return;
      seen.add(dedupKey);

      out.push({
        id: audioKey,
        levelId: levelId || 'A1',
        moduleCode: moduleCode || levelId || 'A1',
        text: cleanText,
        hr: cleanHr,
        audioKey,
        tokens
      });
    }

    Object.keys(coursesByLevel || {}).forEach((lvlId) => {
      const course = coursesByLevel[lvlId];
      if (!course) return;
      (course.modules || []).forEach((mod) => {
        const modCode = mod.code || `M_${String(mod.order).padStart(2, '0')}`;
        (mod.items || []).forEach((item) => {
          const exs = getItemExamples(item);
          exs.forEach((ex) => pushSentence(lvlId, modCode, ex.text, ex.hr, ex.audioKey));
        });
      });
    });

    (vocabPacks || []).forEach((vp) => {
      if (!vp) return;
      const lvlId = vp.level || 'A1';
      const exs = getItemExamples(vp);
      exs.forEach((ex) => pushSentence(lvlId, `VP_${lvlId}`, ex.text, ex.hr, ex.audioKey));
    });

    return out;
  }

  function renderEndlessSentenceDrills(stageEl, props, initialMode) {
    cleanupInputLabListeners();

    const {
      languageConfig,
      coursesByLevel,
      vocabPacks = [],
      initialLevelFilter,
      onPlayAudio,
      onStopAudio
    } = props;

    const langId = (languageConfig && languageConfig.id) || 'ko';
    const allSentences = extractSentencePairs(coursesByLevel, vocabPacks);
    const enabledLevels = Object.keys(coursesByLevel || {});
    let levelFilter = (initialLevelFilter && enabledLevels.includes(initialLevelFilter)) ? initialLevelFilter : 'all';
    let drillMode = initialMode || 'slag'; // 'slag' | 'dopuni' | 'diktat' | 'tipkaj'

    let queue = [];
    let queueIdx = 0;
    let streak = 0;
    let solvedCount = 0;

    // Stanje za trenutnu rečenicu
    let currentChallenge = null;
    let selectedIndices = [];
    let typedValue = '';
    let resultState = null; // null | { isCorrect, userText, correctText }

    function getFilteredPool() {
      return allSentences.filter((s) => levelFilter === 'all' || s.levelId === levelFilter);
    }

    function pickDistractorWords(pool, excludeSet, count) {
      const candidates = [];
      const seen = new Set(excludeSet);
      const shuffledPool = shuffleArray(pool);
      for (let i = 0; i < shuffledPool.length && candidates.length < count * 3; i += 1) {
        const toks = shuffledPool[i].tokens || [];
        for (let j = 0; j < toks.length; j += 1) {
          const w = toks[j];
          const norm = w.toLowerCase();
          if (w.length >= 2 && !seen.has(norm)) {
            seen.add(norm);
            candidates.push(w);
          }
        }
      }
      return shuffleArray(candidates).slice(0, count);
    }

    function prepareChallenge(sentence) {
      if (!sentence) return null;
      const pool = getFilteredPool();
      const tokens = sentence.tokens.slice();

      if (drillMode === 'slag') {
        const excludeSet = new Set(tokens.map((t) => t.toLowerCase()));
        const trapCount = tokens.length <= 4 ? 3 : 2;
        const traps = pickDistractorWords(pool, excludeSet, trapCount);
        const bank = shuffleArray(
          tokens.map((w) => ({ word: w, isTrap: false }))
            .concat(traps.map((w) => ({ word: w, isTrap: true })))
        );
        return { sentence, bank };
      }

      if (drillMode === 'dopuni') {
        const rawWords = sentence.text.split(/\s+/);
        // Odaberi najprikladniju ključnu riječ (preferira >= 3 znaka)
        const goodIndices = rawWords
          .map((rw, idx) => ({ idx, clean: stripPunct(rw) }))
          .filter((o) => o.clean.length >= 3);
        const pickPool = goodIndices.length ? goodIndices : rawWords.map((rw, idx) => ({ idx, clean: stripPunct(rw) })).filter((o) => o.clean.length > 0);
        const chosen = pickPool[Math.floor(Math.random() * pickPool.length)] || { idx: 0, clean: tokens[0] };
        const maskedSentence = rawWords
          .map((rw, idx) => (idx === chosen.idx ? '[ _____ ]' : rw))
          .join(' ');
        const distractors = pickDistractorWords(pool, new Set([chosen.clean.toLowerCase()]), 3);
        const options = shuffleArray([chosen.clean, ...distractors]);
        return {
          sentence,
          maskedSentence,
          targetWord: chosen.clean,
          options
        };
      }

      if (drillMode === 'diktat') {
        const bank = shuffleArray(tokens.map((w) => ({ word: w, isTrap: false })));
        return { sentence, bank };
      }

      // 'tipkaj'
      return { sentence };
    }

    function autoPlayDictationIfNeeded() {
      if (drillMode !== 'diktat' || !currentChallenge || resultState) return;
      setTimeout(() => {
        if (!stageEl.isConnected || drillMode !== 'diktat' || resultState) return;
        const btn = stageEl.querySelector('[data-sd-audio="1"]');
        onPlayAudio({
          audioKey: currentChallenge.sentence.audioKey,
          fallbackText: currentChallenge.sentence.text,
          rate: 1.0,
          buttonEl: btn
        });
      }, 80);
    }

    function loadCurrentFromQueue() {
      const pool = getFilteredPool();
      if (!pool.length) {
        currentChallenge = null;
        return;
      }
      if (!queue.length || queueIdx >= queue.length) {
        queue = shuffleArray(pool);
        queueIdx = 0;
      }
      currentChallenge = prepareChallenge(queue[queueIdx]);
      selectedIndices = [];
      typedValue = '';
      resultState = null;
    }

    function resetQueue() {
      onStopAudio();
      const pool = getFilteredPool();
      queue = shuffleArray(pool);
      queueIdx = 0;
      loadCurrentFromQueue();
      draw();
      autoPlayDictationIfNeeded();
    }

    function advanceNext() {
      onStopAudio();
      queueIdx += 1;
      loadCurrentFromQueue();
      draw();
      autoPlayDictationIfNeeded();
    }

    function applyResult(isCorrect, userText, correctText) {
      if (!currentChallenge || resultState) return;
      resultState = { isCorrect, userText, correctText };

      if (isCorrect) {
        streak += 1;
        solvedCount += 1;
        playSfx('easy');
        if (global.KorakServices && global.KorakServices.storage && global.KorakServices.storage.logActivityPoints) {
          global.KorakServices.storage.logActivityPoints(1);
        }
      } else {
        streak = 0;
        playSfx('again');
        if (global.KorakServices && global.KorakServices.storage && global.KorakServices.storage.recordVaultError) {
          global.KorakServices.storage.recordVaultError({
            id: currentChallenge.sentence.id,
            langId,
            level: currentChallenge.sentence.levelId,
            source: 'INPUT_LAB',
            prompt: currentChallenge.sentence.hr,
            answer: currentChallenge.sentence.text,
            audio: currentChallenge.sentence.audioKey
          });
        }
        // Ubaci pogriješenu rečenicu ponovno 3-4 mjesta kasnije u red
        const remaining = queue.length - 1 - queueIdx;
        const offset = remaining >= 4 ? 4 : Math.max(1, remaining + 1);
        const insertAt = Math.min(queueIdx + offset, queue.length);
        queue.splice(insertAt, 0, currentChallenge.sentence);
      }

      draw();

      if (isCorrect) {
        setTimeout(() => {
          if (!stageEl.isConnected || !currentChallenge) return;
          const btn = stageEl.querySelector('[data-sd-audio="1"]');
          onPlayAudio({
            audioKey: currentChallenge.sentence.audioKey,
            fallbackText: currentChallenge.sentence.text,
            rate: 1.0,
            buttonEl: btn
          });
        }, 70);
      }
    }

    function checkCurrentAnswer() {
      if (!currentChallenge || resultState) return;
      const sent = currentChallenge.sentence;

      if (drillMode === 'slag' || drillMode === 'diktat') {
        if (!selectedIndices.length) return;
        const built = selectedIndices.map((idx) => currentChallenge.bank[idx].word).join(' ');
        const ok = normalizeSentenceForCheck(built) === normalizeSentenceForCheck(sent.text);
        applyResult(ok, built, sent.text);
      } else if (drillMode === 'tipkaj') {
        const trimmed = typedValue.trim();
        if (!trimmed) return;
        const ok = normalizeSentenceForCheck(trimmed) === normalizeSentenceForCheck(sent.text);
        applyResult(ok, trimmed, sent.text);
      }
    }

    function bindEnterKey() {
      cleanupInputLabListeners();
      activeKeyHandler = (e) => {
        if (!stageEl.isConnected) {
          cleanupInputLabListeners();
          return;
        }
        if (e.key === 'Enter' && !e.repeat) {
          if (resultState) {
            e.preventDefault();
            advanceNext();
          } else if (drillMode === 'tipkaj' && typedValue.trim()) {
            e.preventDefault();
            checkCurrentAnswer();
          } else if ((drillMode === 'slag' || drillMode === 'diktat') && selectedIndices.length > 0) {
            e.preventDefault();
            checkCurrentAnswer();
          }
        }
      };
      global.document.addEventListener('keydown', activeKeyHandler);
    }

    function draw() {
      const poolCount = getFilteredPool().length;

      let drillBodyHtml = '';
      if (!currentChallenge) {
        drillBodyHtml = `
          <div class="sub-panel mono" style="text-align:center; padding: 26px;">
            NEMA REČENICA ZA ODABRANU RAZINU.
          </div>
        `;
      } else {
        const sent = currentChallenge.sentence;

        if (drillMode === 'slag') {
          const chosenHtml = selectedIndices.length
            ? selectedIndices.map((bIdx, pos) => `
                <button type="button" class="hw-key hw-key--sm hw-key--accent" data-sd-rem="${pos}" ${resultState ? 'disabled' : ''}>
                  ${escapeHtml(currentChallenge.bank[bIdx].word)}
                </button>
              `).join('')
            : `<span class="mono" style="font-size: 0.72rem; color: var(--text-muted);">KLIKNI BLOKOVE ISPOD (PAZI NA ZAMKE!)</span>`;

          const bankHtml = currentChallenge.bank.map((blk, bIdx) => {
            const used = selectedIndices.includes(bIdx);
            return `
              <button type="button" class="hw-key hw-key--sm" data-sd-add="${bIdx}" ${used || resultState ? 'disabled' : ''}>
                ${escapeHtml(blk.word)}
              </button>
            `;
          }).join('');

          drillBodyHtml = `
            <div class="sd-prompt-lcd">
              <div class="mono sd-prompt-tag">SLAGANJE // ${escapeHtml(sent.levelId)} · ${escapeHtml(sent.moduleCode)}</div>
              <div class="sd-prompt-hr">${escapeHtml(sent.hr)}</div>
            </div>

            <div class="exam-sb-tray sd-wrap-tray">${chosenHtml}</div>
            <div class="exam-sb-bank sd-wrap-bank">${bankHtml}</div>

            ${!resultState ? `
              <div class="sd-action-row">
                ${selectedIndices.length > 0 ? `<button type="button" class="hw-key hw-key--sm" data-sd-clear>PONIŠTI</button>` : '<span></span>'}
                <button type="button" class="hw-key hw-key--accent" data-sd-check ${selectedIndices.length === 0 ? 'disabled' : ''}>
                  PROVJERI [ENTER]
                </button>
              </div>
            ` : ''}
          `;
        } else if (drillMode === 'dopuni') {
          drillBodyHtml = `
            <div class="sd-prompt-lcd">
              <div class="mono sd-prompt-tag">DOPUNI // ${escapeHtml(sent.levelId)} · ${escapeHtml(sent.moduleCode)}</div>
              <div class="sd-cloze-sentence" lang="${escapeHtml(langId)}" style="${langId === 'de' ? 'font-family: var(--font-sans);' : ''}">
                ${escapeHtml(currentChallenge.maskedSentence)}
              </div>
              <div class="sd-prompt-hr-sub">${escapeHtml(sent.hr)}</div>
            </div>

            <div class="sd-cloze-grid">
              ${currentChallenge.options.map((opt) => {
                let extraClass = '';
                if (resultState) {
                  if (opt.toLowerCase() === currentChallenge.targetWord.toLowerCase()) extraClass = 'is-cloze-right';
                  else if (opt === resultState.userText) extraClass = 'is-cloze-wrong';
                }
                return `
                  <button type="button" class="hw-key sd-cloze-btn ${extraClass}" data-sd-cloze="${escapeHtml(opt)}" ${resultState ? 'disabled' : ''}>
                    ${escapeHtml(opt)}
                  </button>
                `;
              }).join('')}
            </div>
          `;
        } else if (drillMode === 'diktat') {
          const chosenHtml = selectedIndices.length
            ? selectedIndices.map((bIdx, pos) => `
                <button type="button" class="hw-key hw-key--sm hw-key--accent" data-sd-rem="${pos}" ${resultState ? 'disabled' : ''}>
                  ${escapeHtml(currentChallenge.bank[bIdx].word)}
                </button>
              `).join('')
            : `<span class="mono" style="font-size: 0.72rem; color: var(--text-muted);">POSLUŠAJ I SLOŽI TOČNO ONO ŠTO ČUJEŠ...</span>`;

          const bankHtml = currentChallenge.bank.map((blk, bIdx) => {
            const used = selectedIndices.includes(bIdx);
            return `
              <button type="button" class="hw-key hw-key--sm" data-sd-add="${bIdx}" ${used || resultState ? 'disabled' : ''}>
                ${escapeHtml(blk.word)}
              </button>
            `;
          }).join('');

          drillBodyHtml = `
            <div class="sd-prompt-lcd">
              <div class="mono sd-prompt-tag">DIKTAT // ${escapeHtml(sent.levelId)} · ${escapeHtml(sent.moduleCode)}</div>
              <div class="audio-pair" style="justify-content:center; margin: 10px 0 4px;">
                <button type="button" class="hw-key hw-key--accent sd-big-audio" data-sd-audio="1">
                  <span class="hw-led is-audio-led"></span>
                  ${Icons.speaker} <span>POSLUŠAJ 1.0x</span>
                </button>
                <button type="button" class="hw-key" data-sd-audio="0.75" style="background:#2A2A28; color:#E8E8E3; border-color:#555;">
                  <span class="hw-led is-audio-led"></span>
                  ${Icons.speaker} <span>0.75x</span>
                </button>
              </div>
              ${resultState ? `<div class="sd-prompt-hr-sub" style="margin-top: 8px; color: #E8E8E3;">${escapeHtml(sent.hr)}</div>` : ''}
            </div>

            <div class="exam-sb-tray sd-wrap-tray">${chosenHtml}</div>
            <div class="exam-sb-bank sd-wrap-bank">${bankHtml}</div>

            ${!resultState ? `
              <div class="sd-action-row">
                ${selectedIndices.length > 0 ? `<button type="button" class="hw-key hw-key--sm" data-sd-clear>PONIŠTI</button>` : '<span></span>'}
                <button type="button" class="hw-key hw-key--accent" data-sd-check ${selectedIndices.length === 0 ? 'disabled' : ''}>
                  PROVJERI [ENTER]
                </button>
              </div>
            ` : ''}
          `;
        } else {
          // 'tipkaj'
          drillBodyHtml = `
            <div class="sd-prompt-lcd">
              <div class="mono sd-prompt-tag">TIPKAJ // HARDCORE PRIJEVOD · ${escapeHtml(sent.levelId)} · ${escapeHtml(sent.moduleCode)}</div>
              <div class="sd-prompt-hr">${escapeHtml(sent.hr)}</div>
            </div>

            <div class="sd-type-box">
              <input
                type="text"
                id="sd-type-input"
                class="sd-type-input"
                value="${escapeHtml(typedValue)}"
                placeholder="${langId === 'de' ? 'Upiši njemački prijevod...' : 'Upiši korejski prijevod (Hangul)...'}"
                autocomplete="off"
                autocorrect="off"
                autocapitalize="off"
                spellcheck="false"
                ${resultState ? 'disabled' : ''}
              />
            </div>

            ${!resultState ? `
              <div class="sd-action-row">
                <span class="mono" style="font-size: 0.68rem; color: var(--text-muted);">INTERPUNKCIJA I VELIKA SLOVA SE IGNORIRAJU</span>
                <button type="button" class="hw-key hw-key--accent" data-sd-check>
                  PROVJERI [ENTER]
                </button>
              </div>
            ` : ''}
          `;
        }

        if (resultState) {
          drillBodyHtml += `
            <div class="sd-feedback-box ${resultState.isCorrect ? 'is-ok' : 'is-err'}">
              <div class="sd-feedback-head">
                <span class="mono" style="font-weight: 700;">
                  ${resultState.isCorrect ? '✓ TOČNO!' : '✕ NETOČNO · VRAĆENO U RED ZA PONAVLJANJE'}
                </span>
                <button type="button" class="hw-key hw-key--sm" data-sd-audio="1">
                  <span class="hw-led is-audio-led"></span>
                  ${Icons.speaker} <span>SLUŠAJ</span>
                </button>
              </div>
              ${!resultState.isCorrect ? `
                <div class="exam-mistake-compare" style="margin-top: 6px;">
                  <div class="exam-ans-wrong"><span class="mono">TVOJ UNOS:</span> ${escapeHtml(resultState.userText)}</div>
                  <div class="exam-ans-right"><span class="mono">TOČAN ODGOVOR:</span> ${escapeHtml(resultState.correctText)}</div>
                </div>
              ` : `
                <div style="font-size: 0.96rem; font-weight: 600; margin-top: 4px;" lang="${escapeHtml(langId)}">
                  ${escapeHtml(sent.text)}
                </div>
              `}
              <div style="display: flex; justify-content: flex-end; margin-top: 10px;">
                <button type="button" class="hw-key hw-key--accent" data-sd-next>
                  SLJEDEĆA → [ENTER]
                </button>
              </div>
            </div>
          `;
        }
      }

      stageEl.innerHTML = `
        <section class="hw-chassis" style="padding: 16px;">
          ${renderScrews()}
          <div class="sd-top-bar">
            <div class="mode-key-group" role="group" aria-label="Filter razine rečenica">
              ${enabledLevels.map((lv) => `
                <button type="button" class="hw-key hw-key--sm ${levelFilter === lv ? 'hw-key--accent' : ''}" data-sd-lvl="${escapeHtml(lv)}">[ ${escapeHtml(lv)} ]</button>
              `).join('')}
              <button type="button" class="hw-key hw-key--sm ${levelFilter === 'all' ? 'hw-key--accent' : ''}" data-sd-lvl="all">[ SVE ]</button>
            </div>

            <div class="mono sd-counters">
              <span>STREAK: <strong style="color: ${streak > 0 ? 'var(--signal-orange)' : 'var(--text-primary)'};">${String(streak).padStart(2, '0')}</strong></span>
              <span>RIJEŠENO: <strong>${String(solvedCount).padStart(2, '0')}</strong></span>
              <span style="color: var(--text-muted);">BAZA: ${poolCount}</span>
            </div>
          </div>

          ${drillBodyHtml}
        </section>
      `;

      stageEl.querySelectorAll('[data-sd-lvl]').forEach((btn) => {
        btn.addEventListener('click', () => {
          playSfx('click');
          levelFilter = btn.getAttribute('data-sd-lvl') || 'all';
          resetQueue();
        });
      });

      stageEl.querySelectorAll('[data-sd-add]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (resultState) return;
          const bIdx = Number(btn.getAttribute('data-sd-add'));
          if (!selectedIndices.includes(bIdx)) {
            playSfx('click');
            selectedIndices.push(bIdx);
            draw();
          }
        });
      });

      stageEl.querySelectorAll('[data-sd-rem]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (resultState) return;
          const pos = Number(btn.getAttribute('data-sd-rem'));
          playSfx('click');
          selectedIndices.splice(pos, 1);
          draw();
        });
      });

      const clearBtn = stageEl.querySelector('[data-sd-clear]');
      if (clearBtn) {
        clearBtn.addEventListener('click', () => {
          playSfx('click');
          selectedIndices = [];
          draw();
        });
      }

      stageEl.querySelectorAll('[data-sd-cloze]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (resultState || !currentChallenge) return;
          const chosen = btn.getAttribute('data-sd-cloze') || '';
          const ok = chosen.toLowerCase() === currentChallenge.targetWord.toLowerCase();
          applyResult(ok, chosen, currentChallenge.sentence.text);
        });
      });

      const typeInput = stageEl.querySelector('#sd-type-input');
      if (typeInput) {
        typeInput.addEventListener('input', () => {
          typedValue = typeInput.value;
        });
        if (!resultState) {
          setTimeout(() => {
            try { typeInput.focus(); } catch (_) {}
          }, 30);
        }
      }

      const checkBtn = stageEl.querySelector('[data-sd-check]');
      if (checkBtn) checkBtn.addEventListener('click', checkCurrentAnswer);

      const nextBtn = stageEl.querySelector('[data-sd-next]');
      if (nextBtn) nextBtn.addEventListener('click', advanceNext);

      stageEl.querySelectorAll('[data-sd-audio]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (!currentChallenge) return;
          onPlayAudio({
            audioKey: currentChallenge.sentence.audioKey,
            fallbackText: currentChallenge.sentence.text,
            rate: Number(btn.getAttribute('data-sd-audio')) || 1.0,
            buttonEl: btn
          });
        });
      });
    }

    bindEnterKey();
    resetQueue();
  }

  function renderInputLabView(container, props) {
    const langId = (props.languageConfig && props.languageConfig.id) || 'ko';
    const shortCode = (props.languageConfig && props.languageConfig.shortCode) || 'KR';
    const classicLabel = langId === 'de' ? 'DER/DIE/DAS' : 'WRITE_PAD';
    let activeLabTab = 'classic'; // 'classic' | 'slag' | 'dopuni' | 'diktat' | 'tipkaj'

    function drawShell() {
      cleanupInputLabListeners();
      if (props.onStopAudio) props.onStopAudio();

      container.innerHTML = `
        <div class="il-safe-header">
          <button type="button" class="hw-key exam-exit-btn" data-il-action="back">
            ${Icons.arrowLeft}
            <span>NAZAD</span>
          </button>
          <span class="mono" style="font-size: 0.76rem; font-weight: 700;">
            ${escapeHtml(shortCode)} // INPUT_LAB
          </span>
        </div>

        <section class="hw-chassis il-mode-switcher-chassis" style="padding: 12px 14px; margin-bottom: 14px;">
          <div class="mode-key-group il-mode-tabs" role="tablist" aria-label="Načini vježbanja u INPUT_LAB">
            <button type="button" class="hw-key hw-key--sm ${activeLabTab === 'classic' ? 'hw-key--accent' : ''}" data-il-tab="classic">[ ${escapeHtml(classicLabel)} ]</button>
            <button type="button" class="hw-key hw-key--sm ${activeLabTab === 'slag' ? 'hw-key--accent' : ''}" data-il-tab="slag">[ SLAGANJE ]</button>
            <button type="button" class="hw-key hw-key--sm ${activeLabTab === 'dopuni' ? 'hw-key--accent' : ''}" data-il-tab="dopuni">[ DOPUNI ]</button>
            <button type="button" class="hw-key hw-key--sm ${activeLabTab === 'diktat' ? 'hw-key--accent' : ''}" data-il-tab="diktat">[ DIKTAT ]</button>
            <button type="button" class="hw-key hw-key--sm ${activeLabTab === 'tipkaj' ? 'hw-key--accent' : ''}" data-il-tab="tipkaj">[ TIPKAJ ]</button>
          </div>
        </section>

        <div id="il-stage-root"></div>
      `;

      const backBtn = container.querySelector('[data-il-action="back"]');
      if (backBtn) {
        backBtn.addEventListener('click', () => {
          cleanupInputLabListeners();
          if (props.onStopAudio) props.onStopAudio();
          if (props.onBackToDashboard) props.onBackToDashboard();
        });
      }

      container.querySelectorAll('[data-il-tab]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const nextTab = btn.getAttribute('data-il-tab');
          if (!nextTab || nextTab === activeLabTab) return;
          playSfx('click');
          activeLabTab = nextTab;
          drawShell();
        });
      });

      const stageRoot = container.querySelector('#il-stage-root');
      if (!stageRoot) return;

      if (activeLabTab === 'classic') {
        if (langId === 'de') {
          renderGermanArticleBlitz(stageRoot, props);
        } else {
          renderKoreanWritePad(stageRoot, props);
        }
      } else {
        renderEndlessSentenceDrills(stageRoot, props, activeLabTab);
      }
    }

    drawShell();
  }

  global.KorakComponents = global.KorakComponents || {};
  global.KorakComponents.renderInputLabView = renderInputLabView;
  global.KorakComponents.cleanupInputLabListeners = cleanupInputLabListeners;
})(window);
