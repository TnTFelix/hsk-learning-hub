/* ==========================================================================
   HSK Learning & Practice Hub — AI Prompt Builder & Output Schema Validator
   Pure zero-build UMD module (Browser globalThis.HSKAiService + Node CJS)
   ========================================================================== */

(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.HSKAiService = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window, function () {
  'use strict';

  function extractJsonFromText(rawText) {
    const raw = String(rawText || '').trim();
    if (!raw) throw new Error('Phản hồi AI rỗng.');

    const fencedMatch = raw.match(/```(?:json)?\s*([\s\S]*?)```/i);
    const candidate = fencedMatch ? fencedMatch[1].trim() : raw;

    try {
      return JSON.parse(candidate);
    } catch (_) {
      const firstBrace = candidate.indexOf('{');
      const firstBracket = candidate.indexOf('[');
      let start = -1;
      if (firstBrace !== -1 && (firstBracket === -1 || firstBrace < firstBracket)) {
        start = firstBrace;
      } else if (firstBracket !== -1) {
        start = firstBracket;
      }
      if (start === -1) {
        throw new Error('AI không trả về cấu trúc JSON hợp lệ.');
      }
      const openChar = candidate[start];
      const closeChar = openChar === '{' ? '}' : ']';
      const end = candidate.lastIndexOf(closeChar);
      if (end <= start) {
        throw new Error('Dữ liệu JSON từ AI bị cắt ngang.');
      }
      return JSON.parse(candidate.slice(start, end + 1));
    }
  }

  function validateAiOutput(schemaType, data) {
    if (!data || typeof data !== 'object') {
      return { valid: false, error: 'Đầu ra AI không phải đối tượng hợp lệ.', cleaned: null };
    }

    if (schemaType === 'newsArticle') {
      if (!data.title || !Array.isArray(data.paragraphs) || !data.paragraphs.length) {
        return { valid: false, error: 'Bài đọc AI thiếu tiêu đề hoặc đoạn văn.', cleaned: null };
      }
      const cleaned = {
        title: String(data.title).trim(),
        titlePinyin: String(data.titlePinyin || '').trim(),
        titleMeaning: String(data.titleMeaning || '').trim(),
        category: String(data.category || 'Đọc hiểu').trim(),
        source: String(data.source || 'Bản tin HSK AI').trim(),
        paragraphs: data.paragraphs
          .filter((p) => p && (p.hanzi || typeof p === 'string'))
          .map((p) =>
            typeof p === 'string'
              ? { hanzi: p.trim(), pinyin: '', meaning: '' }
              : {
                  hanzi: String(p.hanzi || '').trim(),
                  pinyin: String(p.pinyin || '').trim(),
                  meaning: String(p.meaning || '').trim(),
                }
          ),
        keyVocab: Array.isArray(data.keyVocab)
          ? data.keyVocab
              .filter((k) => k && k.hanzi)
              .map((k) => ({
                hanzi: String(k.hanzi).trim(),
                pinyin: String(k.pinyin || '').trim(),
                meaning: String(k.meaning || '').trim(),
              }))
          : [],
        questions: Array.isArray(data.questions)
          ? data.questions.filter(
              (q) => q && q.prompt && Array.isArray(q.options) && q.options.length >= 2
            )
          : [],
      };
      return { valid: cleaned.paragraphs.length > 0, error: null, cleaned };
    }

    if (schemaType === 'mockQuestions') {
      const items = Array.isArray(data.mockQuestions)
        ? data.mockQuestions
        : Array.isArray(data)
        ? data
        : [];
      const cleaned = items
        .filter((q) => q && typeof q === 'object' && q.prompt)
        .map((q) => ({
          ...q,
          skill: ['listening', 'reading', 'writing'].includes(q.skill) ? q.skill : 'reading',
          prompt: String(q.prompt).trim(),
          options: Array.isArray(q.options) ? q.options.map((o) => String(o)) : undefined,
          answerIndex: Number.isInteger(Number(q.answerIndex)) ? Number(q.answerIndex) : 0,
          explanation: String(q.explanation || '').trim(),
        }));
      return {
        valid: cleaned.length > 0,
        error: cleaned.length ? null : 'Không có câu hỏi hợp lệ.',
        cleaned,
      };
    }

    if (schemaType === 'writingFeedback') {
      const score = Math.min(10, Math.max(0, Number(data.score) || 0));
      const correctedSentence = String(data.correctedSentence || '').trim();
      const summary = String(data.summary || data.feedback || '').trim();
      const toStrArr = (v) => (Array.isArray(v) ? v.map((t) => String(t).trim()).filter(Boolean) : []);
      const definiteErrors = toStrArr(data.definiteErrors);
      const styleSuggestions = toStrArr(data.styleSuggestions);
      if (!summary && !correctedSentence && !definiteErrors.length && !styleSuggestions.length) {
        return { valid: false, error: 'Kết quả chấm bài thiếu nhận xét.', cleaned: null };
      }
      return {
        valid: true,
        error: null,
        cleaned: {
          score,
          correctedSentence,
          correctedPinyin: String(data.correctedPinyin || '').trim(),
          summary,
          definiteErrors,
          styleSuggestions,
          tips: toStrArr(data.tips),
        },
      };
    }

    if (schemaType === 'studyCoach') {
      const plan = Array.isArray(data.dailyFocus) ? data.dailyFocus.map((x) => String(x)) : [];
      const advice = String(data.advice || '').trim();
      if (!advice && !plan.length) {
        return { valid: false, error: 'Thiếu nội dung tư vấn lộ trình.', cleaned: null };
      }
      return {
        valid: true,
        error: null,
        cleaned: {
          advice,
          dailyFocus: plan.slice(0, 5),
          prioritySkill: String(data.prioritySkill || 'vocab').trim(),
        },
      };
    }

    return { valid: true, error: null, cleaned: data };
  }

  function buildWritingGradingPrompt(level, task, userAnswer) {
    const keywords = Array.isArray(task?.keywords) ? task.keywords.join(', ') : '';
    return `Bạn là giám khảo chấm thi viết theo chuẩn HSK 3.0 (GF0025-2021), cấp độ HSK ${Number(level) || 1}.
Đề bài: ${task?.prompt || 'Viết câu tiếng Trung'}
${keywords ? `Từ khóa bắt buộc: ${keywords}` : ''}
Bài viết của học viên: ${String(userAnswer || '').trim()}
Câu mẫu tham khảo: ${task?.sampleAnswer || ''}

Nguyên tắc: TÁCH BẠCH lỗi chắc chắn (sai trật tự từ rõ ràng, thiếu từ khóa bắt buộc, sai ngữ pháp rõ ràng) với gợi ý phong cách (cách nói khác tự nhiên hơn, KHÔNG phải lỗi).
Chấm điểm thang 10 và trả về JSON duy nhất:
{
  "score": 8,
  "definiteErrors": ["lỗi chắc chắn 1 (tiếng Việt)", "lỗi chắc chắn 2"],
  "styleSuggestions": ["gợi ý diễn đạt tự nhiên hơn 1", "gợi ý 2"],
  "correctedSentence": "câu tiếng Trung đã chỉnh sửa",
  "correctedPinyin": "pinyin của câu đã sửa",
  "summary": "nhận xét ngắn gọn bằng tiếng Việt",
  "tips": ["mẹo ghi nhớ 1"]
}
Nếu không có lỗi chắc chắn, để definiteErrors là mảng rỗng.`;
  }

  function buildStudyCoachPrompt(level, analytics) {
    const skills = analytics?.skills || {};
    return `Bạn là cố vấn học tiếng Trung HSK ${Number(level) || 1}.
Dữ liệu học tập thực tế của học viên:
- Chuỗi ngày học: ${analytics?.streakCount || 0} ngày
- Từ vựng đã thuộc cấp HSK ${level}: ${analytics?.masteredVocab || 0}/${analytics?.totalVocab || 0}
- Ngữ pháp đã nắm: ${analytics?.masteredGrammar || 0}/${analytics?.totalGrammar || 0}
- Điểm sẵn sàng 4 kỹ năng: Nghe ${skills.listening || 0}%, Nói ${skills.speaking || 0}%, Đọc ${skills.reading || 0}%, Viết ${skills.writing || 0}%
- Số thẻ SRS đến hạn: ${analytics?.dueCount || 0}
- Lỗi sai nhiều nhất: ${analytics?.topMistakeCategory || 'Chưa có'}

Hãy đề xuất kế hoạch 7 ngày thực tế bằng tiếng Việt, trả về JSON:
{
  "prioritySkill": "listening|speaking|reading|writing|vocab",
  "advice": "đoạn nhận xét 2-3 câu sát với số liệu trên",
  "dailyFocus": ["Ngày 1-2: ...", "Ngày 3-4: ...", "Ngày 5-6: ...", "Ngày 7: ..."]
}`;
  }

  const AI_ETHICS_POLICY =
    'Nguyên tắc minh bạch & an toàn: Bạn là trợ lý học tập kỹ thuật số AI của HSK Hub, KHÔNG giả vờ là con người thật, KHÔNG tạo sự phụ thuộc cảm xúc, giữ ngôn ngữ lịch sự, chuẩn mực sư phạm và phù hợp với mọi độ tuổi (học sinh, sinh viên, người đi làm).';

  const AI_COMPANION_ROLES = {
    tutor: {
      id: 'tutor',
      label: '🎓 AI Tutor (Gia sư)',
      description: 'Giải thích từ vựng, cấu trúc câu, sắc thái ngữ nghĩa & lỗi sai đúng trình độ HSK.',
    },
    partner: {
      id: 'partner',
      label: '🗣️ Speaking Partner (Đối thoại)',
      description: 'Luyện phản xạ giao tiếp tiếng Trung theo tình huống thực tế và chỉnh sửa tự nhiên.',
    },
    advisor: {
      id: 'advisor',
      label: '🧭 Learning Advisor (Cố vấn)',
      description: 'Đọc số liệu yếu điểm, điểm SRS và đề xuất trọng tâm ôn tập tiếp theo.',
    },
    companion: {
      id: 'companion',
      label: '🌱 Companion (Đồng hành)',
      description: 'Hỗ trợ chia nhỏ mục tiêu khi quá tải hoặc gợi ý quay lại nhẹ nhàng sau gián đoạn.',
    },
  };

  function computeAiCacheKey(feature, level, query) {
    const cleanFeature = String(feature || 'general')
      .toLowerCase()
      .replace(/[^a-z0-9_-]/g, '')
      .slice(0, 24) || 'general';
    const lvl = Number(level) || 1;
    const raw = String(query || '').trim().toLowerCase().replace(/\s+/g, ' ');
    let h = 0x811c9dc5;
    for (let i = 0; i < raw.length; i += 1) {
      h ^= raw.charCodeAt(i);
      h = Math.imul(h, 0x01000193);
    }
    return `ai_${cleanFeature}_h${lvl}_${(h >>> 0).toString(36)}`;
  }

  function buildAiCompanionPrompt({
    role = 'tutor',
    userMessage = '',
    level = 1,
    analytics = null,
    mistakes = [],
    gapDays = 0,
  } = {}) {
    const lvl = Math.min(6, Math.max(1, Number(level) || 1));
    const roleInfo = AI_COMPANION_ROLES[role] || AI_COMPANION_ROLES.tutor;
    const mistakeSample = Array.isArray(mistakes)
      ? mistakes
          .slice(0, 5)
          .map((m) => `${m.category || m.skill || 'other'}: ${String(m.prompt || '').slice(0, 60)}`)
          .join('; ')
      : '';
    const dueCount = Number(analytics?.dueCount) || 0;
    const masteredVocab = Number(analytics?.masteredVocab) || 0;
    const totalVocab = Number(analytics?.totalVocab) || 0;

    return `${AI_ETHICS_POLICY}
Vai trò hiện tại: ${roleInfo.label} — ${roleInfo.description}
Trình độ mục tiêu của học viên: HSK ${lvl} (chuẩn GF0025-2021).
Ngữ cảnh học tập hiện tại: Đã thuộc ${masteredVocab}/${totalVocab} từ; Thẻ SRS đến hạn: ${dueCount}; Số ngày gián đoạn: ${Number(gapDays) || 0}; Điểm yếu gần đây: ${mistakeSample || 'Chưa ghi nhận lỗi đáng kể'}.

Yêu cầu:
- Trả lời ngắn gọn, thực tế, dễ áp dụng (ưu tiên giải thích rõ bằng tiếng Việt kèm chữ Hán + Pinyin chuẩn khi đưa ví dụ tiếng Trung).
- Nếu vai trò là "companion", hãy chia nhỏ bước làm (10-15 phút) và động viên nhẹ nhàng không gây áp lực hay trách móc.
- Câu hỏi/tin nhắn từ học viên: "${String(userMessage || '').trim()}"`;
  }

  return {
    AI_ETHICS_POLICY,
    AI_COMPANION_ROLES,
    extractJsonFromText,
    validateAiOutput,
    buildWritingGradingPrompt,
    buildStudyCoachPrompt,
    buildAiCompanionPrompt,
    computeAiCacheKey,
  };
});
