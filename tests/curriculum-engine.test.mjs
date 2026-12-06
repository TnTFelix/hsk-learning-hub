import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { HSK_DEFAULT_DATA } = require('../data/hsk-data.js');
const Curriculum = require('../core/curriculum-engine.js');

describe('Curriculum & Placement Engine (core/curriculum-engine.js)', () => {
  it('provides 17 structured 2-part placement questions covering Pinyin (Part 1) and HSK 1-6 (Part 2)', () => {
    const qs = Curriculum.getPlacementQuestions();
    assert.equal(qs.length, 17);
    const part1 = qs.filter((q) => q.part === 1);
    const part2 = qs.filter((q) => q.part === 2);
    assert.equal(part1.length, 5);
    assert.equal(part2.length, 12);
    assert.ok(part1.every((q) => q.skill === 'listening' && q.audioText));
    const levels = new Set(qs.map((q) => q.level));
    assert.deepEqual([...levels].sort(), [0, 1, 2, 3, 4, 5, 6]);
  });

  it('evaluates placement attempts accurately across Level 0, low and high proficiency', () => {
    const qs = Curriculum.getPlacementQuestions();

    const allWrong = {};
    const resZero = Curriculum.evaluatePlacementAttempt(allWrong);
    assert.equal(resZero.score, 0);
    assert.equal(resZero.listeningScore, 0);
    assert.equal(resZero.readingScore, 0);
    assert.equal(resZero.recommendedLevel, 0);

    const hsk1Only = {};
    qs.filter((q) => q.level === 1 && q.part === 1).forEach((q) => {
      hsk1Only[q.id] = q.answerIndex;
    });
    qs.filter((q) => q.level === 0).forEach((q) => {
      hsk1Only[q.id] = q.answerIndex;
    });
    const resLow = Curriculum.evaluatePlacementAttempt(hsk1Only);
    assert.equal(resLow.recommendedLevel, 1);

    const allCorrect = {};
    qs.forEach((q) => {
      allCorrect[q.id] = q.answerIndex;
    });
    const resHigh = Curriculum.evaluatePlacementAttempt(allCorrect);
    assert.equal(resHigh.score, 17);
    assert.equal(resHigh.listeningScore, 5);
    assert.equal(resHigh.readingScore, 12);
    assert.equal(resHigh.recommendedLevel, 6);
  });

  it('builds sequential learning path Units and Mini-Quizzes for HSK 1-6 from real seed data', () => {
    for (const lvl of [1, 2, 3, 4, 5, 6]) {
      const path = Curriculum.buildLearningPath(lvl, HSK_DEFAULT_DATA[lvl], {
        srs: {},
        masteredGrammar: {},
        completedLessons: {},
      });
      assert.ok(path.totalUnits >= 1);
      assert.equal(path.units[0].status, 'active');
      if (path.units.length > 1) {
        assert.equal(path.units[1].status, 'locked');
      }
      const quiz = Curriculum.buildUnitQuiz(path.units[0], HSK_DEFAULT_DATA[lvl].vocab);
      assert.ok(quiz.length >= 1);
    }
  });

  it('unlocks Unit 2 after Unit 1 Mini-Quiz is completed', () => {
    const p1 = Curriculum.buildLearningPath(1, HSK_DEFAULT_DATA[1], {
      completedLessons: { 'u-hsk1-1-quiz': { completedAt: Date.now(), score: 5, total: 5 } },
    });
    assert.equal(p1.units[0].status, 'completed');
    if (p1.units.length > 1) {
      assert.equal(p1.units[1].status, 'active');
    }
  });

  it('synchronizes Unit vocab mastered/total counts dynamically with vocabList.length and SRS state', () => {
    const u0Initial = Curriculum.buildLearningPath(1, HSK_DEFAULT_DATA[1], { srs: {} }).units[0];
    assert.equal(u0Initial.totalVocabCount, u0Initial.vocab.length);
    assert.equal(u0Initial.masteredVocabCount, 0);

    const srs = {};
    u0Initial.vocab.slice(0, 5).forEach((v) => {
      srs[v.id] = { level: 'mastered', lastRated: Date.now(), intervalDays: 7 };
    });
    const u0Updated = Curriculum.buildLearningPath(1, HSK_DEFAULT_DATA[1], { srs }).units[0];
    assert.equal(u0Updated.totalVocabCount, u0Updated.vocab.length);
    assert.equal(u0Updated.masteredVocabCount, Math.min(5, u0Updated.vocab.length));
    assert.ok(u0Updated.progressPct > 0);
  });
});
