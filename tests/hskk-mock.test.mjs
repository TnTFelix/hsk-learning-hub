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
const HSKK = require(path.join(ROOT_DIR, 'data/hskk-data.js'));
const Curriculum = require(path.join(ROOT_DIR, 'core/curriculum-engine.js'));

describe('HSK 3.0 Mock Exams, Importer & HSKK Oral Exam Engine', () => {
  it('bundles >= 3 structured HSK 3.0 mockExams and hsk30ExamSpec in each HSK 1-6 pack', () => {
    for (const lvl of [1, 2, 3, 4, 5, 6]) {
      const pack = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, `data/packs/level-${lvl}.json`), 'utf8'));
      const data = pack.data;
      assert.ok(data.hsk30ExamSpec, `Missing hsk30ExamSpec for HSK ${lvl}`);
      assert.equal(data.hsk30ExamSpec.level, lvl);
      assert.ok(Array.isArray(data.mockExams) && data.mockExams.length >= 3, `HSK ${lvl} expected >=3 mockExams`);

      for (const exam of data.mockExams) {
        assert.ok(exam.id && exam.title && Array.isArray(exam.questions) && exam.questions.length >= 10);
        for (const q of exam.questions) {
          assert.ok(['listening', 'reading', 'writing'].includes(q.skill));
          assert.ok(q.prompt);
          if (q.subType === 'word_order') {
            assert.ok(Array.isArray(q.words) && q.words.length >= 3);
            assert.ok(q.correctAnswer);
            // Every word token must belong to correctAnswer
            q.words.forEach((w) => assert.ok(q.correctAnswer.includes(w), `Word "${w}" missing in correctAnswer "${q.correctAnswer}"`));
          } else if (q.subType === 'keyword_essay') {
            assert.ok(Array.isArray(q.keywords) && q.keywords.length >= 2);
          } else {
            assert.ok(Array.isArray(q.options) && q.options.length === 4);
            assert.ok(q.answerIndex >= 0 && q.answerIndex <= 3);
          }
        }
      }
    }
  });

  it('provides complete HSKK Sơ/Trung/Cao tiers with 2 exams and 3 parts each', () => {
    for (const tierKey of ['so', 'trung', 'cao']) {
      const tier = HSKK.TIERS[tierKey];
      assert.ok(tier, `Missing tier ${tierKey}`);
      assert.equal(tier.exams.length, 2);
      for (const ex of tier.exams) {
        assert.equal(ex.parts.length, 3);
        const totalWeight = ex.parts.reduce((acc, p) => acc + p.weight, 0);
        assert.equal(totalWeight, 100);
      }
    }
    const trungExam = HSKK.TIERS.trung.exams[0];
    const picPart = trungExam.parts.find((p) => p.taskType === 'picture_talk');
    assert.ok(picPart && picPart.questions.every((q) => Boolean(q.sceneId)));
  });

  it('evaluates HSKK responses on 100-point scale and detects weak characters', () => {
    const soExam = HSKK.TIERS.so.exams[0];
    const responses = {};
    soExam.parts[0].questions.forEach((q) => {
      responses[q.id] = { transcript: q.targetHanzi };
    });
    soExam.parts[1].questions.forEach((q) => {
      responses[q.id] = { transcript: q.sampleAnswer };
    });
    soExam.parts[2].questions.forEach((q) => {
      responses[q.id] = { transcript: q.sampleAnswer };
    });

    const fullRes = HSKK.evaluateHskkExam(soExam, responses, Curriculum.evaluateSpeakingSimilarity);
    assert.equal(fullRes.totalScore, 100);
    assert.equal(fullRes.passed, true);

    const partialRes = HSKK.evaluateHskkExam(
      soExam,
      { 'so1-p1-1': { transcript: '他看书' } },
      Curriculum.evaluateSpeakingSimilarity
    );
    assert.equal(partialRes.passed, false);
    assert.deepEqual(
      partialRes.itemReviews[0].weakChars.map((w) => w.char),
      ['在']
    );
  });

  it('validates imported mock exam JSON cleanly and rejects malformed payloads', () => {
    const okRes = HSKK.validateImportedMockExam(HSKK.SAMPLE_IMPORT_TEMPLATE, 3);
    assert.equal(okRes.ok, true);
    assert.equal(okRes.exam.level, 3);
    assert.equal(okRes.exam.questions.length, 3);

    const badJson = HSKK.validateImportedMockExam('{not valid json', 1);
    assert.equal(badJson.ok, false);

    const badAnswerIdx = HSKK.validateImportedMockExam({
      title: 'Bad',
      questions: [{ skill: 'reading', prompt: 'Test?', options: ['A', 'B'], answerIndex: 5 }],
    });
    assert.equal(badAnswerIdx.ok, false);
  });

  it('builds full official HSK 3.0 exams (40/60/70/70/72/82 questions) with 3 distinct variants per level', () => {
    const expected = {
      1: { listening: 20, reading: 20, writing: 0, total: 40 },
      2: { listening: 25, reading: 25, writing: 10, total: 60 },
      3: { listening: 30, reading: 30, writing: 10, total: 70 },
      4: { listening: 30, reading: 30, writing: 10, total: 70 },
      5: { listening: 30, reading: 32, writing: 10, total: 72 },
      6: { listening: 35, reading: 37, writing: 10, total: 82 },
    };

    for (const lvl of [1, 2, 3, 4, 5, 6]) {
      const pack = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, `data/packs/level-${lvl}.json`), 'utf8'));
      const ex0 = Curriculum.buildOfficialHsk30Exam(lvl, pack.data, 0);
      const ex1 = Curriculum.buildOfficialHsk30Exam(lvl, pack.data, 1);
      const ex2 = Curriculum.buildOfficialHsk30Exam(lvl, pack.data, 2);

      for (const ex of [ex0, ex1, ex2]) {
        assert.deepEqual(ex.counts, expected[lvl], `Mismatch counts on HSK ${lvl}`);
        const ids = new Set(ex.questions.map((q) => q.id));
        assert.equal(ids.size, expected[lvl].total, `Duplicate IDs in HSK ${lvl}`);
        for (const q of ex.questions) {
          if (q.subType === 'word_order') {
            assert.ok(Array.isArray(q.words) && q.words.length >= 3 && q.correctAnswer);
          } else if (q.subType === 'keyword_essay') {
            assert.ok(Array.isArray(q.keywords) && q.keywords.length >= 2);
          } else {
            assert.ok(Array.isArray(q.options) && q.options.length >= 2);
            assert.ok(q.answerIndex >= 0 && q.answerIndex < q.options.length);
          }
        }
      }

      assert.notEqual(ex0.questions[0].audioText, ex1.questions[0].audioText);
    }
  });
});
