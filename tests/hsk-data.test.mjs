import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const {
  HSK_DEFAULT_DATA,
  HSK30_STANDARDS,
  HSK_LEGACY_VOCAB_ID_MAP,
  makeStableExtraVocabId,
} = require('../data/hsk-data.js');

describe('HSK Seed Data Integrity (data/hsk-data.js)', () => {
  it('contains all 6 HSK levels (1-6) with valid counts', () => {
    let totalVocab = 0;
    let totalGrammar = 0;
    let totalConfusables = 0;
    let totalMock = 0;
    let totalNews = 0;

    for (const lvl of [1, 2, 3, 4, 5, 6]) {
      const bucket = HSK_DEFAULT_DATA[lvl];
      assert.ok(bucket, `Missing HSK level ${lvl}`);
      assert.equal(bucket.level, lvl);
      assert.ok(Array.isArray(bucket.vocab) && bucket.vocab.length > 0);
      totalVocab += bucket.vocab.length;
      totalGrammar += bucket.grammar.length;
      totalConfusables += bucket.confusables.length;
      totalMock += bucket.mockQuestions.length;
      totalNews += bucket.news.length;
    }

    assert.equal(totalVocab, 651);
    assert.equal(totalGrammar, 30);
    assert.equal(totalConfusables, 19);
    assert.equal(totalMock, 48);
    assert.equal(totalNews, 9);
  });

  it('has 100% unique vocab IDs and zero cross-level hanzi duplicates', () => {
    const allIds = new Set();
    const allHanzi = new Set();
    for (const lvl of [1, 2, 3, 4, 5, 6]) {
      for (const v of HSK_DEFAULT_DATA[lvl].vocab) {
        assert.ok(v.id && typeof v.id === 'string', `Invalid vocab ID at HSK ${lvl}`);
        assert.ok(!allIds.has(v.id), `Duplicate vocab ID detected: ${v.id}`);
        assert.ok(!allHanzi.has(v.hanzi), `Cross-level duplicate hanzi detected: ${v.hanzi} at HSK ${lvl}`);
        allIds.add(v.id);
        allHanzi.add(v.hanzi);
      }
    }
    assert.equal(allIds.size, 651);
    assert.equal(allHanzi.size, 651);
  });

  it('maps all legacy and deduplicated vocab IDs to valid existing vocab IDs', () => {
    const allVocabIds = new Set();
    for (const lvl of [1, 2, 3, 4, 5, 6]) {
      for (const v of HSK_DEFAULT_DATA[lvl].vocab) {
        allVocabIds.add(v.id);
      }
    }

    const legacyEntries = Object.entries(HSK_LEGACY_VOCAB_ID_MAP);
    assert.equal(legacyEntries.length, 617);

    for (const [legacyId, stableId] of legacyEntries) {
      assert.match(legacyId, /^hsk[1-6]-(v\d+|vx\d{3}|vx-[0-9a-z]+)$/);
      assert.ok(
        allVocabIds.has(stableId),
        `Mapped target ID ${stableId} for legacy ${legacyId} not found in HSK_DEFAULT_DATA`
      );
    }
  });

  it('generates deterministic FNV-1a stable IDs', () => {
    const id1 = makeStableExtraVocabId(1, '朋友');
    const id2 = makeStableExtraVocabId(1, '朋友');
    const idDiffLevel = makeStableExtraVocabId(2, '朋友');
    assert.equal(id1, id2);
    assert.notEqual(id1, idDiffLevel);
    assert.match(id1, /^hsk1-vx-[0-9a-z]{7}$/);
  });

  it('conforms to HSK 3.0 (GF0025-2021) bands, target benchmarks, and enriched grammar schema', () => {
    const expectedVocabTargets = {
      1: 500,
      2: 1272,
      3: 2245,
      4: 3245,
      5: 4316,
      6: 5456,
    };

    let grammarChecked = 0;
    for (const lvl of [1, 2, 3, 4, 5, 6]) {
      const bucket = HSK_DEFAULT_DATA[lvl];
      if (lvl <= 3) {
        assert.match(bucket.band, /Sơ cấp/);
      } else {
        assert.match(bucket.band, /Trung cấp/);
      }
      assert.match(bucket.band, /HSK 3\.0/);

      assert.ok(HSK30_STANDARDS && HSK30_STANDARDS[lvl], `Missing HSK30_STANDARDS for HSK ${lvl}`);
      assert.equal(HSK30_STANDARDS[lvl].targetVocab, expectedVocabTargets[lvl]);

      for (const g of bucket.grammar) {
        grammarChecked += 1;
        assert.ok(
          Array.isArray(g.structureDiagram) && g.structureDiagram.length > 0,
          `Missing structureDiagram in ${g.id}`
        );
        assert.ok(
          g.commonMistake && typeof g.commonMistake.wrong === 'string' && typeof g.commonMistake.right === 'string',
          `Missing commonMistake in ${g.id}`
        );
        assert.ok(
          g.drill && typeof g.drill.prompt === 'string' && Array.isArray(g.drill.options) && g.drill.options.length >= 2,
          `Missing drill in ${g.id}`
        );
      }
    }
    assert.equal(grammarChecked, 30);

    // Provenance & canonical HSK 3.0 placement checks
    for (const lvl of [1, 2, 3, 4, 5, 6]) {
      const b = HSK_DEFAULT_DATA[lvl];
      ['vocab', 'grammar', 'confusables', 'mockQuestions', 'news'].forEach((k) => {
        (b[k] || []).forEach((item) => {
          assert.ok(item.source && typeof item.source === 'string', `Missing source in HSK ${lvl} ${k}`);
        });
      });
    }
    const findLvl = (hz) => [1, 2, 3, 4, 5, 6].find((l) => HSK_DEFAULT_DATA[l].vocab.some((v) => v.hanzi === hz));
    assert.equal(findLvl('手机'), 1);
    assert.equal(findLvl('图书馆'), 1);
    assert.equal(findLvl('咖啡'), 2);
    assert.equal(findLvl('数据'), 4);
    assert.equal(findLvl('创新'), 5);
    assert.equal(findLvl('兼顾'), 6);
  });
});
