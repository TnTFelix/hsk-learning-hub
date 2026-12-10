import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { HSK_LEGACY_VOCAB_ID_MAP } = require('../data/hsk-data.js');
const Core = require('../core/srs-engine.js');

describe('Core SRS Engine & Sync Merge (core/srs-engine.js)', () => {
  it('computes SRS intervals accurately for forgot, vague, and mastered', () => {
    const t0 = 1700000000000;
    const day0 = Core.startOfLocalDay(t0);

    const rForgot = Core.computeSrsRating(null, 'forgot', t0);
    assert.equal(rForgot.level, 'forgot');
    assert.equal(rForgot.intervalDays, 0.007);
    assert.equal(rForgot.lapses, 1);
    assert.equal(rForgot.nextReview, t0 + 0.007 * Core.DAY_MS);

    const rVague1 = Core.computeSrsRating(null, 'vague', t0);
    assert.equal(rVague1.level, 'vague');
    assert.equal(rVague1.intervalDays, 1);
    assert.equal(rVague1.lapses, 0);
    assert.equal(rVague1.nextReview, day0 + 1 * Core.DAY_MS);

    const rVague2 = Core.computeSrsRating(rVague1, 'vague', t0);
    assert.equal(rVague2.intervalDays, 1); // holds at 1 day instead of expanding

    const rMastered1 = Core.computeSrsRating(null, 'mastered', t0);
    assert.equal(rMastered1.level, 'mastered');
    assert.equal(rMastered1.intervalDays, 3);
    assert.equal(rMastered1.nextReview, day0 + 3 * Core.DAY_MS);

    const rMastered2 = Core.computeSrsRating(rMastered1, 'mastered', t0);
    assert.equal(rMastered2.intervalDays, 8); // Math.round(3 * 2.6) = 8
    assert.equal(rMastered2.nextReview, day0 + 8 * Core.DAY_MS);
  });

  it('migrates legacy hsk*-vx001 SRS IDs and prefers newer lastRated on collision', () => {
    const legacyKey = 'hsk1-vx001';
    const stableKey = HSK_LEGACY_VOCAB_ID_MAP[legacyKey];
    assert.ok(stableKey);

    const migrated = Core.migrateSrsRecords(
      {
        [legacyKey]: { level: 'vague', intervalDays: 1, lastRated: 100 },
        [stableKey]: { level: 'mastered', intervalDays: 8, lastRated: 500 },
        'hsk1-v01': { level: 'mastered', intervalDays: 3, lastRated: 200 },
      },
      HSK_LEGACY_VOCAB_ID_MAP
    );

    assert.equal(migrated[legacyKey], undefined);
    assert.equal(migrated[stableKey].level, 'mastered');
    assert.equal(migrated[stableKey].lastRated, 500);
    assert.equal(migrated['hsk1-v01'].intervalDays, 3);
  });

  it('merges two devices without losing SRS, grammar, mock scores, or respecting mistake tombstones', () => {
    const legacyKey = 'hsk1-vx001';
    const stableKey = HSK_LEGACY_VOCAB_ID_MAP[legacyKey];

    const deviceA = {
      activeLevel: 2,
      updatedAt: 2000,
      streak: { count: 4, lastStudyDate: '2026-12-01' },
      srs: {
        'hsk1-v01': { level: 'vague', intervalDays: 1, lastRated: 1000 },
        [legacyKey]: { level: 'mastered', intervalDays: 3, lastRated: 1500 },
      },
      masteredGrammar: { 'hsk1-g1': true },
      mockScores: { '1': [{ date: '2026-11-30', skill: 'Tổng hợp', score: 8, total: 10 }] },
      mistakes: [
        { id: 'm-deleted', prompt: 'Q1', wrongAt: '2026-11-29T10:00:00.000Z' },
        { id: 'm-rewrong', prompt: 'Q2', wrongAt: '2026-12-01T12:00:00.000Z' },
      ],
      deletedMistakeIds: {
        'm-rewrong': Date.parse('2026-12-01T10:00:00.000Z'), // wrong again AFTER deletion -> keep!
      },
    };

    const deviceB = {
      activeLevel: 1,
      updatedAt: 1000,
      streak: { count: 7, lastStudyDate: '2026-11-30' },
      srs: {
        'hsk1-v01': { level: 'mastered', intervalDays: 8, lastRated: 3000 }, // newer!
        'hsk1-v02': { level: 'forgot', intervalDays: 0.007, lapses: 1, lastRated: 1200 },
      },
      masteredGrammar: { 'hsk1-g2': true },
      mockScores: { '1': [{ date: '2026-12-01', skill: 'Tổng hợp', score: 9, total: 10 }] },
      mistakes: [],
      deletedMistakeIds: {
        'm-deleted': Date.parse('2026-11-30T10:00:00.000Z'), // deleted AFTER wrongAt -> remove!
      },
    };

    const merged = Core.mergeLearningStates(deviceA, deviceB, HSK_LEGACY_VOCAB_ID_MAP);
    assert.equal(merged.activeLevel, 2); // deviceA updatedAt is newer
    assert.equal(merged.streak.lastStudyDate, '2026-12-01');
    assert.equal(merged.streak.count, 4);
    assert.equal(merged.srs['hsk1-v01'].intervalDays, 8);
    assert.equal(merged.srs['hsk1-v02'].level, 'forgot');
    assert.equal(merged.srs[stableKey].level, 'mastered');
    assert.equal(merged.masteredGrammar['hsk1-g1'], true);
    assert.equal(merged.masteredGrammar['hsk1-g2'], true);
    assert.equal(merged.mockScores['1'].length, 2);
    assert.deepEqual(
      merged.mistakes.map((m) => m.id),
      ['m-rewrong']
    );
  });

  it('trims huge chat history below 220KB while preserving core learning records', () => {
    const bigMsg = '你好世界'.repeat(12000);
    const bigState = {
      srs: { 'hsk1-v01': { level: 'mastered', intervalDays: 8, lastRated: 5000 } },
      masteredGrammar: { 'hsk1-g1': true },
      mockScores: { '1': [{ date: '2026-12-01', skill: 'Đọc', score: 10, total: 10 }] },
      chatSessions: {
        '1': {
          updatedAt: Date.now(),
          messages: Array.from({ length: 20 }, (_, i) => ({
            role: i % 2 === 0 ? 'user' : 'assistant',
            text: bigMsg,
          })),
        },
      },
    };

    const rawBytes = Buffer.byteLength(JSON.stringify(bigState), 'utf8');
    assert.ok(rawBytes > 500000);

    const payload = Core.prepareCloudSyncPayload(bigState, HSK_LEGACY_VOCAB_ID_MAP);
    const trimmedBytes = Buffer.byteLength(JSON.stringify(payload), 'utf8');
    assert.ok(trimmedBytes < 220000, `Expected <220KB, got ${trimmedBytes}`);
    assert.equal(payload.srs['hsk1-v01'].level, 'mastered');
    assert.equal(payload.masteredGrammar['hsk1-g1'], true);
    assert.equal(payload.mockScores['1'].length, 1);
  });

  it('supports multi-facet SRS, mistake classification, daily plan, analytics & notifications', () => {
    const now = Date.now();
    const rec = Core.computeSrsRating(null, 'mastered', now, 'listening');
    assert.equal(rec.lastFacet, 'listening');
    assert.equal(rec.reviewsCount, 1);
    assert.ok(rec.facets.listening);
    assert.equal(Core.classifyMistake({ skill: 'listening', prompt: 'Nghe câu' }), 'listening');
    assert.equal(Core.classifyMistake({ skill: 'reading', prompt: 'Phân biệt hai từ dễ nhầm' }), 'confusable');

    const st = Core.normalizeStateObject({
      activeLevel: 1,
      srs: { 'hsk1-v01': rec },
      mistakes: [{ id: 'm1', skill: 'listening', prompt: 'Test', wrongAt: new Date(now).toISOString() }],
      studyLog: Core.recordStudyLogEntry({}, Core.formatDateKey(now), { cards: 3, minutes: 5 }),
    });
    const plan = Core.computeDailyPlan(st, { vocab: [{ id: 'hsk1-v01' }, { id: 'hsk1-v02' }] }, now);
    assert.equal(plan.todayCards, 3);
    assert.equal(plan.dueCount, 1);

    const analytics = Core.computeSkillAnalytics(st, { 1: { vocab: [{ id: 'hsk1-v01' }], grammar: [] } }, now);
    assert.equal(analytics.mistakeCounts.listening, 1);

    const notifs = Core.buildNotifications(st, { vocab: [{ id: 'hsk1-v01' }, { id: 'hsk1-v02' }] }, now);
    assert.ok(notifs.some((n) => n.type === 'onboarding'));
  });

  it('merges writingHistory & readingHistory cleanly and computes extended skill analytics KPIs', () => {
    const devA = {
      updatedAt: 2000,
      writingHistory: {
        '好': { count: 2, lastPracticed: 1500 },
        '学': { count: 4, lastPracticed: 1800 },
      },
      readingHistory: {
        'n1-1': { readSec: 45, summary: 'Ý chính v2', count: 1, completedAt: 1600 },
      },
    };
    const devB = {
      updatedAt: 1000,
      writingHistory: {
        '好': { count: 5, lastPracticed: 1200 },
        '人': { count: 3, lastPracticed: 1900 },
      },
      readingHistory: {
        'n1-1': { readSec: 90, summary: 'Ý chính v1', count: 2, completedAt: 1400 },
        'n1-2': { readSec: 60, summary: 'Bài 2', count: 1, completedAt: 1700 },
      },
    };

    const merged = Core.mergeLearningStates(devA, devB, HSK_LEGACY_VOCAB_ID_MAP);
    assert.equal(merged.writingHistory['好'].count, 5);
    assert.equal(merged.writingHistory['好'].lastPracticed, 1500);
    assert.equal(merged.writingHistory['人'].count, 3);
    assert.equal(merged.readingHistory['n1-1'].completedAt, 1600);
    assert.equal(merged.readingHistory['n1-1'].readSec, 45);
    assert.equal(merged.readingHistory['n1-1'].count, 2);
    assert.equal(merged.readingHistory['n1-2'].readSec, 60);

    const now = Date.now();
    const st = Core.normalizeStateObject({
      activeLevel: 1,
      srs: {
        'hsk1-v01': { level: 'mastered', intervalDays: 8, reviewsCount: 3, lapses: 0, nextReview: now + 5 * Core.DAY_MS, lastRated: now },
        'hsk1-v02': { level: 'vague', intervalDays: 1, reviewsCount: 2, lapses: 1, nextReview: now + Core.DAY_MS, lastRated: now },
      },
      writingHistory: merged.writingHistory,
      readingHistory: merged.readingHistory,
      studyLog: Core.recordStudyLogEntry({}, Core.formatDateKey(now), { cards: 5, minutes: 12 }),
    });

    const analytics = Core.computeSkillAnalytics(
      st,
      { 1: { vocab: [{ id: 'hsk1-v01' }, { id: 'hsk1-v02' }], grammar: [] } },
      now
    );
    assert.equal(typeof analytics.retentionRate, 'number');
    assert.equal(typeof analytics.onTimeRate, 'number');
    assert.equal(analytics.totalStudyMinutes, 12);
    assert.equal(analytics.writtenCharsCount, 3);
  });

  it('merges library bookmarks/read, learning contracts & journals, and computes recovery & weakness plans', () => {
    const now = Date.now();
    const sixDaysAgo = Core.formatDateKey(now - 6 * Core.DAY_MS);
    const devA = {
      libraryBookmarks: { 'kl-lang-01': 1000 },
      libraryRead: { 'kl-hsk-01': 1500 },
      contract: { weeklyMinutesGoal: 140, weeklyDaysGoal: 5, focusSkill: 'listening', note: 'Học đều', updatedAt: 3000 },
      journals: [{ id: 'j1', dateKey: '2026-12-01', text: 'Đã hiểu chữ 把', tags: ['Ngữ pháp'], createdAt: 2000 }],
    };
    const devB = {
      libraryBookmarks: { 'kl-cul-01': 2000 },
      libraryRead: { 'kl-hsk-01': 2500 },
      contract: { weeklyMinutesGoal: 90, weeklyDaysGoal: 3, focusSkill: 'vocab', note: 'Cũ', updatedAt: 1000 },
      journals: [{ id: 'j2', dateKey: '2026-11-30', text: 'Thanh 3 biến điệu', tags: ['Pinyin'], createdAt: 1000 }],
    };

    const merged = Core.mergeLearningStates(devA, devB, HSK_LEGACY_VOCAB_ID_MAP);
    assert.ok(merged.libraryBookmarks['kl-lang-01'] && merged.libraryBookmarks['kl-cul-01']);
    assert.equal(merged.libraryRead['kl-hsk-01'], 2500);
    assert.equal(merged.contract.weeklyMinutesGoal, 140);
    assert.equal(merged.journals.length, 2);
    assert.equal(merged.journals[0].id, 'j1');

    const gapState = Core.normalizeStateObject({
      streak: { count: 2, lastStudyDate: sixDaysAgo },
      srs: {
        'hsk1-v01': { level: 'vague', intervalDays: 1, nextReview: now - Core.DAY_MS, lastRated: now - 6 * Core.DAY_MS },
        'hsk1-v02': { level: 'forgot', intervalDays: 0.007, nextReview: now - Core.DAY_MS, lastRated: now - 6 * Core.DAY_MS },
      },
      mistakes: [
        { id: 'm1', skill: 'listening', category: 'listening', prompt: 'Q1', wrongCount: 2 },
        { id: 'm2', skill: 'grammar', category: 'grammar', prompt: 'Q2', wrongCount: 1 },
      ],
    });

    const recovery = Core.computeRecoveryPlan(gapState, { vocab: [{ id: 'hsk1-v01' }, { id: 'hsk1-v02' }] }, now);
    assert.equal(recovery.needed, true);
    assert.ok(recovery.gapDays >= 5);
    assert.equal(recovery.batchVocabIds.length, 2);

    const weakness = Core.computeWeaknessSummary(gapState);
    assert.equal(weakness.totalMistakes, 2);
    assert.equal(weakness.topWeakness.key, 'listening');
    assert.equal(weakness.topWeakness.count, 2);
  });
});
