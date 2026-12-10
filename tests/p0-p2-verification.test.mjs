import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const require = createRequire(import.meta.url);
const Curriculum = require(path.join(ROOT_DIR, 'core/curriculum-engine.js'));
const Core = require(path.join(ROOT_DIR, 'core/srs-engine.js'));

function loadPack(level) {
  return JSON.parse(fs.readFileSync(path.join(ROOT_DIR, `data/packs/level-${level}.json`), 'utf8')).data;
}

describe('Comprehensive Verification: Pinyin, Grammar, SRS SM-2, HSK 3.0 Scoring & D1 SQLite Migrations', () => {
  it('validates Pinyin sandhi (一/不/thanh 3), erhua words, and strict ü/u + tone position', () => {
    const pyPack = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'data/packs/level-0-pinyin.json'), 'utf8')).data;
    const sandhiRules = Array.isArray(pyPack.sandhiRules) ? pyPack.sandhiRules : [];

    // Check sandhi rules cover thanh 3, 不 (bù), and 一 (yī)
    const ruleText = sandhiRules.map((r) => `${r.title || ''} ${r.rule || ''} ${JSON.stringify(r.examples || [])}`).join(' ');
    assert.ok(ruleText.includes('你好'), 'Expected 3rd-tone sandhi example 你好');
    assert.ok(ruleText.includes('不'), 'Expected 不 tone sandhi rule');
    assert.ok(ruleText.includes('一'), 'Expected 一 tone sandhi rule');

    // Verify dedicated audio files ma0.mp3 & ni2.mp3 exist and have real audio payloads
    assert.ok(fs.statSync(path.join(ROOT_DIR, 'assets/audio/pinyin/ma0.mp3')).size > 500);
    assert.ok(fs.statSync(path.join(ROOT_DIR, 'assets/audio/pinyin/ni2.mp3')).size > 500);

    // Erhua splitting & matching checks
    assert.deepEqual(Curriculum.splitPinyinToCharPinyins('哪儿', 'nǎr'), ['nǎ', 'r']);
    assert.deepEqual(Curriculum.splitPinyinToCharPinyins('一点儿', 'yìdiǎnr'), ['yì', 'diǎn', 'r']);
    assert.deepEqual(Curriculum.splitPinyinToCharPinyins('有点儿', 'yǒudiǎnr'), ['yǒu', 'diǎn', 'r']);
    assert.deepEqual(Curriculum.splitPinyinToCharPinyins('好玩儿', 'hǎowánr'), ['hǎo', 'wán', 'r']);
    assert.deepEqual(Curriculum.splitPinyinToCharPinyins('小孩儿', 'xiǎoháir'), ['xiǎo', 'hái', 'r']);
    assert.deepEqual(Curriculum.splitPinyinToCharPinyins('差点儿', 'chàdiǎnr'), ['chà', 'diǎn', 'r']);
    assert.deepEqual(Curriculum.splitPinyinToCharPinyins('画儿', 'huàr'), ['huà', 'r']);

    assert.equal(Curriculum.isPinyinMatch('na3r', 'nǎr', { strictTone: true }), true);
    assert.equal(Curriculum.isPinyinMatch('yi4dian3r', 'yìdiǎnr', { strictTone: true }), true);

    // Every vocab item containing 儿 in HSK 1-6 splits cleanly
    for (let lvl = 1; lvl <= 6; lvl += 1) {
      const pack = loadPack(lvl);
      for (const v of pack.vocab || []) {
        if (v.hanzi && v.hanzi.includes('儿')) {
          const hanziChars = v.hanzi.match(/[\u4e00-\u9fff]/g) || [];
          const split = Curriculum.splitPinyinToCharPinyins(v.hanzi, v.pinyin);
          assert.equal(split.length, hanziChars.length, `Mismatch erhua split on ${v.hanzi} (${v.pinyin})`);
          assert.ok(split.every(Boolean), `Empty syllable in erhua split for ${v.hanzi}`);
        }
      }
    }

    // Strict ü/v vs u separation and per-syllable tone placement
    assert.equal(Curriculum.isPinyinMatch('lv4', 'lǜ', { strictTone: true }), true);
    assert.equal(Curriculum.isPinyinMatch('lu4', 'lǜ', { strictTone: true }), false);
    assert.equal(Curriculum.isPinyinMatch('nv3', 'nǚ', { strictTone: true }), true);
    assert.equal(Curriculum.isPinyinMatch('nu3', 'nǚ', { strictTone: true }), false);
    assert.equal(Curriculum.isPinyinMatch('qu4', 'qù', { strictTone: true }), true);
    assert.equal(Curriculum.isPinyinMatch('xie4xie', 'xièxie', { strictTone: true }), true);
    assert.equal(Curriculum.isPinyinMatch('xiexie4', 'xièxie', { strictTone: true }), false);
  });

  it('evaluates multi-branch grammar patterns accurately while rejecting incomplete structures and gibberish', () => {
    const hsk1 = loadPack(1);
    const hsk2 = loadPack(2);
    const hsk3 = loadPack(3);
    const allGrammar = [...(hsk1.grammar || []), ...(hsk2.grammar || []), ...(hsk3.grammar || [])];

    // Multi-branch / and · grammar structures: valid sentences using alternative branches
    const multiBranchIds = ['hsk1-g08', 'hsk1-g09', 'hsk1-g10', 'hsk1-g15', 'hsk2-g13', 'hsk2-g14', 'hsk2-g15'];
    for (const id of multiBranchIds) {
      const g = allGrammar.find((item) => item.id === id);
      assert.ok(g, `Missing grammar item ${id}`);
      const res = Curriculum.evaluateGrammarSentence(g.example, g);
      assert.equal(res.passed, true, `Expected official example for ${id} to pass`);
    }

    // Correlative structures missing second clause must fail with explanation
    const suiranDanshi = allGrammar.find((g) => g.pattern.includes('虽然') && g.pattern.includes('但是'));
    assert.ok(suiranDanshi, 'Missing 虽然……但是…… grammar pattern');
    const badSuiran = Curriculum.evaluateGrammarSentence('虽然今天下雨', suiranDanshi);
    assert.equal(badSuiran.passed, false);
    assert.ok(Array.isArray(badSuiran.issues) && badSuiran.issues.join(' ').includes('但是'));

    const yinweiSuoyi = allGrammar.find((g) => g.pattern.includes('因为') && g.pattern.includes('所以'));
    assert.ok(yinweiSuoyi, 'Missing 因为……所以…… grammar pattern');
    const badYinwei = Curriculum.evaluateGrammarSentence('因为我太忙了', yinweiSuoyi);
    assert.equal(badYinwei.passed, false);
    assert.ok(Array.isArray(badYinwei.issues) && badYinwei.issues.join(' ').includes('所以'));

    // Gibberish / short / repetitive inputs must fail
    const shi = hsk1.grammar.find((g) => g.id === 'hsk1-g01');
    const ba = hsk3.grammar.find((g) => g.pattern.includes('把')) || shi;
    for (const bad of ['是是是', '12345', '我是一二']) {
      assert.equal(Curriculum.evaluateGrammarSentence(bad, shi).passed, false, `Expected "${bad}" to fail`);
    }
    assert.equal(Curriculum.evaluateGrammarSentence('我把', ba).passed, false);
  });

  it('implements SM-2 easeFactor growth/decay, floor clamping, forgot relearn queue, and local midnight anchoring', () => {
    const baseMs = new Date(2026, 11, 10, 0, 5, 0, 0).getTime();
    const lateMs = new Date(2026, 11, 10, 23, 55, 0, 0).getTime();
    const dayStart = Core.startOfLocalDay(baseMs);
    assert.equal(dayStart, Core.startOfLocalDay(lateMs));

    // Step-by-step mastered progression
    let rec = Core.computeSrsRating(null, 'mastered', baseMs);
    assert.equal(rec.intervalDays, 3);
    assert.equal(rec.nextReview, dayStart + 3 * Core.DAY_MS);
    const prevEase = rec.easeFactor;

    rec = Core.computeSrsRating(rec, 'mastered', baseMs + 3 * Core.DAY_MS);
    assert.ok(rec.intervalDays > 3, 'Second mastered review should expand intervalDays');
    assert.ok(rec.easeFactor >= prevEase, 'Mastered review should maintain/grow easeFactor');

    // Mature card rated 'vague' shortens interval and lowers easeFactor (clamped >= 1.3)
    const mature = { level: 'mastered', intervalDays: 30, easeFactor: 1.4, lapses: 0, reviewsCount: 6 };
    const vague1 = Core.computeSrsRating(mature, 'vague', lateMs);
    assert.ok(vague1.intervalDays < mature.intervalDays, 'Vague on mature card must shorten intervalDays');
    assert.ok(vague1.easeFactor >= 1.3 && vague1.easeFactor < mature.easeFactor);

    const lowFloor = Core.computeSrsRating({ intervalDays: 10, easeFactor: 1.3, lapses: 3, reviewsCount: 5 }, 'forgot', lateMs);
    assert.ok(lowFloor.easeFactor >= 1.3, 'easeFactor must never drop below 1.3');
    assert.equal(lowFloor.lapses, 4);
    assert.ok(lowFloor.intervalDays < 1, 'Forgot card must schedule relearning < 1 day');

    // Queues: due vs new separation + dailyNewLimit deduction + forgot sessionRelearnIds
    const vocabList = Array.from({ length: 25 }, (_, i) => ({ id: `w-${i + 1}`, hanzi: `词${i + 1}` }));
    const srsMap = {
      'w-1': { level: 'mastered', intervalDays: 5, nextReview: dayStart - 1000, reviewsCount: 3, lastRated: dayStart - 5 * Core.DAY_MS },
      'w-2': { level: 'forgot', intervalDays: 0.007, nextReview: lateMs + 600000, reviewsCount: 2, lapses: 1, lastRated: lateMs },
      'w-3': { level: 'mastered', intervalDays: 3, nextReview: dayStart + 3 * Core.DAY_MS, reviewsCount: 1, lastRated: baseMs },
    };

    const dueQueue = Core.buildSrsQueue(vocabList, srsMap, {
      mode: 'due',
      nowMs: lateMs,
      sessionRelearnIds: ['w-2'],
    });
    assert.deepEqual(dueQueue.items.map((x) => x.id), ['w-1', 'w-2']);

    // w-3 was first studied today (reviewsCount=1, lastRated today) -> counts against dailyNewLimit=10 => 9 remaining new cards
    const newQueue = Core.buildSrsQueue(vocabList, srsMap, {
      mode: 'new',
      nowMs: lateMs,
      dailyNewLimit: 10,
      sessionRelearnIds: ['w-2'],
    });
    assert.equal(newQueue.newQuotaRemaining, 9);
    assert.equal(newQueue.items.length, 10); // 9 capped new + 1 relearn card
    assert.equal(newQueue.items[newQueue.items.length - 1].id, 'w-2');
  });

  it('computes HSK 3.0 100-pt/skill exam scores and builds 40-question HSK 1 exams accurately', () => {
    const hsk1Data = loadPack(1);
    const exam1 = Curriculum.buildOfficialHsk30Exam(1, hsk1Data, 0);
    assert.equal(exam1.questions.length, 40);
    assert.equal(exam1.questions.filter((q) => q.skill === 'listening').length, 20);
    assert.equal(exam1.questions.filter((q) => q.skill === 'reading').length, 20);

    // Check fill_blank promptPinyin masking & randomized true_false order
    const fillBlanks = exam1.questions.filter((q) => q.subType === 'fill_blank' && q.promptPinyin);
    assert.ok(fillBlanks.length > 0);
    for (const q of fillBlanks) {
      assert.ok(q.promptPinyin.includes('___'), `Expected masked ___ in promptPinyin: ${q.promptPinyin}`);
    }
    const tfAns = exam1.questions.filter((q) => q.subType === 'true_false').map((q) => q.answerIndex);
    assert.equal(tfAns.every((v, idx) => v === idx % 2), false);

    // HSK 2 full (200 max, 120 pass)
    const hsk2Score = Curriculum.computeHsk30ExamScore(2, [
      ...Array.from({ length: 6 }, () => ({ skill: 'listening', isCorrect: true })),
      ...Array.from({ length: 4 }, () => ({ skill: 'listening', isCorrect: false })),
      ...Array.from({ length: 6 }, () => ({ skill: 'reading', isCorrect: true })),
      ...Array.from({ length: 4 }, () => ({ skill: 'reading', isCorrect: false })),
    ]);
    assert.equal(hsk2Score.scoreMax, 200);
    assert.equal(hsk2Score.passScore, 120);
    assert.equal(hsk2Score.totalScore, 120);
    assert.equal(hsk2Score.passed, true);

    // HSK 3 full (300 max, 180 pass)
    const hsk3Score = Curriculum.computeHsk30ExamScore(3, [
      ...Array.from({ length: 8 }, () => ({ skill: 'listening', isCorrect: true })),
      ...Array.from({ length: 2 }, () => ({ skill: 'listening', isCorrect: false })),
      ...Array.from({ length: 5 }, () => ({ skill: 'reading', isCorrect: true })),
      ...Array.from({ length: 5 }, () => ({ skill: 'reading', isCorrect: false })),
      ...Array.from({ length: 4 }, () => ({ skill: 'writing', isCorrect: true })),
      ...Array.from({ length: 6 }, () => ({ skill: 'writing', isCorrect: false })),
    ]);
    assert.equal(hsk3Score.scoreMax, 300);
    assert.equal(hsk3Score.passScore, 180);
    assert.equal(hsk3Score.totalScore, 170);
    assert.equal(hsk3Score.passed, false);

    // Single skill mode (100 max, 60 pass)
    const single = Curriculum.computeHsk30ExamScore(4, [
      ...Array.from({ length: 3 }, () => ({ skill: 'reading', isCorrect: true })),
      ...Array.from({ length: 2 }, () => ({ skill: 'reading', isCorrect: false })),
    ]);
    assert.equal(single.scoreMax, 100);
    assert.equal(single.passScore, 60);
    assert.equal(single.totalScore, 60);
    assert.equal(single.passed, true);
  });

  it('executes D1 SQL migrations 001..007 on real SQLite and isolates user_mistakes & learning_journals per user', () => {
    const db = new DatabaseSync(':memory:');
    const migrationFiles = fs
      .readdirSync(path.join(ROOT_DIR, 'worker/migrations'))
      .filter((f) => f.endsWith('.sql'))
      .sort();
    assert.ok(migrationFiles.includes('007_composite_user_keys.sql'));

    // Apply 001..006 first
    for (const file of migrationFiles) {
      if (file === '007_composite_user_keys.sql') continue;
      db.exec(fs.readFileSync(path.join(ROOT_DIR, 'worker/migrations', file), 'utf8'));
    }

    // Seed user_a rows before migration 007
    db.prepare(
      `INSERT INTO user_mistakes (id, user_id, category, skill, level, prompt, correct_answer, user_answer, resolved, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, 0, ?, ?)`
    ).run('shared-m1', 'user_a', 'vocab', 'reading', 1, 'Prompt A', '好', '错', 1000, 1000);

    db.prepare(
      `INSERT INTO learning_journals (id, user_id, date_key, reflection_text, tags_json, created_at)
       VALUES (?, ?, ?, ?, ?, ?)`
    ).run('shared-j1', 'user_a', '2026-12-10', 'Journal of user A', '["hsk1"]', 1000);

    // Apply 007_composite_user_keys.sql
    db.exec(fs.readFileSync(path.join(ROOT_DIR, 'worker/migrations/007_composite_user_keys.sql'), 'utf8'));

    // user_a data preserved cleanly
    const aMistake = db.prepare('SELECT * FROM user_mistakes WHERE user_id = ? AND id = ?').get('user_a', 'shared-m1');
    const aJournal = db.prepare('SELECT * FROM learning_journals WHERE user_id = ? AND id = ?').get('user_a', 'shared-j1');
    assert.equal(aMistake.prompt, 'Prompt A');
    assert.equal(aJournal.reflection_text, 'Journal of user A');

    // user_b can insert the exact same deterministic IDs without collision or overwriting user_a
    const upsertMistake = db.prepare(
      `INSERT INTO user_mistakes (id, user_id, category, skill, level, prompt, correct_answer, user_answer, resolved, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, 0, ?, ?)
       ON CONFLICT(user_id, id) DO UPDATE SET
         category = excluded.category, skill = excluded.skill, level = excluded.level,
         prompt = excluded.prompt, correct_answer = excluded.correct_answer, user_answer = excluded.user_answer,
         resolved = 0, updated_at = excluded.updated_at`
    );
    upsertMistake.run('shared-m1', 'user_b', 'vocab', 'reading', 2, 'Prompt B', '吃', '喝', 2000, 2000);

    const upsertJournal = db.prepare(
      `INSERT INTO learning_journals (id, user_id, date_key, reflection_text, tags_json, created_at)
       VALUES (?, ?, ?, ?, ?, ?)
       ON CONFLICT(user_id, id) DO UPDATE SET date_key = excluded.date_key, reflection_text = excluded.reflection_text, tags_json = excluded.tags_json`
    );
    upsertJournal.run('shared-j1', 'user_b', '2026-12-10', 'Journal of user B', '["hsk2"]', 2000);

    assert.equal(db.prepare('SELECT COUNT(*) AS c FROM user_mistakes WHERE id = ?').get('shared-m1').c, 2);
    assert.equal(db.prepare('SELECT COUNT(*) AS c FROM learning_journals WHERE id = ?').get('shared-j1').c, 2);

    // ON CONFLICT(user_id, id) updates user_b without touching user_a
    upsertMistake.run('shared-m1', 'user_b', 'vocab', 'reading', 2, 'Prompt B v2', '吃', '做', 3000, 3000);
    assert.equal(db.prepare('SELECT prompt FROM user_mistakes WHERE user_id = ? AND id = ?').get('user_a', 'shared-m1').prompt, 'Prompt A');
    assert.equal(db.prepare('SELECT prompt FROM user_mistakes WHERE user_id = ? AND id = ?').get('user_b', 'shared-m1').prompt, 'Prompt B v2');
    db.close();
  });
});
