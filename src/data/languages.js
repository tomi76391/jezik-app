/**
 * Konfiguracija jezičnih slotova (3 ciljna jezika).
 * SLOT_01: Korejski (A1 & A2 aktivni)
 * SLOT_02: Njemački (A1 aktivan, A2 uskoro)
 * SLOT_03: Zaključani slot (USKORO)
 */
(function (global) {
  'use strict';

  const LANGUAGES_CONFIG = [
    {
      id: 'ko',
      slotCode: 'SLOT_01',
      codeLabel: 'KOR',
      shortCode: 'KR',
      nameHr: 'Korejski',
      nativeName: '한국어',
      scriptLabel: 'HANGUL',
      usesRomanization: true,
      speechLang: 'ko-KR',
      audioBaseDir: './public/audio',
      voiceMetaHr: 'SPK_A = ženski glas (SunHi) · SPK_B = muški glas (InJoon)',
      enabled: true,
      statusLabel: 'ONLINE',
      sysHeader: 'SYS // KOREAN',
      dialoguesPath: './src/data/korean/dialogues.json',
      dialoguesRegistryKey: 'ko-dialogues',
      vocabPacksPath: './src/data/korean/vocab-packs.json',
      vocabPacksRegistryKey: 'ko-vocab-packs',
      readingPath: './src/data/korean/reading.json',
      readingRegistryKey: 'ko-reading',
      descriptionHr: 'Potpuni instrument za učenje korejskog jezika (A1, A2 i B1) s kratkim razgovorima, karticama, rječnikom i dnevnim miksom.',
      levels: [
        {
          id: 'A1',
          titleHr: 'Razina A1 (M_01–M_08)',
          enabled: true,
          dataParts: [
            './src/data/korean/a1/a1-part1.json',
            './src/data/korean/a1/a1-part2.json'
          ],
          dataPath: './src/data/korean/a1/course.json',
          registryKey: 'ko-A1'
        },
        {
          id: 'A2',
          titleHr: 'Razina A2 (M_09–M_18)',
          enabled: true,
          dataPath: './src/data/korean/a2.json',
          registryKey: 'ko-A2'
        },
        {
          id: 'B1',
          titleHr: 'Razina B1 (KR_M19–KR_M26)',
          enabled: true,
          dataPath: './src/data/korean/b1.json',
          registryKey: 'ko-B1'
        }
      ]
    },
    {
      id: 'de',
      slotCode: 'SLOT_02',
      codeLabel: 'DEU',
      shortCode: 'DE',
      nameHr: 'Njemački',
      nativeName: 'Deutsch',
      scriptLabel: 'LATINICA',
      usesRomanization: false,
      speechLang: 'de-DE',
      audioBaseDir: './public/audio/de',
      voiceMetaHr: 'SPK_A = ženski glas (Katja) · SPK_B = muški glas (Conrad)',
      enabled: true,
      statusLabel: 'ONLINE',
      sysHeader: 'SYS // DEUTSCH',
      dialoguesPath: './src/data/german/dialogues.json',
      dialoguesRegistryKey: 'de-dialogues',
      vocabPacksPath: './src/data/german/vocab-packs.json',
      vocabPacksRegistryKey: 'de-vocab-packs',
      readingPath: './src/data/german/reading.json',
      readingRegistryKey: 'de-reading',
      descriptionHr: 'Potpuni tečaj njemačkog jezika (razine A1, A2 i B1) s članovima u boji, glagolskim oblicima, dijalozima, karticama i adaptivnim ponavljanjem.',
      levels: [
        {
          id: 'A1',
          titleHr: 'Razina A1 (DE_M01–DE_M08)',
          enabled: true,
          dataPath: './src/data/german/a1.json',
          registryKey: 'de-A1'
        },
        {
          id: 'A2',
          titleHr: 'Razina A2 (DE_M09–DE_M16)',
          enabled: true,
          dataPath: './src/data/german/a2.json',
          registryKey: 'de-A2'
        },
        {
          id: 'B1',
          titleHr: 'Razina B1 (DE_M17–DE_M24)',
          enabled: true,
          dataPath: './src/data/german/b1.json',
          registryKey: 'de-B1'
        }
      ]
    },
    {
      id: 'slot3',
      slotCode: 'SLOT_03',
      codeLabel: 'LOCKED',
      shortCode: '--',
      nameHr: 'Uskoro',
      nativeName: '---',
      scriptLabel: 'LOCKED',
      usesRomanization: false,
      speechLang: 'en-US',
      audioBaseDir: './public/audio',
      enabled: false,
      statusLabel: 'USKORO',
      sysHeader: 'SYS // LOCKED_03',
      descriptionHr: 'Rezervirani slot za treći jezik.',
      levels: [{ id: 'A1', titleHr: 'Razina A1', enabled: false, statusLabel: 'USKORO' }]
    }
  ];

  global.KorakData = global.KorakData || {};
  global.KorakData.languages = LANGUAGES_CONFIG;
  global.KorakData.courses = global.KorakData.courses || {};
  global.KorakData.dialogues = global.KorakData.dialogues || {};
  global.KorakData.vocabPacks = global.KorakData.vocabPacks || {};
  global.KorakData.reading = global.KorakData.reading || {};
  global.KorakData.koreanA1Parts = global.KorakData.koreanA1Parts || [];
})(window);
