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

  function buildUnitQuiz(unit, allVocab) {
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

      const answerIndex = (i + target.hanzi.length) % 4;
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
      questions.push({
        id: `${unit.id}-qg1`,
        skill: 'grammar',
        audioText: firstGrammar.example,
        prompt: `Ngữ pháp "${firstGrammar.title}" dùng cấu trúc nào sau đây?`,
        options: [
          firstGrammar.pattern || firstGrammar.summary || 'Đúng cấu trúc bài học',
          'Chủ ngữ + 吗 + Động từ + Không',
          'Động từ + 比 + Danh từ + 很',
          '因为 + 才 + Mặc dù + Nhưng',
        ],
        answerIndex: 0,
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
      const grammarDone =
        Boolean(completedLessons[grammarLessonId]) || grammarAutoDone || unitGrammar.length === 0;
      const practiceDone = Boolean(completedLessons[practiceLessonId]);
      const quizDone = Boolean(completedLessons[quizLessonId]);

      const lessons = [
        {
          id: vocabLessonId,
          type: 'vocab',
          title: `Từ vựng (${masteredInUnit}/${unitVocab.length} từ)`,
          done: vocabDone,
        },
        {
          id: grammarLessonId,
          type: 'grammar',
          title: unitGrammar.length ? `Ngữ pháp (${unitGrammar.length} điểm)` : 'Củng cố mẫu câu',
          done: grammarDone,
        },
        {
          id: practiceLessonId,
          type: 'practice',
          title: 'Nghe & Ghi nhớ nhanh',
          done: practiceDone,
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
      const otherDoneCount = (grammarDone ? 1 : 0) + (practiceDone ? 1 : 0) + (quizDone ? 1 : 0);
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

  return {
    getPlacementQuestions,
    evaluatePlacementAttempt,
    buildUnitQuiz,
    buildLearningPath,
  };
});
