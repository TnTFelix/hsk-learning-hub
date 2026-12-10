#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DATA_DIR = path.join(ROOT_DIR, 'data');
const PACKS_DIR = path.join(DATA_DIR, 'packs');

const require = createRequire(import.meta.url);
const hskData = require(path.join(DATA_DIR, 'hsk-data.js'));
const knowledgeData = require(path.join(DATA_DIR, 'knowledge-data.js'));
const pinyinR2a = require(path.join(DATA_DIR, 'sources', 'pinyin-r2a.cjs'));
const { buildHsk1Pack } = require(path.join(DATA_DIR, 'sources', 'hsk1-builder.cjs'));
const { buildHsk2Pack } = require(path.join(DATA_DIR, 'sources', 'hsk2-builder.cjs'));
const { buildHsk3Pack } = require(path.join(DATA_DIR, 'sources', 'hsk3-builder.cjs'));
const { buildHsk4Pack } = require(path.join(DATA_DIR, 'sources', 'hsk4-builder.cjs'));
const { buildHsk5Pack } = require(path.join(DATA_DIR, 'sources', 'hsk5-builder.cjs'));
const { buildHsk6Pack } = require(path.join(DATA_DIR, 'sources', 'hsk6-builder.cjs'));
const { createSegmenter } = require(path.join(DATA_DIR, 'sources', 'segmenter.cjs'));
const { getR3MockExamsByLevel } = require(path.join(DATA_DIR, 'sources', 'mock-exams-r3-hsk123.cjs'));
const { getR6MockExamsByLevel } = require(path.join(DATA_DIR, 'sources', 'mock-exams-r6-hsk456.cjs'));
const { HSK30_EXAM_SPECS, getHsk30ExtraMockExamsByLevel } = require(path.join(
  DATA_DIR,
  'sources',
  'mock-exams-hsk30-extra.cjs'
));

const CONTENT_VERSION = '1.2.0';
const LEVEL_INCREMENTAL_TARGETS = {
  1: { vocab: 500, grammar: 48 },
  2: { vocab: 772, grammar: 54 },
  3: { vocab: 973, grammar: 108 },
  4: { vocab: 1000, grammar: 76 },
  5: { vocab: 1071, grammar: 71 },
  6: { vocab: 1140, grammar: 67 },
};
fs.mkdirSync(PACKS_DIR, { recursive: true });

function writeJsonCompact(filePath, payload) {
  const json = JSON.stringify(payload);
  fs.writeFileSync(filePath, json, 'utf8');
  const bytes = Buffer.byteLength(json, 'utf8');
  const checksum = crypto.createHash('sha256').update(json).digest('hex').slice(0, 16);
  return { bytes, checksum };
}

const levelSummary = {};
const packManifest = {
  '0': { path: 'data/packs/level-0-pinyin.json', status: 'published', level: 0, title: 'Cấp 0 · Pinyin' },
};

const pyOut = writeJsonCompact(path.join(PACKS_DIR, 'level-0-pinyin.json'), {
  contentVersion: CONTENT_VERSION,
  level: 0,
  data: pinyinR2a,
});
packManifest['0'].bytes = pyOut.bytes;
packManifest['0'].checksum = pyOut.checksum;

const hsk1Bucket = buildHsk1Pack();
const hsk2Bucket = buildHsk2Pack({ hsk1Bucket });
const hsk3Bucket = buildHsk3Pack({ hsk1Bucket, hsk2Bucket });
const hsk4Bucket = buildHsk4Pack({ hsk1Bucket, hsk2Bucket, hsk3Bucket });
const hsk5Bucket = buildHsk5Pack({ hsk1Bucket, hsk2Bucket, hsk3Bucket, hsk4Bucket });
const hsk6Bucket = buildHsk6Pack({ hsk1Bucket, hsk2Bucket, hsk3Bucket, hsk4Bucket, hsk5Bucket });
const builtBuckets = {
  1: hsk1Bucket,
  2: hsk2Bucket,
  3: hsk3Bucket,
  4: hsk4Bucket,
  5: hsk5Bucket,
  6: hsk6Bucket,
};

const packSegmenter = createSegmenter();
let totalVocab = 0;
let totalGrammar = 0;
for (const lvl of [1, 2, 3, 4, 5, 6]) {
  const bucket = builtBuckets[lvl] || hskData.HSK_DEFAULT_DATA[lvl];
  if (!bucket) {
    throw new Error(`Missing dataset for HSK ${lvl}`);
  }
  const rExams = lvl <= 3 ? getR3MockExamsByLevel(lvl, packSegmenter).mockExams : getR6MockExamsByLevel(lvl, packSegmenter).mockExams;
  const extraExams = getHsk30ExtraMockExamsByLevel(lvl, packSegmenter).mockExams;
  bucket.mockExams = [...(Array.isArray(rExams) ? rExams : []), ...(Array.isArray(extraExams) ? extraExams : [])];
  if (HSK30_EXAM_SPECS[lvl]) {
    bucket.hsk30ExamSpec = HSK30_EXAM_SPECS[lvl];
    bucket.examMinutes = HSK30_EXAM_SPECS[lvl].examMinutes;
  }
  const std = hskData.HSK30_STANDARDS[lvl] || {};
  const inc = LEVEL_INCREMENTAL_TARGETS[lvl] || {};
  const actualVocabCount = Array.isArray(bucket.vocab) ? bucket.vocab.length : 0;
  const actualGrammarCount = Array.isArray(bucket.grammar) ? bucket.grammar.length : 0;
  const targetVocab = Number(std.targetVocab || bucket.targetVocab || 0);
  const levelTargetVocab = Number(inc.vocab || targetVocab);
  const levelTargetGrammar = Number(inc.grammar || std.targetGrammar || 0);
  const coveragePct = levelTargetVocab > 0 ? Math.min(100, Math.round((actualVocabCount / levelTargetVocab) * 1000) / 10) : 0;
  totalVocab += actualVocabCount;
  totalGrammar += actualGrammarCount;

  levelSummary[lvl] = {
    level: lvl,
    title: bucket.title || `HSK ${lvl}`,
    band: bucket.band || '',
    examMinutes: Number(bucket.examMinutes) || 40,
    targetVocab,
    levelTargetVocab,
    targetHanzi: Number(std.targetHanzi) || 0,
    targetGrammar: Number(std.targetGrammar) || 0,
    levelTargetGrammar,
    actualVocabCount,
    cumulativeVocabCount: totalVocab,
    actualGrammarCount,
    cumulativeGrammarCount: totalGrammar,
    actualMockCount: Array.isArray(bucket.mockQuestions) ? bucket.mockQuestions.length : 0,
    actualMockExamsCount: Array.isArray(bucket.mockExams) ? bucket.mockExams.length : 0,
    actualReadingCount: Array.isArray(bucket.news) ? bucket.news.length : 0,
    coveragePct,
  };

  const relPath = `data/packs/level-${lvl}.json`;
  const packOut = writeJsonCompact(path.join(PACKS_DIR, `level-${lvl}.json`), {
    contentVersion: CONTENT_VERSION,
    level: lvl,
    data: bucket,
  });
  packManifest[String(lvl)] = {
    path: relPath,
    status: 'published',
    level: lvl,
    bytes: packOut.bytes,
    checksum: packOut.checksum,
  };
}

const knOut = writeJsonCompact(path.join(PACKS_DIR, 'knowledge.json'), {
  contentVersion: CONTENT_VERSION,
  items: knowledgeData,
});
packManifest.knowledge = {
  path: 'data/packs/knowledge.json',
  status: 'published',
  bytes: knOut.bytes,
  checksum: knOut.checksum,
  count: Array.isArray(knowledgeData) ? knowledgeData.length : 0,
};

const legOut = writeJsonCompact(path.join(PACKS_DIR, 'legacy-vocab-map.json'), {
  contentVersion: CONTENT_VERSION,
  map: hskData.HSK_LEGACY_VOCAB_ID_MAP,
});
packManifest.legacyMap = {
  path: 'data/packs/legacy-vocab-map.json',
  status: 'published',
  bytes: legOut.bytes,
  checksum: legOut.checksum,
};

// Extensible slot for HSK 7-9 Advanced scope (Post-R6 / R7 — no HSK 7-9 dataset bundled in R1-R6)
packManifest['7-9'] = {
  path: 'data/packs/level-7-9.json',
  status: 'planned_post_r6',
  band: 'Cao cấp (GF0025-2021)',
};

const metaOut = writeJsonCompact(path.join(DATA_DIR, 'hsk-meta.json'), {
  contentVersion: CONTENT_VERSION,
  generatedAt: '2026-12-02T16:30:00.000Z',
  standards: hskData.HSK30_STANDARDS,
  levelSummary,
  packs: packManifest,
});

console.log(
  JSON.stringify(
    {
      contentVersion: CONTENT_VERSION,
      metaBytes: metaOut.bytes,
      totalVocab,
      totalGrammar,
      hsk1Topics: hsk1Bucket.topics,
      levelSummary1: levelSummary[1],
      levelSummary2: levelSummary[2],
      packs: packManifest,
    },
    null,
    2
  )
);
