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
const legacyHsk = require(path.join(ROOT_DIR, 'data/hsk-data.js'));
const Core = require(path.join(ROOT_DIR, 'core/srs-engine.js'));

const TONE_VOWEL_RE = /[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜüa-z]/i;
const TONED_CHAR_RE = /[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/;

const EXPECTED_CONTENT_VERSION = '1.2.0';

function assertLevelC1Quality({ lvl, expectedVocabCount, expectedGrammarCount, expectedMinTopics }) {
  const meta = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'data/hsk-meta.json'), 'utf8'));
  assert.equal(meta.contentVersion, EXPECTED_CONTENT_VERSION);
  assert.equal(meta.levelSummary[String(lvl)].coveragePct, 100);

  const pack = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, `data/packs/level-${lvl}.json`), 'utf8'));
  assert.equal(pack.contentVersion, EXPECTED_CONTENT_VERSION);
  const data = pack.data;

  assert.equal(data.vocab.length, expectedVocabCount);
  assert.equal(data.grammar.length, expectedGrammarCount);
  assert.ok(Array.isArray(data.topics) && data.topics.length >= expectedMinTopics, `HSK ${lvl} topics < ${expectedMinTopics}`);

  const otherLevelHanzi = new Set();
  for (const other of [1, 2, 3, 4, 5, 6]) {
    if (other === lvl) continue;
    const p = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, `data/packs/level-${other}.json`), 'utf8'));
    p.data.vocab.forEach((v) => otherLevelHanzi.add(v.hanzi));
  }

  const seenIds = new Set();
  const seenHanzi = new Set();

  for (const v of data.vocab) {
    assert.ok(v.id && typeof v.id === 'string');
    assert.ok(!seenIds.has(v.id), `HSK ${lvl} duplicate ID: ${v.id}`);
    seenIds.add(v.id);

    assert.ok(v.hanzi && typeof v.hanzi === 'string');
    assert.ok(!seenHanzi.has(v.hanzi), `HSK ${lvl} duplicate hanzi: ${v.hanzi}`);
    assert.ok(!otherLevelHanzi.has(v.hanzi), `HSK ${lvl} cross-level duplicate hanzi: ${v.hanzi}`);
    seenHanzi.add(v.hanzi);

    assert.ok(v.pinyin && TONE_VOWEL_RE.test(v.pinyin), `Invalid pinyin for ${v.hanzi}: ${v.pinyin}`);
    assert.ok(
      TONED_CHAR_RE.test(v.pinyin) || /^(ma|ba|ne|le|de|ge|a|guo|zhe|me|men)$/.test(v.pinyin),
      `Missing tone mark in pinyin for ${v.hanzi}: ${v.pinyin}`
    );
    assert.ok(v.meaning && v.meaning.trim().length > 0, `Missing meaning for ${v.hanzi}`);
    assert.ok(v.radicalTip && v.radicalTip.trim().length > 5, `Missing radicalTip for ${v.hanzi}`);
    assert.ok(v.source && v.sourceUrl && /^https?:\/\//.test(v.sourceUrl), `Missing sourceUrl for ${v.hanzi}`);

    assert.ok(Array.isArray(v.examples) && v.examples.length >= 2, `Vocab ${v.hanzi} must have >= 2 examples`);
    assert.notEqual(
      v.examples[0].hanzi.trim(),
      v.examples[1].hanzi.trim(),
      `Vocab ${v.hanzi} has identical example 1 and 2`
    );
    v.examples.forEach((ex, idx) => {
      assert.ok(ex.hanzi && ex.pinyin && ex.meaning, `Example #${idx + 1} incomplete for ${v.hanzi}`);
      assert.ok(Array.isArray(ex.segments) && ex.segments.length >= 1, `Missing segments for ${v.hanzi} ex #${idx + 1}`);
      assert.equal(ex.segments.join(''), ex.hanzi, `Lossy segments mismatch for ${v.hanzi} ex #${idx + 1}`);
    });
  }

  const gIds = new Set();
  for (const g of data.grammar) {
    assert.ok(g.id && !gIds.has(g.id), `Duplicate/missing grammar id: ${g.id}`);
    gIds.add(g.id);
    assert.ok(g.title && g.pattern && g.explanation);
    assert.ok(Array.isArray(g.examples) && g.examples.length >= 2, `Grammar ${g.id} must have >= 2 examples`);
    assert.notEqual(
      g.examples[0].hanzi.trim(),
      g.examples[1].hanzi.trim(),
      `Grammar ${g.id} has identical examples`
    );
    g.examples.forEach((ex, idx) => {
      assert.ok(ex.hanzi && ex.pinyin && ex.meaning, `Grammar ${g.id} ex #${idx + 1} incomplete`);
      assert.ok(Array.isArray(ex.segments) && ex.segments.length >= 1, `Missing grammar segments for ${g.id}`);
      assert.equal(ex.segments.join(''), ex.hanzi, `Grammar segments mismatch for ${g.id}`);
    });
    assert.ok(Array.isArray(g.structureDiagram) && g.structureDiagram.length >= 2);
    assert.ok(g.commonMistake && g.commonMistake.wrong && g.commonMistake.right);
    assert.ok(g.drill && g.drill.prompt && Array.isArray(g.drill.options) && g.drill.options.length >= 3);
    assert.ok(g.source && g.sourceUrl && /^https?:\/\//.test(g.sourceUrl), `Missing sourceUrl for ${g.id}`);
  }
}

describe('R2a/R2b Quality Gate 100% (tests/content-quality.test.mjs)', () => {
  it('validates 100% of Level 0 Pinyin pack: tones, 21 initials, 36 finals, >=380 chart syllables, >=40 drills & real audio HTTP files', () => {
    const meta = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'data/hsk-meta.json'), 'utf8'));
    assert.equal(meta.contentVersion, EXPECTED_CONTENT_VERSION);

    const pyPack = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'data/packs/level-0-pinyin.json'), 'utf8'));
    assert.equal(pyPack.contentVersion, EXPECTED_CONTENT_VERSION);
    const py = pyPack.data;
    assert.ok(py.sourceUrl && /^https?:\/\//.test(py.sourceUrl));

    const assertAudioExists = (relPath, ctx) => {
      assert.ok(relPath && relPath.startsWith('assets/audio/pinyin/'), `Invalid audioFile in ${ctx}: ${relPath}`);
      const abs = path.join(ROOT_DIR, relPath);
      assert.ok(fs.existsSync(abs), `Missing audio file on disk for ${ctx}: ${relPath}`);
      assert.ok(fs.statSync(abs).size > 500, `Audio file too small/corrupt for ${ctx}: ${relPath}`);
    };

    assert.equal(py.tones.length, 5);
    py.tones.forEach((t) => assertAudioExists(t.audioFile, `tone:${t.id}`));

    let initCount = 0;
    py.initialsGroups.forEach((g) => {
      g.items.forEach((it) => {
        initCount += 1;
        assertAudioExists(it.audioFile, `initial:${it.symbol}`);
      });
    });
    assert.equal(initCount, 21);

    let finCount = 0;
    py.finalsGroups.forEach((g) => {
      g.items.forEach((it) => {
        finCount += 1;
        assertAudioExists(it.audioFile, `final:${it.symbol}`);
      });
    });
    assert.equal(finCount, 36);

    assert.ok(Array.isArray(py.syllableChart) && py.syllableChart.length >= 20);
    let chartSyllables = 0;
    const seenSyllables = new Set();
    py.syllableChart.forEach((grp) => {
      grp.items.forEach((cell) => {
        chartSyllables += 1;
        assert.ok(cell.syllable && cell.tone1, 'Chart cell missing syllable/tone1');
        assert.ok(!seenSyllables.has(cell.syllable), `Duplicate syllable in chart: ${cell.syllable}`);
        seenSyllables.add(cell.syllable);
        assertAudioExists(cell.audioFile, `chart:${cell.syllable}`);
      });
    });
    assert.ok(chartSyllables >= 380, `Expected >= 380 syllables, got ${chartSyllables}`);

    assert.ok(Array.isArray(py.drills) && py.drills.length >= 40, `Expected >= 40 drills, got ${py.drills?.length}`);
    py.drills.forEach((d) => {
      assert.ok(d.id && d.prompt && Array.isArray(d.options) && d.options.length >= 2);
      assert.ok(d.answerIndex >= 0 && d.answerIndex < d.options.length);
      assert.ok(d.source && d.sourceUrl);
      assertAudioExists(d.audioFile, `drill:${d.id}`);
    });
  });

  it('validates 100% of HSK 1 pack: 500 unique words, 48 grammar, >=2 examples with exact segments, zero cross-level duplicates', () => {
    assertLevelC1Quality({ lvl: 1, expectedVocabCount: 500, expectedGrammarCount: 48, expectedMinTopics: 10 });
  });

  it('validates 100% of HSK 2 pack (R2b): 772 unique words (1,272 cumulative), 54 grammar (102 cumulative), 12 Units, >=2 examples with exact segments, zero cross-level duplicates', () => {
    assertLevelC1Quality({ lvl: 2, expectedVocabCount: 772, expectedGrammarCount: 54, expectedMinTopics: 12 });
  });

  it('validates 100% of HSK 3 pack: 973 unique words, 108 grammar, 12 Units, >=2 examples with exact segments, zero cross-level duplicates', () => {
    assertLevelC1Quality({ lvl: 3, expectedVocabCount: 973, expectedGrammarCount: 108, expectedMinTopics: 12 });
  });

  it('validates 100% of HSK 4 pack: 1,000 unique words, 76 grammar, 12 Units, >=2 examples with exact segments, zero cross-level duplicates', () => {
    assertLevelC1Quality({ lvl: 4, expectedVocabCount: 1000, expectedGrammarCount: 76, expectedMinTopics: 12 });
  });

  it('validates 100% of HSK 5 pack: 1,071 unique words, 71 grammar, 12 Units, >=2 examples with exact segments, zero cross-level duplicates', () => {
    assertLevelC1Quality({ lvl: 5, expectedVocabCount: 1071, expectedGrammarCount: 71, expectedMinTopics: 12 });
  });

  it('validates 100% of HSK 6 pack: 1,140 unique words, 67 grammar, 12 Units, >=2 examples with exact segments, zero cross-level duplicates', () => {
    assertLevelC1Quality({ lvl: 6, expectedVocabCount: 1140, expectedGrammarCount: 67, expectedMinTopics: 12 });
  });

  it('preserves 100% of original HSK 1-6 SRS IDs across contentVersion 1.0.0 -> 1.2.0 upgrade', () => {
    for (const lvl of [1, 2, 3, 4, 5, 6]) {
      const legacyVocab = legacyHsk.HSK_DEFAULT_DATA[lvl].vocab;
      const expectedOldCount = legacyVocab.length;
      const pack = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, `data/packs/level-${lvl}.json`), 'utf8'));
      const newIdSet = new Set(pack.data.vocab.map((v) => v.id));
      const oldSrsSample = {};
      for (const oldVocab of legacyVocab) {
        assert.ok(newIdSet.has(oldVocab.id), `Lost existing SRS vocab ID in HSK ${lvl} across v1.2.0 upgrade: ${oldVocab.id} (${oldVocab.hanzi})`);
        oldSrsSample[oldVocab.id] = Core.computeSrsRating(null, 'mastered', 1700000000000, 'meaning');
      }
      const migrated = Core.migrateSrsRecords(oldSrsSample, legacyHsk.HSK_LEGACY_VOCAB_ID_MAP);
      assert.equal(Object.keys(migrated).length, expectedOldCount);
    }
  });
});
