'use strict';

const { HSK_DEFAULT_DATA } = require('../hsk-data.js');
const { buildHsk1Pack } = require('./hsk1-builder.cjs');
const { buildHsk2Pack } = require('./hsk2-builder.cjs');
const { buildHsk3Pack, TOPIC_12_LIST } = require('./hsk3-builder.cjs');
const { buildHsk4Pack } = require('./hsk4-builder.cjs');
const { buildHsk5Pack } = require('./hsk5-builder.cjs');
const enrichMod = require('./hsk6-enrich-existing.cjs');
const p1Mod = require('./hsk6-extra-part1.cjs');
const p2Mod = require('./hsk6-extra-part2.cjs');
const p3Mod = require('./hsk6-extra-part3.cjs');
const p4Mod = require('./hsk6-extra-part4.cjs');
const p5Mod = require('./hsk6-extra-part5.cjs');
const { buildHsk6GrammarList, SRC, URL } = require('./hsk6-grammar-67.cjs');
const { createSegmenter } = require('./segmenter.cjs');

const EX2_MAP = enrichMod.EX2_MAP || enrichMod;
const RAW_HSK6_PART1 = p1Mod.RAW_HSK6_PART1 || [];
const RAW_HSK6_PART2 = p2Mod.RAW_HSK6_PART2 || [];
const RAW_HSK6_PART3 = p3Mod.RAW_HSK6_PART3 || [];
const RAW_HSK6_PART4 = p4Mod.RAW_HSK6_PART4 || [];
const RAW_HSK6_PART5 = p5Mod.RAW_HSK6_PART5 || [];

function classifyBalancedHsk6Topic(word) {
  const old = String(word.topic || '').trim();
  const pos = String(word.pos || '');
  if (TOPIC_12_LIST.includes(old)) return old;
  if (old === 'Kinh tế') return 'Mua sắm & Tài chính';
  if (old === 'Kỹ thuật') return 'Công việc & Văn phòng';
  if (old === 'Xã hội') return 'Gia đình & Xã hội';
  if (old === 'Văn hóa') return 'Giải trí & Thể thao';
  if (/Phó từ|Liên từ|Lượng từ|Số từ|Giới từ|Trợ từ/.test(pos)) return 'Thời gian, Số lượng & Liên từ';
  return 'Giao tiếp & Ứng xử';
}

function buildHsk6Pack(options = {}) {
  const baseBucket = HSK_DEFAULT_DATA[6];
  const baseVocab = baseBucket.vocab || [];

  const hsk1Bucket = options.hsk1Bucket || buildHsk1Pack();
  const hsk2Bucket = options.hsk2Bucket || buildHsk2Pack({ hsk1Bucket });
  const hsk3Bucket = options.hsk3Bucket || buildHsk3Pack({ hsk1Bucket, hsk2Bucket });
  const hsk4Bucket = options.hsk4Bucket || buildHsk4Pack({ hsk1Bucket, hsk2Bucket, hsk3Bucket });
  const hsk5Bucket = options.hsk5Bucket || buildHsk5Pack({ hsk1Bucket, hsk2Bucket, hsk3Bucket, hsk4Bucket });

  const forbiddenHanzi = new Set([
    ...(hsk1Bucket.vocab || []).map((v) => v.hanzi),
    ...(hsk2Bucket.vocab || []).map((v) => v.hanzi),
    ...(hsk3Bucket.vocab || []).map((v) => v.hanzi),
    ...(hsk4Bucket.vocab || []).map((v) => v.hanzi),
    ...(hsk5Bucket.vocab || []).map((v) => v.hanzi),
    ...baseVocab.map((v) => v.hanzi),
  ]);

  const candidatePool = [
    ...RAW_HSK6_PART1,
    ...RAW_HSK6_PART2,
    ...RAW_HSK6_PART3,
    ...RAW_HSK6_PART4,
    ...RAW_HSK6_PART5,
  ];

  const seenExtra = new Set();
  const bucketsByTopic = new Map(TOPIC_12_LIST.map((t) => [t, []]));
  for (const row of candidatePool) {
    if (!Array.isArray(row) || row.length !== 12 || row[6] === 'x') continue;
    const hanzi = String(row[0] || '').trim();
    if (!hanzi || forbiddenHanzi.has(hanzi) || seenExtra.has(hanzi)) continue;
    seenExtra.add(hanzi);
    const topic = classifyBalancedHsk6Topic({ hanzi, pos: row[2], meaning: row[3], topic: row[4] });
    bucketsByTopic.get(topic).push(row);
  }

  const topicCounts = new Map(TOPIC_12_LIST.map((t) => [t, 0]));
  for (const v of baseVocab) {
    const t = classifyBalancedHsk6Topic(v);
    topicCounts.set(t, (topicCounts.get(t) || 0) + 1);
  }

  const TARGET_TOTAL = 1140;
  const TARGET_EXTRA = TARGET_TOTAL - baseVocab.length;
  const pickedExtra = [];
  const cursors = new Map(TOPIC_12_LIST.map((t) => [t, 0]));
  while (pickedExtra.length < TARGET_EXTRA) {
    let bestTopic = null;
    let bestCount = Infinity;
    for (const t of TOPIC_12_LIST) {
      const list = bucketsByTopic.get(t);
      const cur = cursors.get(t);
      if (cur < list.length) {
        const cnt = topicCounts.get(t);
        if (cnt < bestCount) {
          bestCount = cnt;
          bestTopic = t;
        }
      }
    }
    if (!bestTopic) break;
    const idx = cursors.get(bestTopic);
    pickedExtra.push(bucketsByTopic.get(bestTopic)[idx]);
    cursors.set(bestTopic, idx + 1);
    topicCounts.set(bestTopic, bestCount + 1);
  }

  if (baseVocab.length + pickedExtra.length !== TARGET_TOTAL) {
    throw new Error(`Expected ${TARGET_TOTAL} HSK 6 words, got ${baseVocab.length + pickedExtra.length} (pool=${seenExtra.size})`);
  }

  const allTerms = [
    ...(hsk1Bucket.vocab || []).map((v) => v.hanzi),
    ...(hsk2Bucket.vocab || []).map((v) => v.hanzi),
    ...(hsk3Bucket.vocab || []).map((v) => v.hanzi),
    ...(hsk4Bucket.vocab || []).map((v) => v.hanzi),
    ...(hsk5Bucket.vocab || []).map((v) => v.hanzi),
    ...baseVocab.map((v) => v.hanzi),
    ...pickedExtra.map((r) => r[0]),
  ];
  const segment = createSegmenter(allTerms);

  const enrichedExisting = baseVocab.map((v) => {
    const ex2 = EX2_MAP[v.hanzi];
    if (!ex2) throw new Error(`Missing EX2_MAP for existing HSK 6 word: ${v.hanzi}`);
    const ex2Hz = Array.isArray(ex2) ? ex2[0] : ex2.hanzi;
    const ex2Py = Array.isArray(ex2) ? ex2[1] : ex2.pinyin;
    const ex2Mn = Array.isArray(ex2) ? ex2[2] : ex2.meaning;
    return {
      ...v,
      examples: [
        { hanzi: v.example, pinyin: v.examplePinyin || '', meaning: v.exampleMeaning || '', segments: segment(v.example) },
        { hanzi: ex2Hz, pinyin: ex2Py, meaning: ex2Mn, segments: segment(ex2Hz) },
      ],
      source: SRC,
      sourceUrl: URL,
    };
  });

  const enrichedExtra = pickedExtra.map((row, idx) => {
    const [hanzi, pinyin, pos, meaning, topic, radicalTip, ex1Hz, ex1Py, ex1Mn, ex2Hz, ex2Py, ex2Mn] = row;
    return {
      id: `hsk6-n${String(idx + 1).padStart(4, '0')}`,
      hanzi,
      pinyin,
      pos,
      meaning,
      example: ex1Hz,
      examplePinyin: ex1Py,
      exampleMeaning: ex1Mn,
      examples: [
        { hanzi: ex1Hz, pinyin: ex1Py, meaning: ex1Mn, segments: segment(ex1Hz) },
        { hanzi: ex2Hz, pinyin: ex2Py, meaning: ex2Mn, segments: segment(ex2Hz) },
      ],
      radicalTip,
      topic,
      source: SRC,
      sourceUrl: URL,
    };
  });

  const combinedVocab = [...enrichedExisting, ...enrichedExtra].map((w) => ({
    ...w,
    topic: classifyBalancedHsk6Topic(w),
  }));

  const combinedGrammar = buildHsk6GrammarList(segment);

  const news = (baseBucket.news || []).map((n) => ({
    ...n,
    sourceUrl: n.sourceUrl || URL,
    paragraphs: (n.paragraphs || []).map((p) => ({
      ...p,
      segments: Array.isArray(p.segments) && p.segments.join('') === p.hanzi ? p.segments : segment(p.hanzi),
    })),
  }));

  return {
    ...baseBucket,
    level: 6,
    targetVocab: 5456,
    levelTargetVocab: TARGET_TOTAL,
    topics: TOPIC_12_LIST.filter((t) => combinedVocab.some((v) => v.topic === t)),
    vocab: combinedVocab,
    grammar: combinedGrammar,
    news,
  };
}

module.exports = { buildHsk6Pack, TOPIC_12_LIST };
