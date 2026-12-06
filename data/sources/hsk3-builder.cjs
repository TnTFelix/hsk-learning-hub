'use strict';

const { HSK_DEFAULT_DATA } = require('../hsk-data.js');
const { buildHsk1Pack } = require('./hsk1-builder.cjs');
const { buildHsk2Pack } = require('./hsk2-builder.cjs');
const enrichMod = require('./hsk3-enrich-existing.cjs');
const p1Mod = require('./hsk3-extra-part1.cjs');
const p2Mod = require('./hsk3-extra-part2.cjs');
const p3Mod = require('./hsk3-extra-part3.cjs');
const { RAW_HSK3_PART4 } = require('./hsk3-extra-part4.cjs');
const { RAW_HSK3_PART5 } = require('./hsk3-extra-part5.cjs');
const { buildHsk3GrammarList, SRC, URL } = require('./hsk3-grammar-54.cjs');
const { RAW_GRAMMAR_EXTRA_54 } = require('./hsk3-grammar-extra-54.cjs');
const { createSegmenter } = require('./segmenter.cjs');

const EX2_MAP = enrichMod.EX2_MAP || enrichMod.HSK3_EX2_MAP || enrichMod;
const RAW_HSK3_PART1 = p1Mod.RAW_HSK3_PART1 || p1Mod.RAW_PART1 || [];
const RAW_HSK3_PART2 = p2Mod.RAW_HSK3_PART2 || p2Mod.RAW_PART2 || [];
const RAW_HSK3_PART3 = p3Mod.RAW_HSK3_PART3 || p3Mod.RAW_PART3 || [];

const TOPIC_12_LIST = [
  'Gia đình & Xã hội',
  'Giao tiếp & Ứng xử',
  'Công việc & Văn phòng',
  'Mua sắm & Tài chính',
  'Địa điểm & Di chuyển',
  'Nhà cửa & Đồ dùng',
  'Cơ thể & Sức khỏe',
  'Ẩm thực & Nấu ăn',
  'Học tập & Trường lớp',
  'Thiên nhiên & Thời tiết',
  'Giải trí & Thể thao',
  'Thời gian, Số lượng & Liên từ',
];

function classifyBalancedHsk3Topic(word) {
  const h = String(word.hanzi || '').trim();
  const old = String(word.topic || '').trim();
  const pos = String(word.pos || '');

  if (TOPIC_12_LIST.includes(old)) return old;

  // Legacy HSK 3 topics & raw topic aliases -> 12 balanced topics
  if (old === 'Môi trường') {
    if (/(自行车)/.test(h)) return 'Địa điểm & Di chuyển';
    if (/(垃圾桶)/.test(h)) return 'Nhà cửa & Đồ dùng';
    return 'Thiên nhiên & Thời tiết';
  }
  if (old === 'Văn hóa') {
    if (/(音乐|节目|新闻|故事)/.test(h)) return 'Giải trí & Thể thao';
    if (/(尊重|礼貌)/.test(h)) return 'Giao tiếp & Ứng xử';
    return 'Gia đình & Xã hội';
  }
  if (old === 'Kỹ thuật' || old === 'Công việc' || old === 'Truyền thông & Công nghệ') {
    if (/(视频)/.test(h)) return 'Giải trí & Thể thao';
    if (/(信任)/.test(h)) return 'Gia đình & Xã hội';
    return 'Công việc & Văn phòng';
  }
  if (old === 'Học tập' || old === 'Văn hóa & Kiến thức') {
    return 'Học tập & Trường lớp';
  }
  if (old === 'Đời sống') {
    if (/(健康|锻炼|感冒|照顾|舒服|放松)/.test(h)) return 'Cơ thể & Sức khỏe';
    if (/(方便面)/.test(h)) return 'Ẩm thực & Nấu ăn';
    if (/(风景|城市)/.test(h)) return 'Địa điểm & Di chuyển';
    if (/(拍照)/.test(h)) return 'Giải trí & Thể thao';
    if (/(信用卡|银行|价格|打折|质量|快递)/.test(h)) return 'Mua sắm & Tài chính';
    return 'Giao tiếp & Ứng xử';
  }

  if (old === 'Gia đình') return 'Gia đình & Xã hội';
  if (old === 'Giao tiếp') return 'Giao tiếp & Ứng xử';
  if (old === 'Mua sắm' || old === 'Tài chính') return 'Mua sắm & Tài chính';
  if (old === 'Địa điểm' || old === 'Giao thông' || old === 'Du lịch') return 'Địa điểm & Di chuyển';
  if (old === 'Nhà cửa' || old === 'Trang phục & Đồ dùng') return 'Nhà cửa & Đồ dùng';
  if (old === 'Sức khỏe' || old === 'Cơ thể') return 'Cơ thể & Sức khỏe';
  if (old === 'Ẩm thực') return 'Ẩm thực & Nấu ăn';
  if (old === 'Thiên nhiên' || old === 'Thời tiết') return 'Thiên nhiên & Thời tiết';
  if (old === 'Thể thao' || old === 'Giải trí' || old === 'Giải trí & Đời sống') return 'Giải trí & Thể thao';
  if (old === 'Số lượng & Thời gian' || old === 'Thời gian & Trình tự' || old === 'Thời gian' || /Phó từ|Liên từ|Lượng từ|Số từ|Giới từ|Trợ từ/.test(pos)) {
    return 'Thời gian, Số lượng & Liên từ';
  }

  return 'Giao tiếp & Ứng xử';
}

function buildHsk3Pack(options = {}) {
  const baseBucket = HSK_DEFAULT_DATA[3];
  const baseVocab = baseBucket.vocab || [];

  // Build forbidden cross-level hanzi set (HSK 1 + HSK 2 + HSK 3 existing + legacy HSK 4-6)
  const hsk1Bucket = options.hsk1Bucket || buildHsk1Pack();
  const hsk2Bucket = options.hsk2Bucket || buildHsk2Pack({ hsk1Bucket });
  const forbiddenHanzi = new Set([
    ...(hsk1Bucket.vocab || []).map((v) => v.hanzi),
    ...(hsk2Bucket.vocab || []).map((v) => v.hanzi),
    ...baseVocab.map((v) => v.hanzi),
  ]);
  for (const lvl of [4, 5, 6]) {
    const b = HSK_DEFAULT_DATA[lvl];
    (b?.vocab || []).forEach((v) => forbiddenHanzi.add(v.hanzi));
  }

  const candidatePool = [
    ...RAW_HSK3_PART1,
    ...RAW_HSK3_PART2,
    ...RAW_HSK3_PART3,
    ...RAW_HSK3_PART4,
    ...RAW_HSK3_PART5,
  ];

  // Deduplicate candidates and bucket by balanced 12 topics
  const seenExtra = new Set();
  const bucketsByTopic = new Map(TOPIC_12_LIST.map((t) => [t, []]));
  for (const row of candidatePool) {
    if (!Array.isArray(row) || row.length !== 12 || row[6] === 'x') continue;
    const hanzi = String(row[0] || '').trim();
    if (!hanzi || forbiddenHanzi.has(hanzi) || seenExtra.has(hanzi)) continue;
    seenExtra.add(hanzi);
    const topic = classifyBalancedHsk3Topic({
      hanzi,
      pos: row[2],
      meaning: row[3],
      topic: row[4],
    });
    bucketsByTopic.get(topic).push(row);
  }

  // Count existing baseVocab distribution across TOPIC_12_LIST
  const topicCounts = new Map(TOPIC_12_LIST.map((t) => [t, 0]));
  for (const v of baseVocab) {
    const t = classifyBalancedHsk3Topic(v);
    topicCounts.set(t, (topicCounts.get(t) || 0) + 1);
  }

  // Pick exact 872 extra words balanced across TOPIC_12_LIST (greedy min-count round-robin)
  const TARGET_EXTRA = 872;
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

  if (baseVocab.length + pickedExtra.length !== 973) {
    throw new Error(`Expected 973 HSK 3 words (+872 new), got ${baseVocab.length + pickedExtra.length}`);
  }

  // Seed segmenter with HSK 1 + HSK 2 + HSK 3 multi-char terms for accurate segmentation
  const allTerms = [
    ...(hsk1Bucket.vocab || []).map((v) => v.hanzi),
    ...(hsk2Bucket.vocab || []).map((v) => v.hanzi),
    ...baseVocab.map((v) => v.hanzi),
    ...pickedExtra.map((r) => r[0]),
  ];
  const segment = createSegmenter(allTerms);

  const enrichedExisting = baseVocab.map((v) => {
    const ex2 = EX2_MAP[v.hanzi];
    if (!ex2) {
      throw new Error(`Missing EX2_MAP for existing HSK 3 word: ${v.hanzi}`);
    }
    const ex2Hz = Array.isArray(ex2) ? ex2[0] : ex2.hanzi;
    const ex2Py = Array.isArray(ex2) ? ex2[1] : ex2.pinyin;
    const ex2Mn = Array.isArray(ex2) ? ex2[2] : ex2.meaning;
    return {
      ...v,
      examples: [
        {
          hanzi: v.example,
          pinyin: v.examplePinyin || '',
          meaning: v.exampleMeaning || '',
          segments: segment(v.example),
        },
        {
          hanzi: ex2Hz,
          pinyin: ex2Py,
          meaning: ex2Mn,
          segments: segment(ex2Hz),
        },
      ],
      source: SRC,
      sourceUrl: URL,
    };
  });

  const enrichedExtra = pickedExtra.map((row, idx) => {
    const [hanzi, pinyin, pos, meaning, topic, radicalTip, ex1Hz, ex1Py, ex1Mn, ex2Hz, ex2Py, ex2Mn] = row;
    const id = `hsk3-n${String(idx + 1).padStart(3, '0')}`;
    return {
      id,
      hanzi,
      pinyin,
      pos,
      meaning,
      example: ex1Hz,
      examplePinyin: ex1Py,
      exampleMeaning: ex1Mn,
      examples: [
        {
          hanzi: ex1Hz,
          pinyin: ex1Py,
          meaning: ex1Mn,
          segments: segment(ex1Hz),
        },
        {
          hanzi: ex2Hz,
          pinyin: ex2Py,
          meaning: ex2Mn,
          segments: segment(ex2Hz),
        },
      ],
      radicalTip,
      topic,
      source: SRC,
      sourceUrl: URL,
    };
  });

  const combinedVocab = [...enrichedExisting, ...enrichedExtra].map((w) => ({
    ...w,
    topic: classifyBalancedHsk3Topic(w),
  }));

  const extraGrammar54 = RAW_GRAMMAR_EXTRA_54.map((row) => {
    const [
      id, title, pinyin, meaning, pattern, explanation,
      ex1Hz, ex1Py, ex1Mn, ex2Hz, ex2Py, ex2Mn,
      structureDiagram, wrong, right, reason,
      drillPrompt, drillOptions, answerIndex,
    ] = row;
    const drillExplain = `${pattern} — Ví dụ đúng: ${right}`;
    return {
      id,
      title,
      pattern,
      pinyin,
      meaning,
      usage: explanation,
      explanation,
      examples: [
        { hanzi: ex1Hz, pinyin: ex1Py, meaning: ex1Mn, segments: segment(ex1Hz) },
        { hanzi: ex2Hz, pinyin: ex2Py, meaning: ex2Mn, segments: segment(ex2Hz) },
      ],
      example: ex1Hz,
      structureDiagram,
      commonMistake: { wrong, right, reason, explain: reason },
      drill: { prompt: drillPrompt, options: drillOptions, answerIndex, explanation: drillExplain, explain: drillExplain },
      source: SRC,
      sourceUrl: URL,
    };
  });
  const combinedGrammar = [...buildHsk3GrammarList(segment), ...extraGrammar54];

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
    level: 3,
    targetVocab: 2245,
    levelTargetVocab: 973,
    topics: TOPIC_12_LIST.filter((t) => combinedVocab.some((v) => v.topic === t)),
    vocab: combinedVocab,
    grammar: combinedGrammar,
    news,
  };
}

module.exports = { buildHsk3Pack, TOPIC_12_LIST };
