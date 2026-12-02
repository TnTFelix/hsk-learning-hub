'use strict';

const { HSK_DEFAULT_DATA } = require('../hsk-data.js');
const { EX2_MAP } = require('./hsk1-enrich-existing.cjs');
const { RAW_PART1 } = require('./hsk1-extra-part1.cjs');
const { RAW_PART2 } = require('./hsk1-extra-part2.cjs');
const { BASE_GRAMMAR_6, EXTRA_GRAMMAR_42, SRC, URL } = require('./hsk1-grammar-48.cjs');
const { createSegmenter } = require('./segmenter.cjs');

const TOPIC_10_LIST = [
  'Giao tiếp & Chào hỏi',
  'Con người & Gia đình',
  'Số đếm, Ngày & Giờ',
  'Ẩm thực & Đồ uống',
  'Nhà cửa & Đồ dùng',
  'Học tập & Trường lớp',
  'Di chuyển & Địa điểm',
  'Hoạt động hằng ngày',
  'Thiên nhiên & Thời tiết',
  'Tính chất & Từ nối',
];

function classifyBalancedTopic(word) {
  const h = word.hanzi;
  const pos = String(word.pos || '');
  const old = String(word.topic || '');
  const m = String(word.meaning || '').toLowerCase();

  if (old === 'Giao tiếp' || /^(谢谢|不客气|对不起|没关系|再见|请|喂|您|你们|他们|她们|我们|我|你|他|她|您|请问|请进|请坐|慢走|晚安|早|晚上好|下午好|上午好|好久不见|欢迎光临|麻烦|没问题|别客气|不用谢|多谢|干杯|加油|祝|姓|叫|名字|认识|问好|谁|什么|哪|哪儿|哪里|怎么|怎么样|真|很棒|极了)/.test(h)) {
    return 'Giao tiếp & Chào hỏi';
  }
  if (old === 'Gia đình' || /(爸爸|妈妈|哥哥|姐姐|弟弟|妹妹|爷爷|奶奶|爷|奶|哥|弟|姐|妹|儿子|女儿|先生|小姐|男士|女士|男人|女人|男|女|小孩|老人|家人|朋友|同学|工人|农民|病人|医生|人|大家|自己|别人)/.test(h)) {
    return 'Con người & Gia đình';
  }
  if (old === 'Số đếm & Thời gian' || /(一|二|两|三|四|五|六|七|八|九|十|百|零|几|多少|岁|年|月|日|号|点|分钟|刻|半|今天|明天|昨天|现在|早上|上午|中午|下午|晚上|时候|星期|周末|今年|去年|明年|白天|刚|天天|元|块|毛|钱|零钱|一共|几个)/.test(h)) {
    return 'Số đếm, Ngày & Giờ';
  }
  if (old === 'Ẩm thực' || /(吃|喝|饭|菜|茶|水|奶|果|蛋|肉|鱼|包|饺|汤|酒|糖|甜|饿|渴|饱|碗|筷|勺|盘|刀)/.test(h)) {
    return 'Ẩm thực & Đồ uống';
  }
  if (old === 'Học tập' || /(学|书|字|词|句|文|课|考|题|笔|纸|本|校|室|馆|班|级|教|写|读|念|听|黑板|书架|电脑)/.test(h)) {
    return 'Học tập & Trường lớp';
  }
  if (/(车|飞机|机场|火车|地铁|站|路|门|东|西|南|北|前|后|左|右|里|上|下|远|近|中国|北京|国家|老家|农村|医院|商店|超市|银行|公园|公司|电影院|动物园|菜市场|走|去|来|回|住|到|出|进|出发|问路)/.test(h)) {
    return 'Di chuyển & Địa điểm';
  }
  if (/(天|雨|雪|风|云|太阳|月亮|星星|山|河|海|花|草|树|猫|狗|鸟|马|羊|牛|鸡|热|冷|暖|凉|晴)/.test(h)) {
    return 'Thiên nhiên & Thời tiết';
  }
  if (/(家|房|屋|厅|室|床|窗|灯|桌|椅|柜|箱|空调|洗衣机|衣|裤|裙|鞋|帽|伞|包|钥匙|眼镜|电话|电视|手机|照片)/.test(h)) {
    return 'Nhà cửa & Đồ dùng';
  }
  if (/Động từ/.test(pos) || /(洗|刷|拿|放|穿|戴|脱|借|试|关|开|跑|骑|打|找|买|卖|用|给|做|等|站|坐|笑|哭|唱|画|玩|睡觉|起床|见|散步)/.test(h)) {
    return 'Hoạt động hằng ngày';
  }
  if (/Phó từ|Trợ từ|Giới từ|Tính từ|Đại từ/.test(pos) || m.includes('càng') || m.includes('nhất')) {
    return 'Tính chất & Từ nối';
  }
  return 'Hoạt động hằng ngày';
}

function buildHsk1Pack() {
  const baseBucket = HSK_DEFAULT_DATA[1];
  const baseVocab = baseBucket.vocab || [];

  // Prefer all Part 2 verbs/functions first + Part 1 to reach exact +244 new unique words (500 total)
  const existingHanzi = new Set(baseVocab.map((v) => v.hanzi));
  const extraRawPool = [...RAW_PART2, ...RAW_PART1].filter((r) => !existingHanzi.has(r[0]));
  const pickedExtra = [];
  const seenExtra = new Set();
  for (const row of extraRawPool) {
    if (seenExtra.has(row[0])) continue;
    seenExtra.add(row[0]);
    pickedExtra.push(row);
    if (pickedExtra.length === 244) break;
  }

  if (baseVocab.length + pickedExtra.length !== 500) {
    throw new Error(`Expected 500 HSK 1 words, got ${baseVocab.length + pickedExtra.length}`);
  }

  // Collect all terms for accurate compound segmentation
  const allTerms = [
    ...baseVocab.map((v) => v.hanzi),
    ...pickedExtra.map((r) => r[0]),
  ];
  const segment = createSegmenter(allTerms);

  const enrichedExisting = baseVocab.map((v) => {
    const ex2 = EX2_MAP[v.hanzi];
    if (!ex2) {
      throw new Error(`Missing EX2_MAP for existing HSK 1 word: ${v.hanzi}`);
    }
    const examples = [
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
    ];
    return {
      ...v,
      examples,
      source: SRC,
      sourceUrl: URL,
    };
  });

  const enrichedExtra = pickedExtra.map((row, idx) => {
    const [hanzi, pinyin, pos, meaning, topic, radicalTip, ex1Hz, ex1Py, ex1Mn, ex2Hz, ex2Py, ex2Mn] = row;
    const id = `hsk1-n${String(idx + 1).padStart(3, '0')}`;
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
    topic: classifyBalancedTopic(w),
  }));

  const grammarExisting = BASE_GRAMMAR_6.map((g) => ({
    ...g,
    examples: (g.examples || []).map((ex) => ({
      ...ex,
      segments: segment(ex.hanzi),
    })),
    source: SRC,
    sourceUrl: URL,
  }));

  const grammarExtra = EXTRA_GRAMMAR_42.map((row) => {
    const [id, title, pattern, explanation, ex1Hz, ex1Py, ex1Mn, ex2Hz, ex2Py, ex2Mn, structureDiagram, wrong, right, reason, prompt, options, answerIndex] = row;
    return {
      id,
      title,
      pattern,
      explanation,
      examples: [
        { hanzi: ex1Hz, pinyin: ex1Py, meaning: ex1Mn, segments: segment(ex1Hz) },
        { hanzi: ex2Hz, pinyin: ex2Py, meaning: ex2Mn, segments: segment(ex2Hz) },
      ],
      source: SRC,
      sourceUrl: URL,
      example: ex1Hz,
      structureDiagram,
      commonMistake: { wrong, right, reason },
      drill: {
        prompt,
        options,
        answerIndex,
        explanation: `${pattern}. Ví dụ chuẩn: ${ex1Hz}`,
      },
    };
  });

  const combinedGrammar = [...grammarExisting, ...grammarExtra];

  // Segment reading news paragraphs accurately too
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
    level: 1,
    targetVocab: 500,
    topics: TOPIC_10_LIST.filter((t) => combinedVocab.some((v) => v.topic === t)),
    vocab: combinedVocab,
    grammar: combinedGrammar,
    news,
  };
}

module.exports = { buildHsk1Pack };
