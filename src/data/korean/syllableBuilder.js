/**
 * Strukturirani podaci i Unicode logika za slaganje Hangul slogova (Modul 01: CV i CVC blokovi).
 * Podržava svih 14 osnovnih suglasnika i 10 osnovnih samoglasnika.
 */
(function (global) {
  'use strict';

  const INITIALS = [
    { jamo: 'ㄱ', unicodeIndex: 0, rom: 'g', hr: 'k/g' },
    { jamo: 'ㄴ', unicodeIndex: 2, rom: 'n', hr: 'n' },
    { jamo: 'ㄷ', unicodeIndex: 3, rom: 'd', hr: 't/d' },
    { jamo: 'ㄹ', unicodeIndex: 5, rom: 'r', hr: 'r/l' },
    { jamo: 'ㅁ', unicodeIndex: 6, rom: 'm', hr: 'm' },
    { jamo: 'ㅂ', unicodeIndex: 7, rom: 'b', hr: 'p/b' },
    { jamo: 'ㅅ', unicodeIndex: 9, rom: 's', hr: 's' },
    { jamo: 'ㅇ', unicodeIndex: 11, rom: '', hr: 'tiho' },
    { jamo: 'ㅈ', unicodeIndex: 12, rom: 'j', hr: 'č/đ' },
    { jamo: 'ㅊ', unicodeIndex: 14, rom: 'ch', hr: 'čh' },
    { jamo: 'ㅋ', unicodeIndex: 15, rom: 'k', hr: 'kh' },
    { jamo: 'ㅌ', unicodeIndex: 16, rom: 't', hr: 'th' },
    { jamo: 'ㅍ', unicodeIndex: 17, rom: 'p', hr: 'ph' },
    { jamo: 'ㅎ', unicodeIndex: 18, rom: 'h', hr: 'h' }
  ];

  const VOWELS = [
    { jamo: 'ㅏ', unicodeIndex: 0, rom: 'a', hr: 'a', placement: 'right' },
    { jamo: 'ㅑ', unicodeIndex: 2, rom: 'ya', hr: 'ja', placement: 'right' },
    { jamo: 'ㅓ', unicodeIndex: 4, rom: 'eo', hr: 'o', placement: 'right' },
    { jamo: 'ㅕ', unicodeIndex: 6, rom: 'yeo', hr: 'jo', placement: 'right' },
    { jamo: 'ㅗ', unicodeIndex: 8, rom: 'o', hr: 'o', placement: 'bottom' },
    { jamo: 'ㅛ', unicodeIndex: 12, rom: 'yo', hr: 'jo', placement: 'bottom' },
    { jamo: 'ㅜ', unicodeIndex: 13, rom: 'u', hr: 'u', placement: 'bottom' },
    { jamo: 'ㅠ', unicodeIndex: 17, rom: 'yu', hr: 'ju', placement: 'bottom' },
    { jamo: 'ㅡ', unicodeIndex: 18, rom: 'eu', hr: 'u', placement: 'bottom' },
    { jamo: 'ㅣ', unicodeIndex: 20, rom: 'i', hr: 'i', placement: 'right' }
  ];

  const FINALS = [
    { jamo: '—', unicodeIndex: 0, rom: '', hr: 'bez batchima (CV)' },
    { jamo: 'ㄱ', unicodeIndex: 1, rom: 'k', hr: 'k' },
    { jamo: 'ㄴ', unicodeIndex: 4, rom: 'n', hr: 'n' },
    { jamo: 'ㄷ', unicodeIndex: 7, rom: 't', hr: 't' },
    { jamo: 'ㄹ', unicodeIndex: 8, rom: 'l', hr: 'l' },
    { jamo: 'ㅁ', unicodeIndex: 16, rom: 'm', hr: 'm' },
    { jamo: 'ㅂ', unicodeIndex: 17, rom: 'p', hr: 'p' },
    { jamo: 'ㅇ', unicodeIndex: 21, rom: 'ng', hr: 'ng' }
  ];

  const BLOCK_PATTERNS = [
    {
      code: 'BLK_01 // CV_H',
      title: 'Vodoravni CV blok',
      explanation: 'Okomiti samoglasnik (ㅏ ㅑ ㅓ ㅕ ㅣ) ide DESNO od suglasnika.',
      exampleParts: ['ㄱ', 'ㅏ'],
      exampleBlock: '가'
    },
    {
      code: 'BLK_02 // CV_V',
      title: 'Okomiti CV blok',
      explanation: 'Vodoravni samoglasnik (ㅗ ㅛ ㅜ ㅠ ㅡ) ide ISPOD suglasnika.',
      exampleParts: ['우', '유'],
      exampleBlock: '우유'
    },
    {
      code: 'BLK_03 // CVC',
      title: 'CVC s Batchimom',
      explanation: 'Završni suglasnik (받침) uvijek se utiskuje na DNO kvadratnog bloka.',
      exampleParts: ['ㅎ', 'ㅏ', 'ㄴ'],
      exampleBlock: '한'
    }
  ];

  const PRESET_EXAMPLES = [
    { initial: 'ㅎ', vowel: 'ㅏ', final: 'ㄴ', label: '한 (han)' },
    { initial: 'ㄱ', vowel: 'ㅡ', final: 'ㄹ', label: '글 (geul)' },
    { initial: 'ㅊ', vowel: 'ㅏ', final: '—', label: '차 (cha)' },
    { initial: 'ㅂ', vowel: 'ㅏ', final: 'ㅂ', label: '밥 (bap)' },
    { initial: 'ㅇ', vowel: 'ㅜ', final: '—', label: '우 (u)' }
  ];

  function composeSyllable(initialJamo, vowelJamo, finalJamo) {
    const initObj = INITIALS.find((i) => i.jamo === initialJamo) || INITIALS[0];
    const vowelObj = VOWELS.find((v) => v.jamo === vowelJamo) || VOWELS[0];
    const finalObj = FINALS.find((f) => f.jamo === finalJamo) || FINALS[0];

    const codePoint = 0xAC00 + (initObj.unicodeIndex * 21 + vowelObj.unicodeIndex) * 28 + finalObj.unicodeIndex;
    const char = String.fromCodePoint(codePoint);

    let hrInit = initObj.hr === 'tiho' ? '' : initObj.hr.split('/')[0];
    if (initObj.jamo === 'ㅅ' && (vowelObj.jamo === 'ㅣ' || vowelObj.jamo.startsWith('ㅑ') || vowelObj.jamo === 'ㅕ' || vowelObj.jamo === 'ㅛ' || vowelObj.jamo === 'ㅠ')) {
      hrInit = 'š';
    }
    const hrFinal = finalObj.unicodeIndex === 0 ? '' : finalObj.hr;

    return {
      char,
      modeCode: finalObj.unicodeIndex === 0 ? 'CV_BLOCK' : 'CVC_BATCHIM',
      romanization: `${initObj.rom}${vowelObj.rom}${finalObj.rom}`,
      pronunciationHr: `${hrInit}${vowelObj.hr}${hrFinal}`,
      parts: finalObj.unicodeIndex === 0
        ? [initObj.jamo, vowelObj.jamo]
        : [initObj.jamo, vowelObj.jamo, finalObj.jamo]
    };
  }

  global.KorakData = global.KorakData || {};
  global.KorakData.hangulBuilder = {
    initials: INITIALS,
    vowels: VOWELS,
    finals: FINALS,
    patterns: BLOCK_PATTERNS,
    presets: PRESET_EXAMPLES,
    composeSyllable
  };
})(window);
