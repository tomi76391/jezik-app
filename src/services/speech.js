/**
 * Hardverski Audio Engine:
 * 1. Primarno reproducira lokalne MP3 datoteke iz `./public/audio/{audioKey}.mp3` putem HTML5 Audio objekta.
 * 2. Podržava brzine `1.0x` (`playbackRate = 1.0`) i `0.7x` (`playbackRate = 0.7`).
 * 3. Trenutno zaustavlja prethodni zvuk ako korisnik klikne novu tipku dok stari još traje.
 * 4. Upravlja vizualnim narančastim LED indikatorom (`is-playing`) na aktivnoj tipki.
 * 5. Rezervna opcija (fallback): ako MP3 datoteka nedostaje, koristi `window.speechSynthesis` (`ko-KR`).
 */
(function (global) {
  'use strict';

  let activeAudio = null;
  let activeButton = null;
  let playToken = 0;
  let cachedVoices = [];

  function refreshVoices() {
    if (!('speechSynthesis' in global)) return;
    cachedVoices = global.speechSynthesis.getVoices() || [];
  }

  if ('speechSynthesis' in global) {
    refreshVoices();
    if (typeof global.speechSynthesis.onvoiceschanged !== 'undefined') {
      global.speechSynthesis.onvoiceschanged = refreshVoices;
    }
  }

  function findBestKoreanVoice(langCode) {
    if (!cachedVoices.length) refreshVoices();
    const prefix = (langCode || 'ko-KR').split('-')[0].toLowerCase();
    return (
      cachedVoices.find((v) => v.lang && v.lang.toLowerCase() === langCode.toLowerCase()) ||
      cachedVoices.find((v) => v.lang && v.lang.toLowerCase().replace('_', '-') === langCode.toLowerCase()) ||
      cachedVoices.find((v) => v.lang && v.lang.toLowerCase().startsWith(prefix)) ||
      null
    );
  }

  function cleanTextForSpeechFallback(rawText, learnerNameKo) {
    if (!rawText) return '';
    const nameReplacement = (learnerNameKo && learnerNameKo.trim()) ? learnerNameKo.trim() : '토미슬라브';

    let text = String(rawText).replace(/\[ime\]/gi, nameReplacement);
    if (/→\s*\[/.test(text)) {
      text = text.split('→')[0];
    }
    text = text.replace(/\[[^\]]*\]/g, ' ');
    text = text.replace(/\(([^)]*)\)/g, (_, inner) => {
      return /[가-힣]/.test(inner) && !/[A-Za-zČĆĐŠŽčćđšž]/.test(inner) ? `, ${inner}` : ' ';
    });
    text = text.replace(/[A-Za-zČĆĐŠŽčćđšž]+/g, ' ');
    text = text
      .replace(/[→~+—]/g, ', ')
      .replace(/\s*\/\s*/g, ', ')
      .replace(/(,\s*)+/g, ', ')
      .replace(/^[\s,\-]+|[\s,\-]+$/g, '')
      .trim();
    return text;
  }

  function setButtonPlayingState(btn, isPlaying) {
    if (!btn) return;
    if (isPlaying) {
      btn.classList.add('is-playing', 'is-pressed');
      const led = btn.querySelector('.hw-led');
      if (led) led.classList.add('is-on');
    } else {
      btn.classList.remove('is-playing', 'is-pressed');
      const led = btn.querySelector('.hw-led.is-audio-led');
      if (led) led.classList.remove('is-on');
    }
  }

  function stopCurrentPlayback() {
    playToken += 1;

    if (activeAudio) {
      try {
        activeAudio.onended = null;
        activeAudio.onerror = null;
        activeAudio.onpause = null;
        activeAudio.pause();
        activeAudio.currentTime = 0;
      } catch (_) {}
      activeAudio = null;
    }

    if ('speechSynthesis' in global) {
      try {
        global.speechSynthesis.cancel();
      } catch (_) {}
    }

    if (activeButton) {
      setButtonPlayingState(activeButton, false);
      activeButton = null;
    }

    // Osiguraj da nijedna druga audio tipka u DOM-u ne ostane upaljena
    if (global.document) {
      global.document.querySelectorAll('.hw-key.is-playing').forEach((el) => {
        setButtonPlayingState(el, false);
      });
    }
  }

  function speakWithWebSpeechFallback(fallbackText, options, currentToken) {
    const {
      lang = 'ko-KR',
      rate = 1.0,
      learnerNameKo = '토미슬라브',
      buttonEl = null,
      onStart,
      onEnd,
      onError
    } = options;

    if (!('speechSynthesis' in global) || typeof global.SpeechSynthesisUtterance !== 'function') {
      setButtonPlayingState(buttonEl, false);
      if (onEnd) onEnd();
      if (onError) onError('AUDIO_ERR // Lokalna MP3 datoteka nije pronađena, a Web Speech API nije podržan.');
      return;
    }

    const spokenText = cleanTextForSpeechFallback(fallbackText, learnerNameKo);
    if (!spokenText) {
      setButtonPlayingState(buttonEl, false);
      if (onEnd) onEnd();
      return;
    }

    try {
      const utterance = new global.SpeechSynthesisUtterance(spokenText);
      utterance.lang = lang;
      utterance.rate = rate;
      utterance.pitch = 1.0;

      const voice = findBestKoreanVoice(lang);
      if (voice) utterance.voice = voice;

      utterance.onstart = () => {
        if (currentToken !== playToken) return;
        activeButton = buttonEl;
        setButtonPlayingState(buttonEl, true);
        if (onStart) onStart();
      };

      utterance.onend = () => {
        if (currentToken !== playToken) return;
        setButtonPlayingState(buttonEl, false);
        if (activeButton === buttonEl) activeButton = null;
        if (onEnd) onEnd();
      };

      utterance.onerror = (ev) => {
        if (currentToken !== playToken) return;
        setButtonPlayingState(buttonEl, false);
        if (activeButton === buttonEl) activeButton = null;
        if (onEnd) onEnd();
        if (ev && ev.error !== 'interrupted' && ev.error !== 'canceled') {
          if (onError) onError('AUDIO_WARN // Izgovor trenutno nije dostupan za ovaj prilagođeni slog.');
        }
      };

      global.speechSynthesis.speak(utterance);
    } catch (_) {
      setButtonPlayingState(buttonEl, false);
      if (onEnd) onEnd();
    }
  }

  function resolveMp3Url(audioKey, audioBaseDir) {
    if (!audioKey) return null;
    if (audioKey.endsWith('.mp3') || audioKey.includes('/')) {
      return audioKey;
    }
    const base = (audioBaseDir || './public/audio').replace(/\/+$/, '');
    return `${base}/${audioKey}.mp3`;
  }

  const SpeechService = {
    stop: stopCurrentPlayback,

    /**
     * Reproducira lokalni MP3 zapis (ili koristi Web Speech API kao fallback).
     */
    play(options = {}) {
      const {
        audioKey = null,
        audioBaseDir = './public/audio',
        fallbackText = '',
        lang = 'ko-KR',
        rate = 1.0,
        learnerNameKo = '토미슬라브',
        buttonEl = null,
        onStart,
        onEnd,
        onError
      } = options;

      // 1. Odmah zaustavi svaki prethodni zvuk
      stopCurrentPlayback();
      const currentToken = playToken;

      const mp3Url = resolveMp3Url(audioKey, audioBaseDir);
      if (!mp3Url || typeof global.Audio !== 'function') {
        speakWithWebSpeechFallback(fallbackText, options, currentToken);
        return;
      }

      const audio = new global.Audio(mp3Url);
      audio.preload = 'auto';

      const numericRate = Number(rate) || 1.0;
      audio.defaultPlaybackRate = numericRate;
      audio.playbackRate = numericRate;
      if ('preservesPitch' in audio) audio.preservesPitch = true;
      if ('webkitPreservesPitch' in audio) audio.webkitPreservesPitch = true;

      activeAudio = audio;
      activeButton = buttonEl;
      setButtonPlayingState(buttonEl, true);
      if (onStart) onStart();

      let fallbackTriggered = false;
      const triggerFallback = () => {
        if (fallbackTriggered || currentToken !== playToken) return;
        fallbackTriggered = true;
        activeAudio = null;
        if (fallbackText) {
          speakWithWebSpeechFallback(fallbackText, options, currentToken);
        } else {
          setButtonPlayingState(buttonEl, false);
          if (activeButton === buttonEl) activeButton = null;
          if (onEnd) onEnd();
        }
      };

      audio.onloadedmetadata = () => {
        if (currentToken !== playToken) return;
        audio.playbackRate = numericRate;
      };

      audio.onplay = () => {
        if (currentToken !== playToken) return;
        audio.playbackRate = numericRate;
      };

      audio.onended = () => {
        if (currentToken !== playToken) return;
        activeAudio = null;
        setButtonPlayingState(buttonEl, false);
        if (activeButton === buttonEl) activeButton = null;
        if (onEnd) onEnd();
      };

      audio.onerror = () => {
        triggerFallback();
      };

      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch((err) => {
          if (currentToken !== playToken) return;
          // Ako je blokiran autoplay (npr. pri automatskom otvaranju), samo ugasi LED bez greške;
          // ako datoteka nedostaje, prebaci na Web Speech API fallback.
          if (err && err.name === 'NotAllowedError') {
            activeAudio = null;
            setButtonPlayingState(buttonEl, false);
            if (activeButton === buttonEl) activeButton = null;
            if (onEnd) onEnd();
            return;
          }
          triggerFallback();
        });
      }
    },

    // Pomoćni alias za kompatibilnost
    speak(fallbackText, options = {}) {
      this.play(Object.assign({}, options, { fallbackText }));
    }
  };

  global.KorakServices = global.KorakServices || {};
  global.KorakServices.speech = SpeechService;
})(window);
