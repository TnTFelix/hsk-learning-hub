import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const KnowledgeData = require('../data/knowledge-data.js');

describe('Knowledge Library Integrity (data/knowledge-data.js)', () => {
  it('provides 29 curated copyright-safe entries across all 4 categories', () => {
    assert.equal(KnowledgeData.length, 29);
    const counts = KnowledgeData.reduce((acc, item) => {
      acc[item.category] = (acc[item.category] || 0) + 1;
      return acc;
    }, {});
    assert.equal(counts.language, 10);
    assert.equal(counts.hsk, 6);
    assert.equal(counts.culture, 8);
    assert.equal(counts.resources, 5);
  });

  it('has unique IDs, valid HSK levels (1-6), and explicit source provenance on 100% of items', () => {
    const ids = new Set();
    for (const item of KnowledgeData) {
      assert.ok(item.id && !ids.has(item.id), `Duplicate or missing ID: ${item.id}`);
      ids.add(item.id);
      assert.ok([1, 2, 3, 4, 5, 6].includes(item.level));
      assert.ok(item.title && item.summary && item.content);
      assert.ok(item.source && typeof item.source === 'string', `Missing source in ${item.id}`);
    }
  });
});
