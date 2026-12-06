'use strict';

const { HSK_DEFAULT_DATA } = require('../hsk-data.js');
const { buildHsk1Pack } = require('./hsk1-builder.cjs');
const { buildHsk2Pack } = require('./hsk2-builder.cjs');
const { buildHsk3Pack, TOPIC_12_LIST } = require('./hsk3-builder.cjs');
const enrichMod = require('./hsk4-enrich-existing.cjs');
const p1Mod = require('./hsk4-extra-part1.cjs');
const p2Mod = require('./hsk4-extra-part2.cjs');
const p3Mod = require('./hsk4-extra-part3.cjs');
const { buildHsk4GrammarList, SRC, URL } = require('./hsk4-grammar-76.cjs');
const { createSegmenter } = require('./segmenter.cjs');

const EX2_MAP = enrichMod.EX2_MAP || enrichMod;
const RAW_HSK4_PART1 = p1Mod.RAW_HSK4_PART1 || [];
const RAW_HSK4_PART2 = p2Mod.RAW_HSK4_PART2 || [];
const RAW_HSK4_PART3 = p3Mod.RAW_HSK4_PART3 || [];

function classifyBalancedHsk4Topic(word) {
  const h = String(word.hanzi || '').trim();
  const old = String(word.topic || '').trim();
  const pos = String(word.pos || '');

  if (TOPIC_12_LIST.includes(old)) return old;
  if (old === 'Công việc' || old === 'Kỹ thuật') return 'Công việc & Văn phòng';
  if (old === 'Xã hội') {
    if (/(经济|福利|市场|销售|广告)/.test(h)) return 'Mua sắm & Tài chính';
    if (/(交通)/.test(h)) return 'Địa điểm & Di chuyển';
    if (/(医疗)/.test(h)) return 'Cơ thể & Sức khỏe';
    if (/(教育)/.test(h)) return 'Học tập & Trường lớp';
    return 'Gia đình & Xã hội';
  }
  if (old === 'Đời sống') {
    if (/(环保)/.test(h)) return 'Thiên nhiên & Thời tiết';
    if (/(积累|分析)/.test(h)) return 'Học tập & Trường lớp';
    return 'Giao tiếp & Ứng xử';
  }
  if (/Phó từ|Liên từ|Lượng từ|Số từ|Giới từ|Trợ từ/.test(pos)) return 'Thời gian, Số lượng & Liên từ';
  return 'Giao tiếp & Ứng xử';
}

function buildHsk4Pack(options = {}) {
  const baseBucket = HSK_DEFAULT_DATA[4];
  const baseVocab = baseBucket.vocab || [];

  const hsk1Bucket = options.hsk1Bucket || buildHsk1Pack();
  const hsk2Bucket = options.hsk2Bucket || buildHsk2Pack({ hsk1Bucket });
  const hsk3Bucket = options.hsk3Bucket || buildHsk3Pack({ hsk1Bucket, hsk2Bucket });

  const forbiddenHanzi = new Set([
    ...(hsk1Bucket.vocab || []).map((v) => v.hanzi),
    ...(hsk2Bucket.vocab || []).map((v) => v.hanzi),
    ...(hsk3Bucket.vocab || []).map((v) => v.hanzi),
    ...baseVocab.map((v) => v.hanzi),
  ]);
  for (const lvl of [5, 6]) {
    const b = HSK_DEFAULT_DATA[lvl];
    (b?.vocab || []).forEach((v) => forbiddenHanzi.add(v.hanzi));
  }

  const candidatePool = [
    ...RAW_HSK4_PART1,
    ...RAW_HSK4_PART2,
    ...RAW_HSK4_PART3,
  ];

  const seenExtra = new Set();
  const bucketsByTopic = new Map(TOPIC_12_LIST.map((t) => [t, []]));
  for (const row of candidatePool) {
    if (!Array.isArray(row) || row.length !== 12 || row[6] === 'x') continue;
    const hanzi = String(row[0] || '').trim();
    if (!hanzi || forbiddenHanzi.has(hanzi) || seenExtra.has(hanzi)) continue;
    seenExtra.add(hanzi);
    const topic = classifyBalancedHsk4Topic({ hanzi, pos: row[2], meaning: row[3], topic: row[4] });
    bucketsByTopic.get(topic).push(row);
  }

  const topicCounts = new Map(TOPIC_12_LIST.map((t) => [t, 0]));
  for (const v of baseVocab) {
    const t = classifyBalancedHsk4Topic(v);
    topicCounts.set(t, (topicCounts.get(t) || 0) + 1);
  }

  const TARGET_TOTAL = 1000;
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
    throw new Error(`Expected ${TARGET_TOTAL} HSK 4 words, got ${baseVocab.length + pickedExtra.length} (pool=${seenExtra.size})`);
  }

  const allTerms = [
    ...(hsk1Bucket.vocab || []).map((v) => v.hanzi),
    ...(hsk2Bucket.vocab || []).map((v) => v.hanzi),
    ...(hsk3Bucket.vocab || []).map((v) => v.hanzi),
    ...baseVocab.map((v) => v.hanzi),
    ...pickedExtra.map((r) => r[0]),
  ];
  const segment = createSegmenter(allTerms);

  const enrichedExisting = baseVocab.map((v) => {
    const ex2 = EX2_MAP[v.hanzi];
    if (!ex2) throw new Error(`Missing EX2_MAP for existing HSK 4 word: ${v.hanzi}`);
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
      id: `hsk4-n${String(idx + 1).padStart(3, '0')}`,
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
    topic: classifyBalancedHsk4Topic(w),
  }));

  const combinedGrammar = buildHsk4GrammarList(segment);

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
    level: 4,
    targetVocab: 3245,
    levelTargetVocab: TARGET_TOTAL,
    topics: TOPIC_12_LIST.filter((t) => combinedVocab.some((v) => v.topic === t)),
    vocab: combinedVocab,
    grammar: combinedGrammar,
    news,
  };
}

module.exports = { buildHsk4Pack, TOPIC_12_LIST };
