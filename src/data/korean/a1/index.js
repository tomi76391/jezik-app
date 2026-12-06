/**
 * Sastavlja svih 8 modula Korejskog A1 u cjeloviti tečaj i registrira ga za aplikaciju.
 */
(function (global) {
  'use strict';

  const modules = (global.KorakData && global.KorakData.koreanA1Parts ? global.KorakData.koreanA1Parts : [])
    .slice()
    .sort((a, b) => a.order - b.order);

  const KOREAN_A1_COURSE = {
    languageId: 'ko',
    languageName: 'Korejski',
    nativeName: '한국어',
    level: 'A1',
    modules
  };

  global.KorakData = global.KorakData || {};
  global.KorakData.courses = global.KorakData.courses || {};
  global.KorakData.courses['ko-A1'] = KOREAN_A1_COURSE;
})(window);
