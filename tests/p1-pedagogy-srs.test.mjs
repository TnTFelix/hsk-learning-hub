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
const Curriculum = require(path.join(ROOT_DIR, 'core/curriculum-engine.js'));
const Core = require(path.join(ROOT_DIR, 'core/srs-engine.js'));
const AudioSvc = require(path.join(ROOT_DIR, 'services/audio-service.js'));
const { HSK_DEFAULT_DATA } = require(path.join(ROOT_DIR, 'data/hsk-data.js'));

describe('P1 Pedagogy, Pinyin, Grammar & SM-2 SRS Upgrade', () => {
  it('uses dedicated neutral-tone ma0.mp3, ni2.mp3 for 你好 sandhi, and avoids falling back to base tone on missing sandhi audio', async () => {
    const pyPack = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'data/packs/level-0-pinyin.json'), 'utf8')).data;
    const tone0 = pyPack.tones.find((t) => t.id === 'tone-0');
    assert.equal(tone0.audioFile, 'assets/audio/pinyin/ma0.mp3');
    assert.notEqual(tone0.audioFile, 'assets/audio/pinyin/ma1.mp3');
    assert.ok(fs.statSync(path.join(ROOT_DIR, 'assets/audio/pinyin/ma0.mp3')).size > 500);
    assert.ok(fs.statSync(path.join(ROOT_DIR, 'assets/audio/pinyin/ni2.mp3')).size > 500);

    const nihaoRule = pyPack.sandhiRules
      .flatMap((r) => r.examples || [])
      .find((ex) => ex.hanzi === '你好');
    assert.ok(nihaoRule);
    assert.equal(nihaoRule.syllables[0].audioFile, 'assets/audio/pinyin/ni3.mp3');
    assert.equal(nihaoRule.syllables[0].sandhiAudioFile, 'assets/audio/pinyin/ni2.mp3');

    // If a changed sandhi syllable lacks sandhiAudioFile, Beat 2 must speak full phrase rather than play unchanged base MP3s
    const playedSrcs = [];
    const spokenPhrases = [];
    class MockAudio {
      constructor() {
        this.src = '';
      }
      play() {
        playedSrcs.push(this.src);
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
      getProxyUrl: () => '',
      env: {
        window: {
          speechSynthesis: {
            getVoices: () => [{ lang: 'zh-CN', name: 'Microsoft Xiaoxiao' }],
            speak: (u) => {
              spokenPhrases.push(u.text);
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

    await new Promise((resolve) => {
      ctrl.speakSandhiContrast(
        {
          hanzi: '很好',
          writtenPinyin: 'hěn hǎo',
          spokenPinyin: 'hén hǎo',
          syllables: [
            { hanzi: '很', basePinyin: 'hěn', sandhiPinyin: 'hén', changed: true, audioFile: 'assets/audio/pinyin/hen3.mp3' },
            { hanzi: '好', basePinyin: 'hǎo', sandhiPinyin: 'hǎo', changed: false, audioFile: 'assets/audio/pinyin/hao3.mp3', sandhiAudioFile: 'assets/audio/pinyin/hao3.mp3' },
          ],
        },
        { rate: 0.9, pauseMs: 10, beatPauseMs: 10, onEnd: resolve }
      );
    });

    assert.deepEqual(playedSrcs, ['assets/audio/pinyin/hen3.mp3', 'assets/audio/pinyin/hao3.mp3']);
    assert.deepEqual(spokenPhrases, ['很好']);
  });

  it('splits ng, apostrophe, and all erhua Pinyin accurately, and enforces ü/v separation & tone position', () => {
    assert.deepEqual(Curriculum.splitPinyinToCharPinyins('蛋糕', 'dàngāo'), ['dàn', 'gāo']);
    assert.deepEqual(Curriculum.splitPinyinToCharPinyins('尴尬', 'gāngà'), ['gān', 'gà']);
    assert.deepEqual(Curriculum.splitPinyinToCharPinyins('天安门', "Tiān'ānmén"), ['Tiān', 'ān', 'mén']);
    assert.deepEqual(Curriculum.splitPinyinToCharPinyins('哪儿', 'nǎr'), ['nǎ', 'r']);
    assert.deepEqual(Curriculum.splitPinyinToCharPinyins('一点儿', 'yìdiǎnr'), ['yì', 'diǎn', 'r']);
    assert.deepEqual(Curriculum.splitPinyinToCharPinyins('有点儿', 'yǒudiǎnr'), ['yǒu', 'diǎn', 'r']);
    assert.deepEqual(Curriculum.splitPinyinToCharPinyins('好玩儿', 'hǎowánr'), ['hǎo', 'wán', 'r']);
    assert.deepEqual(Curriculum.splitPinyinToCharPinyins('小孩儿', 'xiǎoháir'), ['xiǎo', 'hái', 'r']);
    assert.deepEqual(Curriculum.splitPinyinToCharPinyins('差点儿', 'chàdiǎnr'), ['chà', 'diǎn', 'r']);

    // Verify all vocab containing 儿 across HSK 1-6 packs split cleanly
    for (let lvl = 1; lvl <= 6; lvl += 1) {
      const data = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, `data/packs/level-${lvl}.json`), 'utf8')).data;
      for (const v of data.vocab) {
        if (v.hanzi.includes('儿')) {
          const split = Curriculum.splitPinyinToCharPinyins(v.hanzi, v.pinyin);
          assert.equal(split.length, v.hanzi.match(/[\u4e00-\u9fff]/g).length);
          assert.ok(split.every(Boolean), `Erhua split failed for ${v.hanzi} (${v.pinyin})`);
        }
      }
    }

    // ü/v strictly separated from u
    assert.equal(Curriculum.isPinyinMatch('lu4', 'lǜ', { strictTone: true }), false);
    assert.equal(Curriculum.isPinyinMatch('lv4', 'lǜ', { strictTone: true }), true);
    assert.equal(Curriculum.isPinyinMatch('nu3', 'nǚ', { strictTone: true }), false);
    assert.equal(Curriculum.isPinyinMatch('nv3', 'nǚ', { strictTone: true }), true);
    assert.equal(Curriculum.isPinyinMatch('lucha', 'lǜchá'), false);
    assert.equal(Curriculum.isPinyinMatch('lvcha', 'lǜchá'), true);

    // Tone positions enforced per syllable
    assert.equal(Curriculum.isPinyinMatch('baba4', 'bàba', { strictTone: true }), false);
    assert.equal(Curriculum.isPinyinMatch('ba4ba', 'bàba', { strictTone: true }), true);
    assert.equal(Curriculum.isPinyinMatch('nihao3', 'nǐ hǎo', { strictTone: true }), false);
    assert.equal(Curriculum.isPinyinMatch('ni3hao3', 'nǐ hǎo', { strictTone: true }), true);
  });

  it('passes >= 98% of all 424 official grammar examples, rejects gibberish, and randomizes mini-quiz answer positions', () => {
    let total = 0;
    let passed = 0;
    const byId = new Map();

    for (let lvl = 1; lvl <= 6; lvl += 1) {
      const data = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, `data/packs/level-${lvl}.json`), 'utf8')).data;
      for (const g of data.grammar) {
        byId.set(g.id, g);
        if (!g.example) continue;
        total += 1;
        if (Curriculum.evaluateGrammarSentence(g.example, g).passed) {
          passed += 1;
        }
      }
    }

    const rate = passed / total;
    assert.ok(rate >= 0.98, `Expected >=98% official examples passing, got ${passed}/${total} (${(rate * 100).toFixed(1)}%)`);

    // Specific multi-branch / and · grammar points that previously failed must pass
    for (const gid of ['hsk1-g08', 'hsk1-g09', 'hsk1-g10', 'hsk1-g15', 'hsk2-g13', 'hsk2-g14', 'hsk2-g15', 'hsk2-g46', 'hsk2-g47']) {
      const g = byId.get(gid);
      assert.equal(Curriculum.evaluateGrammarSentence(g.example, g).passed, true, `Expected ${gid} to pass`);
    }

    // Meaningful-content / anti-gibberish enforcement
    const shi = byId.get('hsk1-g01');
    const because = byId.get('hsk2-g04');
    const ba = HSK_DEFAULT_DATA[3].grammar.find((g) => g.pattern.includes('把')) || shi;
    assert.equal(Curriculum.evaluateGrammarSentence('我是一二', shi).passed, false);
    assert.equal(Curriculum.evaluateGrammarSentence('因为所以', because).passed, false);
    assert.equal(Curriculum.evaluateGrammarSentence('是是是是', shi).passed, false);
    assert.equal(Curriculum.evaluateGrammarSentence('我把', ba).passed, false);
    assert.equal(Curriculum.evaluateGrammarSentence('abc 是 xyz', shi).passed, false);

    // Mini-quiz grammar answerIndex must not always be 0
    const answerIndices = new Set();
    for (let lvl = 1; lvl <= 6; lvl += 1) {
      const pathObj = Curriculum.buildLearningPath(lvl, HSK_DEFAULT_DATA[lvl], {});
      for (const unit of pathObj.units) {
        const qz = Curriculum.buildUnitQuiz(unit, HSK_DEFAULT_DATA[lvl].vocab, HSK_DEFAULT_DATA[lvl].grammar);
        const gq = qz.find((q) => q.skill === 'grammar');
        if (gq) answerIndices.add(gq.answerIndex);
      }
    }
    assert.ok(answerIndices.size >= 3, `Expected varied grammar quiz answerIndex, got ${[...answerIndices]}`);
  });

  it('implements SM-2 easeFactor intervals, local midnight anchoring, shortened vague intervals, separated queues, and cards metric key', () => {
    // 1. easeFactor directly changes intervalDays
    const baseRecLowEase = { intervalDays: 10, easeFactor: 1.3, lapses: 2, reviewsCount: 4 };
    const baseRecHighEase = { intervalDays: 10, easeFactor: 2.5, lapses: 0, reviewsCount: 4 };
    const rLow = Core.computeSrsRating(baseRecLowEase, 'mastered', Date.now());
    const rHigh = Core.computeSrsRating(baseRecHighEase, 'mastered', Date.now());
    assert.equal(rLow.intervalDays, 13);
    assert.equal(rHigh.intervalDays, 25);
    assert.ok(rLow.intervalDays < rHigh.intervalDays);

    // 2. 'vague' shortens mature card intervals and reduces easeFactor
    const matureRec = { intervalDays: 20, easeFactor: 2.5, lapses: 0, reviewsCount: 5 };
    const rVague = Core.computeSrsRating(matureRec, 'vague', Date.now());
    assert.equal(rVague.intervalDays, 12);
    assert.ok(rVague.intervalDays < matureRec.intervalDays);
    assert.equal(rVague.easeFactor, 2.35);

    // 3. Local midnight anchoring (even when reviewed late at night 22:45)
    const lateNight = new Date(2026, 11, 10, 22, 45, 0, 0).getTime();
    const anchoredMidnight = Core.startOfLocalDay(lateNight);
    const rLateMastered = Core.computeSrsRating(null, 'mastered', lateNight);
    assert.equal(rLateMastered.nextReview, anchoredMidnight + 3 * Core.DAY_MS);
    const rLateVague = Core.computeSrsRating(null, 'vague', lateNight);
    assert.equal(rLateVague.nextReview, anchoredMidnight + 1 * Core.DAY_MS);

    // 4. Separated 'due' vs 'new' queue with daily cap & in-session 'forgot' relearning
    const vocabList = Array.from({ length: 30 }, (_, i) => ({ id: `w-${i + 1}`, hanzi: `词${i + 1}` }));
    const srsMap = {
      'w-1': { level: 'mastered', intervalDays: 3, nextReview: lateNight - 1000, reviewsCount: 2, lastRated: lateNight - 3 * Core.DAY_MS },
      'w-2': { level: 'forgot', intervalDays: 0.007, nextReview: lateNight + 600000, reviewsCount: 2, lapses: 1, lastRated: lateNight },
      'w-3': { level: 'mastered', intervalDays: 8, nextReview: lateNight + 5 * Core.DAY_MS, reviewsCount: 3, lastRated: lateNight - Core.DAY_MS },
    };

    const dueQ = Core.buildSrsQueue(vocabList, srsMap, { mode: 'due', nowMs: lateNight, sessionRelearnIds: ['w-2'] });
    assert.deepEqual(dueQ.items.map((x) => x.id), ['w-1', 'w-2']);

    const newQ = Core.buildSrsQueue(vocabList, srsMap, { mode: 'new', nowMs: lateNight, dailyNewLimit: 15, sessionRelearnIds: ['w-2'] });
    assert.equal(newQ.newAvailableCount, 27);
    assert.equal(newQ.newQuotaRemaining, 15);
    // 15 capped new cards + 1 relearn card from current session
    assert.equal(newQ.items.length, 16);
    assert.equal(newQ.items[newQ.items.length - 1].id, 'w-2');

    // Verify all callers use { cards } instead of dead { vocab }
    const appJs = fs.readFileSync(path.join(ROOT_DIR, 'app.js'), 'utf8');
    const platformUi = fs.readFileSync(path.join(ROOT_DIR, 'modules/platform-ui.js'), 'utf8');
    assert.equal(/recordStudyMetric\(\s*\{\s*vocab\s*:/.test(appJs), false);
    assert.equal(/recordStudyMetric\(\s*\{\s*vocab\s*:/.test(platformUi), false);
  });
});
