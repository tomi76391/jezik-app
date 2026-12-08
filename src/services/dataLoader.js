/**
 * Servis za učitavanje tečajeva (A1, A2) i kratkih razgovora (DIALOGUES) iz JSON datoteka,
 * uz automatski fallback na registrirane JS module za lokalni `file://` protokol.
 */
(function (global) {
  'use strict';

  const cache = {};
  const dialoguesCache = {};
  const vocabPacksCache = {};
  const readingCache = {};
  const ASSET_VER = '20261208d';

  function withVer(url) {
    return `${url}${url.includes('?') ? '&' : '?'}v=${ASSET_VER}`;
  }

  function normalizeCourse(raw, lang, levelMeta) {
    return Object.assign({}, raw, {
      languageId: raw.languageId || lang.id,
      languageName: raw.languageName || lang.nameHr,
      nativeName: raw.nativeName || lang.nativeName,
      level: raw.level || levelMeta.id,
      modules: (raw.modules || []).slice().sort((a, b) => a.order - b.order)
    });
  }

  const DataLoader = {
    getLanguages() {
      return (global.KorakData && global.KorakData.languages) ? global.KorakData.languages : [];
    },

    getLanguageById(langId) {
      return this.getLanguages().find((l) => l.id === langId) || this.getLanguages()[0];
    },

    async loadCourse(langId, levelId) {
      const cacheKey = `${langId}-${levelId}`;
      if (cache[cacheKey]) return cache[cacheKey];

      const lang = this.getLanguageById(langId);
      if (!lang || !lang.enabled) {
        throw new Error('Odabrani jezik još nije dostupan.');
      }

      const levelMeta = (lang.levels || []).find((lv) => lv.id === levelId);
      if (!levelMeta || !levelMeta.enabled) {
        throw new Error('Odabrana razina još nije dostupna.');
      }

      if (global.location.protocol !== 'file:') {
        if (Array.isArray(levelMeta.dataParts) && levelMeta.dataParts.length > 0) {
          try {
            const responses = await Promise.all(
              levelMeta.dataParts.map((url) => global.fetch(withVer(url), { cache: 'no-store' }))
            );
            if (responses.every((r) => r.ok)) {
              const partsJson = await Promise.all(responses.map((r) => r.json()));
              const mergedModules = partsJson
                .reduce((acc, part) => acc.concat(part.modules || []), [])
                .sort((a, b) => a.order - b.order);

              const unifiedCourse = normalizeCourse({ modules: mergedModules }, lang, levelMeta);
              cache[cacheKey] = unifiedCourse;
              return unifiedCourse;
            }
          } catch (_) {}
        }

        if (levelMeta.dataPath) {
          try {
            const response = await global.fetch(withVer(levelMeta.dataPath), { cache: 'no-store' });
            if (response.ok) {
              const json = await response.json();
              const normalized = normalizeCourse(json, lang, levelMeta);
              cache[cacheKey] = normalized;
              return normalized;
            }
          } catch (_) {}
        }
      }

      const fallback = global.KorakData &&
        global.KorakData.courses &&
        global.KorakData.courses[levelMeta.registryKey || cacheKey];

      if (fallback) {
        const normalized = normalizeCourse(fallback, lang, levelMeta);
        cache[cacheKey] = normalized;
        return normalized;
      }

      throw new Error(`Podaci za razinu ${levelId} nisu pronađeni.`);
    },

    async loadAllEnabledLevels(langId) {
      const lang = this.getLanguageById(langId);
      const enabledLevels = (lang && lang.levels ? lang.levels : []).filter((lv) => lv.enabled);
      const coursesByLevel = {};

      await Promise.all(
        enabledLevels.map(async (lv) => {
          coursesByLevel[lv.id] = await this.loadCourse(langId, lv.id);
        })
      );

      return coursesByLevel;
    },

    async loadDialogues(langId) {
      if (dialoguesCache[langId]) return dialoguesCache[langId];
      const lang = this.getLanguageById(langId);

      if (lang && lang.dialoguesPath && global.location.protocol !== 'file:') {
        try {
          const response = await global.fetch(withVer(lang.dialoguesPath), { cache: 'no-store' });
          if (response.ok) {
            const json = await response.json();
            dialoguesCache[langId] = json.dialogues || [];
            return dialoguesCache[langId];
          }
        } catch (_) {}
      }

      const fallback = global.KorakData &&
        global.KorakData.dialogues &&
        global.KorakData.dialogues[(lang && lang.dialoguesRegistryKey) || `${langId}-dialogues`];

      dialoguesCache[langId] = fallback || [];
      return dialoguesCache[langId];
    },

    async loadVocabPacks(langId) {
      if (vocabPacksCache[langId]) return vocabPacksCache[langId];
      const lang = this.getLanguageById(langId);

      function normalizePackItems(rawList) {
        const isKo = langId === 'ko';
        return (rawList || []).map((it) => {
          const base = {
            meta: it.meta || it.topic || 'VOCAB_PACK',
            examples: Array.isArray(it.examples) && it.examples.length
              ? it.examples
              : (it.example ? [{ text: it.example, hr: it.exampleHr || '' }] : []),
            isVocabPack: true
          };
          if (isKo) {
            base.korean = it.korean || it.word || '';
            base.romanization = it.romanization || it.topic || '';
            base.exampleKorean = it.exampleKorean || it.example || '';
          } else {
            base.german = it.german || it.word || '';
            base.exampleGerman = it.exampleGerman || it.example || '';
          }
          return Object.assign({}, it, base);
        });
      }

      if (lang && lang.vocabPacksPath && global.location.protocol !== 'file:') {
        try {
          const response = await global.fetch(withVer(lang.vocabPacksPath), { cache: 'no-store' });
          if (response.ok) {
            const json = await response.json();
            const rawItems = Array.isArray(json) ? json : (json.items || []);
            vocabPacksCache[langId] = normalizePackItems(rawItems);
            return vocabPacksCache[langId];
          }
        } catch (_) {}
      }

      const fallback = global.KorakData &&
        global.KorakData.vocabPacks &&
        global.KorakData.vocabPacks[(lang && lang.vocabPacksRegistryKey) || `${langId}-vocab-packs`];

      vocabPacksCache[langId] = normalizePackItems(fallback || []);
      return vocabPacksCache[langId];
    },

    async loadReadingTexts(langId) {
      if (readingCache[langId]) return readingCache[langId];
      const lang = this.getLanguageById(langId);

      if (lang && lang.readingPath && global.location.protocol !== 'file:') {
        try {
          const response = await global.fetch(withVer(lang.readingPath), { cache: 'no-store' });
          if (response.ok) {
            const json = await response.json();
            const list = Array.isArray(json) ? json : (json.texts || []);
            readingCache[langId] = list;
            return readingCache[langId];
          }
        } catch (_) {}
      }

      const fallback = global.KorakData &&
        global.KorakData.reading &&
        global.KorakData.reading[(lang && lang.readingRegistryKey) || `${langId}-reading`];

      readingCache[langId] = fallback || [];
      return readingCache[langId];
    }
  };

  global.KorakServices = global.KorakServices || {};
  global.KorakServices.dataLoader = DataLoader;
})(window);
