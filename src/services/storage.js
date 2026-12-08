/**
 * Višejezični servis za lokalnu pohranu (localStorage):
 * - Sav napredak sprema se strogo odvojeno po jeziku: `progressByLanguage[languageId]` (`ko`, `de`...).
 * - Automatski migrira postojeće podatke za korejski u `progressByLanguage.ko` bez gubitka napretka.
 * - Svaki jezik ima vlastite razine (`levelProgress[levelId]`), `completedDialogues`, `activityDates` (`STREAK`),
 *   `wrongAnswers` i `dailyMixDates`.
 */
(function (global) {
  'use strict';

  const SETTINGS_KEY = 'korak_hw_settings_v2';
  const PROGRESS_KEY = 'korak_hw_progress_v2';
  const SRS_KEY = 'srs_progress_v1';
  const EXAM_RESULTS_KEY = 'exam_results_v1';
  const ACTIVITY_LOG_KEY = 'activity_log_v1';
  const ERROR_VAULT_KEY = 'error_vault_v1';
  const READING_PROGRESS_KEY = 'reading_progress_v1';
  const DAY_MS = 24 * 60 * 60 * 1000;
  const TEN_MIN_MS = 10 * 60 * 1000;
  const QUIZ_PASS_THRESHOLD = 80;

  const DEFAULT_SETTINGS = {
    theme: 'light',
    showRomanization: true,        // za Korejski (ko)
    highlightGermanArticles: true, // ČLANOVI U BOJI ON/OFF za Njemački (de)
    showDialogueTranslation: true,
    autoAudio: false,
    learnerNameKo: '토미슬라브',
    selectedLanguageId: 'ko',
    selectedLevelId: 'A1'
  };

  function createEmptyLangProgress() {
    return {
      levelProgress: {
        A1: { masteredItems: {}, quizScores: {} },
        A2: { masteredItems: {}, quizScores: {} },
        B1: { masteredItems: {}, quizScores: {} }
      },
      completedDialogues: {},
      completedReadings: {},
      activityDates: {},
      wrongAnswers: {},
      dailyMixDates: {}
    };
  }

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function safeRead(key, fallback) {
    try {
      const raw = global.localStorage.getItem(key);
      if (!raw) return clone(fallback);
      return Object.assign(clone(fallback), JSON.parse(raw));
    } catch (_) {
      return clone(fallback);
    }
  }

  function safeWrite(key, value) {
    try {
      global.localStorage.setItem(key, JSON.stringify(value));
    } catch (_) {}
  }

  function formatLocalDateKey(dateObj) {
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, '0');
    const d = String(dateObj.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function readRootProgress() {
    let rawObj = {};
    try {
      const raw = global.localStorage.getItem(PROGRESS_KEY);
      if (raw) rawObj = JSON.parse(raw) || {};
    } catch (_) {
      rawObj = {};
    }

    if (!rawObj.progressByLanguage) {
      rawObj.progressByLanguage = {};
    }

    // Migracija ranijeg jednojezičnog formata u progressByLanguage.ko
    if (!rawObj.progressByLanguage.ko) {
      const koData = createEmptyLangProgress();
      if (rawObj.levelProgress) {
        koData.levelProgress = Object.assign(koData.levelProgress, rawObj.levelProgress);
      } else if (rawObj.masteredItems || rawObj.quizScores) {
        koData.levelProgress.A1.masteredItems = rawObj.masteredItems || {};
        koData.levelProgress.A1.quizScores = rawObj.quizScores || {};
      }
      if (rawObj.completedDialogues) koData.completedDialogues = rawObj.completedDialogues;
      if (rawObj.activityDates) koData.activityDates = rawObj.activityDates;
      if (rawObj.wrongAnswers) koData.wrongAnswers = rawObj.wrongAnswers;
      if (rawObj.dailyMixDates) koData.dailyMixDates = rawObj.dailyMixDates;
      rawObj.progressByLanguage.ko = koData;

      delete rawObj.levelProgress;
      delete rawObj.masteredItems;
      delete rawObj.quizScores;
      delete rawObj.completedDialogues;
      delete rawObj.activityDates;
      delete rawObj.wrongAnswers;
      delete rawObj.dailyMixDates;
    }

    if (!rawObj.progressByLanguage.de) {
      rawObj.progressByLanguage.de = createEmptyLangProgress();
    }

    return rawObj;
  }

  function ensureLangBucket(root, langId) {
    const lid = langId || 'ko';
    root.progressByLanguage = root.progressByLanguage || {};
    if (!root.progressByLanguage[lid]) {
      root.progressByLanguage[lid] = createEmptyLangProgress();
    }
    const lp = root.progressByLanguage[lid];
    lp.levelProgress = lp.levelProgress || {};
    if (!lp.levelProgress.A1) lp.levelProgress.A1 = { masteredItems: {}, quizScores: {} };
    if (!lp.levelProgress.A2) lp.levelProgress.A2 = { masteredItems: {}, quizScores: {} };
    lp.completedDialogues = lp.completedDialogues || {};
    lp.completedReadings = lp.completedReadings || {};
    lp.activityDates = lp.activityDates || {};
    lp.wrongAnswers = lp.wrongAnswers || {};
    lp.dailyMixDates = lp.dailyMixDates || {};
    return lp;
  }

  function ensureLevelBucket(langProgress, levelId) {
    const key = levelId || 'A1';
    langProgress.levelProgress = langProgress.levelProgress || {};
    if (!langProgress.levelProgress[key]) {
      langProgress.levelProgress[key] = { masteredItems: {}, quizScores: {} };
    }
    langProgress.levelProgress[key].masteredItems = langProgress.levelProgress[key].masteredItems || {};
    langProgress.levelProgress[key].quizScores = langProgress.levelProgress[key].quizScores || {};
    return langProgress.levelProgress[key];
  }

  function computeStreak(activityDates) {
    const map = activityDates || {};
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const cursor = new Date(today);
    const todayKey = formatLocalDateKey(cursor);

    if (!map[todayKey]) {
      cursor.setDate(cursor.getDate() - 1);
      if (!map[formatLocalDateKey(cursor)]) return 0;
    }

    let streak = 0;
    while (map[formatLocalDateKey(cursor)]) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    }
    return streak;
  }

  function computeWeekMatrix(activityDates) {
    const map = activityDates || {};
    const labels = ['P', 'U', 'S', 'Č', 'P', 'S', 'N'];
    const dayNames = ['Ponedjeljak', 'Utorak', 'Srijeda', 'Četvrtak', 'Petak', 'Subota', 'Nedjelja'];

    const now = new Date();
    now.setHours(0, 0, 0, 0);
    const todayKey = formatLocalDateKey(now);

    const dayOfWeek = (now.getDay() + 6) % 7;
    const monday = new Date(now);
    monday.setDate(now.getDate() - dayOfWeek);

    return labels.map((shortLabel, idx) => {
      const d = new Date(monday);
      d.setDate(monday.getDate() + idx);
      const key = formatLocalDateKey(d);
      return {
        shortLabel,
        fullName: dayNames[idx],
        dateKey: key,
        isActive: Boolean(map[key]),
        isToday: key === todayKey
      };
    });
  }

  function readSrsRoot() {
    try {
      const raw = global.localStorage.getItem(SRS_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) ? parsed : {};
    } catch (_) {
      return {};
    }
  }

  function writeSrsRoot(map) {
    safeWrite(SRS_KEY, map || {});
  }

  function computeNextSrsState(prevEntry, rating, nowTs) {
    const now = typeof nowTs === 'number' ? nowTs : Date.now();
    const base = prevEntry && typeof prevEntry === 'object'
      ? {
          interval: Number(prevEntry.interval) || 0,
          reps: Number(prevEntry.reps) || 0,
          ease: Number(prevEntry.ease) || 2.5
        }
      : { interval: 0, reps: 0, ease: 2.5 };

    let interval = base.interval;
    let reps = base.reps;
    let ease = base.ease;
    let nextReview = now;

    if (rating === 'again') {
      reps = 0;
      interval = 0;
      ease = Math.max(1.3, Number((ease - 0.2).toFixed(2)));
      nextReview = now + TEN_MIN_MS;
    } else if (rating === 'hard') {
      if (reps === 0) {
        interval = 1;
        reps = 1;
      } else {
        interval = Math.max(1, Math.round(interval * 1.2));
        reps += 1;
      }
      ease = Math.max(1.3, Number((ease - 0.15).toFixed(2)));
      nextReview = now + interval * DAY_MS;
    } else if (rating === 'easy') {
      if (reps === 0) {
        interval = 4;
      } else if (reps === 1) {
        interval = 6;
      } else {
        interval = Math.max(interval + 2, Math.round(interval * ease * 1.3));
      }
      reps += 1;
      ease = Math.min(3.0, Number((ease + 0.15).toFixed(2)));
      nextReview = now + interval * DAY_MS;
    } else {
      // 'good' (zadano)
      if (reps === 0) {
        interval = 1;
      } else if (reps === 1) {
        interval = 3;
      } else {
        interval = Math.max(interval + 1, Math.round(interval * ease));
      }
      reps += 1;
      nextReview = now + interval * DAY_MS;
    }

    return {
      interval,
      reps,
      ease,
      nextReview
    };
  }

  function formatIntervalShort(days, isAgain) {
    if (isAgain || days <= 0) return '10M';
    if (days < 30) return `${days}D`;
    const months = Math.round((days / 30) * 10) / 10;
    return `${months % 1 === 0 ? months.toFixed(0) : months}MJ`;
  }

  function readExamResultsRoot() {
    try {
      const raw = global.localStorage.getItem(EXAM_RESULTS_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) ? parsed : {};
    } catch (_) {
      return {};
    }
  }

  function writeExamResultsRoot(map) {
    safeWrite(EXAM_RESULTS_KEY, map || {});
  }

  function readActivityLogRoot() {
    try {
      const raw = global.localStorage.getItem(ACTIVITY_LOG_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
          const goal = Number(parsed.dailyGoal);
          return {
            dailyGoal: Number.isFinite(goal) && goal > 0 ? goal : 20,
            days: (parsed.days && typeof parsed.days === 'object' && !Array.isArray(parsed.days)) ? parsed.days : {}
          };
        }
      }
    } catch (_) {}
    return { dailyGoal: 20, days: {} };
  }

  function writeActivityLogRoot(logObj) {
    safeWrite(ACTIVITY_LOG_KEY, {
      dailyGoal: Number(logObj && logObj.dailyGoal) || 20,
      days: (logObj && logObj.days) || {}
    });
  }

  function computeHabitStreak(daysMap) {
    const map = daysMap || {};
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const cursor = new Date(today);
    const todayKey = formatLocalDateKey(cursor);
    if (!((Number(map[todayKey]) || 0) > 0)) {
      cursor.setDate(cursor.getDate() - 1);
      if (!((Number(map[formatLocalDateKey(cursor)]) || 0) > 0)) return 0;
    }

    let streak = 0;
    while ((Number(map[formatLocalDateKey(cursor)]) || 0) > 0) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    }
    return streak;
  }

  function computeBestHabitStreak(daysMap) {
    const activeKeys = Object.keys(daysMap || {})
      .filter((k) => /^\d{4}-\d{2}-\d{2}$/.test(k) && (Number(daysMap[k]) || 0) > 0)
      .sort();
    if (!activeKeys.length) return 0;

    let best = 1;
    let cur = 1;
    for (let i = 1; i < activeKeys.length; i += 1) {
      const prevD = new Date(`${activeKeys[i - 1]}T00:00:00`);
      const curD = new Date(`${activeKeys[i]}T00:00:00`);
      const diffDays = Math.round((curD - prevD) / DAY_MS);
      if (diffDays === 1) {
        cur += 1;
        if (cur > best) best = cur;
      } else if (diffDays > 1) {
        cur = 1;
      }
    }
    return best;
  }

  function readErrorVaultRoot() {
    try {
      const raw = global.localStorage.getItem(ERROR_VAULT_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) ? parsed : {};
    } catch (_) {
      return {};
    }
  }

  function writeErrorVaultRoot(map) {
    safeWrite(ERROR_VAULT_KEY, map || {});
  }

  function langIdToVaultCode(langId) {
    return (langId === 'de' || String(langId).toUpperCase() === 'DE') ? 'DE' : 'KR';
  }

  const StorageService = {
    QUIZ_PASS_THRESHOLD,
    SRS_KEY,
    EXAM_RESULTS_KEY,
    ACTIVITY_LOG_KEY,
    ERROR_VAULT_KEY,
    READING_PROGRESS_KEY,

    getSettings() {
      return safeRead(SETTINGS_KEY, DEFAULT_SETTINGS);
    },

    updateSettings(patch) {
      const next = Object.assign(this.getSettings(), patch);
      safeWrite(SETTINGS_KEY, next);
      return next;
    },

    getProgress(langId) {
      const activeLang = langId || this.getSettings().selectedLanguageId || 'ko';
      const root = readRootProgress();
      return ensureLangBucket(root, activeLang);
    },

    getLevelBucket(langProgress, levelId) {
      const lp = langProgress || this.getProgress();
      return ensureLevelBucket(lp, levelId);
    },

    recordActivity(langId) {
      const activeLang = langId || this.getSettings().selectedLanguageId || 'ko';
      const root = readRootProgress();
      const lp = ensureLangBucket(root, activeLang);
      lp.activityDates[formatLocalDateKey(new Date())] = true;
      safeWrite(PROGRESS_KEY, root);
      return lp;
    },

    toggleMasteredItem(langId, levelId, itemId, isMastered) {
      const root = readRootProgress();
      const lp = ensureLangBucket(root, langId);
      const bucket = ensureLevelBucket(lp, levelId);
      if (isMastered) {
        bucket.masteredItems[itemId] = true;
      } else {
        delete bucket.masteredItems[itemId];
      }
      lp.activityDates[formatLocalDateKey(new Date())] = true;
      safeWrite(PROGRESS_KEY, root);
      if (isMastered) this.logActivityPoints(1);
      return lp;
    },

    saveQuizResult(langId, levelId, moduleId, score, total, wrongIds = [], correctIds = []) {
      const root = readRootProgress();
      const lp = ensureLangBucket(root, langId);
      const bucket = ensureLevelBucket(lp, levelId);
      const percent = total > 0 ? Math.round((score / total) * 100) : 0;
      const prev = bucket.quizScores[moduleId];
      const bestPercent = prev ? Math.max(prev.bestPercent, percent) : percent;
      const bestScore = prev ? Math.max(prev.bestScore, score) : score;
      const passed = bestPercent >= QUIZ_PASS_THRESHOLD;

      bucket.quizScores[moduleId] = {
        bestScore,
        lastScore: score,
        total,
        bestPercent,
        lastPercent: percent,
        passed,
        attempts: (prev ? prev.attempts : 0) + 1
      };

      (correctIds || []).forEach((qid) => delete lp.wrongAnswers[qid]);
      (wrongIds || []).forEach((qid) => { lp.wrongAnswers[qid] = true; });
      lp.activityDates[formatLocalDateKey(new Date())] = true;

      safeWrite(PROGRESS_KEY, root);
      this.logActivityPoints(Math.max(1, Number(score) || 1));
      return lp;
    },

    saveDailyMixResult(langId, score, total, wrongIds = [], correctIds = [], isFullMix = true) {
      const root = readRootProgress();
      const lp = ensureLangBucket(root, langId);
      const todayKey = formatLocalDateKey(new Date());

      (correctIds || []).forEach((qid) => delete lp.wrongAnswers[qid]);
      (wrongIds || []).forEach((qid) => { lp.wrongAnswers[qid] = true; });

      if (isFullMix) {
        const prev = lp.dailyMixDates[todayKey];
        lp.dailyMixDates[todayKey] = {
          score: prev ? Math.max(prev.score, score) : score,
          lastScore: score,
          total
        };
      }

      lp.activityDates[todayKey] = true;
      safeWrite(PROGRESS_KEY, root);
      this.logActivityPoints(Math.max(1, Number(score) || 1));
      return lp;
    },

    markDialogueCompleted(langId, dialogueId, completed = true) {
      const root = readRootProgress();
      const lp = ensureLangBucket(root, langId);
      if (completed) {
        lp.completedDialogues[dialogueId] = true;
      } else {
        delete lp.completedDialogues[dialogueId];
      }
      lp.activityDates[formatLocalDateKey(new Date())] = true;
      safeWrite(PROGRESS_KEY, root);
      if (completed) this.logActivityPoints(3);
      return lp;
    },

    getCompletedReadings(langId) {
      const activeLang = langId || this.getSettings().selectedLanguageId || 'ko';
      const lp = this.getProgress(activeLang);
      const fromProgress = (lp && lp.completedReadings) ? lp.completedReadings : {};
      let fromKey = {};
      try {
        const raw = JSON.parse(global.localStorage.getItem(READING_PROGRESS_KEY) || '{}');
        if (raw && typeof raw === 'object' && raw[activeLang] && typeof raw[activeLang] === 'object') {
          fromKey = raw[activeLang];
        }
      } catch (_) {}
      return Object.assign({}, fromProgress, fromKey);
    },

    markReadingCompleted(langId, readingId, completed = true) {
      const activeLang = langId || this.getSettings().selectedLanguageId || 'ko';
      const root = readRootProgress();
      const lp = ensureLangBucket(root, activeLang);
      lp.completedReadings = lp.completedReadings || {};
      if (completed) {
        lp.completedReadings[readingId] = true;
      } else {
        delete lp.completedReadings[readingId];
      }
      lp.activityDates[formatLocalDateKey(new Date())] = true;
      safeWrite(PROGRESS_KEY, root);

      try {
        const rp = JSON.parse(global.localStorage.getItem(READING_PROGRESS_KEY) || '{}') || {};
        rp[activeLang] = Object.assign({}, lp.completedReadings);
        safeWrite(READING_PROGRESS_KEY, rp);
      } catch (_) {}

      if (completed) this.logActivityPoints(5);
      return lp;
    },

    isDailyMixDoneToday(langProgress) {
      const p = langProgress || this.getProgress();
      const todayKey = formatLocalDateKey(new Date());
      return Boolean(p.dailyMixDates && p.dailyMixDates[todayKey]);
    },

    getTodayDailyMixRecord(langProgress) {
      const p = langProgress || this.getProgress();
      const todayKey = formatLocalDateKey(new Date());
      return (p.dailyMixDates && p.dailyMixDates[todayKey]) || null;
    },

    resetProgress(langId, itemIdsToClearSrs = []) {
      const activeLang = langId || this.getSettings().selectedLanguageId || 'ko';
      const root = readRootProgress();
      root.progressByLanguage[activeLang] = createEmptyLangProgress();
      safeWrite(PROGRESS_KEY, root);

      if (Array.isArray(itemIdsToClearSrs) && itemIdsToClearSrs.length > 0) {
        const srsMap = readSrsRoot();
        let changed = false;
        itemIdsToClearSrs.forEach((id) => {
          if (Object.prototype.hasOwnProperty.call(srsMap, id)) {
            delete srsMap[id];
            changed = true;
          }
        });
        if (changed) writeSrsRoot(srsMap);
      }

      const examMap = readExamResultsRoot();
      let examChanged = false;
      Object.keys(examMap).forEach((k) => {
        if (k.startsWith(`${activeLang}-`)) {
          delete examMap[k];
          examChanged = true;
        }
      });
      if (examChanged) writeExamResultsRoot(examMap);

      this.clearErrorVaultForLang(activeLang);

      return root.progressByLanguage[activeLang];
    },

    getErrorVaultMap() {
      return readErrorVaultRoot();
    },

    getErrorVaultForLang(langId) {
      const code = langIdToVaultCode(langId);
      const map = readErrorVaultRoot();
      return Object.keys(map)
        .map((id) => Object.assign({ id }, map[id]))
        .filter((entry) => entry && entry.lang === code)
        .sort((a, b) => ((Number(b.mistakes) || 0) - (Number(a.mistakes) || 0)) || ((Number(b.lastSeen) || 0) - (Number(a.lastSeen) || 0)));
    },

    recordVaultError({ id, langId, level, source, prompt, answer, audio }) {
      if (!id || !prompt || !answer) return null;
      const code = langIdToVaultCode(langId);
      const key = `${code.toLowerCase()}::${id}`;
      const map = readErrorVaultRoot();
      const prev = map[key] || null;
      const next = {
        lang: code,
        level: level || 'A1',
        source: source || 'PRACTICE',
        prompt: String(prompt),
        answer: String(answer),
        audio: audio ? String(audio) : '',
        streak: 0,
        mistakes: (prev ? (Number(prev.mistakes) || 0) : 0) + 1,
        lastSeen: Date.now()
      };
      map[key] = next;
      writeErrorVaultRoot(map);
      return Object.assign({ id: key }, next);
    },

    recordVaultPracticeResult(itemKey, isCorrect) {
      if (!itemKey) return { cleared: false, entry: null };
      const map = readErrorVaultRoot();
      const prev = map[itemKey];
      if (!prev) return { cleared: false, entry: null };

      if (isCorrect) {
        const nextStreak = (Number(prev.streak) || 0) + 1;
        this.logActivityPoints(1);
        if (nextStreak >= 2) {
          delete map[itemKey];
          writeErrorVaultRoot(map);
          return { cleared: true, entry: null };
        }
        prev.streak = nextStreak;
        prev.lastSeen = Date.now();
        map[itemKey] = prev;
        writeErrorVaultRoot(map);
        return { cleared: false, entry: Object.assign({ id: itemKey }, prev) };
      }

      prev.streak = 0;
      prev.mistakes = (Number(prev.mistakes) || 0) + 1;
      prev.lastSeen = Date.now();
      map[itemKey] = prev;
      writeErrorVaultRoot(map);
      return { cleared: false, entry: Object.assign({ id: itemKey }, prev) };
    },

    removeVaultItem(itemKey) {
      if (!itemKey) return;
      const map = readErrorVaultRoot();
      if (Object.prototype.hasOwnProperty.call(map, itemKey)) {
        delete map[itemKey];
        writeErrorVaultRoot(map);
      }
    },

    clearErrorVaultForLang(langId) {
      const code = langIdToVaultCode(langId);
      const map = readErrorVaultRoot();
      let changed = false;
      Object.keys(map).forEach((k) => {
        if (map[k] && map[k].lang === code) {
          delete map[k];
          changed = true;
        }
      });
      if (changed) writeErrorVaultRoot(map);
    },

    getExamResultsMap() {
      return readExamResultsRoot();
    },

    getExamResult(langId, levelId) {
      const map = readExamResultsRoot();
      const key = `${langId || 'ko'}-${levelId || 'A1'}`;
      return map[key] || null;
    },

    saveExamResult(langId, levelId, correctCount, totalCount) {
      const activeLang = langId || this.getSettings().selectedLanguageId || 'ko';
      const activeLvl = levelId || 'A1';
      const key = `${activeLang}-${activeLvl}`;
      const map = readExamResultsRoot();
      const prev = map[key] || null;
      const percent = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;
      const passedNow = percent >= QUIZ_PASS_THRESHOLD;

      const nextRecord = {
        bestScore: prev ? Math.max(Number(prev.bestScore) || 0, percent) : percent,
        bestCorrect: prev ? Math.max(Number(prev.bestCorrect) || 0, correctCount) : correctCount,
        lastScore: percent,
        lastCorrect: correctCount,
        total: totalCount,
        certified: Boolean((prev && prev.certified) || passedNow),
        date: new Date().toISOString(),
        attempts: (prev ? (Number(prev.attempts) || 0) : 0) + 1
      };

      map[key] = nextRecord;
      writeExamResultsRoot(map);
      this.recordActivity(activeLang);
      this.logActivityPoints(Math.max(1, Number(correctCount) || 1));
      return nextRecord;
    },

    getActivityLog() {
      return readActivityLogRoot();
    },

    setDailyGoal(nextGoal) {
      const parsed = Math.max(5, Math.min(200, Number(nextGoal) || 20));
      const log = readActivityLogRoot();
      log.dailyGoal = parsed;
      writeActivityLogRoot(log);
      return log;
    },

    logActivityPoints(points = 1) {
      const delta = Math.max(1, Number(points) || 1);
      const log = readActivityLogRoot();
      const todayKey = formatLocalDateKey(new Date());
      const prevCount = Number(log.days[todayKey]) || 0;
      const nextCount = prevCount + delta;
      log.days[todayKey] = nextCount;
      writeActivityLogRoot(log);
      return {
        count: nextCount,
        goal: log.dailyGoal,
        goalJustReached: prevCount < log.dailyGoal && nextCount >= log.dailyGoal
      };
    },

    getHabitStats() {
      const log = readActivityLogRoot();
      const goal = log.dailyGoal || 20;
      const daysMap = log.days || {};

      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const todayKey = formatLocalDateKey(today);
      const todayCount = Number(daysMap[todayKey]) || 0;
      const todayPercent = Math.min(100, Math.round((todayCount / goal) * 100));

      const calendar30 = [];
      let activeDays30 = 0;
      let goalDays30 = 0;

      for (let offset = 29; offset >= 0; offset -= 1) {
        const d = new Date(today);
        d.setDate(today.getDate() - offset);
        const key = formatLocalDateKey(d);
        const count = Number(daysMap[key]) || 0;
        if (count > 0) activeDays30 += 1;
        if (count >= goal) goalDays30 += 1;

        let intensity = 0;
        if (count >= goal) intensity = 3;
        else if (count >= Math.ceil(goal * 0.4)) intensity = 2;
        else if (count > 0) intensity = 1;

        const dd = String(d.getDate()).padStart(2, '0');
        const mm = String(d.getMonth() + 1).padStart(2, '0');

        calendar30.push({
          dateKey: key,
          label: `${dd}.${mm}.`,
          count,
          intensity,
          isToday: offset === 0
        });
      }

      const currentStreak = computeHabitStreak(daysMap);
      const bestStreak = Math.max(currentStreak, computeBestHabitStreak(daysMap));

      return {
        dailyGoal: goal,
        todayCount,
        todayPercent,
        goalReachedToday: todayCount >= goal,
        currentStreak,
        bestStreak,
        activeDays30,
        goalDays30,
        calendar30
      };
    },

    getSrsMap() {
      return readSrsRoot();
    },

    getSrsItem(itemId) {
      if (!itemId) return null;
      const map = readSrsRoot();
      return map[itemId] || null;
    },

    previewSrsIntervals(itemId, nowTs) {
      const prev = this.getSrsItem(itemId);
      const now = typeof nowTs === 'number' ? nowTs : Date.now();
      return {
        again: formatIntervalShort(computeNextSrsState(prev, 'again', now).interval, true),
        hard: formatIntervalShort(computeNextSrsState(prev, 'hard', now).interval, false),
        good: formatIntervalShort(computeNextSrsState(prev, 'good', now).interval, false),
        easy: formatIntervalShort(computeNextSrsState(prev, 'easy', now).interval, false)
      };
    },

    reviewSrsItem(langId, levelId, itemId, rating) {
      const now = Date.now();
      const srsMap = readSrsRoot();
      const nextEntry = computeNextSrsState(srsMap[itemId], rating, now);
      srsMap[itemId] = nextEntry;
      writeSrsRoot(srsMap);

      const root = readRootProgress();
      const lp = ensureLangBucket(root, langId);
      const bucket = ensureLevelBucket(lp, levelId);
      if (rating === 'again') {
        delete bucket.masteredItems[itemId];
      } else if (rating === 'easy' || (rating === 'good' && nextEntry.interval >= 3)) {
        bucket.masteredItems[itemId] = true;
      }
      lp.activityDates[formatLocalDateKey(new Date())] = true;
      safeWrite(PROGRESS_KEY, root);
      this.logActivityPoints(1);

      return {
        srsEntry: nextEntry,
        langProgress: lp
      };
    },

    getSrsStatsForCourses(coursesByLevel, nowTs, vocabPacks = []) {
      const now = typeof nowTs === 'number' ? nowTs : Date.now();
      const srsMap = readSrsRoot();
      let totalItems = 0;
      let dueCount = 0;
      let newCount = 0;
      let learningCount = 0;
      let matureCount = 0;
      let nextDueAt = null;
      const byLevel = {};
      const countedIds = new Set();

      function countItem(lvlId, itemId) {
        if (!itemId || countedIds.has(itemId)) return;
        countedIds.add(itemId);
        if (!byLevel[lvlId]) {
          byLevel[lvlId] = { total: 0, due: 0, fresh: 0, learning: 0, mature: 0 };
        }
        const lvlStat = byLevel[lvlId];
        totalItems += 1;
        lvlStat.total += 1;
        const entry = srsMap[itemId];
        if (!entry) {
          newCount += 1;
          lvlStat.fresh += 1;
        } else {
          const nextRev = Number(entry.nextReview) || 0;
          const interval = Number(entry.interval) || 0;
          if (nextRev <= now) {
            dueCount += 1;
            lvlStat.due += 1;
          } else if (nextDueAt === null || nextRev < nextDueAt) {
            nextDueAt = nextRev;
          }
          if (interval >= 7) {
            matureCount += 1;
            lvlStat.mature += 1;
          } else {
            learningCount += 1;
            lvlStat.learning += 1;
          }
        }
      }

      Object.keys(coursesByLevel || {}).forEach((lvlId) => {
        const course = coursesByLevel[lvlId];
        if (!byLevel[lvlId]) {
          byLevel[lvlId] = { total: 0, due: 0, fresh: 0, learning: 0, mature: 0 };
        }
        if (course && Array.isArray(course.modules)) {
          course.modules.forEach((mod) => {
            (mod.items || []).forEach((item) => countItem(lvlId, item.id));
          });
        }
      });

      (vocabPacks || []).forEach((vp) => {
        if (vp && vp.id) countItem(vp.level || 'A1', vp.id);
      });

      return {
        totalItems,
        dueCount,
        newCount,
        learningCount,
        matureCount,
        reviewedCount: learningCount + matureCount,
        nextDueAt,
        byLevel
      };
    },

    calculateTelemetry(course, langProgress) {
      const levelId = (course && course.level) || 'A1';
      const bucket = ensureLevelBucket(langProgress, levelId);
      const modules = (course && course.modules) ? course.modules : [];
      const totalModules = modules.length;

      let totalItems = 0;
      let masteredCount = 0;
      let passedQuizzesCount = 0;

      const moduleStats = modules.map((mod) => {
        const items = mod.items || [];
        const modTotalItems = items.length;
        const modMastered = items.filter((it) => Boolean(bucket.masteredItems[it.id])).length;
        const quizEntry = bucket.quizScores[mod.id] || null;
        const quizPassed = Boolean(quizEntry && quizEntry.passed);

        totalItems += modTotalItems;
        masteredCount += modMastered;
        if (quizPassed) passedQuizzesCount += 1;

        const modItemsRatio = modTotalItems > 0 ? modMastered / modTotalItems : 0;
        const modPercent = Math.round(modItemsRatio * 60 + (quizPassed ? 40 : 0));

        return {
          moduleId: mod.id,
          code: mod.code || `M_${String(mod.order).padStart(2, '0')}`,
          order: mod.order,
          title: mod.title,
          totalItems: modTotalItems,
          masteredItems: modMastered,
          quizPassed,
          bestQuizPercent: quizEntry ? quizEntry.bestPercent : null,
          modulePercent: modPercent,
          isFullyComplete: modMastered === modTotalItems && quizPassed,
          itemDots: items.map((it) => ({
            id: it.id,
            done: Boolean(bucket.masteredItems[it.id]),
            label: it.korean || it.german || ''
          }))
        };
      });

      const itemsRatio = totalItems > 0 ? masteredCount / totalItems : 0;
      const quizzesRatio = totalModules > 0 ? passedQuizzesCount / totalModules : 0;
      const overallPercent = Math.round(itemsRatio * 60 + quizzesRatio * 40);

      let litSegments = Math.round((overallPercent / 100) * 20);
      if (overallPercent > 0 && litSegments === 0) litSegments = 1;

      const streakDays = computeStreak(langProgress.activityDates);
      const weekMatrix = computeWeekMatrix(langProgress.activityDates);
      const dailyMixDoneToday = this.isDailyMixDoneToday(langProgress);
      const todayDailyMix = this.getTodayDailyMixRecord(langProgress);
      const wrongCount = Object.keys(langProgress.wrongAnswers || {}).length;

      return {
        levelId,
        overallPercent,
        litSegments,
        totalSegments: 20,
        masteredCount,
        totalItems,
        passedQuizzesCount,
        totalModules,
        streakDays,
        weekMatrix,
        moduleStats,
        dailyMixDoneToday,
        todayDailyMix,
        wrongCount
      };
    }
  };

  global.KorakServices = global.KorakServices || {};
  global.KorakServices.storage = StorageService;
})(window);
