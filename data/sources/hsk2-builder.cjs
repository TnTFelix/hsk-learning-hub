'use strict';

const { HSK_DEFAULT_DATA } = require('../hsk-data.js');
const { buildHsk1Pack } = require('./hsk1-builder.cjs');
const { EX2_MAP } = require('./hsk2-enrich-existing.cjs');
const { RAW_HSK2_PART1 } = require('./hsk2-extra-part1.cjs');
const { RAW_HSK2_PART2 } = require('./hsk2-extra-part2.cjs');
const { RAW_HSK2_PART3 } = require('./hsk2-extra-part3.cjs');
const { RAW_HSK2_PART4 } = require('./hsk2-extra-part4.cjs');
const { buildHsk2GrammarList, SRC, URL } = require('./hsk2-grammar-54.cjs');
const { createSegmenter } = require('./segmenter.cjs');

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

function classifyBalancedHsk2Topic(word) {
  const h = word.hanzi;
  const old = String(word.topic || '').trim();
  const pos = String(word.pos || '');

  if (TOPIC_12_LIST.includes(old)) return old;
  if (old === 'Giải trí & Đời sống' || /(足球|篮球|羽毛球|乒乓球|网球|游泳|跑步|跳舞|运动|爬山|散步|拍照|照相|画画|唱歌|音乐|电影|表演|故事|笑话|游戏|下棋|露营|风筝|气球)/.test(h)) {
    return 'Giải trí & Thể thao';
  }

  // Map raw/legacy topics & special categories into exact 12 balanced topics
  if (old === 'Số lượng & Thời gian' || old === 'Thời gian & Trình tự') {
    return 'Thời gian, Số lượng & Liên từ';
  }
  if (old === 'Trang phục & Đồ dùng' || old === 'Nhà cửa' || old === 'Đời sống') {
    if (/(裤|裙|衣|鞋|帽|袜|围巾|手套|眼镜|包|钱包|手表|块|贵|便宜|买|卖|钱)/.test(h)) {
      return /(裤|裙|衣|鞋|帽|袜|围巾|手套|眼镜|手表|钱包|包)/.test(h) ? 'Mua sắm & Tài chính' : 'Nhà cửa & Đồ dùng';
    }
    if (/(觉得|希望|意思|准备|介绍|欢迎|礼物|生日|快乐|清楚|干净|安静|方便|重要|简单|特别)/.test(h)) {
      return 'Giao tiếp & Ứng xử';
    }
    return 'Nhà cửa & Đồ dùng';
  }
  if (old === 'Tính chất & Màu sắc') {
    if (/(红|黑|白|蓝|绿|黄|灰|粉|咖|色|旧|新|长|高|矮|低|宽|窄|厚|薄|重|轻|软|硬|圆|方|亮|暗|满|空)/.test(h)) {
      return 'Mua sắm & Tài chính';
    }
    return 'Giao tiếp & Ứng xử';
  }
  if (old === 'Truyền thông & Công nghệ') {
    return 'Công việc & Văn phòng';
  }
  if (old === 'Văn hóa & Kiến thức') {
    return 'Học tập & Trường lớp';
  }
  if (old === 'Hoạt động hằng ngày') {
    if (/(运动|跑|踢|打|游|跳|爬|散步|拍照|照相|画|唱|下棋)/.test(h)) return 'Giải trí & Thể thao';
    if (/(吃|喝|早饭|晚饭|西瓜|羊|烤|炒|煮|切|尝)/.test(h)) return 'Ẩm thực & Nấu ăn';
    return 'Nhà cửa & Đồ dùng';
  }
  if (old === 'Gia đình') return 'Gia đình & Xã hội';
  if (old === 'Giao tiếp') return 'Giao tiếp & Ứng xử';
  if (old === 'Thời tiết' || old === 'Thiên nhiên') return 'Thiên nhiên & Thời tiết';
  if (old === 'Du lịch' || old === 'Giao thông' || old === 'Địa điểm') return 'Địa điểm & Di chuyển';
  if (old === 'Sức khỏe' || old === 'Thể thao') {
    return /(运动|跑|踢|打|游|跳|爬)/.test(h) ? 'Giải trí & Thể thao' : 'Cơ thể & Sức khỏe';
  }
  if (old === 'Ẩm thực') return 'Ẩm thực & Nấu ăn';
  if (old === 'Học tập') return 'Học tập & Trường lớp';
  if (old === 'Mua sắm') return 'Mua sắm & Tài chính';
  if (old === 'Thời gian' || old === 'Số đếm & Thời gian' || /Phó từ|Liên từ|Lượng từ|Số từ/.test(pos)) {
    return 'Thời gian, Số lượng & Liên từ';
  }

  return 'Giao tiếp & Ứng xử';
}

function buildHsk2Pack(options = {}) {
  const baseBucket = HSK_DEFAULT_DATA[2];
  const baseVocab = baseBucket.vocab || [];

  // Build forbidden cross-level hanzi set (HSK 1 + HSK 2 existing + HSK 3-6)
  const hsk1Bucket = options.hsk1Bucket || buildHsk1Pack();
  const forbiddenHanzi = new Set([
    ...(hsk1Bucket.vocab || []).map((v) => v.hanzi),
    ...baseVocab.map((v) => v.hanzi),
  ]);
  for (const lvl of [3, 4, 5, 6]) {
    const b = HSK_DEFAULT_DATA[lvl];
    (b?.vocab || []).forEach((v) => forbiddenHanzi.add(v.hanzi));
  }

  const candidatePool = [
    ...RAW_HSK2_PART1,
    ...RAW_HSK2_PART2,
    ...RAW_HSK2_PART3,
    ...RAW_HSK2_PART4,
  ];

  const pickedExtra = [];
  const seenExtra = new Set();
  for (const row of candidatePool) {
    if (!Array.isArray(row) || row.length !== 12 || row[6] === 'x') continue;
    const hanzi = String(row[0] || '').trim();
    if (!hanzi || forbiddenHanzi.has(hanzi) || seenExtra.has(hanzi)) continue;
    seenExtra.add(hanzi);
    pickedExtra.push(row);
    if (pickedExtra.length === 637) break;
  }

  if (baseVocab.length + pickedExtra.length !== 772) {
    throw new Error(`Expected 772 HSK 2 words (+637 new), got ${baseVocab.length + pickedExtra.length}`);
  }

  // Seed segmenter with HSK 1 + HSK 2 multi-char terms for accurate segmentation
  const allTerms = [
    ...(hsk1Bucket.vocab || []).map((v) => v.hanzi),
    ...baseVocab.map((v) => v.hanzi),
    ...pickedExtra.map((r) => r[0]),
  ];
  const segment = createSegmenter(allTerms);

  const enrichedExisting = baseVocab.map((v) => {
    const ex2 = EX2_MAP[v.hanzi];
    if (!ex2) {
      throw new Error(`Missing EX2_MAP for existing HSK 2 word: ${v.hanzi}`);
    }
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
          hanzi: ex2[0],
          pinyin: ex2[1],
          meaning: ex2[2],
          segments: segment(ex2[0]),
        },
      ],
      source: SRC,
      sourceUrl: URL,
    };
  });

  const enrichedExtra = pickedExtra.map((row, idx) => {
    const [hanzi, pinyin, pos, meaning, topic, radicalTip, ex1Hz, ex1Py, ex1Mn, ex2Hz, ex2Py, ex2Mn] = row;
    const id = `hsk2-n${String(idx + 1).padStart(3, '0')}`;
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
    topic: classifyBalancedHsk2Topic(w),
  }));

  const combinedGrammar = buildHsk2GrammarList(segment);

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
    level: 2,
    targetVocab: 1272,
    levelTargetVocab: 772,
    topics: TOPIC_12_LIST.filter((t) => combinedVocab.some((v) => v.topic === t)),
    vocab: combinedVocab,
    grammar: combinedGrammar,
    news,
  };
}

module.exports = { buildHsk2Pack, TOPIC_12_LIST };
