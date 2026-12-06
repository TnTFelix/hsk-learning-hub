import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const AudioSvc = require('../services/audio-service.js');

describe('Audio & TTS Service (services/audio-service.js)', () => {
  it('extracts Chinese speech text cleanly', () => {
    assert.equal(
      AudioSvc.extractChineseForSpeech('你好 (nǐ hǎo) / 您好！（nínhǎo）'),
      '你好，您好！'
    );
    assert.equal(AudioSvc.extractChineseForSpeech('今天天气很好。'), '今天天气很好。');
  });

  it('splits long passages into chunks of at most 150 chars without losing text', () => {
    const sentence = '今天星期一，早上七点我起床喝水吃面包。';
    const longText = sentence.repeat(15); // > 250 chars
    const chunks = AudioSvc.splitTextForAudioTts(longText, 150);
    assert.ok(chunks.length >= 2);
    for (const c of chunks) {
      assert.ok(c.length <= 150, `Chunk exceeded 150 chars: ${c.length}`);
    }
    assert.equal(chunks.join(' ').replace(/\s+/g, ''), longText);
  });

  it('detects in-app WebViews like Zalo Android and ignores desktop Chrome', () => {
    assert.equal(
      AudioSvc.isInAppWebView(
        'Mozilla/5.0 (Linux; Android 13; wv) AppleWebKit/537.36 Zalo/24.10.01'
      ),
      true
    );
    assert.equal(
      AudioSvc.isInAppWebView(
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36'
      ),
      false
    );
  });

  it('falls back to proxy /tts HTML5 <audio> when SpeechSynthesis is missing (Zalo WebView)', () => {
    const errors = [];
    const createdAudioInstances = [];

    class MockAudio {
      constructor() {
        this.src = '';
        this.playbackRate = 1;
        this.paused = false;
        createdAudioInstances.push(this);
      }
      play() {
        return Promise.resolve();
      }
      pause() {
        this.paused = true;
      }
      removeAttribute() {
        this.src = '';
      }
      load() {}
    }

    const ctrl = AudioSvc.createSpeechController({
      getProxyUrl: () => 'https://hsk-gemini-proxy.ngcthnh-trn1628.workers.dev/',
      onError: (msg) => errors.push(msg),
      env: {
        window: {},
        navigator: { userAgent: 'Mozilla/5.0 (Linux; Android 13; wv) Zalo/24.10' },
        Audio: MockAudio,
        SpeechSynthesisUtterance: undefined,
      },
    });

    ctrl.speakChinese('你好 (nǐ hǎo)', 1.25);
    assert.equal(errors.length, 0);
    assert.equal(createdAudioInstances.length, 1);
    assert.equal(
      createdAudioInstances[0].src,
      'https://hsk-gemini-proxy.ngcthnh-trn1628.workers.dev/tts?lang=zh-CN&text=%E4%BD%A0%E5%A5%BD'
    );
    assert.equal(createdAudioInstances[0].playbackRate, 1.25);

    ctrl.stopSpeaking();
    assert.equal(createdAudioInstances[0].paused, true);
    assert.equal(createdAudioInstances[0].src, '');
  });

  it('falls back to /tts when SpeechSynthesis fires non-cancel onerror', () => {
    const errors = [];
    const createdAudioInstances = [];
    let spokenUtter = null;

    class MockAudio {
      constructor() {
        this.src = '';
        createdAudioInstances.push(this);
      }
      play() {
        return Promise.resolve();
      }
      pause() {}
      removeAttribute() {
        this.src = '';
      }
      load() {}
    }

    class MockUtterance {
      constructor(txt) {
        this.text = txt;
      }
    }

    const ctrl = AudioSvc.createSpeechController({
      getProxyUrl: () => 'https://proxy.example',
      onError: (msg) => errors.push(msg),
      env: {
        window: {
          speechSynthesis: {
            getVoices: () => [{ lang: 'zh-CN' }],
            speak: (u) => {
              spokenUtter = u;
            },
            cancel: () => {},
          },
        },
        navigator: { userAgent: 'Chrome/131.0' },
        Audio: MockAudio,
        SpeechSynthesisUtterance: MockUtterance,
      },
    });

    ctrl.speakChinese('学习汉语', 1.0);
    assert.ok(spokenUtter);
    assert.equal(createdAudioInstances.length, 0);

    // Cancel event should NOT trigger fallback
    spokenUtter.onerror({ error: 'canceled' });
    assert.equal(createdAudioInstances.length, 0);

    // Real synthesis error triggers fallback
    spokenUtter.onerror({ error: 'synthesis-failed' });
    assert.equal(createdAudioInstances.length, 1);
    assert.equal(
      createdAudioInstances[0].src,
      'https://proxy.example/tts?lang=zh-CN&text=%E5%AD%A6%E4%B9%A0%E6%B1%89%E8%AF%AD'
    );
    assert.equal(errors.length, 0);
  });

  it('fires onStart and onEnd callbacks cleanly on Web Speech, /tts fallback, and stopSpeaking()', () => {
    let spokenUtter = null;
    const ctrl = AudioSvc.createSpeechController({
      getProxyUrl: () => 'https://proxy.example',
      env: {
        window: {
          speechSynthesis: {
            getVoices: () => [{ lang: 'zh-CN' }],
            speak: (u) => {
              spokenUtter = u;
            },
            cancel: () => {},
          },
        },
        navigator: { userAgent: 'Chrome/131.0' },
        SpeechSynthesisUtterance: class {
          constructor(txt) {
            this.text = txt;
          }
        },
      },
    });

    let started = 0;
    let ended = 0;
    ctrl.speakChinese('今天天气很好。', 1.0, {
      onStart: () => {
        started += 1;
      },
      onEnd: () => {
        ended += 1;
      },
    });
    assert.equal(started, 1);
    assert.equal(ended, 0);
    spokenUtter.onend();
    assert.equal(ended, 1);

    ctrl.speakChinese('我们一起去学习。', 1.0, {
      onStart: () => {
        started += 1;
      },
      onEnd: () => {
        ended += 1;
      },
    });
    assert.equal(started, 2);
    ctrl.stopSpeaking();
    assert.equal(ended, 2);
  });

  it('prefers clear zh-CN voices, sets max volume (1.0), and executes 2-beat sandhi contrast at 0.85x', async () => {
    const pickedVoice = AudioSvc.pickBestZhVoice([
      { lang: 'en-US', name: 'Google US English' },
      { lang: 'zh-TW', name: 'Google 國語' },
      { lang: 'zh-CN', name: 'Microsoft Xiaoxiao Online (Natural) - Chinese (Mainland)' },
      { lang: 'zh-CN', name: 'Generic zh-CN' },
    ]);
    assert.equal(pickedVoice.name, 'Microsoft Xiaoxiao Online (Natural) - Chinese (Mainland)');

    const spoken = [];
    const steps = [];
    let ended = false;

    const ctrl = AudioSvc.createSpeechController({
      getProxyUrl: () => 'https://proxy.example',
      env: {
        window: {
          speechSynthesis: {
            getVoices: () => [
              { lang: 'zh-CN', name: 'Microsoft Xiaoxiao Online (Natural)' },
            ],
            speak: (u) => {
              spoken.push({ text: u.text, rate: u.rate, volume: u.volume, lang: u.lang });
              setTimeout(() => u.onend && u.onend(), 5);
            },
            cancel: () => {},
          },
        },
        navigator: { userAgent: 'Chrome/131.0' },
        SpeechSynthesisUtterance: class {
          constructor(txt) {
            this.text = txt;
          }
        },
      },
    });

    await new Promise((resolve) => {
      ctrl.speakSandhiContrast(
        {
          hanzi: '你好',
          writtenPinyin: 'nǐ hǎo',
          spokenPinyin: 'ní hǎo',
          syllables: [
            { hanzi: '你', basePinyin: 'nǐ', sandhiPinyin: 'ní' },
            { hanzi: '好', basePinyin: 'hǎo', sandhiPinyin: 'hǎo' },
          ],
        },
        {
          rate: 0.85,
          pauseMs: 20,
          beatPauseMs: 25,
          onStep: (st) => steps.push(st),
          onEnd: () => {
            ended = true;
            resolve();
          },
        }
      );
    });

    assert.equal(ended, true);
    assert.deepEqual(
      spoken.map((s) => s.text),
      ['你', '好', '你好']
    );
    assert.ok(spoken.every((s) => s.volume === 1.0 && s.rate === 0.85 && s.lang === 'zh-CN'));
    assert.equal(steps.length, 3);
    assert.equal(steps[0].beat, 1);
    assert.equal(steps[0].syllableIndex, 0);
    assert.equal(steps[1].beat, 1);
    assert.equal(steps[1].syllableIndex, 1);
    assert.equal(steps[2].beat, 2);
  });

  it('plays static base and sandhi MP3 audio files in 2-beat contrast when Audio is available', async () => {
    const playedSrcs = [];
    class MockAudio {
      constructor() {
        this.src = '';
        this.playbackRate = 1;
        this.volume = 1;
      }
      play() {
        playedSrcs.push({ src: this.src, rate: this.playbackRate, volume: this.volume });
        setTimeout(() => this.onended && this.onended(), 5);
        return Promise.resolve();
      }
      pause() {}
      removeAttribute() {
        this.src = '';
      }
      load() {}
    }

    const ctrl = AudioSvc.createSpeechController({
      getProxyUrl: () => 'https://proxy.example',
      env: {
        window: {},
        navigator: { userAgent: 'Chrome/131.0' },
        Audio: MockAudio,
      },
    });

    await new Promise((resolve) => {
      ctrl.speakSandhiContrast(
        {
          hanzi: '不是',
          writtenPinyin: 'bù shì',
          spokenPinyin: 'bú shì',
          syllables: [
            {
              hanzi: '不',
              basePinyin: 'bù',
              sandhiPinyin: 'bú',
              audioFile: 'assets/audio/pinyin/bu4.mp3',
              sandhiAudioFile: 'assets/audio/pinyin/bu2.mp3',
            },
            {
              hanzi: '是',
              basePinyin: 'shì',
              sandhiPinyin: 'shì',
              audioFile: 'assets/audio/pinyin/shi4.mp3',
              sandhiAudioFile: 'assets/audio/pinyin/shi4.mp3',
            },
          ],
        },
        {
          rate: 0.85,
          pauseMs: 10,
          beatPauseMs: 15,
          onEnd: resolve,
        }
      );
    });

    assert.deepEqual(
      playedSrcs.map((x) => x.src),
      [
        'assets/audio/pinyin/bu4.mp3',
        'assets/audio/pinyin/shi4.mp3',
        'assets/audio/pinyin/bu2.mp3',
        'assets/audio/pinyin/shi4.mp3',
      ]
    );
    assert.ok(playedSrcs.every((x) => x.volume === 1.0));
  });
});
