/* ==========================================================================
   HSK Learning & Practice Hub — Audio & TTS Service (zh-CN)
   Supports Web SpeechSynthesis + HTML5 <audio> /tts fallback for WebViews
   ========================================================================== */

(function (root, factory) {
  const api = factory(root);
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.HSKAudio = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window, function (root) {
  'use strict';

  function extractChineseForSpeech(text) {
    let s = String(text || '');
    s = s.replace(/\([^)]*\)/g, ' ').replace(/（[^）]*）/g, ' ');
    s = s.replace(/\s*\/\s*/g, '，');
    return s
      .replace(/[^0-9\u4e00-\u9fff\u3000-\u303f\uff00-\uffef，。？！、；：\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function cleanTextForSpeech(text) {
    let clean = String(text || '').trim();
    if (/[\u4e00-\u9fff]/.test(clean)) {
      clean = clean
        .replace(/\([^)\u4e00-\u9fff]*\)/g, ' ')
        .replace(/（[^）\u4e00-\u9fff]*）/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
    }
    return clean;
  }

  function splitTextForAudioTts(text, maxLen = 150) {
    const clean = String(text || '').trim();
    if (!clean) return [];
    if (clean.length <= maxLen) return [clean];

    const parts = clean
      .split(/(?<=[。！？!?；;\n])/)
      .map((s) => s.trim())
      .filter(Boolean);
    const chunks = [];
    let current = '';

    const pushCurrent = () => {
      if (current) {
        chunks.push(current);
        current = '';
      }
    };

    for (let i = 0; i < parts.length; i += 1) {
      const part = parts[i];
      if (part.length > maxLen) {
        pushCurrent();
        for (let offset = 0; offset < part.length; offset += maxLen) {
          chunks.push(part.slice(offset, offset + maxLen));
        }
        continue;
      }
      if (!current) {
        current = part;
      } else if (current.length + 1 + part.length <= maxLen) {
        current += ` ${part}`;
      } else {
        pushCurrent();
        current = part;
      }
    }
    pushCurrent();
    return chunks;
  }

  function isInAppWebView(userAgent) {
    return /(Zalo|FBAN|FBAV|Messenger|Instagram|Line|MicroMessenger|BytedanceWebview|TikTok|; wv\))/i.test(
      String(userAgent || '')
    );
  }

  function createSpeechController(options = {}) {
    const getProxyUrl = typeof options.getProxyUrl === 'function' ? options.getProxyUrl : () => '';
    const onError = typeof options.onError === 'function' ? options.onError : () => {};
    const env = options.env || {};

    let ttsAudioEl = null;
    let ttsPlaySeq = 0;

    const getWindowObj = () => ('window' in env ? env.window : root);
    const getNavigatorObj = () =>
      'navigator' in env ? env.navigator : typeof navigator !== 'undefined' ? navigator : {};
    const getAudioCtor = () =>
      'Audio' in env ? env.Audio : typeof Audio !== 'undefined' ? Audio : null;
    const getUtteranceCtor = () =>
      'SpeechSynthesisUtterance' in env
        ? env.SpeechSynthesisUtterance
        : typeof SpeechSynthesisUtterance !== 'undefined'
        ? SpeechSynthesisUtterance
        : null;

    function playAudioTtsFallback(cleanText, rate = 1.0) {
      const chunks = splitTextForAudioTts(cleanText, 150);
      if (!chunks.length) return;

      const proxyUrl = String(getProxyUrl() || '').trim().replace(/\/+$/, '');
      const AudioCtor = getAudioCtor();
      if (!proxyUrl || !AudioCtor) {
        onError('Không thể phát âm trên trình duyệt này.');
        return;
      }

      ttsPlaySeq += 1;
      const mySeq = ttsPlaySeq;
      const safeRate = Math.min(2.0, Math.max(0.5, Number(rate) || 1.0));
      let errorShown = false;

      if (!ttsAudioEl) {
        ttsAudioEl = new AudioCtor();
        ttsAudioEl.preload = 'auto';
      }

      const notifyError = () => {
        if (mySeq !== ttsPlaySeq || errorShown) return;
        errorShown = true;
        onError('Không thể phát âm thanh lúc này. Hãy thử mở bằng Chrome/Safari.');
      };

      const playChunk = (idx) => {
        if (mySeq !== ttsPlaySeq || idx >= chunks.length) return;
        const chunk = chunks[idx];
        const audioUrl = `${proxyUrl}/tts?lang=zh-CN&text=${encodeURIComponent(chunk)}`;

        ttsAudioEl.onended = () => {
          if (mySeq !== ttsPlaySeq) return;
          playChunk(idx + 1);
        };
        ttsAudioEl.onerror = () => {
          notifyError();
        };
        ttsAudioEl.src = audioUrl;
        ttsAudioEl.playbackRate = safeRate;

        const p = typeof ttsAudioEl.play === 'function' ? ttsAudioEl.play() : null;
        if (p && typeof p.catch === 'function') {
          p.catch(() => {
            notifyError();
          });
        }
      };

      playChunk(0);
    }

    function stopSpeaking() {
      ttsPlaySeq += 1;
      if (ttsAudioEl) {
        try {
          if (typeof ttsAudioEl.pause === 'function') ttsAudioEl.pause();
          ttsAudioEl.onended = null;
          ttsAudioEl.onerror = null;
          if (typeof ttsAudioEl.removeAttribute === 'function') {
            ttsAudioEl.removeAttribute('src');
          } else {
            ttsAudioEl.src = '';
          }
          if (typeof ttsAudioEl.load === 'function') ttsAudioEl.load();
        } catch (_) {}
      }
      const winObj = getWindowObj();
      if (winObj && 'speechSynthesis' in winObj && winObj.speechSynthesis) {
        try {
          winObj.speechSynthesis.cancel();
        } catch (_) {}
      }
    }

    function speakChinese(text, rate = 1.0) {
      const clean = cleanTextForSpeech(text);
      if (!clean) return;

      stopSpeaking();

      const navObj = getNavigatorObj();
      const winObj = getWindowObj();
      const UtteranceCtor = getUtteranceCtor();
      const ua = (navObj && navObj.userAgent) || '';
      const inAppWebView = isInAppWebView(ua);
      const hasSpeech =
        Boolean(winObj && 'speechSynthesis' in winObj && winObj.speechSynthesis) &&
        typeof UtteranceCtor !== 'undefined' &&
        UtteranceCtor !== null;

      if (!hasSpeech) {
        playAudioTtsFallback(clean, rate);
        return;
      }

      try {
        const voices = winObj.speechSynthesis.getVoices ? winObj.speechSynthesis.getVoices() : [];
        const zhVoice =
          voices.find((v) => v.lang && v.lang.toLowerCase() === 'zh-cn') ||
          voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('zh'));

        if (inAppWebView && !zhVoice) {
          playAudioTtsFallback(clean, rate);
          return;
        }

        const utter = new UtteranceCtor(clean);
        utter.lang = 'zh-CN';
        utter.rate = rate;
        if (zhVoice) utter.voice = zhVoice;
        utter.onerror = (ev) => {
          if (ev && (ev.error === 'interrupted' || ev.error === 'canceled')) return;
          playAudioTtsFallback(clean, rate);
        };
        winObj.speechSynthesis.speak(utter);
      } catch (_) {
        playAudioTtsFallback(clean, rate);
      }
    }

    function playStaticAudio(url, opts = {}) {
      const rate = Math.min(2.0, Math.max(0.5, Number(opts.rate) || 1.0));
      const onStart = typeof opts.onStart === 'function' ? opts.onStart : null;
      const onEnd = typeof opts.onEnd === 'function' ? opts.onEnd : null;
      const onErrorCb = typeof opts.onError === 'function' ? opts.onError : null;
      const fallbackText = String(opts.fallbackText || '').trim();
      const AudioCtor = getAudioCtor();

      if (!url || !AudioCtor) {
        if (fallbackText) {
          speakChinese(fallbackText, rate);
        } else if (onErrorCb) {
          onErrorCb(new Error('Audio API unavailable'));
        }
        return;
      }

      stopSpeaking();
      ttsPlaySeq += 1;
      const mySeq = ttsPlaySeq;

      if (!ttsAudioEl) {
        ttsAudioEl = new AudioCtor();
        ttsAudioEl.preload = 'auto';
      }

      const handleFail = () => {
        if (mySeq !== ttsPlaySeq) return;
        if (fallbackText) {
          speakChinese(fallbackText, rate);
        } else {
          if (onErrorCb) onErrorCb(new Error('Static audio failed'));
          onError('Không thể phát tệp âm thanh Pinyin lúc này.');
        }
      };

      ttsAudioEl.onended = () => {
        if (mySeq === ttsPlaySeq && onEnd) onEnd();
      };
      ttsAudioEl.onerror = handleFail;
      ttsAudioEl.src = url;
      ttsAudioEl.playbackRate = rate;
      if (onStart) onStart();

      const p = typeof ttsAudioEl.play === 'function' ? ttsAudioEl.play() : null;
      if (p && typeof p.catch === 'function') {
        p.catch(handleFail);
      }
    }

    return {
      speakChinese,
      playStaticAudio,
      stopSpeaking,
      playAudioTtsFallback,
    };
  }

  return {
    extractChineseForSpeech,
    cleanTextForSpeech,
    splitTextForAudioTts,
    isInAppWebView,
    createSpeechController,
  };
});
