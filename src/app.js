/**
 * Glavni kontroler višejezične hardverske konzole KORAK.
 * Podržava SLOT_01 (Korejski A1 & A2) i SLOT_02 (Njemački A1 & A2) s odvojenim
 * napretkom po jeziku i razini u localStorage, fiksnim Top Barom s Breadcrumbom,
 * 5-tab navigacijom (POČETNA, KARTICE, RAZGOVORI, RJEČNIK, POSTAVKE) i lokalnim MP3 zvukom.
 */
(function (global) {
  'use strict';

  const storage = global.KorakServices.storage;
  const speech = global.KorakServices.speech;
  const dataLoader = global.KorakServices.dataLoader;
  const UI = global.KorakComponents;

  const initialSettings = storage.getSettings();

  const state = {
    settings: initialSettings,
    progress: storage.getProgress(initialSettings.selectedLanguageId),
    coursesByLevel: {},
    dialogues: [],
    vocabPacks: [],
    readingTexts: [],
    activeView: 'dashboard', // 'dashboard' | 'lesson' | 'daily_mix' | 'lexicon' | 'dialogues' | 'flashcards' | 'settings'
    activeModuleId: null,
    activeTab: 'review',
    flashcardsInitialSource: null,
    flashcardsInitialModule: null,
    refOpen: false,
    toastTimer: null
  };

  function getActiveLangId() {
    return state.settings.selectedLanguageId || 'ko';
  }

  function getActiveLangConfig() {
    return dataLoader.getLanguageById(getActiveLangId());
  }

  function applyTheme(theme) {
    const mode = theme === 'dark' ? 'dark' : 'light';
    global.document.documentElement.setAttribute('data-theme', mode);
  }

  function showToast(msg) {
    const root = global.document.getElementById('toast-root');
    if (!root) return;
    if (state.toastTimer) clearTimeout(state.toastTimer);
    root.innerHTML = `<div class="toast-banner" role="status">${global.KorakUtils.escapeHtml(msg)}</div>`;
    state.toastTimer = setTimeout(() => {
      root.innerHTML = '';
    }, 3400);
  }

  function clearHash() {
    if (global.location.hash) {
      global.history.pushState('', global.document.title, global.location.pathname + global.location.search);
    }
  }

  function getActiveCourse() {
    return state.coursesByLevel[state.settings.selectedLevelId] || state.coursesByLevel.A1 || null;
  }

  function getAllTelemetryByLevel() {
    const out = {};
    Object.keys(state.coursesByLevel).forEach((lvlId) => {
      out[lvlId] = storage.calculateTelemetry(state.coursesByLevel[lvlId], state.progress);
    });
    return out;
  }

  function findModuleAcrossLevels(moduleId) {
    const levels = Object.keys(state.coursesByLevel);
    for (let i = 0; i < levels.length; i += 1) {
      const lvl = levels[i];
      const course = state.coursesByLevel[lvl];
      const mod = (course && course.modules || []).find((m) => m.id === moduleId);
      if (mod) return { levelId: lvl, course, mod };
    }
    return null;
  }

  function buildBreadcrumbLabel() {
    const langMeta = getActiveLangConfig();
    const shortLang = (langMeta && langMeta.shortCode) || 'KR';
    const lvl = state.settings.selectedLevelId || 'A1';

    if (state.activeView === 'lesson' && state.activeModuleId) {
      const found = findModuleAcrossLevels(state.activeModuleId);
      const modCode = found && found.mod ? found.mod.code : 'LEKCIJA';
      return `${shortLang} // ${lvl} // ${modCode}`;
    }
    if (state.activeView === 'daily_mix') return `${shortLang} // ${lvl} // DAILY_MIX`;
    if (state.activeView === 'input_lab') return `${shortLang} // INPUT_LAB`;
    if (state.activeView === 'audio_deck') return `${shortLang} // AUDIO_DECK`;
    if (state.activeView === 'level_exam') return `${shortLang} // ${lvl} // LEVEL_EXAM`;
    if (state.activeView === 'error_vault') return `${shortLang} // ERROR_VAULT`;
    if (state.activeView === 'reading_lab') return `${shortLang} // READING_LAB`;
    if (state.activeView === 'flashcards') return `${shortLang} // ${lvl} // KARTICE`;
    if (state.activeView === 'dialogues') return `${shortLang} // ${lvl} // RAZGOVORI`;
    if (state.activeView === 'lexicon') return `${shortLang} // ${lvl} // RJEČNIK`;
    if (state.activeView === 'settings') return `${shortLang} // ${lvl} // POSTAVKE`;
    return `${shortLang} // ${lvl} // POČETNA`;
  }

  function handlePlayAudio(audioRequest = {}) {
    const langMeta = getActiveLangConfig();
    const speechLang = (langMeta && langMeta.speechLang) || 'ko-KR';
    const audioBaseDir = (langMeta && langMeta.audioBaseDir) || './public/audio';

    state.progress = storage.recordActivity(getActiveLangId());

    speech.play({
      audioKey: audioRequest.audioKey || null,
      audioBaseDir,
      fallbackText: audioRequest.fallbackText || '',
      lang: speechLang,
      rate: Number(audioRequest.rate) || 1.0,
      learnerNameKo: state.settings.learnerNameKo,
      buttonEl: audioRequest.buttonEl || null,
      onStart: audioRequest.onStart,
      onEnd: audioRequest.onEnd,
      onError(errMsg) {
        showToast(errMsg);
        if (audioRequest.onEnd) audioRequest.onEnd();
      }
    });
  }

  function navigateToTab(tabId) {
    speech.stop();
    if (tabId === 'dashboard') {
      state.activeView = 'dashboard';
      state.activeModuleId = null;
      state.activeTab = 'review';
      clearHash();
    } else if (tabId === 'flashcards') {
      state.activeView = 'flashcards';
      state.activeModuleId = null;
      state.flashcardsInitialSource = null;
      state.flashcardsInitialModule = null;
      global.location.hash = 'flashcards';
    } else if (tabId === 'dialogues') {
      state.activeView = 'dialogues';
      state.activeModuleId = null;
      global.location.hash = 'dialogues';
    } else if (tabId === 'lexicon') {
      state.activeView = 'lexicon';
      state.activeModuleId = null;
      global.location.hash = 'lexicon';
    } else if (tabId === 'settings') {
      state.activeView = 'settings';
      state.activeModuleId = null;
      global.location.hash = 'settings';
    }
    global.scrollTo({ top: 0, behavior: 'smooth' });
    renderHeader();
    renderMain();
  }

  function navigateToDashboard() {
    navigateToTab('dashboard');
  }

  function navigateToModule(moduleId) {
    speech.stop();
    const found = findModuleAcrossLevels(moduleId);
    if (found && found.levelId !== state.settings.selectedLevelId) {
      state.settings = storage.updateSettings({ selectedLevelId: found.levelId });
    }
    state.activeView = 'lesson';
    state.activeModuleId = moduleId;
    state.activeTab = 'review';
    state.progress = storage.recordActivity(getActiveLangId());
    global.location.hash = moduleId;
    global.scrollTo({ top: 0, behavior: 'smooth' });
    renderHeader();
    renderMain();
  }

  function navigateToDailyMix() {
    speech.stop();
    if (UI.cleanupInputLabListeners) UI.cleanupInputLabListeners();
    state.activeView = 'daily_mix';
    state.activeModuleId = null;
    global.location.hash = 'daily-mix';
    global.scrollTo({ top: 0, behavior: 'smooth' });
    renderHeader();
    renderMain();
  }

  function navigateToInputLab() {
    speech.stop();
    if (UI.cleanupInputLabListeners) UI.cleanupInputLabListeners();
    if (UI.cleanupAudioDeck) UI.cleanupAudioDeck();
    state.activeView = 'input_lab';
    state.activeModuleId = null;
    global.location.hash = 'input-lab';
    global.scrollTo({ top: 0, behavior: 'smooth' });
    renderHeader();
    renderMain();
  }

  function navigateToAudioDeck() {
    speech.stop();
    if (UI.cleanupInputLabListeners) UI.cleanupInputLabListeners();
    if (UI.cleanupAudioDeck) UI.cleanupAudioDeck();
    if (UI.cleanupLevelExam) UI.cleanupLevelExam();
    state.activeView = 'audio_deck';
    state.activeModuleId = null;
    global.location.hash = 'audio-deck';
    global.scrollTo({ top: 0, behavior: 'smooth' });
    renderHeader();
    renderMain();
  }

  function navigateToLevelExam() {
    speech.stop();
    if (UI.cleanupInputLabListeners) UI.cleanupInputLabListeners();
    if (UI.cleanupAudioDeck) UI.cleanupAudioDeck();
    if (UI.cleanupLevelExam) UI.cleanupLevelExam();
    state.activeView = 'level_exam';
    state.activeModuleId = null;
    global.location.hash = 'level-exam';
    global.scrollTo({ top: 0, behavior: 'smooth' });
    renderHeader();
    renderMain();
  }

  function navigateToErrorVault() {
    speech.stop();
    if (UI.cleanupInputLabListeners) UI.cleanupInputLabListeners();
    if (UI.cleanupAudioDeck) UI.cleanupAudioDeck();
    if (UI.cleanupLevelExam) UI.cleanupLevelExam();
    if (UI.cleanupReadingLab) UI.cleanupReadingLab();
    state.activeView = 'error_vault';
    state.activeModuleId = null;
    global.location.hash = 'error-vault';
    global.scrollTo({ top: 0, behavior: 'smooth' });
    renderHeader();
    renderMain();
  }

  function navigateToReadingLab() {
    speech.stop();
    if (UI.cleanupInputLabListeners) UI.cleanupInputLabListeners();
    if (UI.cleanupAudioDeck) UI.cleanupAudioDeck();
    if (UI.cleanupLevelExam) UI.cleanupLevelExam();
    if (UI.cleanupReadingLab) UI.cleanupReadingLab();
    state.activeView = 'reading_lab';
    state.activeModuleId = null;
    global.location.hash = 'reading-lab';
    global.scrollTo({ top: 0, behavior: 'smooth' });
    renderHeader();
    renderMain();
  }

  function navigateToSrsReview() {
    speech.stop();
    if (UI.cleanupInputLabListeners) UI.cleanupInputLabListeners();
    if (UI.cleanupAudioDeck) UI.cleanupAudioDeck();
    state.activeView = 'flashcards';
    state.activeModuleId = null;
    const srsStats = storage.getSrsStatsForCourses(state.coursesByLevel, Date.now(), state.vocabPacks);
    state.flashcardsInitialSource = srsStats.dueCount > 0 ? 'srs_due' : 'new';
    state.flashcardsInitialModule = null;
    global.location.hash = 'flashcards';
    global.scrollTo({ top: 0, behavior: 'smooth' });
    renderHeader();
    renderMain();
  }

  function navigateToVocabPackCards(levelId) {
    speech.stop();
    if (UI.cleanupInputLabListeners) UI.cleanupInputLabListeners();
    if (UI.cleanupAudioDeck) UI.cleanupAudioDeck();
    if (levelId && levelId !== state.settings.selectedLevelId && state.coursesByLevel[levelId]) {
      state.settings = storage.updateSettings({ selectedLevelId: levelId });
    }
    state.activeView = 'flashcards';
    state.activeModuleId = null;
    state.flashcardsInitialSource = 'all';
    state.flashcardsInitialModule = '__vocab_packs__';
    global.location.hash = 'flashcards';
    global.scrollTo({ top: 0, behavior: 'smooth' });
    renderHeader();
    renderMain();
  }

  function collectActiveLanguageItemIds() {
    const ids = [];
    Object.keys(state.coursesByLevel || {}).forEach((lvlId) => {
      const c = state.coursesByLevel[lvlId];
      (c && c.modules || []).forEach((mod) => {
        (mod.items || []).forEach((it) => {
          if (it && it.id) ids.push(it.id);
        });
      });
    });
    (state.vocabPacks || []).forEach((vp) => {
      if (vp && vp.id) ids.push(vp.id);
    });
    return ids;
  }

  function handleExportBackup() {
    try {
      const payload = {
        app: 'KORAK_INSTRUMENT',
        exportedAt: new Date().toISOString(),
        settings: JSON.parse(global.localStorage.getItem('korak_hw_settings_v2') || '{}'),
        progress: JSON.parse(global.localStorage.getItem('korak_hw_progress_v2') || '{}'),
        srs: JSON.parse(global.localStorage.getItem(storage.SRS_KEY || 'srs_progress_v1') || '{}'),
        examResults: JSON.parse(global.localStorage.getItem(storage.EXAM_RESULTS_KEY || 'exam_results_v1') || '{}'),
        activityLog: JSON.parse(global.localStorage.getItem(storage.ACTIVITY_LOG_KEY || 'activity_log_v1') || '{}'),
        errorVault: JSON.parse(global.localStorage.getItem(storage.ERROR_VAULT_KEY || 'error_vault_v1') || '{}'),
        readingProgress: JSON.parse(global.localStorage.getItem(storage.READING_PROGRESS_KEY || 'reading_progress_v1') || '{}')
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = global.document.createElement('a');
      a.href = url;
      a.download = `korak-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('BACKUP_OK // Sigurnosna kopija napretka i SRS-a je preuzeta.');
    } catch (_) {
      showToast('BACKUP_ERR // Izvoz nije uspio.');
    }
  }

  function handleImportBackup(rawJson) {
    try {
      const parsed = JSON.parse(rawJson);
      if (!parsed || typeof parsed !== 'object' || !parsed.progress) {
        showToast('BACKUP_ERR // Neispravna JSON datoteka.');
        return;
      }
      if (parsed.settings && typeof parsed.settings === 'object') {
        global.localStorage.setItem('korak_hw_settings_v2', JSON.stringify(parsed.settings));
      }
      global.localStorage.setItem('korak_hw_progress_v2', JSON.stringify(parsed.progress));
      if (parsed.srs && typeof parsed.srs === 'object' && !Array.isArray(parsed.srs)) {
        global.localStorage.setItem(storage.SRS_KEY || 'srs_progress_v1', JSON.stringify(parsed.srs));
      }
      if (parsed.examResults && typeof parsed.examResults === 'object' && !Array.isArray(parsed.examResults)) {
        global.localStorage.setItem(storage.EXAM_RESULTS_KEY || 'exam_results_v1', JSON.stringify(parsed.examResults));
      }
      if (parsed.activityLog && typeof parsed.activityLog === 'object' && !Array.isArray(parsed.activityLog)) {
        global.localStorage.setItem(storage.ACTIVITY_LOG_KEY || 'activity_log_v1', JSON.stringify(parsed.activityLog));
      }
      if (parsed.errorVault && typeof parsed.errorVault === 'object' && !Array.isArray(parsed.errorVault)) {
        global.localStorage.setItem(storage.ERROR_VAULT_KEY || 'error_vault_v1', JSON.stringify(parsed.errorVault));
      }
      if (parsed.readingProgress && typeof parsed.readingProgress === 'object' && !Array.isArray(parsed.readingProgress)) {
        global.localStorage.setItem(storage.READING_PROGRESS_KEY || 'reading_progress_v1', JSON.stringify(parsed.readingProgress));
      }
      state.settings = storage.getSettings();
      applyTheme(state.settings.theme);
      state.progress = storage.getProgress(getActiveLangId());
      showToast('BACKUP_OK // Napredak i SRS su uspješno učitani!');
      loadAllData(true);
    } catch (_) {
      showToast('BACKUP_ERR // Greška pri čitanju JSON datoteke.');
    }
  }

  function renderCheatSheet() {
    const modalRoot = global.document.getElementById('modal-root');
    if (!modalRoot || !UI.renderCheatSheetDrawer) return;
    UI.renderCheatSheetDrawer(modalRoot, {
      isOpen: state.refOpen,
      languageConfig: getActiveLangConfig(),
      onClose() {
        state.refOpen = false;
        renderCheatSheet();
        renderHeader();
      }
    });
  }

  function toggleCheatSheet() {
    state.refOpen = !state.refOpen;
    renderCheatSheet();
    renderHeader();
  }

  function renderHeader() {
    const headerRoot = global.document.getElementById('header-root');
    const bottomNavRoot = global.document.getElementById('bottom-nav-root');
    if (!headerRoot) return;

    UI.renderHeader(headerRoot, {
      bottomNavContainer: bottomNavRoot,
      languages: dataLoader.getLanguages(),
      selectedLanguageId: getActiveLangId(),
      selectedLevelId: state.settings.selectedLevelId,
      activeView: state.activeView,
      breadcrumbLabel: buildBreadcrumbLabel(),
      refOpen: state.refOpen,
      onSelectLanguage(langId) {
        const lang = dataLoader.getLanguageById(langId);
        if (!lang || !lang.enabled || langId === getActiveLangId()) return;
        speech.stop();
        if (UI.cleanupAudioDeck) UI.cleanupAudioDeck();
        if (UI.cleanupLevelExam) UI.cleanupLevelExam();
        // Zadrži razinu ako postoji u novom jeziku, inače prebaci na A1
        const currentLvl = state.settings.selectedLevelId || 'A1';
        const hasCurrentLvl = (lang.levels || []).some((lv) => lv.id === currentLvl && lv.enabled);
        const nextLvl = hasCurrentLvl ? currentLvl : 'A1';

        state.settings = storage.updateSettings({ selectedLanguageId: langId, selectedLevelId: nextLvl });
        state.progress = storage.getProgress(langId);
        // Zadrži trenutni ekran (Rječnik, Kartice, Razgovori, Postavke, Početna), osim ako je otvorena konkretna lekcija
        if (state.activeView === 'lesson') {
          state.activeView = 'dashboard';
          state.activeModuleId = null;
          clearHash();
        }
        loadAllData(true);
      },
      onSelectLevel(nextLevelId) {
        if (!nextLevelId || nextLevelId === state.settings.selectedLevelId) return;
        if (!state.coursesByLevel[nextLevelId]) return;
        speech.stop();
        state.settings = storage.updateSettings({ selectedLevelId: nextLevelId });
        if (state.activeView === 'lesson') {
          state.activeView = 'dashboard';
          state.activeModuleId = null;
          clearHash();
        }
        renderHeader();
        renderMain();
      },
      onNavigateTab: navigateToTab,
      onOpenRef: toggleCheatSheet
    });
  }

  function renderMain() {
    const mainRoot = global.document.getElementById('main-root');
    const activeCourse = getActiveCourse();
    if (!mainRoot || !activeCourse) return;

    if (state.activeView !== 'input_lab' && UI.cleanupInputLabListeners) {
      UI.cleanupInputLabListeners();
    }
    if (state.activeView !== 'audio_deck' && UI.cleanupAudioDeck) {
      UI.cleanupAudioDeck();
    }
    if (state.activeView !== 'level_exam' && UI.cleanupLevelExam) {
      UI.cleanupLevelExam();
    }
    if (state.activeView !== 'reading_lab' && UI.cleanupReadingLab) {
      UI.cleanupReadingLab();
    }

    const langId = getActiveLangId();
    const languageConfig = getActiveLangConfig();
    const selectedLvl = state.settings.selectedLevelId || activeCourse.level || 'A1';
    const telemetryByLevel = getAllTelemetryByLevel();
    const activeTelemetry = telemetryByLevel[activeCourse.level];

    if (state.activeView === 'settings') {
      UI.renderSettingsView(mainRoot, {
        languageConfig,
        settings: state.settings,
        onUpdateSettings(patch) {
          state.settings = storage.updateSettings(patch);
          applyTheme(state.settings.theme);
          renderHeader();
          renderMain();
        },
        onResetProgress() {
          speech.stop();
          state.progress = storage.resetProgress(langId, collectActiveLanguageItemIds());
          showToast(`RST_OK // Napredak i SRS za ${languageConfig.nameHr} su poništeni.`);
          renderMain();
        },
        onExportBackup: handleExportBackup,
        onImportBackup: handleImportBackup
      });
      return;
    }

    if (state.activeView === 'flashcards') {
      const initSrc = state.flashcardsInitialSource;
      const initMod = state.flashcardsInitialModule;
      state.flashcardsInitialSource = null;
      state.flashcardsInitialModule = null;
      UI.renderFlashcardsDeckView(mainRoot, {
        languageConfig,
        coursesByLevel: state.coursesByLevel,
        vocabPacks: state.vocabPacks,
        initialLevelFilter: selectedLvl,
        initialDeckSource: initSrc,
        initialModuleFilter: initMod,
        settings: state.settings,
        getProgress: () => state.progress,
        getTelemetryByLevel: () => getAllTelemetryByLevel(),
        onReviewSrs(levelId, itemId, rating) {
          const res = storage.reviewSrsItem(langId, levelId, itemId, rating);
          state.progress = res.langProgress;
        },
        onPlayAudio: handlePlayAudio,
        onStopAudio: () => speech.stop(),
        onBackToDashboard: navigateToDashboard
      });
      return;
    }

    if (state.activeView === 'dialogues') {
      UI.renderDialoguesView(mainRoot, {
        languageConfig,
        dialogues: state.dialogues,
        initialLevelFilter: selectedLvl,
        settings: state.settings,
        getProgress: () => state.progress,
        onUpdateSettings(patch) {
          state.settings = storage.updateSettings(patch);
          renderHeader();
          renderMain();
        },
        onMarkDialogueCompleted(dialogueId, done) {
          state.progress = storage.markDialogueCompleted(langId, dialogueId, done);
        },
        onPlayAudio: handlePlayAudio,
        onStopAudio: () => speech.stop(),
        onBackToDashboard: navigateToDashboard
      });
      return;
    }

    if (state.activeView === 'reading_lab') {
      UI.renderReadingLabView(mainRoot, {
        languageConfig,
        readingTexts: state.readingTexts,
        initialLevelFilter: selectedLvl,
        onStopAudio: () => speech.stop(),
        onMarkReadingCompleted(readingId, done) {
          state.progress = storage.markReadingCompleted(langId, readingId, done);
        },
        onBackToDashboard: navigateToDashboard
      });
      return;
    }

    if (state.activeView === 'error_vault') {
      UI.renderErrorVaultView(mainRoot, {
        languageConfig,
        onPlayAudio: handlePlayAudio,
        onStopAudio: () => speech.stop(),
        onBackToDashboard: navigateToDashboard
      });
      return;
    }

    if (state.activeView === 'level_exam') {
      UI.renderLevelExamView(mainRoot, {
        languageConfig,
        course: activeCourse,
        levelId: activeCourse.level,
        existingResult: storage.getExamResult(langId, activeCourse.level),
        onPlayAudio: handlePlayAudio,
        onStopAudio: () => speech.stop(),
        onSaveExamResult(levelId, correctCount, totalCount) {
          return storage.saveExamResult(langId, levelId, correctCount, totalCount);
        },
        onBackToDashboard: navigateToDashboard
      });
      return;
    }

    if (state.activeView === 'audio_deck') {
      UI.renderAudioDeckView(mainRoot, {
        languageConfig,
        coursesByLevel: state.coursesByLevel,
        dialogues: state.dialogues,
        initialLevelFilter: selectedLvl,
        settings: state.settings,
        onStopAudio: () => speech.stop(),
        onBackToDashboard: navigateToDashboard
      });
      return;
    }

    if (state.activeView === 'input_lab') {
      UI.renderInputLabView(mainRoot, {
        languageConfig,
        coursesByLevel: state.coursesByLevel,
        vocabPacks: state.vocabPacks,
        initialLevelFilter: selectedLvl,
        onPlayAudio: handlePlayAudio,
        onStopAudio: () => speech.stop(),
        onBackToDashboard: navigateToDashboard
      });
      return;
    }

    if (state.activeView === 'daily_mix') {
      UI.renderDailyMix(mainRoot, {
        coursesByLevel: state.coursesByLevel,
        initialLevelFilter: selectedLvl,
        progress: state.progress,
        onPlayAudio: handlePlayAudio,
        onSaveDailyMix(score, total, wrongIds, correctIds, isFullMix) {
          state.progress = storage.saveDailyMixResult(langId, score, total, wrongIds, correctIds, isFullMix);
        },
        onBackToDashboard: navigateToDashboard,
        onOpenRef: toggleCheatSheet
      });
      return;
    }

    if (state.activeView === 'lexicon') {
      UI.renderLexiconView(mainRoot, {
        languageConfig,
        coursesByLevel: state.coursesByLevel,
        vocabPacks: state.vocabPacks,
        initialLevelFilter: selectedLvl,
        settings: state.settings,
        getProgress: () => state.progress,
        getTelemetryByLevel: () => getAllTelemetryByLevel(),
        onToggleMastered(levelId, itemId, isMastered) {
          state.progress = storage.toggleMasteredItem(langId, levelId, itemId, isMastered);
        },
        onPlayAudio: handlePlayAudio,
        onBackToDashboard: navigateToDashboard
      });
      return;
    }

    if (state.activeView === 'lesson' && state.activeModuleId) {
      const found = findModuleAcrossLevels(state.activeModuleId);
      if (found) {
        UI.renderLessonView(mainRoot, {
          course: found.course,
          moduleData: found.mod,
          activeTab: state.activeTab,
          settings: state.settings,
          progress: state.progress,
          onChangeTab(nextTab) {
            speech.stop();
            state.activeTab = nextTab;
            renderMain();
          },
          onToggleMastered(itemId, isMastered) {
            state.progress = storage.toggleMasteredItem(langId, found.levelId, itemId, isMastered);
            if (state.activeTab === 'review') {
              renderMain();
            }
          },
          onMarkAllMasteredInModule(itemIds, markAsDone) {
            itemIds.forEach((id) => {
              state.progress = storage.toggleMasteredItem(langId, found.levelId, id, markAsDone);
            });
            renderMain();
          },
          onPlayAudio: handlePlayAudio,
          onSaveQuizResult(moduleId, score, total, wrongIds, correctIds) {
            state.progress = storage.saveQuizResult(langId, found.levelId, moduleId, score, total, wrongIds, correctIds);
          },
          onBackToDashboard: navigateToDashboard,
          onOpenModule: navigateToModule,
          onOpenRef: toggleCheatSheet
        });
        return;
      }
    }

    const lvlVocabItems = (state.vocabPacks || []).filter((vp) => (vp.level || 'A1') === activeCourse.level);
    const lvlBucket = storage.getLevelBucket(state.progress, activeCourse.level);
    const vocabPackSummary = lvlVocabItems.length > 0
      ? {
          total: lvlVocabItems.length,
          mastered: lvlVocabItems.filter((vp) => Boolean(lvlBucket.masteredItems[vp.id])).length,
          topics: Array.from(new Set(lvlVocabItems.map((vp) => vp.topic).filter(Boolean)))
        }
      : null;

    const completedReadMap = storage.getCompletedReadings(langId);
    const readingStats = {
      total: (state.readingTexts || []).length,
      done: (state.readingTexts || []).filter((t) => Boolean(completedReadMap[t.id])).length
    };

    state.activeView = 'dashboard';
    state.activeModuleId = null;
    UI.renderCourseOverview(mainRoot, {
      languageConfig,
      course: activeCourse,
      selectedLevelId: activeCourse.level,
      telemetry: activeTelemetry,
      srsStats: storage.getSrsStatsForCourses(state.coursesByLevel, Date.now(), state.vocabPacks),
      habitStats: storage.getHabitStats(),
      vaultCount: storage.getErrorVaultForLang(langId).length,
      readingStats,
      vocabPackSummary,
      examResult: storage.getExamResult(langId, activeCourse.level),
      onOpenModule: navigateToModule,
      onOpenDailyMix: navigateToDailyMix,
      onOpenInputLab: navigateToInputLab,
      onOpenSrsReview: navigateToSrsReview,
      onOpenAudioDeck: navigateToAudioDeck,
      onOpenErrorVault: navigateToErrorVault,
      onOpenReadingLab: navigateToReadingLab,
      onOpenVocabPack: navigateToVocabPackCards,
      onOpenLevelExam: navigateToLevelExam,
      onChangeDailyGoal(nextGoal) {
        storage.setDailyGoal(nextGoal);
        showToast(`GOAL_SET // Dnevni cilj postavljen na ${nextGoal}.`);
        renderMain();
      }
    });
  }

  function applyHashRoute() {
    const hashId = (global.location.hash || '').replace(/^#/, '').trim();
    if (!hashId) {
      state.activeView = 'dashboard';
      state.activeModuleId = null;
      state.activeTab = 'review';
    } else if (hashId === 'daily-mix') {
      state.activeView = 'daily_mix';
      state.activeModuleId = null;
    } else if (hashId === 'input-lab') {
      state.activeView = 'input_lab';
      state.activeModuleId = null;
    } else if (hashId === 'audio-deck') {
      state.activeView = 'audio_deck';
      state.activeModuleId = null;
    } else if (hashId === 'level-exam') {
      state.activeView = 'level_exam';
      state.activeModuleId = null;
    } else if (hashId === 'error-vault') {
      state.activeView = 'error_vault';
      state.activeModuleId = null;
    } else if (hashId === 'reading-lab') {
      state.activeView = 'reading_lab';
      state.activeModuleId = null;
    } else if (hashId === 'lexicon') {
      state.activeView = 'lexicon';
      state.activeModuleId = null;
    } else if (hashId === 'dialogues') {
      state.activeView = 'dialogues';
      state.activeModuleId = null;
    } else if (hashId === 'flashcards') {
      state.activeView = 'flashcards';
      state.activeModuleId = null;
    } else if (hashId === 'settings') {
      state.activeView = 'settings';
      state.activeModuleId = null;
    } else {
      const found = findModuleAcrossLevels(hashId);
      if (found) {
        state.settings = storage.updateSettings({ selectedLevelId: found.levelId });
        state.activeView = 'lesson';
        state.activeModuleId = hashId;
        state.activeTab = 'review';
      }
    }
  }

  async function loadAllData(preserveCurrentView = false) {
    const mainRoot = global.document.getElementById('main-root');
    const langId = getActiveLangId();
    state.progress = storage.getProgress(langId);

    try {
      const [coursesByLevel, dialogues, vocabPacks, readingTexts] = await Promise.all([
        dataLoader.loadAllEnabledLevels(langId),
        dataLoader.loadDialogues(langId),
        dataLoader.loadVocabPacks(langId),
        dataLoader.loadReadingTexts(langId)
      ]);
      state.coursesByLevel = coursesByLevel;
      state.dialogues = dialogues || [];
      state.vocabPacks = vocabPacks || [];
      state.readingTexts = readingTexts || [];

      if (!state.coursesByLevel[state.settings.selectedLevelId]) {
        state.settings = storage.updateSettings({ selectedLevelId: 'A1' });
      }

      if (!preserveCurrentView) {
        applyHashRoute();
      }
      renderHeader();
      renderMain();
      if (state.refOpen) renderCheatSheet();
    } catch (err) {
      if (mainRoot) {
        mainRoot.innerHTML = `
          <div class="hw-chassis">
            <p class="mono" style="color: var(--status-err); margin: 0;">SYS_ERR // ${global.KorakUtils.escapeHtml(err.message)}</p>
          </div>
        `;
      }
    }
  }

  function init() {
    applyTheme(state.settings.theme);

    global.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && state.refOpen) {
        state.refOpen = false;
        renderCheatSheet();
        renderHeader();
      }
    });

    global.addEventListener('hashchange', () => {
      if (!Object.keys(state.coursesByLevel).length) return;
      speech.stop();
      applyHashRoute();
      renderHeader();
      renderMain();
      if (state.refOpen) renderCheatSheet();
    });

    loadAllData(false);
  }

  if (global.document.readyState === 'loading') {
    global.document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
