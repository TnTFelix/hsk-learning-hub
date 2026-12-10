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
const DataLoader = require(path.join(ROOT_DIR, 'core/data-loader.js'));
const HSKK = require(path.join(ROOT_DIR, 'data/hskk-data.js'));

function loadPack(level) {
  return JSON.parse(fs.readFileSync(path.join(ROOT_DIR, `data/packs/level-${level}.json`), 'utf8')).data;
}

describe('P2: HSK 3.0 / HSKK Exam Room, Tone Colors, Onboarding & IndexedDB Storage', () => {
  it('masks target word pinyin in HSK 1 fill_blank promptPinyin and fixes hsk2-hsk30-e3-q12', () => {
    const level1 = loadPack(1);
    const exam = Curriculum.buildOfficialHsk30Exam(1, level1, 0);
    const fillBlanks = exam.questions.filter((q) => q.subType === 'fill_blank');
    assert.ok(fillBlanks.length > 0, 'Expected fill_blank questions in HSK 1 full exam');

    for (const q of fillBlanks) {
      if (!q.promptPinyin) continue;
      const ansOpt = q.options?.[q.answerIndex] || '';
      const targetMatch = String(ansOpt).match(/[\u4e00-\u9fff]+/);
      const vocabHit = targetMatch
        ? (level1.vocab || []).find((v) => v.hanzi === targetMatch[0])
        : null;
      if (vocabHit?.pinyin) {
        const cleanTargetPy = vocabHit.pinyin.toLowerCase().replace(/[^a-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü]/g, '');
        const cleanPromptPy = q.promptPinyin.toLowerCase().replace(/[^a-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü]/g, '');
        assert.ok(
          q.promptPinyin.includes('_____') || !cleanPromptPy.includes(cleanTargetPy),
          `Expected masked promptPinyin for "${vocabHit.hanzi}" (${vocabHit.pinyin}), got "${q.promptPinyin}"`
        );
      }
    }

    const level2 = loadPack(2);
    const q12 = (level2.mockExams || [])
      .flatMap((e) => e.questions || [])
      .find((q) => q.id === 'hsk2-hsk30-e3-q12');
    assert.ok(q12, 'Missing hsk2-hsk30-e3-q12');
    assert.ok(!q12.words.includes('在'), 'Extra 在 chip should be removed from hsk2-hsk30-e3-q12');
    q12.words.forEach((w) => {
      assert.ok(q12.correctAnswer.includes(w), `Token "${w}" missing in "${q12.correctAnswer}"`);
    });
  });

  it('randomizes Listening true_false order and shuffles all word_order chips across HSK 1-6', () => {
    const level1 = loadPack(1);
    const exam1 = Curriculum.buildOfficialHsk30Exam(1, level1, 0);
    const tfQuestions = exam1.questions.filter((q) => q.subType === 'true_false');
    assert.ok(tfQuestions.length >= 6, 'Expected >= 6 true_false questions in HSK 1 Listening');

    const indices = tfQuestions.map((q) => q.answerIndex);
    assert.ok(indices.includes(0) && indices.includes(1), 'Expected both True and False answers');
    const strictlyAlternating = indices.every((val, idx) => val === idx % 2);
    assert.equal(strictlyAlternating, false, 'True/False answers must not strictly alternate 0,1,0,1,...');

    for (const lvl of [1, 2, 3, 4, 5, 6]) {
      const data = loadPack(lvl);
      const exam = Curriculum.buildOfficialHsk30Exam(lvl, data, 1);
      const wordOrders = exam.questions.filter((q) => q.subType === 'word_order');
      for (const q of wordOrders) {
        assert.ok(Array.isArray(q.words) && q.words.length >= 3);
        assert.ok(q.correctAnswer);
        for (const w of q.words) {
          assert.ok(q.correctAnswer.includes(w), `Token "${w}" missing in "${q.correctAnswer}"`);
        }
        if (q.words.length >= 4) {
          assert.notEqual(
            q.words.join(''),
            q.correctAnswer.replace(/[。？！?!.,，]/g, ''),
            `word_order chips for "${q.id}" should not remain in exact unshuffled answer order`
          );
        }
      }
    }
  });

  it('scores HSK 3.0 exams using 100 points per active skill with weighted Writing', () => {
    const singleSkill = Curriculum.computeHsk30ExamScore(3, [
      { skill: 'listening', isCorrect: true },
      { skill: 'listening', isCorrect: true },
      { skill: 'listening', isCorrect: false },
      { skill: 'listening', isCorrect: false }
    ]);
    assert.equal(singleSkill.scoreMax, 100);
    assert.equal(singleSkill.totalScore, 50);
    assert.equal(singleSkill.passScore, 60);
    assert.equal(singleSkill.passed, false);

    const hsk1Full = Curriculum.computeHsk30ExamScore(1, [
      { skill: 'listening', isCorrect: true },
      { skill: 'listening', isCorrect: true },
      { skill: 'reading', isCorrect: true },
      { skill: 'reading', isCorrect: false }
    ]);
    assert.equal(hsk1Full.scoreMax, 200);
    assert.equal(hsk1Full.totalScore, 150);
    assert.equal(hsk1Full.passScore, 120);
    assert.equal(hsk1Full.passed, true);

    const hsk6ZeroWriting = Curriculum.computeHsk30ExamScore(6, [
      ...Array.from({ length: 10 }, () => ({ skill: 'listening', isCorrect: true })),
      ...Array.from({ length: 10 }, () => ({ skill: 'reading', isCorrect: true })),
      ...Array.from({ length: 10 }, () => ({ skill: 'writing', isCorrect: false }))
    ]);
    assert.equal(hsk6ZeroWriting.scoreMax, 300);
    assert.equal(hsk6ZeroWriting.skills.listening.score, 100);
    assert.equal(hsk6ZeroWriting.skills.reading.score, 100);
    assert.equal(hsk6ZeroWriting.skills.writing.score, 0);
    assert.equal(hsk6ZeroWriting.totalScore, 200);
  });

  it('does not award automatic 65 points when HSKK audio has empty transcript', () => {
    const exam = {
      id: 'hskk-test-empty',
      level: 'basic',
      passScore: 60,
      parts: [
        {
          id: 'p1',
          partNumber: 1,
          taskType: 'read_aloud',
          weight: 50,
          questions: [{ id: 'q1', prompt: 'Read aloud', targetHanzi: '你好吗' }]
        },
        {
          id: 'p2',
          partNumber: 2,
          taskType: 'listen_answer',
          weight: 50,
          questions: [{ id: 'q2', prompt: 'Answer', keywords: ['喜欢'] }]
        }
      ]
    };
    const res = HSKK.evaluateHskkExam(exam, {
      q1: { transcript: '', audioUrl: 'blob:mock-audio-1' },
      q2: { transcript: '   ', audioUrl: 'blob:mock-audio-2' }
    });
    assert.equal(res.totalScore, 0);
    assert.equal(res.passed, false);
    assert.equal(res.itemReviews[0].pct, 0);
    assert.equal(res.itemReviews[0].ungradedAudio, true);
    assert.equal(res.itemReviews[1].pct, 0);
    assert.equal(res.itemReviews[1].ungradedAudio, true);
  });

  it('colors all 5 Pinyin tones with .tone-1 .. .tone-5 spans', () => {
    const html = Curriculum.formatToneColoredPinyin('mā má mǎ mà ma');
    assert.ok(html.includes('class="tone-1"'));
    assert.ok(html.includes('class="tone-2"'));
    assert.ok(html.includes('class="tone-3"'));
    assert.ok(html.includes('class="tone-4"'));
    assert.ok(html.includes('class="tone-5"'));
  });

  it('chunks 5,456-word SRS delta sync payloads under 256 KB ceiling without losing keys', () => {
    const fullSrs = {};
    let idx = 0;
    for (const lvl of [1, 2, 3, 4, 5, 6]) {
      const data = loadPack(lvl);
      for (const v of data.vocab || []) {
        idx += 1;
        fullSrs[v.id || `w-${idx}`] = {
          reps: (idx % 5) + 1,
          lapses: idx % 2,
          intervalDays: 7,
          easeFactor: 2.5,
          dueAt: 1796990000000 + idx * 1000,
          lastRated: 1796900000000 + idx * 10
        };
      }
    }
    const allKeys = Object.keys(fullSrs);
    assert.ok(allKeys.length >= 5000, `Expected >= 5000 words, got ${allKeys.length}`);

    const chunks = Core.chunkCloudSyncDeltaPayloads(
      { srs: fullSrs, completedUnits: ['u1'], dailyGoal: 20 },
      0,
      null,
      180000
    );
    assert.ok(chunks.length >= 2, `Expected multiple delta chunks for ${allKeys.length} words, got ${chunks.length}`);

    const seenKeys = new Set();
    let hasMetaChunk = false;
    for (const chunk of chunks) {
      assert.equal(chunk.schema, 'delta-v1');
      assert.equal(chunk.srsFormat, 'compact-v1');
      assert.ok(Buffer.byteLength(JSON.stringify(chunk), 'utf8') <= 185000, 'Chunk exceeded safe size limit');
      if (chunk.meta) hasMetaChunk = true;
      for (const k of Object.keys(chunk.srs || {})) {
        seenKeys.add(k);
      }
    }
    assert.equal(hasMetaChunk, true);
    assert.equal(seenKeys.size, allKeys.length);

    const recentChunks = Core.chunkCloudSyncDeltaPayloads(
      { srs: fullSrs, dailyGoal: 20 },
      1796900000000 + (allKeys.length - 2) * 10,
      null,
      180000
    );
    assert.equal(recentChunks.length, 1);
    assert.equal(Object.keys(recentChunks[0].srs).length, 3);
  });

  it('supports DataLoader IndexedDB user KV fallback round-trip', async () => {
    await DataLoader.idbUserSet('test-key', { level: 3, draft: { ok: true } });
    const loaded = await DataLoader.idbUserGet('test-key');
    assert.deepEqual(loaded, { level: 3, draft: { ok: true } });
    await DataLoader.idbUserDelete('test-key');
    const deleted = await DataLoader.idbUserGet('test-key');
    assert.equal(deleted, null);
  });

  it('verifies Worker, app.js, style.css, index.html, and platform-ui.js invariants', () => {
    const workerSrc = fs.readFileSync(path.join(ROOT_DIR, 'worker/src/index.js'), 'utf8');
    const appSrc = fs.readFileSync(path.join(ROOT_DIR, 'app.js'), 'utf8');
    const cssSrc = fs.readFileSync(path.join(ROOT_DIR, 'style.css'), 'utf8');
    const htmlSrc = fs.readFileSync(path.join(ROOT_DIR, 'index.html'), 'utf8');
    const uiSrc = fs.readFileSync(path.join(ROOT_DIR, 'modules/platform-ui.js'), 'utf8');

    assert.ok(workerSrc.includes('Array.isArray(d.mistakes)'));
    assert.ok(workerSrc.includes('parsed.data?.delta'));
    assert.ok(workerSrc.includes('env.DB.batch'));

    assert.ok(appSrc.includes('EXAM_DRAFT_KEY'));
    assert.ok(appSrc.includes('saveActiveExamDraft'));
    assert.ok(appSrc.includes("bgSyncUserApi('/user/mistakes', 'POST', { mistakes: batchMistakes })"));
    assert.ok(appSrc.includes('rec.continuous = true'));
    assert.ok(appSrc.includes('await stopHskkRecording()'));
    assert.ok(appSrc.includes('cleanupHskkRecordings'));
    assert.ok(appSrc.includes('onboardingChoice'));
    assert.ok(!appSrc.includes('lang="zh-CN"'));

    assert.ok(cssSrc.includes('--tone-1:'));
    assert.ok(cssSrc.includes('--tone-5:'));
    assert.ok(cssSrc.includes('body.mode-simple .simple-hide'));

    assert.ok(htmlSrc.includes('id="toggle-tone-colors"'));
    assert.ok(htmlSrc.includes('id="mock-draft-banner"'));
    assert.ok(htmlSrc.includes('simple-hide'));
    assert.ok(!htmlSrc.includes('lang="zh-CN"'));

    assert.ok(!uiSrc.includes('lang="zh-CN"'));
  });
});
