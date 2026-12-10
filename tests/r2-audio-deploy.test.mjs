import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const require = createRequire(import.meta.url);
const AudioSvc = require(path.join(ROOT_DIR, 'services/audio-service.js'));

describe('R2 Native Audio Proxy, Edge-TTS Manifest & deploy-pages.ps1', () => {
  it('prioritizes R2 studio audio in AudioSvc.speakChinese and falls back silently on error', async () => {
    const playedUrls = [];
    const spokenTexts = [];
    const errorToasts = [];
    let shouldFailStatic = false;

    class MockAudio {
      constructor() {
        this.src = '';
      }
      play() {
        playedUrls.push(this.src);
        if (shouldFailStatic) {
          setTimeout(() => this.onerror && this.onerror(), 2);
          return Promise.resolve();
        }
        setTimeout(() => this.onended && this.onended(), 4);
        return Promise.resolve();
      }
      pause() {}
      removeAttribute() {
        this.src = '';
      }
      load() {}
    }

    const ctrl = AudioSvc.createSpeechController({
      getProxyUrl: () => 'https://hsk-gemini-proxy.ngcthnh-trn1628.workers.dev',
      onError: (msg) => errorToasts.push(msg),
      env: {
        window: {
          speechSynthesis: {
            getVoices: () => [{ lang: 'zh-CN', name: 'Microsoft Xiaoxiao' }],
            speak: (u) => {
              spokenTexts.push(u.text);
              setTimeout(() => u.onend && u.onend(), 4);
            },
            cancel: () => {},
          },
        },
        navigator: { userAgent: 'Chrome/131.0' },
        Audio: MockAudio,
        SpeechSynthesisUtterance: class {
          constructor(txt) {
            this.text = txt;
          }
        },
      },
    });

    ctrl.setStudioAudioMap(
      { '你好': 'hsk1/vocab/hsk1-v04.mp3' },
      'https://hsk-gemini-proxy.ngcthnh-trn1628.workers.dev/audio'
    );
    assert.equal(
      ctrl.resolveStudioAudioUrl('你好 (Nǐ hǎo)'),
      'https://hsk-gemini-proxy.ngcthnh-trn1628.workers.dev/audio/hsk1/vocab/hsk1-v04.mp3'
    );

    // 1. Happy path: plays directly from R2 URL, does not invoke Web Speech
    await new Promise((resolve) => ctrl.speakChinese('你好', 1.0, { onEnd: resolve }));
    assert.deepEqual(playedUrls, [
      'https://hsk-gemini-proxy.ngcthnh-trn1628.workers.dev/audio/hsk1/vocab/hsk1-v04.mp3',
    ]);
    assert.deepEqual(spokenTexts, []);

    // 2. Fallback path: if R2 fetch fails (e.g. 503/404), silently falls back to Web Speech without error toast
    shouldFailStatic = true;
    await new Promise((resolve) => ctrl.speakChinese('你好', 1.0, { onEnd: resolve }));
    assert.deepEqual(spokenTexts, ['你好']);
    assert.deepEqual(errorToasts, []);
  });

  it('configures Worker /audio/* route with HTTP Range 206 support and immutable cache', () => {
    const workerSrc = fs.readFileSync(path.join(ROOT_DIR, 'worker/src/index.js'), 'utf8');
    assert.ok(workerSrc.includes("url.pathname.startsWith('/audio/')"));
    assert.ok(workerSrc.includes("'Accept-Ranges': 'bytes'"));
    assert.ok(workerSrc.includes("'Content-Range': `bytes ${start}-${end}/${totalSize}`"));
    assert.ok(workerSrc.includes('status: 206'));
    assert.ok(workerSrc.includes("'Cache-Control': 'public, max-age=31536000, immutable'"));
    assert.ok(workerSrc.includes('Access-Control-Expose-Headers') && workerSrc.includes('Content-Range'));
  });

  it('includes deploy-pages.ps1 with clean production whitelist and exclusions', () => {
    const script = fs.readFileSync(path.join(ROOT_DIR, 'deploy-pages.ps1'), 'utf8');
    assert.ok(script.includes('--project-name=hsk-learning-hub'));
    assert.ok(script.includes('data\\sources'));
    assert.ok(script.includes('assets\\audio\\r2-stage'));
    assert.ok(script.includes('*.bak'));
    assert.ok(script.includes('finally'));
  });

  it('provides generated HSK 1 Edge-TTS audio manifest and local MP3 stage files', () => {
    const manifestPath = path.join(ROOT_DIR, 'data/hsk1-audio-manifest.json');
    assert.ok(fs.existsSync(manifestPath), 'Missing data/hsk1-audio-manifest.json');
    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
    assert.equal(manifest.vocabCount, 500);
    assert.ok(manifest.listeningCount >= 18);
    assert.ok(manifest.count >= 500);
    assert.equal(manifest.voices.female, 'zh-CN-XiaoxiaoNeural');
    assert.equal(manifest.voices.male, 'zh-CN-YunxiNeural');

    const entries = Object.values(manifest.entries || {});
    assert.ok(entries.length >= 500);
    for (const rel of entries.slice(0, 20)) {
      const full = path.join(ROOT_DIR, 'assets/audio', rel);
      assert.ok(fs.existsSync(full), `Missing studio MP3 file: ${rel}`);
      assert.ok(fs.statSync(full).size > 500, `Empty MP3 file: ${rel}`);
    }
  });

  it('provides full HSK 1-6 Edge-TTS audio manifest, app integration, and bounded SW runtime caching', () => {
    const manifestPath = path.join(ROOT_DIR, 'data/hsk-audio-manifest.json');
    assert.ok(fs.existsSync(manifestPath), 'Missing data/hsk-audio-manifest.json');
    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
    assert.deepEqual(manifest.levels, [1, 2, 3, 4, 5, 6]);
    assert.ok(manifest.vocabCount >= 5456);
    assert.ok(manifest.listeningCount >= 117);
    assert.ok(manifest.count >= 5400);
    assert.equal(manifest.voices.female, 'zh-CN-XiaoxiaoNeural');
    assert.equal(manifest.voices.male, 'zh-CN-YunxiNeural');

    const entries = Object.values(manifest.entries || {});
    for (const lvl of [1, 2, 3, 4, 5, 6]) {
      const lvlCounts = manifest.countsByLevel?.[`hsk${lvl}`];
      assert.ok(lvlCounts, `Missing countsByLevel.hsk${lvl}`);
      assert.equal(lvlCounts.vocabReady, lvlCounts.vocab, `Incomplete vocab audio for HSK ${lvl}`);
      assert.equal(lvlCounts.listeningReady, lvlCounts.listening, `Incomplete listening audio for HSK ${lvl}`);

      const levelSamples = entries.filter((rel) => rel.startsWith(`hsk${lvl}/`)).slice(0, 10);
      assert.ok(levelSamples.length >= 10, `Expected at least 10 entries for hsk${lvl}`);
      for (const rel of levelSamples) {
        const full = path.join(ROOT_DIR, 'assets/audio', rel);
        assert.ok(fs.existsSync(full), `Missing studio MP3 file: ${rel}`);
        assert.ok(fs.statSync(full).size > 500, `Empty MP3 file: ${rel}`);
      }
    }

    const appJs = fs.readFileSync(path.join(ROOT_DIR, 'app.js'), 'utf8');
    assert.ok(appJs.includes('data/hsk-audio-manifest.json'));

    const swJs = fs.readFileSync(path.join(ROOT_DIR, 'sw.js'), 'utf8');
    assert.ok(swJs.includes('MAX_AUDIO_ENTRIES'));
    assert.ok(swJs.includes('trimCacheLru(AUDIO_CACHE_NAME, MAX_AUDIO_ENTRIES)'));
    const coreMatch = swJs.match(/CORE_ASSETS\s*=\s*\[([\s\S]*?)\]/);
    assert.ok(coreMatch && !coreMatch[1].includes('assets/audio'));
  });
});
