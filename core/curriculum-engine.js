/* ==========================================================================
   HSK Learning & Practice Hub — Rule-Based Learning Path & Placement Engine
   Pure zero-build UMD module (Browser globalThis.HSKCurriculum + Node CJS)
   ========================================================================== */

(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.HSKCurriculum = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window, function () {
  'use strict';

  const PLACEMENT_QUESTIONS = [
    // Phần 1: Nghe & Thanh điệu Pinyin (5 câu)
    {
      id: 'pl-pin-1',
      part: 1,
      level: 0,
      skill: 'listening',
      audioText: '妈',
      prompt: '[Phần 1 · Nghe/Pinyin] Nghe âm tiết mẫu và nhận diện thanh điệu của chữ "妈 (mā)":',
      options: [
        'Thanh 1 (mā) — cao, ngang đều',
        'Thanh 2 (má) — đi lên như hỏi',
        'Thanh 3 (mǎ) — trầm, uốn xuống rồi lên',
        'Thanh 4 (mà) — dứt khoát đi xuống',
      ],
      answerIndex: 0,
      explanation: '妈 (mā) mang thanh 1: âm cao, đều và giữ thẳng độ cao.',
    },
    {
      id: 'pl-pin-2',
      part: 1,
      level: 0,
      skill: 'listening',
      audioText: '买，卖',
      prompt: '[Phần 1 · Nghe/Pinyin] Cặp từ "买 (mǎi - mua)" và "卖 (mài - bán)" khác nhau ở đâu?',
      options: [
        'Thanh mẫu đầu khác nhau',
        'Thanh 3 (mǎi) và Thanh 4 (mài)',
        'Vận mẫu sau khác nhau',
        'Đọc hoàn toàn giống nhau',
      ],
      answerIndex: 1,
      explanation: '买 dùng thanh 3 (mǎi), còn 卖 dùng thanh 4 dứt khoát (mài).',
    },
    {
      id: 'pl-pin-3',
      part: 1,
      level: 1,
      skill: 'listening',
      audioText: '请问，现在几点了？',
      prompt: '[Phần 1 · Nghe/Pinyin] Nghe câu "请问，现在几点了？" — Người nói đang hỏi gì?',
      options: [
        'Hỏi bây giờ là mấy giờ',
        'Hỏi giá tiền món ăn',
        'Hỏi đường đi đến thư viện',
        'Hỏi tên của đối phương',
      ],
      answerIndex: 0,
      explanation: '现在几点了 nghĩa là "Bây giờ là mấy giờ rồi?".',
    },
    {
      id: 'pl-pin-4',
      part: 1,
      level: 2,
      skill: 'listening',
      audioText: '明天下雨，我们坐地铁去机场吧。',
      prompt: '[Phần 1 · Nghe/Pinyin] Nghe câu trên và chọn thông tin chính xác:',
      options: [
        'Hôm nay trời nắng, họ đi bộ đến trường.',
        'Ngày mai trời mưa, họ dự định đi tàu điện ngầm ra sân bay.',
        'Ngày mai họ lái xe đạp đi siêu thị.',
        'Sân bay đóng cửa vì gió lớn.',
      ],
      answerIndex: 1,
      explanation: '明天下雨 (ngày mai trời mưa), 坐地铁去机场 (đi tàu điện ngầm ra sân bay).',
    },
    {
      id: 'pl-hsk1-1',
      part: 1,
      level: 1,
      skill: 'listening',
      audioText: '你好，我是越南学生，我喜欢喝茶。',
      prompt: '[Phần 1 · Nghe/Pinyin] Nghe đoạn audio và chọn thông tin đúng:',
      options: [
        'Người nói là học sinh Việt Nam và thích uống trà.',
        'Người nói là giáo viên Trung Quốc và thích uống cà phê.',
        'Người nói đang đi ăn cơm ở nhà hàng.',
        'Người nói không biết nói tiếng Trung.',
      ],
      answerIndex: 0,
      explanation: '我是越南学生 (Tôi là học sinh Việt Nam), 我喜欢喝茶 (Tôi thích uống trà).',
    },
    // Phần 2: Từ vựng, Ngữ pháp & Đọc hiểu HSK 1–6 (12 câu)
    {
      id: 'pl-hsk1-2',
      part: 2,
      level: 1,
      skill: 'vocab',
      prompt: '[Phần 2 · Đọc/Ngữ pháp] Từ nào có nghĩa là "cảm ơn"?',
      options: ['对不起 (duìbuqǐ)', '谢谢 (xièxie)', '再见 (zàijiàn)', '没关系 (méi guānxi)'],
      answerIndex: 1,
      explanation: '谢谢 (xièxie) nghĩa là cảm ơn; 对不起 là xin lỗi.',
    },
    {
      id: 'pl-hsk1-3',
      part: 2,
      level: 1,
      skill: 'grammar',
      prompt: '[Phần 2 · Đọc/Ngữ pháp] Điền lượng từ đúng: "我买了三（  ）汉语书。"',
      options: ['个', '本', '件', '杯'],
      answerIndex: 1,
      explanation: 'Sách vở dùng lượng từ 本 (běn).',
    },
    // HSK 2
    {
      id: 'pl-hsk2-1',
      part: 2,
      level: 2,
      skill: 'grammar',
      prompt: '[Phần 2 · Đọc/Ngữ pháp] Chọn câu đúng ngữ pháp với cấu trúc so sánh "比":',
      options: [
        '今天比昨天很冷。',
        '今天比昨天冷一点儿。',
        '今天冷比昨天。',
        '今天很冷比昨天。',
      ],
      answerIndex: 1,
      explanation: 'Trong câu chữ 比, không dùng 很 trực tiếp trước tính từ; có thể thêm 一点儿 ở cuối.',
    },
    {
      id: 'pl-hsk2-2',
      part: 2,
      level: 2,
      skill: 'reading',
      prompt: '[Phần 2 · Đọc/Ngữ pháp] Đọc câu: "因为下雨，所以我们坐出租车去火车站。" — Họ đến ga tàu bằng gì?',
      options: ['Đi bộ', 'Xe buýt', 'Taxi', 'Tàu điện ngầm'],
      answerIndex: 2,
      explanation: '坐出租车 (ngồi xe taxi) 去火车站 (đến ga tàu hỏa).',
    },
    // HSK 3
    {
      id: 'pl-hsk3-1',
      part: 2,
      level: 3,
      skill: 'grammar',
      prompt: '[Phần 2 · Đọc/Ngữ pháp] Điền từ thích hợp: "他已经把作业做（  ）了。"',
      options: ['完 (wán)', '着 (zhe)', '过 (guò)', '给 (gěi)'],
      answerIndex: 0,
      explanation: 'Câu chữ 把 đi với bổ ngữ kết quả 做完 (làm xong) + 了.',
    },
    {
      id: 'pl-hsk3-2',
      part: 2,
      level: 3,
      skill: 'vocab',
      prompt: '[Phần 2 · Đọc/Ngữ pháp] Từ "虽然...但是..." biểu thị quan hệ gì?',
      options: ['Điều kiện', 'Nhượng bộ - tương phản (Tuy... nhưng...)', 'Nguyên nhân - kết quả', 'Liệt kê'],
      answerIndex: 1,
      explanation: '虽然...但是... diễn đạt nghĩa "Tuy rằng... nhưng...".',
    },
    // HSK 4
    {
      id: 'pl-hsk4-1',
      part: 2,
      level: 4,
      skill: 'grammar',
      prompt: '[Phần 2 · Đọc/Ngữ pháp] Chọn cách dùng đúng giữa "刚才" và "刚":',
      options: [
        '他刚离开一会儿，你明天再来吧。',
        '我刚才到北京，对这里还不熟悉。',
        '刚才那个问题，我已经想清楚了。',
        '他刚才很胖，现在变瘦了。',
      ],
      answerIndex: 2,
      explanation: '刚才 là danh từ chỉ thời gian, có thể làm định ngữ (刚才那个问题). 刚 là phó từ.',
    },
    {
      id: 'pl-hsk4-2',
      part: 2,
      level: 4,
      skill: 'reading',
      prompt: '[Phần 2 · Đọc/Ngữ pháp] Đọc câu: "无论遇到什么困难，他从不轻易放弃自己的理想。" — Ý chính là gì?',
      options: [
        'Anh ấy dễ nản lòng khi gặp khó khăn.',
        'Dù gặp khó khăn gì anh ấy cũng không dễ dàng bỏ cuộc.',
        'Anh ấy đã thay đổi lý tưởng của mình.',
        'Khó khăn khiến anh ấy thành công ngay lập tức.',
      ],
      answerIndex: 1,
      explanation: '无论...都/从不... biểu thị bất kể điều kiện nào cũng kiên định không từ bỏ.',
    },
    // HSK 5
    {
      id: 'pl-hsk5-1',
      part: 2,
      level: 5,
      skill: 'vocab',
      prompt: '[Phần 2 · Đọc/Ngữ pháp] Chọn nghĩa đúng của từ "效率 (xiàolǜ)":',
      options: ['Hiệu ứng', 'Hiệu suất / hiệu quả công việc', 'Khả năng chịu đựng', 'Phương án dự phòng'],
      answerIndex: 1,
      explanation: '效率 (xiàolǜ) chỉ tỷ lệ kết quả đạt được trên công sức/thời gian bỏ ra (hiệu suất).',
    },
    {
      id: 'pl-hsk5-2',
      part: 2,
      level: 5,
      skill: 'grammar',
      prompt: '[Phần 2 · Đọc/Ngữ pháp] Chọn từ nối phù hợp: "（  ）做好充分准备，才能在面试中脱颖而出。"',
      options: ['只有', '只要', '尽管', '除非'],
      answerIndex: 0,
      explanation: 'Cấu trúc điều kiện duy nhất: 只有..., 才... (Chỉ khi... mới...).',
    },
    // HSK 6
    {
      id: 'pl-hsk6-1',
      part: 2,
      level: 6,
      skill: 'vocab',
      prompt: '[Phần 2 · Đọc/Ngữ pháp] Thành ngữ "未雨绸缪 (wèi yǔ chóumóu)" dùng để khuyên điều gì?',
      options: [
        'Nước đến chân mới nhảy',
        'Lo xa và chuẩn bị phòng bị trước khi sự việc xảy ra',
        'Làm một việc được hai lợi ích',
        'Bỏ dở giữa chừng',
      ],
      answerIndex: 1,
      explanation: '未雨绸缪: Chưa mưa đã lo sửa sang nhà cửa — chuẩn bị kỹ lưỡng từ trước.',
    },
    {
      id: 'pl-hsk6-2',
      part: 2,
      level: 6,
      skill: 'reading',
      prompt: '[Phần 2 · Đọc/Ngữ pháp] Đọc câu: "技术迭代与用户需求从来都是相辅相成的。" — Mối quan hệ được nhắc đến là gì?',
      options: [
        'Đối lập và loại trừ nhau',
        'Bổ trợ và thúc đẩy lẫn nhau phát triển',
        'Không liên quan đến nhau',
        'Thay thế hoàn toàn cho nhau',
      ],
      answerIndex: 1,
      explanation: '相辅相成 nghĩa là nương tựa, bổ trợ và hoàn thiện lẫn nhau.',
    },
  ];

  function getPlacementQuestions() {
    return PLACEMENT_QUESTIONS.map((q) => ({
      ...q,
      options: [...q.options],
    }));
  }

  function evaluatePlacementAttempt(answers) {
    const answerMap = answers && typeof answers === 'object' ? answers : {};
    const perLevel = {
      0: { correct: 0, total: 0 },
      1: { correct: 0, total: 0 },
      2: { correct: 0, total: 0 },
      3: { correct: 0, total: 0 },
      4: { correct: 0, total: 0 },
      5: { correct: 0, total: 0 },
      6: { correct: 0, total: 0 },
    };
    const perSkill = {
      listening: { correct: 0, total: 0 },
      vocab: { correct: 0, total: 0 },
      grammar: { correct: 0, total: 0 },
      reading: { correct: 0, total: 0 },
    };

    let score = 0;
    let listeningScore = 0;
    let listeningTotal = 0;
    let readingScore = 0;
    let readingTotal = 0;
    const details = PLACEMENT_QUESTIONS.map((q) => {
      const rawPick = Array.isArray(answers)
        ? answers[PLACEMENT_QUESTIONS.indexOf(q)]
        : answerMap[q.id];
      const picked = rawPick === null || rawPick === undefined || rawPick === '' ? -1 : Number(rawPick);
      const isCorrect = picked === q.answerIndex;
      if (isCorrect) score += 1;
      if (q.part === 1) {
        listeningTotal += 1;
        if (isCorrect) listeningScore += 1;
      } else {
        readingTotal += 1;
        if (isCorrect) readingScore += 1;
      }

      if (perLevel[q.level]) {
        perLevel[q.level].total += 1;
        if (isCorrect) perLevel[q.level].correct += 1;
      }

      if (perSkill[q.skill]) {
        perSkill[q.skill].total += 1;
        if (isCorrect) perSkill[q.skill].correct += 1;
      }

      return {
        id: q.id,
        part: q.part || (q.skill === 'listening' ? 1 : 2),
        level: q.level,
        skill: q.skill,
        picked,
        answerIndex: q.answerIndex,
        isCorrect,
        explanation: q.explanation,
      };
    });

    // Rule-based placement recommendation (0..6): Part 1 + Part 2 threshold
    let recommendedLevel = 1;
    const p0 = perLevel[0];
    if (score === 0 || (p0 && p0.correct === 0 && score <= 3)) {
      recommendedLevel = 0;
    } else {
      for (let lvl = 1; lvl <= 6; lvl += 1) {
        const bucket = perLevel[lvl];
        if (!bucket || !bucket.total) break;
        const ratio = bucket.correct / bucket.total;
        if (lvl === 1) {
          if (ratio >= 0.66) recommendedLevel = 2;
          else {
            recommendedLevel = 1;
            break;
          }
        } else if (ratio >= 0.5) {
          recommendedLevel = Math.min(6, ratio >= 1 && lvl < 6 ? lvl + 1 : lvl);
        } else {
          break;
        }
      }
      if (score <= 3 && recommendedLevel > 1) recommendedLevel = 1;
    }

    const weakestSkill = Object.entries(perSkill)
      .sort((a, b) => a[1].correct / (a[1].total || 1) - b[1].correct / (b[1].total || 1))[0][0];

    return {
      score,
      total: PLACEMENT_QUESTIONS.length,
      listeningScore,
      listeningTotal,
      readingScore,
      readingTotal,
      recommendedLevel,
      perLevel,
      perSkill,
      weakestSkill,
      details,
    };
  }

  // --------------------------------------------------------------------------
  // Pinyin normalization, hint & Speaking evaluation helpers
  // --------------------------------------------------------------------------
  const PINYIN_CHAR_MAP = {
    ā: { base: 'a', tone: '1' },
    á: { base: 'a', tone: '2' },
    ǎ: { base: 'a', tone: '3' },
    à: { base: 'a', tone: '4' },
    ē: { base: 'e', tone: '1' },
    é: { base: 'e', tone: '2' },
    ě: { base: 'e', tone: '3' },
    è: { base: 'e', tone: '4' },
    ī: { base: 'i', tone: '1' },
    í: { base: 'i', tone: '2' },
    ǐ: { base: 'i', tone: '3' },
    ì: { base: 'i', tone: '4' },
    ō: { base: 'o', tone: '1' },
    ó: { base: 'o', tone: '2' },
    ǒ: { base: 'o', tone: '3' },
    ò: { base: 'o', tone: '4' },
    ū: { base: 'u', tone: '1' },
    ú: { base: 'u', tone: '2' },
    ǔ: { base: 'u', tone: '3' },
    ù: { base: 'u', tone: '4' },
    ǖ: { base: 'v', tone: '1' },
    ǘ: { base: 'v', tone: '2' },
    ǚ: { base: 'v', tone: '3' },
    ǜ: { base: 'v', tone: '4' },
    ü: { base: 'v', tone: '' },
  };

  const PINYIN_VOWEL_CHARS = 'aāáǎàeēéěèoōóǒòuūúǔùüǖǘǚǜiīíǐìv';
  const PINYIN_SYLLABLE_RE = new RegExp(
    `(?:zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])?[${PINYIN_VOWEL_CHARS}]+(?:(?:ng|n)(?![${PINYIN_VOWEL_CHARS}]))?(?:[0-5]?r(?![${PINYIN_VOWEL_CHARS}]))?[0-5]?`,
    'gi'
  );

  function hashStr(str) {
    let h = 2166136261;
    const s = String(str || '');
    for (let i = 0; i < s.length; i += 1) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    h ^= h >>> 16;
    h = Math.imul(h, 0x85ebca6b);
    h ^= h >>> 13;
    h = Math.imul(h, 0xc2b2ae35);
    h ^= h >>> 16;
    return h >>> 0;
  }

  function splitPinyinSyllables(raw) {
    let clean = String(raw || '')
      .replace(/\([^)]*\)|（[^）]*）/g, ' ')
      .replace(/[。！？.!?，,；;：:“”"'（）()·—\s'’\-]+/g, ' ')
      .trim();
    if (typeof clean.normalize === 'function') {
      clean = clean.normalize('NFC');
    }
    if (!clean) return [];
    const chunks = clean.split(/\s+/).filter(Boolean);
    const out = [];
    for (const chunk of chunks) {
      const matches = chunk.match(PINYIN_SYLLABLE_RE);
      if (matches && matches.length) {
        out.push(...matches);
      } else {
        out.push(chunk);
      }
    }
    return out;
  }

  function normalizePinyin(raw, opts = {}) {
    const keepTones = Boolean(opts && opts.keepTones);
    const syllables = splitPinyinSyllables(raw);
    if (!syllables.length) return '';

    const normalizedTokens = syllables.map((syl) => {
      const lower = syl.toLowerCase();
      let base = '';
      let tone = '';
      for (let i = 0; i < lower.length; i += 1) {
        const ch = lower[i];
        if (PINYIN_CHAR_MAP[ch]) {
          base += PINYIN_CHAR_MAP[ch].base;
          if (!tone && PINYIN_CHAR_MAP[ch].tone) tone = PINYIN_CHAR_MAP[ch].tone;
        } else if (ch === 'v') {
          base += 'v';
        } else if (ch >= 'a' && ch <= 'z') {
          base += ch;
        } else if (ch >= '1' && ch <= '4') {
          if (!tone) tone = ch;
        } else if (ch === '0' || ch === '5') {
          if (!tone) tone = '5';
        }
      }
      base = base.replace(/^([jqxy])v/, '$1u');
      if (!base) return '';
      return keepTones ? `${base}${tone || '5'}` : base;
    }).filter(Boolean);

    if (!normalizedTokens.length) return '';
    return keepTones ? normalizedTokens.join(' ') : normalizedTokens.join('');
  }

  function isPinyinMatch(userInput, expectedPinyin, opts = {}) {
    const rawIn = String(userInput || '').trim();
    const rawExp = String(expectedPinyin || '').trim();
    if (!rawIn || !rawExp) return false;
    const strictTone = Boolean(opts && opts.strictTone);

    const variants = rawExp
      .split(/[\/;,|]/)
      .map((s) => s.trim())
      .filter(Boolean);
    if (!variants.length) return false;

    const normUser = normalizePinyin(rawIn, { keepTones: strictTone });
    if (!normUser || normUser === '|') return false;

    return variants.some((variant) => {
      const normExp = normalizePinyin(variant, { keepTones: strictTone });
      return Boolean(normExp) && normUser === normExp;
    });
  }

  function buildPinyinHint(expectedPinyin) {
    const firstVariant = String(expectedPinyin || '')
      .split(/[\/;,|]/)[0]
      .replace(/\([^)]*\)|（[^）]*）/g, ' ')
      .trim();
    if (!firstVariant) return '';
    const parts = firstVariant.split(/[\s'’\-]+/).filter(Boolean);
    return parts
      .map((part) => {
        const clean = part.replace(/[.,!?。，！？·]/g, '');
        if (!clean) return '';
        if (clean.length <= 2) return `${clean[0]}_`;
        const showLen = clean.length >= 5 ? 2 : 1;
        return `${clean.slice(0, showLen)}${'_'.repeat(Math.max(1, clean.length - showLen))}`;
      })
      .filter(Boolean)
      .join(' · ');
  }

  function splitPinyinToCharPinyins(targetHanzi, targetPinyin) {
    const targetChars = String(targetHanzi || '').match(/[\u4e00-\u9fff]/g) || [];
    if (!targetChars.length) return [];
    const syllables = splitPinyinSyllables(targetPinyin);
    if (!syllables.length) return targetChars.map(() => '');
    if (syllables.length === targetChars.length) return syllables;

    // Erhua alignment (e.g. 哪儿 nǎr, 一点儿 yìdiǎnr, 好玩儿 hǎowánr, 我去哪儿玩儿 Wǒ qù nǎr wánr)
    if (syllables.length < targetChars.length) {
      const expanded = [];
      let sIdx = 0;
      let cIdx = 0;
      while (cIdx < targetChars.length && sIdx < syllables.length) {
        const curSyl = syllables[sIdx];
        const remainingSyl = syllables.length - sIdx;
        const remainingChar = targetChars.length - cIdx;
        if (
          remainingSyl < remainingChar &&
          cIdx + 1 < targetChars.length &&
          targetChars[cIdx + 1] === '儿' &&
          /r$/i.test(curSyl) &&
          !/^[eēéěè]r[0-5]?$/i.test(curSyl)
        ) {
          expanded.push(curSyl.slice(0, -1), 'r');
          cIdx += 2;
          sIdx += 1;
        } else {
          expanded.push(curSyl);
          cIdx += 1;
          sIdx += 1;
        }
      }
      if (expanded.length === targetChars.length) {
        return expanded;
      }
    }
    return targetChars.map(() => '');
  }

  function evaluateSpeakingSimilarity(transcript, targetHanzi, targetPinyin = '') {
    const extractHanzi = (txt) => (String(txt || '').match(/[\u4e00-\u9fff]/g) || []);
    const targetChars = extractHanzi(targetHanzi);
    const spokenChars = extractHanzi(transcript);

    if (!targetChars.length) {
      const a = String(transcript || '').trim().toLowerCase();
      const b = String(targetHanzi || '').trim().toLowerCase();
      const exact = Boolean(a && b && a === b);
      return {
        scorePct: exact ? 100 : 0,
        passed: exact,
        matchedChars: exact ? b.length : 0,
        totalChars: b.length,
        charBreakdown: [],
        weakChars: [],
        feedbackSummary: exact ? 'Phát âm chuẩn xác!' : 'Chưa khớp mẫu câu.',
      };
    }

    const m = spokenChars.length;
    const n = targetChars.length;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 1; i <= m; i += 1) {
      for (let j = 1; j <= n; j += 1) {
        if (spokenChars[i - 1] === targetChars[j - 1]) {
          dp[i][j] = dp[i - 1][j - 1] + 1;
        } else {
          dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
        }
      }
    }

    // Backtrack để tìm chính xác vị trí các chữ Hán đã phát âm khớp
    const matchedIndices = new Set();
    let i = m;
    let j = n;
    while (i > 0 && j > 0) {
      if (spokenChars[i - 1] === targetChars[j - 1]) {
        matchedIndices.add(j - 1);
        i -= 1;
        j -= 1;
      } else if (dp[i - 1][j] >= dp[i][j - 1]) {
        i -= 1;
      } else {
        j -= 1;
      }
    }

    const charPinyins = splitPinyinToCharPinyins(targetHanzi, targetPinyin);
    const charBreakdown = targetChars.map((ch, idx) => ({
      char: ch,
      pinyin: charPinyins[idx] || '',
      ok: matchedIndices.has(idx),
    }));
    const weakChars = charBreakdown.filter((item) => !item.ok);

    const matchedChars = dp[m][n];
    const scorePct = Math.round((matchedChars / n) * 100);
    const feedbackSummary =
      weakChars.length === 0
        ? 'Phát âm rất rõ! Hệ thống nhận diện khớp toàn bộ câu.'
        : `Cần luyện phát âm rõ hơn ${weakChars.length} chữ: ${weakChars
            .map((w) => (w.pinyin ? `${w.char} (${w.pinyin})` : w.char))
            .join(', ')}.`;

    return {
      scorePct,
      passed: scorePct >= 60,
      matchedChars,
      totalChars: n,
      charBreakdown,
      weakChars,
      feedbackSummary,
    };
  }

  function parseGrammarSegmentsToGroups(branchStr) {
    // Preserve structural placeholder boundaries (e.g. V着V着 -> 着 + 着, A的B -> 的) instead of gluing Hanzi across placeholders
    const normalizedPlaceholders = String(branchStr || '').replace(/(?<=[\u4e00-\u9fff])[A-Za-z]+(?=[\u4e00-\u9fff])/g, '+');
    const segments = normalizedPlaceholders
      .split(/[+＋,，、……~～→]+|\.{2,}|->/)
      .filter(Boolean);
    const groups = [];
    segments.forEach((seg) => {
      if (!/[\u4e00-\u9fff]/.test(seg)) return;
      const alts = seg
        .split(/[\/|]/)
        .map((part) => (part.match(/[\u4e00-\u9fff]+/g) || []).join(''))
        .filter(Boolean);
      if (alts.length) {
        groups.push(Array.from(new Set(alts)));
      }
    });
    return groups;
  }

  function extractGrammarMarkers(grammarItem) {
    const rawPattern = String(grammarItem?.pattern || '');
    const strippedPattern = rawPattern
      .replace(/\([^)]*\)|（[^）]*）|\[[^\]]*\]|【[^】]*】/g, ' ')
      .trim();

    // Split major alternative variants separated by middle dot or semicolon
    const majorParts = strippedPattern
      .split(/[·;；]+/)
      .map((s) => s.trim())
      .filter(Boolean);

    const rawBranches = [];
    let baseLeadGroups = null;

    majorParts.forEach((part) => {
      // Remove colon-introduced example lists so e.g. "AABB: 干干净净, 认认真真" doesn't require literal "认认真真"
      const partNoExamples = part.split(/[:：]/)[0].trim();
      const slashParts = partNoExamples.split(/\s+\/\s+/).map((s) => s.trim()).filter(Boolean);
      const subParts =
        slashParts.length >= 2 && slashParts.some((sp) => /[+＋,]/.test(sp))
          ? slashParts
          : partNoExamples.includes('/') && partNoExamples.split('/').filter((s) => /[+＋]/.test(s)).length >= 2
            ? partNoExamples.split('/').map((s) => s.trim()).filter(Boolean)
            : [partNoExamples];

      subParts.forEach((sub) => {
        const startsWithPlus = /^[+＋]/.test(sub);
        let groups = parseGrammarSegmentsToGroups(sub);
        if (startsWithPlus && baseLeadGroups && baseLeadGroups.length) {
          groups = [...baseLeadGroups.map((g) => [...g]), ...groups];
        } else if (!baseLeadGroups && groups.length >= 1) {
          baseLeadGroups = groups.slice(0, Math.max(1, groups.length - 1));
        }
        rawBranches.push(groups);
      });
    });

    const hasRedupPattern = /\b(AABB|AA|ABAB|A-A|V-V)\b/i.test(rawPattern);
    const hasEmptyStructuralBranch = rawBranches.some((b) => b.length === 0) && /([A-Z]|Vế 4 chữ|V\s*\+)/.test(strippedPattern);

    const nonEmptyBranches = rawBranches.filter((b) => b.length > 0);
    if (hasRedupPattern || hasEmptyStructuralBranch) {
      nonEmptyBranches.push([]);
    } else if (!nonEmptyBranches.length && grammarItem?.title) {
      const titleStripped = String(grammarItem.title).replace(/\([^)]*\)|（[^）]*）/g, ' ');
      const titleHanzi = titleStripped.match(/[\u4e00-\u9fff]+/g) || [];
      if (titleHanzi.length) {
        nonEmptyBranches.push([[titleHanzi[0]]]);
      }
    }

    const finalBranches = nonEmptyBranches.length ? nonEmptyBranches : [[]];
    const primary = finalBranches[0];

    return {
      branches: finalBranches,
      requiredGroups: primary,
      ordered: primary.length >= 2,
    };
  }

  function evaluateBranchMarkers(raw, requiredGroups, patternText) {
    const matchedMarkers = [];
    const missingMarkers = [];
    const orderIssues = [];
    let searchFrom = 0;

    requiredGroups.forEach((group) => {
      let foundAt = -1;
      let foundMarker = '';
      for (const marker of group) {
        const idx = raw.indexOf(marker, searchFrom);
        if (idx !== -1 && (foundAt === -1 || idx < foundAt)) {
          foundAt = idx;
          foundMarker = marker;
        }
      }

      if (foundAt !== -1) {
        matchedMarkers.push(foundMarker);
        searchFrom = foundAt + foundMarker.length;
      } else {
        const outOfOrderMarker = group.find((m) => raw.indexOf(m) !== -1);
        if (outOfOrderMarker && requiredGroups.length >= 2) {
          matchedMarkers.push(outOfOrderMarker);
          orderIssues.push(
            `Thứ tự cấu trúc bị đảo: phần "${group.join(' / ')}" cần xuất hiện sau các vế đứng trước trong mẫu "${patternText}".`
          );
        } else {
          missingMarkers.push(group.join(' / '));
        }
      }
    });

    // Long multi-step chain tolerance (e.g. 先...再...然后...最后): >=3 consecutive matched markers passes
    let effectiveMissing = missingMarkers;
    if (requiredGroups.length >= 4 && orderIssues.length === 0 && matchedMarkers.length >= 3) {
      effectiveMissing = [];
    }

    return {
      matchedMarkers,
      missingMarkers: effectiveMissing,
      orderIssues,
      score: effectiveMissing.length * 10 + orderIssues.length * 6 - matchedMarkers.length,
    };
  }

  function evaluateGrammarSentence(userSentence, grammarItem) {
    const raw = String(userSentence || '').trim();
    const g = grammarItem || {};
    const hanziChars = raw.match(/[\u4e00-\u9fff]/g) || [];
    const issues = [];
    const tips = [];

    if (!raw || !hanziChars.length) {
      issues.push('Hãy nhập một câu tiếng Trung bằng chữ Hán (ví dụ có chủ ngữ + vị ngữ theo đúng mẫu cấu trúc).');
      return {
        passed: false,
        issues,
        tips,
        matchedMarkers: [],
        missingMarkers: [],
        isExactCopy: false,
        pattern: g.pattern || '',
        sampleExample: g.example || '',
      };
    }

    if (hanziChars.length < 3) {
      issues.push('Câu của bạn còn quá ngắn (cần tối thiểu 3 chữ Hán để tạo thành câu hoàn chỉnh).');
    }

    const { branches } = extractGrammarMarkers(g);
    const patternLabel = g.pattern || g.title || '';
    let bestEval = evaluateBranchMarkers(raw, branches[0] || [], patternLabel);
    for (let bIdx = 1; bIdx < branches.length; bIdx += 1) {
      const candidate = evaluateBranchMarkers(raw, branches[bIdx], patternLabel);
      if (candidate.score < bestEval.score) {
        bestEval = candidate;
      }
    }

    const matchedMarkers = bestEval.matchedMarkers;
    const missingMarkers = bestEval.missingMarkers;
    const orderViolated = bestEval.orderIssues.length > 0;
    issues.push(...bestEval.orderIssues);

    if (missingMarkers.length) {
      issues.push(
        `Câu của bạn đang thiếu từ khóa cấu trúc bắt buộc: "${missingMarkers.join('", "')}" (theo công thức: ${patternLabel}).`
      );
    }

    // Meaningful content validation: block bare markers ("因为所以", "我把"), gibberish repetition ("是是是是"), or filler numbers ("我是一二")
    let remainderStr = hanziChars.join('');
    for (const mk of matchedMarkers) {
      remainderStr = remainderStr.replace(mk, '');
    }
    const contentChars = remainderStr.match(/[\u4e00-\u9fff]/g) || [];
    if (hanziChars.length >= 3 && contentChars.length < 2) {
      issues.push('Câu mới chỉ chứa từ khóa công thức, hãy thêm chủ ngữ, động từ hoặc tân ngữ có nghĩa cụ thể.');
    }

    const uniqueHanziCount = new Set(hanziChars).size;
    const isReduplication = /[\u4e00-\u9fff]{1}\1/.test(hanziChars.join('')) && /\b(AABB|AA|ABAB)\b/i.test(g.pattern || '');
    if (
      hanziChars.length >= 3 &&
      !isReduplication &&
      (uniqueHanziCount < 3 || /([\u4e00-\u9fff])\1{2,}/.test(hanziChars.join('')))
    ) {
      issues.push('Câu có ký tự lặp lại vô nghĩa, hãy đặt một câu giao tiếp hoàn chỉnh.');
    }

    const patternText = `${g.pattern || ''} ${g.title || ''}`;
    const isNumberOrMeasureGrammar =
      /[几多少点分年日月号块元岁次遍第两百千万个口本只条张把件位]/u.test(patternText) ||
      /(số|lượng từ|giờ|ngày|tháng|năm|tiền|tuổi)/i.test(patternText);
    const bareNumberOrPronounFiller =
      /^[我你他她它这那谁一二三四五六七八九十零两百千万亿]+$/u;
    const pureNumberChars = /^[一二三四五六七八九十零两百千万亿]+$/u;
    if (
      contentChars.length >= 2 &&
      !isNumberOrMeasureGrammar &&
      (pureNumberChars.test(contentChars.join('')) ||
        (bareNumberOrPronounFiller.test(contentChars.join('')) &&
          /[一二三四五六七八九十零]{2,}/.test(contentChars.join(''))))
    ) {
      issues.push(
        "Câu chưa có nội dung có nghĩa (tránh điền số đếm hoặc đại từ ghép vô nghĩa như '一二'). Hãy dùng từ vựng thật (danh từ/động từ/tính từ)."
      );
    }

    const rawWithoutNotes = raw.replace(/\([^)]*\)|（[^）]*）/g, ' ');
    const asciiWords = rawWithoutNotes.match(/[a-zA-Z]{2,}/g) || [];
    if (asciiWords.length >= 2) {
      issues.push('Hãy viết trọn vẹn bằng chữ Hán, không xen nhiều từ tiếng Latin/Việt vào câu.');
    }

    // Kiểm tra các lỗi ngữ pháp HSK kinh điển để giải thích rõ lý do sai
    if (/不有/.test(raw)) {
      issues.push('Sai cách phủ định động từ 有: không dùng 不有 mà phải dùng 没有 (méiyǒu).');
    }

    if (patternText.includes('比') && /比[^，。！？]*?(很|非常|真|太)/.test(raw)) {
      issues.push('Lỗi câu so sánh chữ 比: không đặt phó từ mức độ 很 / 非常 / 真 / 太 trực tiếp trước tính từ. Hãy bỏ 很 hoặc thêm 一点儿 / 得多 ở cuối câu.');
    }

    if (patternText.includes('吗') && raw.includes('吗')) {
      const maClauses = rawWithoutNotes.split(/[。！？?!]+/).filter((c) => c.includes('吗'));
      maClauses.forEach((clause) => {
        if (/(什么|谁|哪|几|多少|怎么|为什么)/.test(clause) && !/不是.+吗/.test(clause)) {
          issues.push('Lỗi câu nghi vấn: câu đã có đại từ để hỏi (什么/谁/哪/几/怎么...) thì không dùng thêm trợ từ 吗 ở cuối câu.');
        }
        const noPunctClause = clause.replace(/[？?。！!.，,\s]+$/g, '').trim();
        if (noPunctClause && !noPunctClause.endsWith('吗')) {
          issues.push('Vị trí sai: trợ từ nghi vấn 吗 phải đứng ở cuối câu.');
        }
      });
    }

    if (patternText.includes('把') && raw.includes('把')) {
      const afterBa = (raw.split('把').slice(1).join('把').match(/[\u4e00-\u9fff]/g) || []);
      if (afterBa.length < 2) {
        issues.push('Thiếu thành phần sau 把: cấu trúc chữ 把 đòi hỏi "把 + Tân ngữ xác định + Động từ + Thành phần bổ sung (了 / bổ ngữ)".');
      }
    }

    if (patternText.includes('被') && raw.includes('被')) {
      const afterBei = (raw.split('被').slice(1).join('被').match(/[\u4e00-\u9fff]/g) || []);
      if (afterBei.length < 1) {
        issues.push('Thiếu thành phần sau 被: sau 被 cần có động từ bị động và kết quả.');
      }
    }

    if (patternText.includes('在') && raw.includes('在')) {
      const noPunct = rawWithoutNotes.replace(/[？?。！!.\s]+$/g, '');
      if (noPunct.endsWith('在') && !/(无处不在|存在|现在|自在|不在乎|无所不在)$/.test(noPunct)) {
        issues.push('Câu chưa hoàn chỉnh: sau 在 cần có danh từ chỉ địa điểm hoặc động từ đang diễn ra.');
      }
    }

    if (patternText.includes('的') && raw.startsWith('的')) {
      issues.push('Vị trí sai: trợ từ 的 phải đứng sau định ngữ (Định ngữ + 的 + Trung tâm ngữ), không đứng đầu câu.');
    }

    const cleanUser = raw.replace(/[。！？.!?，,\s]+/g, '');
    const cleanSample = String(g.example || '').replace(/[。！？.!?，,\s]+/g, '');
    const isExactCopy = Boolean(cleanSample && cleanUser === cleanSample);

    const passed = issues.length === 0 && !orderViolated;
    if (passed) {
      if (isExactCopy) {
        tips.push('Câu đúng cấu trúc! Gợi ý: bạn hãy thử thay đổi chủ ngữ hoặc tân ngữ khác với câu mẫu để nhớ sâu hơn.');
      } else {
        tips.push('Rất tốt! Câu của bạn dùng đúng cấu trúc và thứ tự thành phần ngữ pháp.');
      }
    } else if (g.example) {
      tips.push(`Tham khảo câu mẫu chuẩn: ${g.example}${g.examplePinyin ? ` (${g.examplePinyin})` : ''}`);
    }

    return {
      passed,
      issues,
      tips,
      matchedMarkers,
      missingMarkers,
      isExactCopy,
      pattern: g.pattern || '',
      sampleExample: g.example || '',
    };
  }

  function pickDistractors(pool, excludeFn, extractFn, count = 3, seed = 0) {
    const valid = [];
    const seen = new Set();
    const arr = Array.isArray(pool) ? pool : [];
    const len = arr.length;
    if (len) {
      const start = Math.abs(Number(seed) || 0) % len;
      for (let step = 0; step < len; step += 1) {
        const item = arr[(start + step * 3) % len];
        if (!item || excludeFn(item)) continue;
        const val = String(extractFn(item) || '').trim();
        if (!val || seen.has(val)) continue;
        seen.add(val);
        valid.push(val);
        if (valid.length >= count) break;
      }
    }
    let idx = 1;
    while (valid.length < count) {
      valid.push(`Lựa chọn khác #${idx}`);
      idx += 1;
    }
    return valid.slice(0, count);
  }

  function getVocabExample(v, altIndex = 0) {
    if (!v) return { hanzi: '', pinyin: '', meaning: '', segments: [] };
    const exArr = Array.isArray(v.examples) ? v.examples : [];
    const chosen = exArr[altIndex] || exArr[0] || null;
    if (chosen && chosen.hanzi) {
      return {
        hanzi: chosen.hanzi,
        pinyin: chosen.pinyin || v.examplePinyin || v.pinyin || '',
        meaning: chosen.meaning || v.exampleMeaning || v.meaning || '',
        segments: Array.isArray(chosen.segments) ? chosen.segments : [],
      };
    }
    return {
      hanzi: v.example || v.hanzi || '',
      pinyin: v.examplePinyin || v.pinyin || '',
      meaning: v.exampleMeaning || v.meaning || '',
      segments: [],
    };
  }

  function deterministicShuffleTokens(tokens, seed = 0) {
    const arr = [...tokens];
    if (arr.length <= 1) return arr;
    for (let i = arr.length - 1; i > 0; i -= 1) {
      const j = (seed + i * 7) % (i + 1);
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    const toKey = (list) => list.map((x) => (x && typeof x === 'object' ? x.text : x)).join('');
    if (toKey(arr) === toKey(tokens)) {
      return [...tokens.slice(1), tokens[0]];
    }
    return arr;
  }

  function buildHanziPinyinMap(pool) {
    const map = new Map();
    (Array.isArray(pool) ? pool : []).forEach((v) => {
      if (v && v.hanzi && v.pinyin && !map.has(v.hanzi)) {
        map.set(v.hanzi, String(v.pinyin).split(/[\/;,|]/)[0].trim());
      }
    });
    return map;
  }

  function alignTokensWithPinyin(cleanTokens, sentencePinyin, hanziPinyinMap) {
    const pyClean = String(sentencePinyin || '')
      .replace(/[。！？.!?，,；;：:“”"'（）()·]+/g, ' ')
      .trim();
    const pyTokens = pyClean ? pyClean.split(/\s+/).filter(Boolean) : [];
    if (pyTokens.length === cleanTokens.length) {
      return cleanTokens.map((text, idx) => ({
        text,
        pinyin: pyTokens[idx] || '',
      }));
    }
    return cleanTokens.map((text) => {
      if (hanziPinyinMap.has(text)) {
        return { text, pinyin: hanziPinyinMap.get(text) };
      }
      const chars = text.match(/[\u4e00-\u9fff]/g) || [];
      const charPys = chars.map((ch) => hanziPinyinMap.get(ch) || '').filter(Boolean);
      return {
        text,
        pinyin: charPys.length === chars.length ? charPys.join(' ') : '',
      };
    });
  }

  function buildUnitSkillPack(unit, levelData) {
    const unitVocab = Array.isArray(unit?.vocab) ? unit.vocab.filter((v) => v && v.hanzi) : [];
    const unitGrammar = Array.isArray(unit?.grammar) ? unit.grammar : [];
    const pool = Array.isArray(levelData?.vocab) && levelData.vocab.length ? levelData.vocab : unitVocab;
    const hanziPinyinMap = buildHanziPinyinMap(pool);
    const uId = unit?.id || 'unit';

    // 1. Vocab Quiz (tối đa 8 câu trắc nghiệm 1 câu hỏi - 4 đáp án)
    const vocabQuiz = [];
    const maxVocabQ = Math.min(8, unitVocab.length);
    for (let i = 0; i < maxVocabQ; i += 1) {
      const v = unitVocab[i];
      const isHzToVi = i % 2 === 0;
      const ex = getVocabExample(v, 0);
      const correctOption = isHzToVi ? v.meaning : `${v.hanzi} (${v.pinyin})`;
      const wrongs = pickDistractors(
        pool,
        (d) => d.id === v.id || d.hanzi === v.hanzi || (isHzToVi ? d.meaning === v.meaning : false),
        (d) => (isHzToVi ? d.meaning : `${d.hanzi} (${d.pinyin})`),
        3,
        i * 5 + v.hanzi.length
      );
      const answerIndex = (i * 3 + v.hanzi.charCodeAt(0)) % 4;
      const options = [...wrongs];
      options.splice(answerIndex, 0, correctOption);

      vocabQuiz.push({
        id: `${uId}-vq-${i + 1}`,
        vocabId: v.id,
        hanzi: v.hanzi,
        pinyin: v.pinyin,
        meaning: v.meaning,
        audioText: v.hanzi,
        direction: isHzToVi ? 'hz_to_vi' : 'vi_to_hz',
        prompt: isHzToVi
          ? `Từ "${v.hanzi}" (${v.pinyin}) có nghĩa tiếng Việt là gì?`
          : `Nghĩa "${v.meaning}" tương ứng với từ tiếng Trung nào?`,
        options: options.slice(0, 4),
        answerIndex,
        explanation: `${v.hanzi} (${v.pinyin}): ${v.meaning}.${ex.hanzi && ex.hanzi !== v.hanzi ? ` Ví dụ: ${ex.hanzi} — ${ex.meaning}` : ''}`,
      });
    }

    // 2. Listening (tối đa 4 câu trắc nghiệm nghe hiểu 4 đáp án)
    const listening = [];
    const listenCandidates = unitVocab.filter((v) => {
      const ex = getVocabExample(v, 0);
      return Boolean(ex.hanzi && ex.meaning);
    });
    const maxListen = Math.min(4, listenCandidates.length);
    for (let i = 0; i < maxListen; i += 1) {
      const v = listenCandidates[i];
      const ex = getVocabExample(v, 0);
      const wrongs = pickDistractors(
        pool,
        (d) => {
          const dex = getVocabExample(d, 0);
          return d.id === v.id || !dex.meaning || dex.meaning === ex.meaning;
        },
        (d) => getVocabExample(d, 0).meaning,
        3,
        i * 7 + 2
      );
      const answerIndex = (i + 1 + ex.hanzi.length) % 4;
      const options = [...wrongs];
      options.splice(answerIndex, 0, ex.meaning);

      listening.push({
        id: `${uId}-ls-${i + 1}`,
        audioText: ex.hanzi,
        transcriptHanzi: ex.hanzi,
        transcriptPinyin: ex.pinyin,
        prompt: 'Nghe đoạn âm thanh và chọn nghĩa tiếng Việt chính xác:',
        options: options.slice(0, 4),
        answerIndex,
        explanation: `${ex.hanzi} (${ex.pinyin}) → ${ex.meaning}`,
      });
    }

    // 3. Reading (tối đa 4 câu: xen kẽ điền từ vào chỗ trống & đọc hiểu câu)
    const reading = [];
    const maxRead = Math.min(4, unitVocab.length);
    for (let i = 0; i < maxRead; i += 1) {
      const v = unitVocab[(i * 2) % unitVocab.length];
      const exAlt = getVocabExample(v, 1);
      const exPrimary = getVocabExample(v, 0);
      const exForCloze = exPrimary.hanzi.includes(v.hanzi)
        ? exPrimary
        : exAlt.hanzi.includes(v.hanzi)
          ? exAlt
          : null;

      if (i % 2 === 0 && exForCloze && exForCloze.hanzi.length > v.hanzi.length) {
        const blankPassage = exForCloze.hanzi.replace(v.hanzi, '（　）');
        const correctOpt = `${v.hanzi} (${v.pinyin})`;
        const wrongs = pickDistractors(
          pool,
          (d) => d.id === v.id || d.hanzi === v.hanzi,
          (d) => `${d.hanzi} (${d.pinyin})`,
          3,
          i * 11 + 3
        );
        const answerIndex = (i * 2 + v.hanzi.length) % 4;
        const options = [...wrongs];
        options.splice(answerIndex, 0, correctOpt);

        reading.push({
          id: `${uId}-rd-${i + 1}`,
          subType: 'cloze',
          passageHanzi: blankPassage,
          passagePinyin: '',
          audioText: exForCloze.hanzi,
          prompt: 'Đọc câu sau và chọn từ thích hợp để điền vào chỗ trống:',
          options: options.slice(0, 4),
          answerIndex,
          explanation: `Câu hoàn chỉnh: ${exForCloze.hanzi} (${exForCloze.pinyin}) — ${exForCloze.meaning}`,
        });
      } else {
        const ex = exAlt.hanzi ? exAlt : exPrimary;
        const wrongs = pickDistractors(
          pool,
          (d) => {
            const dex = getVocabExample(d, 1);
            return d.id === v.id || !dex.meaning || dex.meaning === ex.meaning;
          },
          (d) => getVocabExample(d, 1).meaning,
          3,
          i * 9 + 4
        );
        const answerIndex = (i + ex.hanzi.length) % 4;
        const options = [...wrongs];
        options.splice(answerIndex, 0, ex.meaning);

        reading.push({
          id: `${uId}-rd-${i + 1}`,
          subType: 'comprehension',
          passageHanzi: ex.hanzi,
          passagePinyin: ex.pinyin,
          audioText: ex.hanzi,
          prompt: 'Đọc câu tiếng Trung trên và chọn ý nghĩa chính xác:',
          options: options.slice(0, 4),
          answerIndex,
          explanation: `${ex.hanzi} (${ex.pinyin}) → ${ex.meaning}`,
        });
      }
    }

    // 4. Writing (tối đa 4 bài: 2 bài sắp xếp từ + 2 bài nhìn nghĩa gõ Pinyin -> Chữ Hán)
    const writing = [];
    const reorderCandidates = unitVocab.filter((v) => {
      const ex = getVocabExample(v, 0);
      const segs = ex.segments
        .map((s) => String(s || '').replace(/[。！？.!?，,；;：:]+$/g, '').trim())
        .filter(Boolean);
      return segs.length >= 3;
    });
    for (let i = 0; i < Math.min(2, reorderCandidates.length); i += 1) {
      const v = reorderCandidates[i];
      const ex = getVocabExample(v, 0);
      const cleanTokens = ex.segments
        .map((s) => String(s || '').replace(/[。！？.!?，,；;：:]+$/g, '').trim())
        .filter(Boolean);
      const correctAnswer = cleanTokens.join('');
      const alignedItems = alignTokensWithPinyin(cleanTokens, ex.pinyin, hanziPinyinMap);
      const shuffledItems = deterministicShuffleTokens(alignedItems, i * 5 + cleanTokens.length);
      writing.push({
        id: `${uId}-wr-ro-${i + 1}`,
        subType: 'reorder',
        prompt: 'Sắp xếp các từ sau thành câu tiếng Trung hoàn chỉnh:',
        meaning: ex.meaning,
        words: shuffledItems.map((it) => it.text),
        wordItems: shuffledItems,
        correctAnswer,
        targetHanzi: ex.hanzi,
        targetPinyin: ex.pinyin,
        explanation: `${ex.hanzi} (${ex.pinyin}) — ${ex.meaning}`,
      });
    }

    const typeOffset = unitVocab.length > 2 ? 2 : 0;
    const maxType = Math.min(2, unitVocab.length);
    for (let i = 0; i < maxType; i += 1) {
      const v = unitVocab[(typeOffset + i) % unitVocab.length];
      const ex = getVocabExample(v, 0);
      const hanziChars = v.hanzi.match(/[\u4e00-\u9fff]/g) || [];
      writing.push({
        id: `${uId}-wr-py-${i + 1}`,
        subType: 'pinyin_type',
        prompt: 'Nhìn nghĩa tiếng Việt và gõ Pinyin (hoặc chữ Hán) tương ứng:',
        meaning: v.meaning,
        targetHanzi: v.hanzi,
        targetPinyin: v.pinyin,
        syllableCount: hanziChars.length || v.hanzi.length,
        exampleHanzi: ex.hanzi && ex.hanzi !== v.hanzi ? ex.hanzi : '',
        examplePinyin: ex.hanzi && ex.hanzi !== v.hanzi ? ex.pinyin : '',
        hint: buildPinyinHint(v.pinyin),
        explanation: `${v.hanzi} (${v.pinyin}) — ${v.meaning}`,
      });
    }

    // 5. Speaking (tối đa 4 câu mẫu giao tiếp)
    const speaking = [];
    const seenSpeak = new Set();
    for (let i = 0; i < unitVocab.length && speaking.length < 3; i += 1) {
      const v = unitVocab[i];
      const ex = getVocabExample(v, 0);
      const useSentence = ex.hanzi && ex.hanzi.length <= 16;
      const targetHanzi = useSentence ? ex.hanzi : v.hanzi;
      if (seenSpeak.has(targetHanzi)) continue;
      seenSpeak.add(targetHanzi);
      speaking.push({
        id: `${uId}-sp-${speaking.length + 1}`,
        targetHanzi,
        targetPinyin: useSentence ? ex.pinyin : v.pinyin,
        meaning: useSentence ? ex.meaning : v.meaning,
        prompt: 'Nghe mẫu và đọc to rõ câu tiếng Trung bên dưới:',
        tip: `Chú ý thanh điệu của từ "${v.hanzi}" (${v.pinyin}).`,
      });
    }
    if (unitGrammar.length && speaking.length < 4) {
      const g = unitGrammar[0];
      const gEx = (Array.isArray(g.examples) && g.examples[0]) || null;
      const targetHanzi = g.example || gEx?.hanzi || '';
      if (targetHanzi && !seenSpeak.has(targetHanzi)) {
        speaking.push({
          id: `${uId}-sp-${speaking.length + 1}`,
          targetHanzi,
          targetPinyin: g.examplePinyin || gEx?.pinyin || '',
          meaning: g.exampleMeaning || gEx?.meaning || g.summary || g.title || '',
          prompt: `Thực hành nói theo mẫu ngữ pháp "${g.title}":`,
          tip: g.pattern ? `Mẫu câu: ${g.pattern}` : '',
        });
      }
    }

    // 6. Grammar Quiz (tối đa 2 câu)
    const fallbackGrammarPatterns = [
      'Chủ ngữ + 是 + Danh từ',
      'Chủ ngữ + Động từ + 了 + Tân ngữ',
      'A + 比 + B + Tính từ',
      '因为 + Nguyên nhân, 所以 + Kết quả',
      '虽然 + Vế 1, 但是 + Vế 2',
      'Chủ ngữ + 把 + Tân ngữ + Động từ + 了',
    ];
    const allLevelGrammar = Array.isArray(levelData?.grammar) && levelData.grammar.length ? levelData.grammar : unitGrammar;
    const grammarQuiz = [];
    unitGrammar.slice(0, 2).forEach((g, idx) => {
      const targetPattern = g.pattern || g.summary || 'Đúng cấu trúc bài học';
      const wrongs = [];
      for (const cand of allLevelGrammar) {
        const pat = cand && (cand.pattern || cand.summary);
        if (pat && pat !== targetPattern && !wrongs.includes(pat)) {
          wrongs.push(pat);
          if (wrongs.length >= 3) break;
        }
      }
      for (const fbPat of fallbackGrammarPatterns) {
        if (wrongs.length >= 3) break;
        if (fbPat !== targetPattern && !wrongs.includes(fbPat)) wrongs.push(fbPat);
      }
      const answerIndex = hashStr(`${uId}:${g.id || idx}:gq:${idx}`) % 4;
      const options = [...wrongs.slice(0, 3)];
      options.splice(answerIndex, 0, targetPattern);
      grammarQuiz.push({
        id: `${uId}-gq-${idx + 1}`,
        audioText: g.example || '',
        prompt: `Ngữ pháp "${g.title}" dùng cấu trúc nào sau đây?`,
        options: options.slice(0, 4),
        answerIndex,
        explanation: `${g.title}: ${g.pattern || ''}. ${g.example ? `Ví dụ: ${g.example}` : ''}`,
      });
    });

    return {
      vocabQuiz,
      listening,
      reading,
      writing,
      speaking,
      grammarQuiz,
    };
  }

  function buildUnitQuiz(unit, allVocab, allGrammar = []) {
    const unitVocab = Array.isArray(unit?.vocab) ? unit.vocab : [];
    const pool = Array.isArray(allVocab) && allVocab.length ? allVocab : unitVocab;
    const questions = [];

    const maxVocabQ = Math.min(4, unitVocab.length);
    for (let i = 0; i < maxVocabQ; i += 1) {
      const target = unitVocab[i];
      const distractors = pool
        .filter((v) => v && v.id !== target.id && v.meaning && v.meaning !== target.meaning)
        .slice(i * 2, i * 2 + 12);
      const fallbackDistractors = pool.filter((v) => v && v.id !== target.id && v.meaning);
      const pickedWrong = (distractors.length >= 3 ? distractors : fallbackDistractors)
        .slice(0, 3)
        .map((v) => v.meaning);

      while (pickedWrong.length < 3) {
        pickedWrong.push(`Nghĩa khác #${pickedWrong.length + 1}`);
      }

      const answerIndex = hashStr(`${unit?.id || 'u'}:${target.id || target.hanzi}:${i}`) % 4;
      const options = [...pickedWrong];
      options.splice(answerIndex, 0, target.meaning);

      questions.push({
        id: `${unit.id}-q${i + 1}`,
        skill: i === 0 ? 'listening' : 'vocab',
        audioText: target.hanzi,
        prompt:
          i === 0
            ? `Nghe phát âm và chọn nghĩa đúng của từ "${target.hanzi}" (${target.pinyin}):`
            : `Từ "${target.hanzi}" (${target.pinyin}) có nghĩa tiếng Việt là gì?`,
        options: options.slice(0, 4),
        answerIndex,
        explanation: `${target.hanzi} (${target.pinyin}): ${target.meaning}. Ví dụ: ${target.example || ''}`,
      });
    }

    const firstGrammar = Array.isArray(unit?.grammar) && unit.grammar[0];
    if (firstGrammar && firstGrammar.example) {
      const correctPattern = firstGrammar.pattern || firstGrammar.summary || 'Đúng cấu trúc bài học';
      const grammarPool = [
        ...(Array.isArray(unit?.grammar) ? unit.grammar : []),
        ...(Array.isArray(allGrammar) ? allGrammar : []),
      ];
      const fallbackGrammarPatterns = [
        'Chủ ngữ + 是 + Danh từ',
        'A + 比 + B + Tính từ',
        '因为 + Nguyên nhân, 所以 + Kết quả',
        'Chủ ngữ + Động từ + 了 + Tân ngữ',
        '虽然 + Vế 1, 但是 + Vế 2',
      ];
      const wrongs = [];
      for (const cand of grammarPool) {
        const pat = cand && (cand.pattern || cand.summary);
        if (pat && pat !== correctPattern && !wrongs.includes(pat)) {
          wrongs.push(pat);
          if (wrongs.length >= 3) break;
        }
      }
      for (const fbPat of fallbackGrammarPatterns) {
        if (wrongs.length >= 3) break;
        if (fbPat !== correctPattern && !wrongs.includes(fbPat)) wrongs.push(fbPat);
      }
      const answerIndex = hashStr(`${unit.id}:${firstGrammar.id || firstGrammar.title}`) % 4;
      const options = [...wrongs.slice(0, 3)];
      options.splice(answerIndex, 0, correctPattern);

      questions.push({
        id: `${unit.id}-qg1`,
        skill: 'grammar',
        audioText: firstGrammar.example,
        prompt: `Ngữ pháp "${firstGrammar.title}" dùng cấu trúc nào sau đây?`,
        options: options.slice(0, 4),
        answerIndex,
        explanation: `${firstGrammar.title}: ${firstGrammar.pattern}. Ví dụ: ${firstGrammar.example}`,
      });
    }

    return questions;
  }

  function buildLearningPath(level, levelData, state) {
    const safeLevel = Number(level) || 1;
    const data = levelData || {};
    const vocabList = Array.isArray(data.vocab) ? data.vocab : [];
    const grammarList = Array.isArray(data.grammar) ? data.grammar : [];
    const confList = Array.isArray(data.confusables) ? data.confusables : [];
    const srsMap = (state && state.srs) || {};
    const grammarDoneMap = (state && state.masteredGrammar) || {};
    const completedLessons = (state && state.completedLessons) || {};

    const topicGroups = new Map();
    const rawTopics = Array.isArray(data.topics) ? data.topics : [];
    rawTopics.forEach((t) => {
      if (t) topicGroups.set(t, []);
    });

    vocabList.forEach((v) => {
      const t = (v && v.topic) || 'Từ vựng tổng hợp';
      if (!topicGroups.has(t)) topicGroups.set(t, []);
      topicGroups.get(t).push(v);
    });

    // Remove empty topic buckets if any
    for (const [k, arr] of topicGroups.entries()) {
      if (!arr.length) topicGroups.delete(k);
    }

    if (!topicGroups.size && vocabList.length) {
      topicGroups.set('Từ vựng tổng hợp', vocabList);
    }

    const topicEntries = Array.from(topicGroups.entries());
    const units = [];
    let prevUnitCompleted = true;

    topicEntries.forEach(([topicName, unitVocab], idx) => {
      const unitNumber = idx + 1;
      const unitId = `u-hsk${safeLevel}-${unitNumber}`;

      // Assign grammar & confusables evenly across units
      const unitGrammar = grammarList.filter((_, gIdx) => gIdx % Math.max(1, topicEntries.length) === idx);
      const unitConfusables = confList.filter((_, cIdx) => cIdx % Math.max(1, topicEntries.length) === idx);

      const vocabLessonId = `${unitId}-vocab`;
      const listeningLessonId = `${unitId}-listening`;
      const readingLessonId = `${unitId}-reading`;
      const writingLessonId = `${unitId}-writing`;
      const speakingLessonId = `${unitId}-speaking`;
      const grammarLessonId = `${unitId}-grammar`;
      const practiceLessonId = `${unitId}-practice`;
      const quizLessonId = `${unitId}-quiz`;

      const masteredInUnit = unitVocab.filter((v) => v && srsMap[v.id]?.level === 'mastered').length;
      const learnedInUnit = unitVocab.filter((v) => {
        const lvlState = v && srsMap[v.id]?.level;
        return lvlState === 'mastered' || lvlState === 'vague';
      }).length;
      const vocabAutoDone = unitVocab.length > 0 && masteredInUnit / unitVocab.length >= 0.6;
      const grammarAutoDone =
        unitGrammar.length > 0 && unitGrammar.every((g) => Boolean(grammarDoneMap[g.id]));

      const vocabDone = Boolean(completedLessons[vocabLessonId]) || vocabAutoDone;
      const listeningDone = Boolean(completedLessons[listeningLessonId]) || Boolean(completedLessons[practiceLessonId]);
      const readingDone = Boolean(completedLessons[readingLessonId]);
      const writingDone = Boolean(completedLessons[writingLessonId]);
      const speakingDone = Boolean(completedLessons[speakingLessonId]);
      const grammarDone =
        Boolean(completedLessons[grammarLessonId]) || grammarAutoDone || unitGrammar.length === 0;
      const quizDone = Boolean(completedLessons[quizLessonId]);

      const lessons = [
        {
          id: vocabLessonId,
          type: 'vocab',
          title: `Từ vựng · Trắc nghiệm (${masteredInUnit}/${unitVocab.length})`,
          done: vocabDone,
        },
        {
          id: listeningLessonId,
          type: 'listening',
          title: 'Listening (Nghe)',
          done: listeningDone,
        },
        {
          id: readingLessonId,
          type: 'reading',
          title: 'Reading (Đọc)',
          done: readingDone,
        },
        {
          id: writingLessonId,
          type: 'writing',
          title: 'Writing (Viết)',
          done: writingDone,
        },
        {
          id: speakingLessonId,
          type: 'speaking',
          title: 'Speaking (Nói)',
          done: speakingDone,
        },
        {
          id: grammarLessonId,
          type: 'grammar',
          title: unitGrammar.length ? `Ngữ pháp (${unitGrammar.length})` : 'Mẫu câu',
          done: grammarDone,
        },
        {
          id: quizLessonId,
          type: 'quiz',
          title: 'Mini-Quiz chốt Unit',
          done: quizDone,
        },
      ];

      const completedCount = lessons.filter((l) => l.done).length;
      const isCompleted = quizDone || completedCount === lessons.length;
      const isUnlocked = idx === 0 || prevUnitCompleted || completedCount > 0;
      const status = isCompleted ? 'completed' : isUnlocked ? 'active' : 'locked';

      const vocabRatio = unitVocab.length > 0 ? masteredInUnit / unitVocab.length : 0;
      const vocabSlice = vocabDone ? 1 : vocabRatio;
      const otherDoneCount = lessons.filter((l) => l.type !== 'vocab' && l.done).length;
      const smoothProgressPct = Math.round(((vocabSlice + otherDoneCount) / lessons.length) * 100);

      units.push({
        id: unitId,
        unitNumber,
        level: safeLevel,
        title: topicName,
        status,
        vocab: unitVocab,
        totalVocabCount: unitVocab.length,
        grammar: unitGrammar,
        confusables: unitConfusables,
        masteredVocabCount: masteredInUnit,
        learnedVocabCount: learnedInUnit,
        lessons,
        completedLessonsCount: completedCount,
        progressPct: isCompleted ? 100 : smoothProgressPct,
      });

      prevUnitCompleted = isCompleted;
    });

    const totalLessons = units.reduce((acc, u) => acc + u.lessons.length, 0);
    const doneLessons = units.reduce((acc, u) => acc + u.completedLessonsCount, 0);
    const activeUnit = units.find((u) => u.status === 'active') || units[0] || null;

    return {
      level: safeLevel,
      units,
      totalUnits: units.length,
      completedUnits: units.filter((u) => u.status === 'completed').length,
      totalLessons,
      doneLessons,
      progressPct: totalLessons ? Math.round((doneLessons / totalLessons) * 100) : 0,
      activeUnit,
    };
  }

  const HSK30_FULL_QUOTAS = {
    1: { listening: 20, reading: 20, writing: 0, examMinutes: 40, scoreMax: 200, passScore: 120 },
    2: { listening: 25, reading: 25, writing: 10, examMinutes: 55, scoreMax: 300, passScore: 180 },
    3: { listening: 30, reading: 30, writing: 10, examMinutes: 80, scoreMax: 300, passScore: 180 },
    4: { listening: 30, reading: 30, writing: 10, examMinutes: 85, scoreMax: 300, passScore: 180 },
    5: { listening: 30, reading: 32, writing: 10, examMinutes: 110, scoreMax: 300, passScore: 180 },
    6: { listening: 35, reading: 37, writing: 10, examMinutes: 125, scoreMax: 300, passScore: 180 },
  };

  function maskPinyinForTarget(sentenceHanzi, sentencePinyin, targetHanzi) {
    const hz = String(sentenceHanzi || '');
    const py = String(sentencePinyin || '').trim();
    const target = String(targetHanzi || '').trim();
    if (!py) return '';
    if (!hz || !target) return '';

    const targetStartChar = hz.indexOf(target);
    if (targetStartChar < 0) return '';
    const beforeChars = (hz.slice(0, targetStartChar).match(/[\u4e00-\u9fff]/g) || []).length;
    const targetChars = (target.match(/[\u4e00-\u9fff]/g) || []).length;
    if (!targetChars) return '';

    const syls = splitPinyinToCharPinyins(hz, py);
    if (!syls.length || syls.some((s) => !s)) return '';
    if (beforeChars + targetChars > syls.length) return '';

    const out = [
      ...syls.slice(0, beforeChars),
      '（___）',
      ...syls.slice(beforeChars + targetChars),
    ];
    return out.join(' ');
  }

  function detectSyllableTone(syllable) {
    const raw = String(syllable || '').trim().toLowerCase();
    if (!raw) return 5;
    for (let i = 0; i < raw.length; i += 1) {
      const ch = raw[i];
      if (PINYIN_CHAR_MAP[ch] && PINYIN_CHAR_MAP[ch].tone) {
        return Number(PINYIN_CHAR_MAP[ch].tone) || 5;
      }
    }
    const numMatch = raw.match(/([1-4])r?$/);
    if (numMatch) return Number(numMatch[1]) || 5;
    return 5;
  }

  function formatToneColoredPinyin(rawPinyin, escapeFn) {
    const esc = typeof escapeFn === 'function' ? escapeFn : (s) => String(s || '');
    const str = String(rawPinyin || '');
    if (!str.trim()) return '';
    const tokenRe = new RegExp(
      `(?:zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])?[${PINYIN_VOWEL_CHARS}]+(?:(?:ng|n)(?![${PINYIN_VOWEL_CHARS}]))?(?:[0-5]?r(?![${PINYIN_VOWEL_CHARS}]))?[0-5]?`,
      'gi'
    );
    let out = '';
    let lastIdx = 0;
    let m;
    while ((m = tokenRe.exec(str)) !== null) {
      if (m.index > lastIdx) {
        out += esc(str.slice(lastIdx, m.index));
      }
      const syl = m[0];
      const tone = detectSyllableTone(syl);
      out += `<span class="tone-${tone}">${esc(syl)}</span>`;
      lastIdx = m.index + syl.length;
    }
    if (lastIdx < str.length) {
      out += esc(str.slice(lastIdx));
    }
    return out;
  }

  function computeHsk30ExamScore(level, reviewItems = []) {
    const safeLvl = [1, 2, 3, 4, 5, 6].includes(Number(level)) ? Number(level) : 1;
    const items = Array.isArray(reviewItems) ? reviewItems : [];
    const buckets = {
      listening: { skill: 'listening', name: 'Nghe (听力)', ok: 0, total: 0, score: 0 },
      reading: { skill: 'reading', name: 'Đọc (阅读)', ok: 0, total: 0, score: 0 },
      writing: { skill: 'writing', name: 'Viết (书写)', ok: 0, total: 0, score: 0 },
    };
    items.forEach((entry) => {
      const q = entry?.q || entry;
      const evalRes = entry?.evalRes || entry;
      const b = buckets[q?.skill];
      if (!b) return;
      b.total += 1;
      if (evalRes?.isCorrect) b.ok += 1;
    });

    let activeCount = 0;
    let totalScore = 0;
    Object.values(buckets).forEach((b) => {
      if (b.total > 0) {
        b.score = Math.round((b.ok / b.total) * 100);
        activeCount += 1;
        totalScore += b.score;
      }
    });

    const effectiveSkills = Math.max(1, activeCount);
    const scoreMax = effectiveSkills * 100;
    const passScore = Math.round(scoreMax * 0.6);
    return {
      level: safeLvl,
      totalScore,
      scoreMax,
      passScore,
      passed: totalScore >= passScore,
      skills: buckets,
    };
  }

  function buildOfficialHsk30Exam(level, levelData, variantIndex = 0) {
    const safeLevel = [1, 2, 3, 4, 5, 6].includes(Number(level)) ? Number(level) : 1;
    const quota = HSK30_FULL_QUOTAS[safeLevel] || HSK30_FULL_QUOTAS[1];
    const data = levelData || {};
    const vIdx = Math.abs(Number(variantIndex) || 0) % 3;
    const vocabList = Array.isArray(data.vocab) ? data.vocab.filter((v) => v && v.hanzi) : [];
    const grammarList = Array.isArray(data.grammar) ? data.grammar : [];
    const mockExams = Array.isArray(data.mockExams) ? data.mockExams : [];
    const baseExam = mockExams[vIdx] || mockExams[0] || null;
    const extraPool = Array.isArray(data.mockQuestions) ? data.mockQuestions : [];

    const seenPromptKey = new Set();
    const listenQs = [];
    const readQs = [];
    const writeQs = [];

    const markUsed = (q) => {
      const key = `${q.skill || ''}|${q.audioText || ''}|${q.passage || ''}|${q.hanzi || ''}|${q.prompt || ''}`;
      if (seenPromptKey.has(key)) return false;
      seenPromptKey.add(key);
      return true;
    };

    const ensureShuffledWords = (words, correctAnswer, seedKey) => {
      const cleanAns = String(correctAnswer || '').replace(/[。！？.!?，,\s]+/g, '');
      let out = deterministicShuffleTokens(words, hashStr(seedKey) || 7);
      if (out.join('').replace(/[。！？.!?，,\s]+/g, '') === cleanAns && out.length >= 2) {
        out = [...out.slice(1), out[0]];
      }
      return out;
    };

    const pushSeedQuestion = (rawQ) => {
      if (!rawQ || typeof rawQ !== 'object') return;
      if (rawQ.skill === 'writing' && quota.writing === 0) return;
      const cloned = {
        ...rawQ,
        options: Array.isArray(rawQ.options) ? [...rawQ.options] : undefined,
        words: Array.isArray(rawQ.words) ? [...rawQ.words] : undefined,
        keywords: Array.isArray(rawQ.keywords) ? [...rawQ.keywords] : undefined,
      };
      if (cloned.subType === 'word_order' && Array.isArray(cloned.words) && cloned.words.length >= 2) {
        cloned.words = ensureShuffledWords(
          cloned.words,
          cloned.correctAnswer,
          `${cloned.id || ''}:${cloned.correctAnswer || ''}:${vIdx}`
        );
      }
      if (safeLevel === 1 && cloned.skill === 'reading' && cloned.subType === 'fill_blank' && cloned.promptPinyin) {
        const ansOpt =
          Array.isArray(cloned.options) && Number.isInteger(cloned.answerIndex)
            ? String(cloned.options[cloned.answerIndex] || '').split(/[(\s（]/)[0].trim()
            : '';
        cloned.promptPinyin = ansOpt && cloned.passage
          ? maskPinyinForTarget(cloned.passage.replace(/（[\s　]*）/g, ansOpt), cloned.promptPinyin, ansOpt)
          : '';
      }
      if (!markUsed(cloned)) return;
      if (cloned.skill === 'listening' && listenQs.length < quota.listening) {
        cloned.partLabel = cloned.partLabel || 'Nghe · Hiểu câu & Tình huống';
        listenQs.push(cloned);
      } else if (cloned.skill === 'reading' && readQs.length < quota.reading) {
        cloned.partLabel =
          cloned.partLabel ||
          (cloned.subType === 'fill_blank'
            ? 'Đọc · Điền từ vào chỗ trống'
            : cloned.subType === 'sentence_order'
              ? 'Đọc · Sắp xếp thứ tự câu'
              : 'Đọc · Đọc hiểu câu & đoạn văn');
        readQs.push(cloned);
      } else if (cloned.skill === 'writing' && writeQs.length < quota.writing) {
        cloned.partLabel =
          cloned.partLabel ||
          (cloned.subType === 'word_order'
            ? 'Viết · Sắp xếp từ thành câu'
            : cloned.subType === 'keyword_essay'
              ? 'Viết · Viết đoạn theo từ khóa'
              : 'Viết · Chọn đáp án chuẩn');
        writeQs.push(cloned);
      }
    };

    if (baseExam && Array.isArray(baseExam.questions)) {
      baseExam.questions.forEach(pushSeedQuestion);
    }
    extraPool.forEach(pushSeedQuestion);

    const nVocab = vocabList.length;
    const stride = nVocab > 0 ? Math.floor(nVocab / 3) : 0;

    // 1. Bổ sung Listening cho đủ quota.listening
    if (nVocab > 0 && listenQs.length < quota.listening) {
      const tfTarget = Math.min(Math.floor(quota.listening / 3), quota.listening - listenQs.length);
      let cursor = (vIdx * stride) % nVocab;
      let loops = 0;

      while (listenQs.length < quota.listening && loops < nVocab * 2) {
        const v = vocabList[cursor % nVocab];
        cursor += 1;
        loops += 1;
        const useAltEx = loops > nVocab;
        const ex = getVocabExample(v, useAltEx ? 1 : 0);
        if (!ex.hanzi || !ex.meaning) continue;

        const tfItems = listenQs.filter((q) => q.subType === 'true_false');
        const needTf = tfItems.length < tfTarget;
        if (needTf) {
          let isTrue = (hashStr(`tf:${safeLevel}:${vIdx}:${v.id || v.hanzi}:${listenQs.length}`) % 2) === 0;
          if (tfItems.length >= 3) {
            const tail3 = tfItems.slice(-3).map((q) => q.answerIndex);
            if (tail3.every((a) => a === 0)) isTrue = false;
            else if (tail3.every((a) => a === 1)) isTrue = true;
          }
          const wrongV = vocabList[(cursor + 17) % nVocab];
          const wrongEx = getVocabExample(wrongV, 0);
          const statement = isTrue || !wrongEx.meaning || wrongEx.meaning === ex.meaning ? ex.meaning : wrongEx.meaning;
          const ansIdx = isTrue || statement === ex.meaning ? 0 : 1;
          const qObj = {
            id: `hsk${safeLevel}-full-v${vIdx + 1}-l-${listenQs.length + 1}`,
            skill: 'listening',
            subType: 'true_false',
            partLabel: 'Nghe · Phần 1 (Phán đoán Đúng / Sai)',
            audioText: ex.hanzi,
            audioPinyin: ex.pinyin,
            statement,
            prompt: `Nghe câu tiếng Trung và đối chiếu nhận định: "${statement}"`,
            options: ['Đúng với nội dung nghe', 'Sai so với nội dung nghe'],
            answerIndex: ansIdx,
            explanation: `${ex.hanzi} (${ex.pinyin}) → Nghĩa thật: "${ex.meaning}".`,
          };
          if (markUsed(qObj)) listenQs.push(qObj);
        } else {
          const isPart3 = listenQs.length % 2 === 1;
          const exPick = isPart3 ? getVocabExample(v, 1) : ex;
          if (!exPick.hanzi || !exPick.meaning) continue;
          const wrongs = pickDistractors(
            vocabList,
            (d) => {
              const dex = getVocabExample(d, isPart3 ? 1 : 0);
              return d.id === v.id || !dex.meaning || dex.meaning === exPick.meaning;
            },
            (d) => getVocabExample(d, isPart3 ? 1 : 0).meaning,
            3,
            cursor * 3 + listenQs.length
          );
          const answerIndex = (listenQs.length + exPick.hanzi.length) % 4;
          const options = [...wrongs];
          options.splice(answerIndex, 0, exPick.meaning);
          const qObj = {
            id: `hsk${safeLevel}-full-v${vIdx + 1}-l-${listenQs.length + 1}`,
            skill: 'listening',
            partLabel: isPart3 ? 'Nghe · Phần 3 (Hội thoại & Tình huống)' : 'Nghe · Phần 2 (Nghe câu chọn nghĩa đúng)',
            audioText: exPick.hanzi,
            audioPinyin: exPick.pinyin,
            prompt: 'Nghe đoạn audio và chọn câu giải thích / thông tin chính xác:',
            options: options.slice(0, 4),
            answerIndex,
            explanation: `${exPick.hanzi} (${exPick.pinyin}) → ${exPick.meaning}`,
          };
          if (markUsed(qObj)) listenQs.push(qObj);
        }
      }
    }

    // 2. Bổ sung Reading cho đủ quota.reading (ưu tiên thêm grammar.drill trước, sau đó lấy từ vùng vocab khác Listening)
    for (let gi = 0; gi < grammarList.length && readQs.length < quota.reading; gi += 1) {
      const g = grammarList[(gi + vIdx * 7) % grammarList.length];
      if (!g?.drill?.prompt || !Array.isArray(g.drill.options) || g.drill.options.length < 3) continue;
      const opts = g.drill.options.slice(0, 4);
      while (opts.length < 4) opts.push('Phương án khác');
      const ansIdx = Number(g.drill.answerIndex);
      if (!Number.isInteger(ansIdx) || ansIdx < 0 || ansIdx >= opts.length) continue;
      const gEx = Array.isArray(g.examples) && g.examples[0] ? g.examples[0] : null;
      const ansWord = String(opts[ansIdx] || '').split(/[(\s（]/)[0].trim();
      const maskedDrillPy =
        safeLevel === 1 && gEx?.hanzi && gEx?.pinyin && ansWord && gEx.hanzi.includes(ansWord)
          ? maskPinyinForTarget(gEx.hanzi, gEx.pinyin, ansWord)
          : '';
      const qObj = {
        id: `hsk${safeLevel}-full-v${vIdx + 1}-rg-${readQs.length + 1}`,
        skill: 'reading',
        subType: 'fill_blank',
        partLabel: 'Đọc · Ngữ pháp & Điền từ',
        passage: gEx?.hanzi || g.example || '',
        prompt: g.drill.prompt,
        promptPinyin: maskedDrillPy,
        options: opts,
        answerIndex: ansIdx,
        explanation: g.drill.explanation || `${g.title}: ${g.pattern || ''}`,
      };
      if (markUsed(qObj)) readQs.push(qObj);
    }

    if (nVocab > 0 && readQs.length < quota.reading) {
      let cursor = (vIdx * stride + Math.min(80, Math.floor(nVocab / 6))) % nVocab;
      let loops = 0;

      while (readQs.length < quota.reading && loops < nVocab * 2) {
        const v = vocabList[cursor % nVocab];
        cursor += 1;
        loops += 1;
        const alt = loops > nVocab ? 1 : 0;
        const ex0 = getVocabExample(v, alt);
        const ex1 = getVocabExample(v, 1);
        const mode = readQs.length % 3;

        if (mode === 1 && ex0.hanzi && ex0.hanzi.includes(v.hanzi) && ex0.hanzi.length > v.hanzi.length) {
          const blankPassage = ex0.hanzi.replace(v.hanzi, '（　）');
          const correctOpt = `${v.hanzi} (${v.pinyin})`;
          const wrongs = pickDistractors(
            vocabList,
            (d) => d.id === v.id || d.hanzi === v.hanzi,
            (d) => `${d.hanzi} (${d.pinyin})`,
            3,
            cursor * 5 + readQs.length
          );
          const answerIndex = (readQs.length + v.hanzi.length) % 4;
          const options = [...wrongs];
          options.splice(answerIndex, 0, correctOpt);
          const qObj = {
            id: `hsk${safeLevel}-full-v${vIdx + 1}-r-${readQs.length + 1}`,
            skill: 'reading',
            subType: 'fill_blank',
            partLabel: 'Đọc · Phần 2 (Điền từ vào chỗ trống)',
            passage: blankPassage,
            prompt: 'Chọn từ thích hợp để điền vào chỗ trống:',
            promptPinyin: safeLevel === 1 ? maskPinyinForTarget(ex0.hanzi, ex0.pinyin, v.hanzi) : '',
            options: options.slice(0, 4),
            answerIndex,
            explanation: `Câu đúng: ${ex0.hanzi} (${ex0.pinyin}) — ${ex0.meaning}`,
          };
          if (markUsed(qObj)) readQs.push(qObj);
        } else {
          const exPick = mode === 2 && ex1.hanzi ? ex1 : ex0;
          if (!exPick.hanzi || !exPick.meaning) continue;
          const wrongs = pickDistractors(
            vocabList,
            (d) => {
              const dex = getVocabExample(d, mode === 2 ? 1 : 0);
              return d.id === v.id || !dex.meaning || dex.meaning === exPick.meaning;
            },
            (d) => getVocabExample(d, mode === 2 ? 1 : 0).meaning,
            3,
            cursor * 7 + readQs.length
          );
          const answerIndex = (readQs.length * 3 + exPick.hanzi.length) % 4;
          const options = [...wrongs];
          options.splice(answerIndex, 0, exPick.meaning);
          const qObj = {
            id: `hsk${safeLevel}-full-v${vIdx + 1}-r-${readQs.length + 1}`,
            skill: 'reading',
            partLabel: mode === 2 ? 'Đọc · Phần 3 (Đọc hiểu ngữ cảnh)' : 'Đọc · Phần 1 (Đọc câu chọn nghĩa đúng)',
            passage: exPick.hanzi,
            prompt: 'Đọc câu trên và chọn ý nghĩa tiếng Việt chính xác:',
            promptPinyin: safeLevel === 1 ? exPick.pinyin : '',
            options: options.slice(0, 4),
            answerIndex,
            explanation: `${exPick.hanzi} (${exPick.pinyin}) → ${exPick.meaning}`,
          };
          if (markUsed(qObj)) readQs.push(qObj);
        }
      }
    }

    // 3. Bổ sung Writing cho HSK 2-6 đến đủ quota.writing
    if (quota.writing > 0 && nVocab > 0 && writeQs.length < quota.writing) {
      if (safeLevel >= 4 && !writeQs.some((q) => q.subType === 'keyword_essay') && writeQs.length + 1 <= quota.writing) {
        const baseIdx = (vIdx * stride + 140) % nVocab;
        const kwWords = [
          vocabList[baseIdx % nVocab],
          vocabList[(baseIdx + 11) % nVocab],
          vocabList[(baseIdx + 23) % nVocab],
        ].filter(Boolean);
        if (kwWords.length === 3) {
          const exSample = getVocabExample(kwWords[0], 0);
          const qObj = {
            id: `hsk${safeLevel}-full-v${vIdx + 1}-we-${writeQs.length + 1}`,
            skill: 'writing',
            subType: 'keyword_essay',
            partLabel: 'Viết · Viết đoạn văn theo từ khóa',
            prompt: `Viết 1–2 câu tiếng Trung hoàn chỉnh sử dụng đủ 3 từ khóa (HSK ${safeLevel}):`,
            keywords: kwWords.map((w) => w.hanzi),
            sampleAnswer: exSample.hanzi || kwWords.map((w) => w.hanzi).join('，'),
            explanation: `Gợi ý nghĩa từ khóa: ${kwWords.map((w) => `${w.hanzi} (${w.meaning})`).join('; ')}.`,
          };
          if (markUsed(qObj)) writeQs.push(qObj);
        }
      }

      let cursor = (vIdx * stride + Math.min(160, Math.floor(nVocab / 3))) % nVocab;
      let loops = 0;
      while (writeQs.length < quota.writing && loops < nVocab * 2) {
        const v = vocabList[cursor % nVocab];
        cursor += 1;
        loops += 1;
        const ex = getVocabExample(v, loops > nVocab ? 1 : 0);
        const cleanTokens = (ex.segments || [])
          .map((s) => String(s || '').replace(/[。！？.!?，,；;：:]+$/g, '').trim())
          .filter(Boolean);
        if (cleanTokens.length < 3) continue;
        const correctAnswer = cleanTokens.join('');
        const shuffledWords = deterministicShuffleTokens(cleanTokens, cursor * 5 + cleanTokens.length);
        const qObj = {
          id: `hsk${safeLevel}-full-v${vIdx + 1}-w-${writeQs.length + 1}`,
          skill: 'writing',
          subType: 'word_order',
          partLabel: 'Viết · Sắp xếp từ thành câu',
          prompt: `Sắp xếp các từ sau thành câu hoàn chỉnh (Nghĩa: ${ex.meaning || ''}):`,
          words: shuffledWords,
          correctAnswer,
          explanation: `${ex.hanzi} (${ex.pinyin}) — ${ex.meaning}`,
        };
        if (markUsed(qObj)) writeQs.push(qObj);
      }
    }

    const questions = [...listenQs, ...readQs, ...writeQs];
    return {
      id: `hsk${safeLevel}-official-full-${vIdx + 1}`,
      title: `Đề Full chuẩn HSK ${safeLevel} (Khung 3.0) – Đề ${vIdx + 1}`,
      level: safeLevel,
      examMinutes: quota.examMinutes,
      scoreMax: quota.scoreMax,
      passScore: quota.passScore,
      isFullOfficial: true,
      counts: {
        listening: listenQs.length,
        reading: readQs.length,
        writing: writeQs.length,
        total: questions.length,
      },
      questions,
    };
  }

  return {
    getPlacementQuestions,
    evaluatePlacementAttempt,
    buildUnitQuiz,
    buildUnitSkillPack,
    buildOfficialHsk30Exam,
    computeHsk30ExamScore,
    buildLearningPath,
    normalizePinyin,
    isPinyinMatch,
    buildPinyinHint,
    splitPinyinSyllables,
    splitPinyinToCharPinyins,
    detectSyllableTone,
    formatToneColoredPinyin,
    maskPinyinForTarget,
    evaluateSpeakingSimilarity,
    extractGrammarMarkers,
    evaluateGrammarSentence,
  };
});
