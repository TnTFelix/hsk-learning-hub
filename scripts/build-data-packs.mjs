#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DATA_DIR = path.join(ROOT_DIR, 'data');
const PACKS_DIR = path.join(DATA_DIR, 'packs');

const require = createRequire(import.meta.url);
const hskData = require(path.join(DATA_DIR, 'hsk-data.js'));
const pinyinData = require(path.join(DATA_DIR, 'pinyin-data.js'));
const knowledgeData = require(path.join(DATA_DIR, 'knowledge-data.js'));

const CONTENT_VERSION = '1.0.0';
fs.mkdirSync(PACKS_DIR, { recursive: true });

function writeJsonCompact(filePath, payload) {
  const json = JSON.stringify(payload);
  fs.writeFileSync(filePath, json, 'utf8');
  return Buffer.byteLength(json, 'utf8');
}

const levelSummary = {};
const packManifest = {
  '0': { path: 'data/packs/level-0-pinyin.json', status: 'published', level: 0, title: 'Cấp 0 · Pinyin' },
};

const pinyinBytes = writeJsonCompact(path.join(PACKS_DIR, 'level-0-pinyin.json'), {
  contentVersion: CONTENT_VERSION,
  level: 0,
  data: pinyinData,
});
packManifest['0'].bytes = pinyinBytes;

let totalVocab = 0;
let totalGrammar = 0;
for (const lvl of [1, 2, 3, 4, 5, 6]) {
  const bucket = hskData.HSK_DEFAULT_DATA[lvl];
  if (!bucket) {
    throw new Error(`Missing HSK_DEFAULT_DATA[${lvl}]`);
  }
  const std = hskData.HSK30_STANDARDS[lvl] || {};
  const actualVocabCount = Array.isArray(bucket.vocab) ? bucket.vocab.length : 0;
  const actualGrammarCount = Array.isArray(bucket.grammar) ? bucket.grammar.length : 0;
  const targetVocab = Number(std.targetVocab || bucket.targetVocab || 0);
  const coveragePct = targetVocab > 0 ? Math.min(100, Math.round((actualVocabCount / targetVocab) * 1000) / 10) : 0;
  totalVocab += actualVocabCount;
  totalGrammar += actualGrammarCount;

  levelSummary[lvl] = {
    level: lvl,
    title: bucket.title || `HSK ${lvl}`,
    band: bucket.band || '',
    examMinutes: Number(bucket.examMinutes) || 40,
    targetVocab,
    targetHanzi: Number(std.targetHanzi) || 0,
    targetGrammar: Number(std.targetGrammar) || 0,
    actualVocabCount,
    actualGrammarCount,
    actualMockCount: Array.isArray(bucket.mockQuestions) ? bucket.mockQuestions.length : 0,
    actualReadingCount: Array.isArray(bucket.news) ? bucket.news.length : 0,
    coveragePct,
  };

  const relPath = `data/packs/level-${lvl}.json`;
  const bytes = writeJsonCompact(path.join(PACKS_DIR, `level-${lvl}.json`), {
    contentVersion: CONTENT_VERSION,
    level: lvl,
    data: bucket,
  });
  packManifest[String(lvl)] = {
    path: relPath,
    status: 'published',
    level: lvl,
    bytes,
  };
}

const knowledgeBytes = writeJsonCompact(path.join(PACKS_DIR, 'knowledge.json'), {
  contentVersion: CONTENT_VERSION,
  items: knowledgeData,
});
packManifest.knowledge = {
  path: 'data/packs/knowledge.json',
  status: 'published',
  bytes: knowledgeBytes,
  count: Array.isArray(knowledgeData) ? knowledgeData.length : 0,
};

const legacyMapBytes = writeJsonCompact(path.join(PACKS_DIR, 'legacy-vocab-map.json'), {
  contentVersion: CONTENT_VERSION,
  map: hskData.HSK_LEGACY_VOCAB_ID_MAP,
});
packManifest.legacyMap = {
  path: 'data/packs/legacy-vocab-map.json',
  status: 'published',
  bytes: legacyMapBytes,
};

// Extensible slot for HSK 7-9 Advanced scope (Post-R6 / R7 — no HSK 7-9 dataset bundled in R1-R6)
packManifest['7-9'] = {
  path: 'data/packs/level-7-9.json',
  status: 'planned_post_r6',
  band: 'Cao cấp (GF0025-2021)',
};

const metaBytes = writeJsonCompact(path.join(DATA_DIR, 'hsk-meta.json'), {
  contentVersion: CONTENT_VERSION,
  generatedAt: '2026-12-02T00:00:00.000Z',
  standards: hskData.HSK30_STANDARDS,
  levelSummary,
  packs: packManifest,
});

console.log(
  JSON.stringify(
    {
      contentVersion: CONTENT_VERSION,
      metaBytes,
      legacyMapBytes,
      totalVocab,
      totalGrammar,
      packs: packManifest,
    },
    null,
    2
  )
);
