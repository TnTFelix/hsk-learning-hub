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

  function pickBestZhVoice(voices) {
    if (!Array.isArray(voices) || !voices.length) return null;
    const scoreVoice = (v) => {
      if (!v || !v.lang) return -1;
      const lang = String(v.lang).toLowerCase().replace('_', '-');
      if (!lang.startsWith('zh')) return -1;
      const name = String(v.name || '').toLowerCase();
      let score = 0;
      if (lang === 'zh-cn') score += 100;
      else if (lang.startsWith('zh-hans') || lang === 'zh') score += 70;
      else score += 30; // zh-tw / zh-hk fallback
      if (/natural|neural|online|xiaoxiao|xiaoyi|yunxi|yunjian/i.test(name)) score += 60;
      else if (/google\s*(普通话|zh|chinese)|microsoft\s*(huihui|yaoyao|kangkang)|tingting|ting-ting/i.test(name)) score += 45;
      else if (/mandarin|putonghua|普通话|chinese/i.test(name)) score += 25;
      if (v.localService) score += 5;
      return score;
    };
    let best = null;
    let bestScore = -1;
    for (const v of voices) {
      const s = scoreVoice(v);
      if (s > bestScore) {
        bestScore = s;
        best = v;
      }
    }
    return best;
  }

  function createSpeechController(options = {}) {
    const getProxyUrl = typeof options.getProxyUrl === 'function' ? options.getProxyUrl : () => '';
    const preferExpressiveProxy = Boolean(options.preferExpressiveProxy);
    const onError = typeof options.onError === 'function' ? options.onError : () => {};
    const env = options.env || {};

    let ttsAudioEl = null;
    let ttsPlaySeq = 0;
    let activeOnEnd = null;
    let activeTimers = [];
    let audioCtx = null;
    let gainNode = null;
    let mediaSourceWired = false;
    let studioAudioMap = new Map();
    let studioAudioBaseUrl = '';

    function normalizeStudioKey(text) {
      return extractChineseForSpeech(text).replace(/\s+/g, ' ').trim();
    }

    function setStudioAudioMap(entriesMap, baseUrl = '') {
      studioAudioMap = new Map();
      studioAudioBaseUrl = String(baseUrl || '').trim().replace(/\/+$/, '');
      if (!entriesMap || typeof entriesMap !== 'object') return;
      Object.entries(entriesMap).forEach(([k, relKey]) => {
        const norm = normalizeStudioKey(k);
        const rel = String(relKey || '').trim().replace(/^\/+/, '');
        if (norm && rel) studioAudioMap.set(norm, rel);
      });
    }

    function resolveStudioAudioUrl(text) {
      if (!studioAudioMap.size || !studioAudioBaseUrl) return '';
      const norm = normalizeStudioKey(text);
      const rel = norm ? studioAudioMap.get(norm) : '';
      if (!rel) return '';
      return `${studioAudioBaseUrl}/${rel}`;
    }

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

    function clearActiveTimers() {
      while (activeTimers.length) {
        clearTimeout(activeTimers.pop());
      }
    }

    function ensureAudioGainGraph(el, gainBoost = 1.65) {
      if (!el) return;
      try {
        el.volume = 1.0;
      } catch (_) {}
      const winObj = getWindowObj();
      const AudioCtxCtor = winObj && (winObj.AudioContext || winObj.webkitAudioContext);
      // Only attach Web Audio GainNode to real browser HTMLMediaElement instances
      const isRealMediaEl =
        typeof HTMLMediaElement !== 'undefined' && el instanceof HTMLMediaElement;
      if (!AudioCtxCtor || !isRealMediaEl) return;

      try {
        if (!audioCtx) {
          audioCtx = new AudioCtxCtor();
        }
        if (audioCtx.state === 'suspended' && typeof audioCtx.resume === 'function') {
          audioCtx.resume().catch(() => {});
        }
        if (!mediaSourceWired) {
          const srcNode = audioCtx.createMediaElementSource(el);
          gainNode = audioCtx.createGain();
          gainNode.gain.value = Math.max(1.0, Math.min(3.5, Number(gainBoost) || 2.15));
          if (typeof audioCtx.createDynamicsCompressor === 'function') {
            const comp = audioCtx.createDynamicsCompressor();
            comp.threshold.value = -10;
            comp.knee.value = 18;
            comp.ratio.value = 6;
            comp.attack.value = 0.003;
            comp.release.value = 0.15;
            srcNode.connect(gainNode);
            gainNode.connect(comp);
            comp.connect(audioCtx.destination);
          } else {
            srcNode.connect(gainNode);
            gainNode.connect(audioCtx.destination);
          }
          mediaSourceWired = true;
        } else if (gainNode) {
          gainNode.gain.value = Math.max(1.0, Math.min(3.5, Number(gainBoost) || 2.15));
        }
      } catch (_) {
        // Fallback gracefully to native element volume = 1.0
      }
    }

    function fireActiveEnd() {
      const cb = activeOnEnd;
      activeOnEnd = null;
      if (typeof cb === 'function') {
        try {
          cb();
        } catch (_) {}
      }
    }

    function playAudioTtsFallback(cleanText, rate = 1.0, opts = {}) {
      const onStartCb = typeof opts.onStart === 'function' ? opts.onStart : null;
      const onEndCb = typeof opts.onEnd === 'function' ? opts.onEnd : null;
      const onErrorCb = typeof opts.onError === 'function' ? opts.onError : null;
      const chunks = splitTextForAudioTts(cleanText, 150);
      if (!chunks.length) {
        if (onEndCb) onEndCb();
        return;
      }

      const proxyUrl = String(getProxyUrl() || '').trim().replace(/\/+$/, '');
      const AudioCtor = getAudioCtor();
      if (!proxyUrl || !AudioCtor) {
        activeOnEnd = null;
        if (onErrorCb) onErrorCb(new Error('Audio API unavailable'));
        onError('Không thể phát âm trên trình duyệt này.');
        return;
      }

      ttsPlaySeq += 1;
      const mySeq = ttsPlaySeq;
      const safeRate = Math.min(2.0, Math.max(0.5, Number(rate) || 1.0));
      let errorShown = false;
      activeOnEnd = onEndCb;

      if (!ttsAudioEl) {
        ttsAudioEl = new AudioCtor();
        ttsAudioEl.preload = 'auto';
        try {
          ttsAudioEl.crossOrigin = 'anonymous';
        } catch (_) {}
      }
      ensureAudioGainGraph(ttsAudioEl, opts.gainBoost || 2.15);

      const notifyError = () => {
        if (mySeq !== ttsPlaySeq || errorShown) return;
        errorShown = true;
        activeOnEnd = null;
        if (onErrorCb) onErrorCb(new Error('TTS fallback failed'));
        onError('Không thể phát âm thanh lúc này. Hãy thử mở bằng Chrome/Safari.');
      };

      const playChunk = (idx) => {
        if (mySeq !== ttsPlaySeq) return;
        if (idx >= chunks.length) {
          fireActiveEnd();
          return;
        }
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
        ttsAudioEl.volume = 1.0;
        ttsAudioEl.playbackRate = safeRate;
        if (idx === 0 && onStartCb) {
          try {
            onStartCb();
          } catch (_) {}
        }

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
      clearActiveTimers();
      fireActiveEnd();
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

    function speakChinese(text, rate = 1.0, opts = {}) {
      const onStartCb = typeof opts.onStart === 'function' ? opts.onStart : null;
      const onEndCb = typeof opts.onEnd === 'function' ? opts.onEnd : null;
      const onErrorCb = typeof opts.onError === 'function' ? opts.onError : null;
      const clean = cleanTextForSpeech(text);
      if (!clean) {
        if (onEndCb) onEndCb();
        return;
      }

      if (!opts._keepSequence) {
        stopSpeaking();
      }

      if (!opts._skipStudioAudio && getAudioCtor()) {
        const studioUrl = resolveStudioAudioUrl(clean);
        if (studioUrl) {
          playStaticAudio(studioUrl, {
            rate,
            gainBoost: 1.55,
            suppressToast: true,
            _keepSequence: true,
            onStart: onStartCb,
            onEnd: onEndCb,
            onError: () => {
              speakChinese(clean, rate, {
                ...opts,
                _skipStudioAudio: true,
                _keepSequence: true,
              });
            },
          });
          return;
        }
      }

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
        playAudioTtsFallback(clean, rate, opts);
        return;
      }

      try {
        const voices = winObj.speechSynthesis.getVoices ? winObj.speechSynthesis.getVoices() : [];
        const zhVoice = pickBestZhVoice(voices);
        const hasExpressiveLocalVoice = Boolean(
          zhVoice && /natural|neural|online|xiaoxiao|xiaoyi|yunxi|yunjian/i.test(String(zhVoice.name || ''))
        );
        const proxyUrl = String(getProxyUrl() || '').trim();
        const canUseAudioProxy = Boolean(proxyUrl && getAudioCtor());

        // Prefer expressive cloud TTS (/tts -> Gemini 3.8 TTS) when browser voices are loaded and only robotic local voices exist
        if (
          (inAppWebView && !zhVoice) ||
          (preferExpressiveProxy && canUseAudioProxy && voices.length > 0 && !hasExpressiveLocalVoice && !opts._skipProxy)
        ) {
          playAudioTtsFallback(clean, rate, {
            ...opts,
            onError: (err) => {
              if (zhVoice && hasSpeech) {
                speakChinese(clean, rate, { ...opts, _skipProxy: true, _keepSequence: true });
                return;
              }
              if (typeof opts.onError === 'function') opts.onError(err);
            },
          });
          return;
        }

        ttsPlaySeq += 1;
        const mySeq = ttsPlaySeq;
        activeOnEnd = onEndCb;

        const utter = new UtteranceCtor(clean);
        utter.lang = 'zh-CN';
        utter.rate = Math.min(2.0, Math.max(0.5, Number(rate) || 1.0));
        utter.volume = 1.0;
        utter.pitch = 1.0;
        if (zhVoice) utter.voice = zhVoice;
        let started = false;
        utter.onstart = () => {
          if (mySeq !== ttsPlaySeq || started) return;
          started = true;
          if (onStartCb) onStartCb();
        };
        utter.onend = () => {
          if (mySeq !== ttsPlaySeq) return;
          fireActiveEnd();
        };
        utter.onerror = (ev) => {
          if (mySeq !== ttsPlaySeq) return;
          if (ev && (ev.error === 'interrupted' || ev.error === 'canceled')) {
            fireActiveEnd();
            return;
          }
          activeOnEnd = null;
          playAudioTtsFallback(clean, rate, { onStart: started ? null : onStartCb, onEnd: onEndCb, onError: onErrorCb });
        };
        if (onStartCb && !started) {
          // Ensure deterministic UI start feedback even if mocked/headless speechSynthesis omits onstart
          started = true;
          onStartCb();
        }
        winObj.speechSynthesis.speak(utter);
      } catch (_) {
        activeOnEnd = null;
        playAudioTtsFallback(clean, rate, opts);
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
          speakChinese(fallbackText, rate, { onStart, onEnd, onError: onErrorCb, _keepSequence: opts._keepSequence });
        } else if (onErrorCb) {
          onErrorCb(new Error('Audio API unavailable'));
        }
        return;
      }

      if (!opts._keepSequence) {
        stopSpeaking();
      }
      ttsPlaySeq += 1;
      const mySeq = ttsPlaySeq;
      activeOnEnd = onEnd;

      if (!ttsAudioEl) {
        ttsAudioEl = new AudioCtor();
        ttsAudioEl.preload = 'auto';
        try {
          ttsAudioEl.crossOrigin = 'anonymous';
        } catch (_) {}
      }
      ensureAudioGainGraph(ttsAudioEl, opts.gainBoost || 1.8);

      const handleFail = () => {
        if (mySeq !== ttsPlaySeq) return;
        activeOnEnd = null;
        if (fallbackText) {
          speakChinese(fallbackText, rate, { onStart, onEnd, onError: onErrorCb, _keepSequence: true });
        } else {
          if (onErrorCb) onErrorCb(new Error('Static audio failed'));
          if (!opts.suppressToast) onError('Không thể phát tệp âm thanh Pinyin lúc này.');
        }
      };

      ttsAudioEl.onended = () => {
        if (mySeq === ttsPlaySeq) fireActiveEnd();
      };
      ttsAudioEl.onerror = handleFail;
      ttsAudioEl.src = url;
      ttsAudioEl.volume = 1.0;
      ttsAudioEl.playbackRate = rate;
      if (onStart) onStart();

      const p = typeof ttsAudioEl.play === 'function' ? ttsAudioEl.play() : null;
      if (p && typeof p.catch === 'function') {
        p.catch(handleFail);
      }
    }

    /**
     * 2-Beat Contrast Playback for Tone Sandhi (Biến điệu: 3+3, 不, 一):
     * - Beat 1: Speaks each syllable isolated at base tone (400ms gap between syllables) at 0.85x, volume 1.0
     * - Beat 2: Speaks the full sandhi phrase smoothly together at 0.85x, volume 1.0
     */
    function speakSandhiContrast(spec = {}, opts = {}) {
      const hanzi = cleanTextForSpeech(spec.hanzi || '');
      const onStart = typeof opts.onStart === 'function' ? opts.onStart : null;
      const onStep = typeof opts.onStep === 'function' ? opts.onStep : null;
      const onEnd = typeof opts.onEnd === 'function' ? opts.onEnd : null;
      const onErrorCb = typeof opts.onError === 'function' ? opts.onError : null;
      const rate = Math.min(1.5, Math.max(0.5, Number(opts.rate) || 0.85));
      const syllablePauseMs = Number.isFinite(Number(opts.pauseMs)) ? Number(opts.pauseMs) : 400;
      const beatPauseMs = Number.isFinite(Number(opts.beatPauseMs)) ? Number(opts.beatPauseMs) : 500;

      if (!hanzi) {
        if (onEnd) onEnd();
        return;
      }

      stopSpeaking();
      ttsPlaySeq += 1;
      const sessionToken = ttsPlaySeq;
      let finished = false;

      const finish = () => {
        if (finished) return;
        finished = true;
        clearActiveTimers();
        if (onEnd) {
          try {
            onEnd();
          } catch (_) {}
        }
      };

      // Register end callback so stopSpeaking() cleanly resets UI
      activeOnEnd = finish;

      const chars = Array.from(hanzi).filter((ch) => /[\u4e00-\u9fff]/.test(ch));
      const syllables =
        Array.isArray(spec.syllables) && spec.syllables.length >= 2
          ? spec.syllables
          : chars.map((ch) => ({ hanzi: ch, basePinyin: '', sandhiPinyin: '' }));

      if (onStart) {
        try {
          onStart();
        } catch (_) {}
      }

      let currentSeqTracker = sessionToken;
      const isCancelled = () => finished || ttsPlaySeq < currentSeqTracker;

      const scheduleStep = (delayMs, fn) => {
        const tid = setTimeout(() => {
          activeTimers = activeTimers.filter((t) => t !== tid);
          if (isCancelled()) return;
          fn();
        }, delayMs);
        activeTimers.push(tid);
      };

      const playStaticPromise = (url, stepRate = rate, gainBoost = 3.0) =>
        new Promise((resolve) => {
          if (isCancelled()) {
            resolve(false);
            return;
          }
          const safetyMs = Math.max(1800, Math.round(1600 / stepRate) + 1200);
          let settled = false;
          const done = (ok = true) => {
            if (settled) return;
            settled = true;
            clearTimeout(safetyTimer);
            resolve(ok);
          };
          const safetyTimer = setTimeout(() => done(true), safetyMs);
          activeTimers.push(safetyTimer);

          playStaticAudio(url, {
            _keepSequence: true,
            rate: stepRate,
            gainBoost,
            onEnd: () => {
              if (!finished) activeOnEnd = finish;
              done(true);
            },
            onError: () => {
              done(false);
            },
          });
          currentSeqTracker = ttsPlaySeq;
        });

      const playProxyTtsPromise = (text, stepRate = rate, gainBoost = 3.0) =>
        new Promise((resolve) => {
          if (isCancelled()) {
            resolve(false);
            return;
          }
          const proxyUrl = String(getProxyUrl() || '').trim().replace(/\/+$/, '');
          const AudioCtor = getAudioCtor();
          if (!proxyUrl || !AudioCtor) {
            resolve(false);
            return;
          }
          const safetyMs = Math.max(2200, Math.round((text.length * 750) / stepRate) + 1400);
          let settled = false;
          const done = (ok = true) => {
            if (settled) return;
            settled = true;
            clearTimeout(safetyTimer);
            resolve(ok);
          };
          const safetyTimer = setTimeout(() => done(true), safetyMs);
          activeTimers.push(safetyTimer);

          playAudioTtsFallback(cleanTextForSpeech(text), stepRate, {
            gainBoost,
            onEnd: () => {
              if (!finished) activeOnEnd = finish;
              done(true);
            },
            onError: () => {
              done(false);
            },
          });
          currentSeqTracker = ttsPlaySeq;
        });

      const speakOnePromise = (text) =>
        new Promise((resolve) => {
          if (isCancelled()) {
            resolve(false);
            return;
          }
          const safetyMs = Math.max(1800, Math.round((text.length * 650) / rate) + 1200);
          let settled = false;
          const done = (ok = true) => {
            if (settled) return;
            settled = true;
            clearTimeout(safetyTimer);
            resolve(ok);
          };
          const safetyTimer = setTimeout(() => done(true), safetyMs);
          activeTimers.push(safetyTimer);

          speakChinese(text, rate, {
            _keepSequence: true,
            gainBoost: 2.8,
            onEnd: () => {
              if (!finished) activeOnEnd = finish;
              done(true);
            },
            onError: (err) => {
              if (onErrorCb) onErrorCb(err);
              done(false);
            },
          });
          currentSeqTracker = ttsPlaySeq;
        });

      // Single-character examples (like spelling-u-umlaut 去, 鱼) play cleanly once at 0.85x
      if (syllables.length < 2) {
        const singleSyl = syllables[0] || {};
        if (onStep) {
          onStep({
            beat: 2,
            syllableIndex: 0,
            hanzi,
            pinyin: spec.spokenPinyin || spec.writtenPinyin || '',
            label: 'Đọc chậm rõ (0.85x)',
          });
        }
        const singleAudioUrl = singleSyl.sandhiAudioFile || singleSyl.audioFile;
        const canStaticSingle = Boolean(singleAudioUrl && getAudioCtor());
        const runSingleFallback = () => {
          if (isCancelled()) return;
          playProxyTtsPromise(hanzi, rate, 2.8).then((ok) => {
            if (isCancelled()) return;
            if (ok) {
              finish();
              return;
            }
            speakChinese(hanzi, rate, {
              _keepSequence: true,
              gainBoost: 2.8,
              onEnd: finish,
              onError: (err) => {
                if (onErrorCb) onErrorCb(err);
                finish();
              },
            });
          });
        };
        if (canStaticSingle) {
          playStaticPromise(singleAudioUrl, rate, 2.8).then((ok) => {
            if (isCancelled()) return;
            if (ok) finish();
            else runSingleFallback();
          });
        } else {
          runSingleFallback();
        }
        return;
      }

      const playBestSyllable = async (syl) => {
        if (syl && syl.audioFile && getAudioCtor()) {
          const ok = await playStaticPromise(syl.audioFile, rate, 2.8);
          if (ok || isCancelled()) return;
        }
        const proxyOk = await playProxyTtsPromise(syl.hanzi, rate, 2.8);
        if (proxyOk || isCancelled()) return;
        await speakOnePromise(syl.hanzi);
      };

      const runBeat1 = (idx) => {
        if (isCancelled()) return;
        if (idx >= syllables.length) {
          scheduleStep(beatPauseMs, runBeat2);
          return;
        }
        const syl = syllables[idx];
        if (onStep) {
          onStep({
            beat: 1,
            syllableIndex: idx,
            hanzi: syl.hanzi,
            pinyin: syl.basePinyin || '',
            label: `Nhịp 1 · Thanh gốc (${idx + 1}/${syllables.length})`,
          });
        }
        playBestSyllable(syl).then(() => {
          if (isCancelled()) return;
          if (idx + 1 < syllables.length) {
            scheduleStep(syllablePauseMs, () => runBeat1(idx + 1));
          } else {
            scheduleStep(beatPauseMs, runBeat2);
          }
        });
      };

      const runBeat2 = async () => {
        if (isCancelled()) return;
        if (onStep) {
          onStep({
            beat: 2,
            syllableIndex: -1,
            hanzi,
            pinyin: spec.spokenPinyin || '',
            label: 'Nhịp 2 · Đọc liền đã biến điệu',
          });
        }
        const hasAudioCtor = Boolean(getAudioCtor());
        const allSandhiStatic =
          hasAudioCtor &&
          syllables.length > 0 &&
          syllables.every((s) => {
            if (!s) return false;
            const needsSandhiFile = Boolean(
              s.changed || (s.sandhiPinyin && s.basePinyin && s.sandhiPinyin !== s.basePinyin)
            );
            return needsSandhiFile ? Boolean(s.sandhiAudioFile) : Boolean(s.sandhiAudioFile || s.audioFile);
          });

        if (allSandhiStatic) {
          const smoothRate = Math.max(0.92, rate);
          for (let i = 0; i < syllables.length; i += 1) {
            if (isCancelled()) return;
            const s = syllables[i];
            const url = s.sandhiAudioFile || s.audioFile;
            const ok = await playStaticPromise(url, smoothRate, 2.8);
            if (!ok) {
              const proxyOk = await playProxyTtsPromise(hanzi, rate, 2.8);
              if (!proxyOk && !isCancelled()) await speakOnePromise(hanzi);
              finish();
              return;
            }
          }
          finish();
          return;
        }

        const proxyOk = await playProxyTtsPromise(hanzi, rate, 2.8);
        if (!proxyOk && !isCancelled()) {
          await speakOnePromise(hanzi);
        }
        finish();
      };

      runBeat1(0);
    }

    return {
      speakChinese,
      playStaticAudio,
      speakSandhiContrast,
      stopSpeaking,
      playAudioTtsFallback,
      setStudioAudioMap,
      resolveStudioAudioUrl,
    };
  }

  return {
    extractChineseForSpeech,
    cleanTextForSpeech,
    splitTextForAudioTts,
    isInAppWebView,
    pickBestZhVoice,
    createSpeechController,
  };
});
