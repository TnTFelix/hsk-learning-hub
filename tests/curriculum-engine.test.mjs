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

  it('builds 7-lesson Units including vocab quiz and 4 skills (listening, reading, writing, speaking)', () => {
    const path = Curriculum.buildLearningPath(1, HSK_DEFAULT_DATA[1], {
      completedLessons: { 'u-hsk1-1-practice': { completedAt: Date.now(), score: 1, total: 1 } },
    });
    const u0 = path.units[0];
    assert.equal(u0.lessons.length, 7);
    assert.deepEqual(
      u0.lessons.map((l) => l.type),
      ['vocab', 'listening', 'reading', 'writing', 'speaking', 'grammar', 'quiz']
    );
    // Backward compatibility with legacy -practice lesson completion
    assert.equal(u0.lessons[1].done, true);
  });

  it('builds deterministic 4-option Unit skill packs across HSK 1-6', () => {
    for (const lvl of [1, 2, 3, 4, 5, 6]) {
      const data = HSK_DEFAULT_DATA[lvl];
      const path = Curriculum.buildLearningPath(lvl, data, {});
      const pack = Curriculum.buildUnitSkillPack(path.units[0], data);

      assert.ok(pack.vocabQuiz.length >= 1);
      assert.ok(pack.listening.length >= 1);
      assert.ok(pack.reading.length >= 1);
      assert.ok(pack.writing.length >= 1);
      assert.ok(pack.speaking.length >= 1);

      for (const q of [...pack.vocabQuiz, ...pack.listening, ...pack.reading]) {
        assert.equal(q.options.length, 4);
        assert.ok(q.answerIndex >= 0 && q.answerIndex <= 3);
      }

      assert.ok(pack.writing.some((w) => w.subType === 'pinyin_type' && w.syllableCount >= 1));
      const reorderItem = pack.writing.find((w) => w.subType === 'reorder');
      if (reorderItem) {
        assert.ok(Array.isArray(reorderItem.wordItems));
        assert.equal(reorderItem.wordItems.length, reorderItem.words.length);
        assert.ok(reorderItem.wordItems.some((wi) => Boolean(wi.pinyin)));
      }
      assert.ok(pack.speaking.every((s) => Boolean(s.targetHanzi)));
    }
  });

  it('normalizes and matches Pinyin accurately (plain, tone marks, tone numbers, ü/v, apostrophes)', () => {
    assert.equal(Curriculum.normalizePinyin("nǚ'ér"), 'nver');
    assert.equal(Curriculum.normalizePinyin('lǜchá', { keepTones: true }), 'lv4 cha2');
    assert.equal(Curriculum.normalizePinyin('lv4cha2', { keepTones: true }), 'lv4 cha2');
    assert.equal(Curriculum.normalizePinyin('xie4xie5', { keepTones: true }), 'xie4 xie5');

    assert.equal(Curriculum.isPinyinMatch('nihao', 'nǐ hǎo'), true);
    assert.equal(Curriculum.isPinyinMatch('ni hao', 'nǐ hǎo'), true);
    assert.equal(Curriculum.isPinyinMatch('lvcha', 'lǜchá'), true);
    assert.equal(Curriculum.isPinyinMatch('lucha', 'lǜchá'), false);
    assert.equal(Curriculum.isPinyinMatch('nver', "nǚ'ér"), true);
    assert.equal(Curriculum.isPinyinMatch('huan', 'hái / huán'), true);
    assert.equal(Curriculum.isPinyinMatch('hai', 'hái / huán'), true);

    assert.equal(Curriculum.isPinyinMatch('mai3', 'mǎi', { strictTone: true }), true);
    assert.equal(Curriculum.isPinyinMatch('mai4', 'mǎi', { strictTone: true }), false);

    assert.ok(Curriculum.buildPinyinHint('nǐ hǎo').includes('·'));
  });

  it('evaluates speaking transcript similarity and identifies weak characters with Pinyin', () => {
    const good = Curriculum.evaluateSpeakingSimilarity('我是越南学生', '我是越南学生。', 'Wǒ shì Yuènán xuésheng.');
    assert.equal(good.passed, true);
    assert.equal(good.scorePct, 100);
    assert.equal(good.weakChars.length, 0);

    const partial = Curriculum.evaluateSpeakingSimilarity('我是学生', '我是越南学生', 'Wǒ shì Yuènán xuésheng');
    assert.equal(partial.passed, true);
    assert.equal(partial.matchedChars, 4);
    assert.deepEqual(
      partial.weakChars.map((w) => w.char),
      ['越', '南']
    );
    assert.deepEqual(
      partial.weakChars.map((w) => w.pinyin),
      ['Yuè', 'nán']
    );

    const low = Curriculum.evaluateSpeakingSimilarity('我学生', '我是越南学生', 'Wǒ shì Yuènán xuésheng');
    assert.equal(low.passed, false);
    assert.equal(low.scorePct, 50);
  });

  it('evaluates grammar practice sentences and explains structural or classic HSK mistakes', () => {
    const shiGrammar = {
      id: 'hsk1-g01',
      title: 'Câu chữ 是',
      pattern: 'Chủ ngữ + 是 + Danh từ',
      example: '我是大学生。',
    };
    assert.equal(Curriculum.evaluateGrammarSentence('他是我的老师。', shiGrammar).passed, true);
    const missingShi = Curriculum.evaluateGrammarSentence('我大学生。', shiGrammar);
    assert.equal(missingShi.passed, false);
    assert.ok(missingShi.missingMarkers.includes('是'));

    const biGrammar = {
      id: 'hsk2-g01',
      title: 'So sánh với 比',
      pattern: 'A + 比 + B + Tính từ',
      example: '今天比昨天冷。',
    };
    const badBi = Curriculum.evaluateGrammarSentence('今天比昨天很冷。', biGrammar);
    assert.equal(badBi.passed, false);
    assert.ok(badBi.issues.some((s) => s.includes('很')));

    const becauseGrammar = {
      id: 'hsk2-g04',
      title: 'Vì... nên...',
      pattern: '因为 + Nguyên nhân, 所以 + Kết quả',
      example: '因为下雨，所以我不去。',
    };
    assert.equal(Curriculum.evaluateGrammarSentence('因为太忙，所以我没去。', becauseGrammar).passed, true);
    const reversedOrder = Curriculum.evaluateGrammarSentence('所以我没去，因为太忙。', becauseGrammar);
    assert.equal(reversedOrder.passed, false);
    assert.ok(reversedOrder.issues.some((s) => s.includes('Thứ tự')));

    const maGrammar = {
      id: 'hsk1-g03',
      title: 'Câu hỏi với 吗',
      pattern: 'Câu trần thuật + 吗？',
      example: '你是中国人吗？',
    };
    const badMa = Curriculum.evaluateGrammarSentence('你叫什么名字吗？', maGrammar);
    assert.equal(badMa.passed, false);
    assert.ok(badMa.issues.some((s) => s.includes('什么')));
  });
});
