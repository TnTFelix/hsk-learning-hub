import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { HSK_DEFAULT_DATA } = require('../data/hsk-data.js');
const Curriculum = require('../core/curriculum-engine.js');

describe('Curriculum & Placement Engine (core/curriculum-engine.js)', () => {
  it('provides 12 structured placement questions covering HSK 1-6', () => {
    const qs = Curriculum.getPlacementQuestions();
    assert.equal(qs.length, 12);
    const levels = new Set(qs.map((q) => q.level));
    assert.deepEqual([...levels].sort(), [1, 2, 3, 4, 5, 6]);
  });

  it('evaluates placement attempts accurately across low and high proficiency', () => {
    const qs = Curriculum.getPlacementQuestions();

    const allWrong = {};
    const resLow = Curriculum.evaluatePlacementAttempt(allWrong);
    assert.equal(resLow.score, 0);
    assert.equal(resLow.recommendedLevel, 1);

    const allCorrect = {};
    qs.forEach((q) => {
      allCorrect[q.id] = q.answerIndex;
    });
    const resHigh = Curriculum.evaluatePlacementAttempt(allCorrect);
    assert.equal(resHigh.score, 12);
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
});
