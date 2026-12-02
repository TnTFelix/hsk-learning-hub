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
});
