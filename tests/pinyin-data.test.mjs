import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const PinyinData = require('../data/pinyin-data.js');

describe('Level 0 Pinyin & Tones Data Integrity (data/pinyin-data.js)', () => {
  it('provides 5 tone categories (4 main tones + neutral tone) and source provenance', () => {
    assert.ok(PinyinData.source && typeof PinyinData.source === 'string');
    assert.equal(PinyinData.tones.length, 5);
    assert.deepEqual(
      PinyinData.tones.map((t) => t.number),
      [1, 2, 3, 4, 0]
    );
  });

  it('contains exact 21 initials and 36 finals with examples and tips', () => {
    const initials = (PinyinData.initialsGroups || []).flatMap((g) => g.items || []);
    const finals = (PinyinData.finalsGroups || []).flatMap((g) => g.items || []);
    assert.equal(initials.length, 21);
    assert.equal(finals.length, 36);

    [...initials, ...finals].forEach((item) => {
      assert.ok(item.symbol && item.exampleHanzi && item.examplePinyin && item.viTip);
    });
  });

  it('provides 4 sandhi/spelling rules and 12 valid listening drills', () => {
    assert.equal(PinyinData.sandhiRules.length, 4);
    assert.equal(PinyinData.drills.length, 12);

    PinyinData.drills.forEach((d) => {
      assert.ok(d.id && d.audioHanzi && d.prompt && d.explanation);
      assert.ok(Array.isArray(d.options) && d.options.length === 4);
      assert.ok(typeof d.answerIndex === 'number' && d.answerIndex >= 0 && d.answerIndex < 4);
    });
  });
});
