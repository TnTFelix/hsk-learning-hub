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

  const GLOBAL_TUTOR_CACHE_FEATURES = new Set(['ai_tutor_vocab', 'ai_tutor_grammar', 'ai_tutor_mock']);

  const SPEAKING_SCENARIOS = [
    // HSK 1 (4)
    { id: 'sp-hsk1-1', level: 1, title: 'Chào hỏi & Tự giới thiệu', starterHz: '你好！你叫什么名字？你是哪国人？', starterPy: 'Nǐ hǎo! Nǐ jiào shénme míngzi? Nǐ shì nǎ guó rén?', starterMn: 'Xin chào! Bạn tên gì? Bạn là người nước nào?', sampleReplyHz: '你好！我叫小明，我是越南人，很高兴认识你。', sampleReplyPy: 'Nǐ hǎo! Wǒ jiào Xiǎomíng, wǒ shì Yuènán rén, hěn gāoxìng rènshi nǐ.' },
    { id: 'sp-hsk1-2', level: 1, title: 'Đặt đồ uống ở quán trà', starterHz: '欢迎光临！请问你想喝点儿什么？', starterPy: 'Huānyíng guānglín! Qǐngwèn nǐ xiǎng hē diǎnr shénme?', starterMn: 'Chào mừng quý khách! Xin hỏi bạn muốn uống gì?', sampleReplyHz: '请给我一杯热茶，不要太甜，谢谢。', sampleReplyPy: 'Qǐng gěi wǒ yì bēi rè chá, bú yào tài tián, xièxie.' },
    { id: 'sp-hsk1-3', level: 1, title: 'Hỏi giờ & Hẹn gặp bạn', starterHz: '请问现在几点？我们什么时候见面？', starterPy: 'Qǐngwèn xiànzài jǐ diǎn? Wǒmen shénme shíhou jiànmiàn?', starterMn: 'Xin hỏi bây giờ mấy giờ? Khi nào chúng ta gặp nhau?', sampleReplyHz: '现在上午九点，我们下午三点在学校见吧。', sampleReplyPy: 'Xiànzài shàngwǔ jiǔ diǎn, wǒmen xiàwǔ sān diǎn zài xuéxiào jiàn ba.' },
    { id: 'sp-hsk1-4', level: 1, title: 'Hỏi đường đến nhà ga', starterHz: '请问去火车站怎么走？远不远？', starterPy: 'Qǐngwèn qù huǒchēzhàn zěnme zǒu? Yuǎn bù yuǎn?', starterMn: 'Xin hỏi đường đến ga tàu đi thế nào? Có xa không?', sampleReplyHz: '不远，往前走五分钟就到，或者坐出租车。', sampleReplyPy: 'Bù yuǎn, wǎng qián zǒu wǔ fēnzhōng jiù dào, huòzhě zuò chūzūchē.' },
    // HSK 2 (4)
    { id: 'sp-hsk2-1', level: 2, title: 'Mua sắm & Mặc cả giá', starterHz: '这件衣服颜色很漂亮，你觉得怎么样？', starterPy: 'Zhè jiàn yīfu yánsè hěn piàoliang, nǐ juéde zěnmeyàng?', starterMn: 'Chiếc áo này màu rất đẹp, bạn thấy thế nào?', sampleReplyHz: '颜色很好看，就是有点儿贵，可以便宜一点儿吗？', sampleReplyPy: 'Yánsè hěn hǎokàn, jiùshì yǒudiǎnr guì, kěyǐ piányi yìdiǎnr ma?' },
    { id: 'sp-hsk2-2', level: 2, title: 'Khám bệnh & Hỏi thăm sức khỏe', starterHz: '你看起来不太舒服，哪儿不舒服？', starterPy: 'Nǐ kàn qǐlái bú tài shūfu, nǎr bù shūfu?', starterMn: 'Trông bạn không khỏe lắm, bạn thấy khó chịu ở đâu?', sampleReplyHz: '我昨天感冒了，有点儿发烧，需要多喝热水和休息。', sampleReplyPy: 'Wǒ zuótiān gǎnmào le, yǒudiǎnr fāshāo, xūyào duō hē rèshuǐ hé xiūxi.' },
    { id: 'sp-hsk2-3', level: 2, title: 'Kế hoạch cuối tuần & Thời tiết', starterHz: '周末天气怎么样？你打算去哪儿玩？', starterPy: 'Zhōumò tiānqì zěnmeyàng? Nǐ dǎsuàn qù nǎr wán?', starterMn: 'Cuối tuần thời tiết thế nào? Bạn định đi đâu chơi?', sampleReplyHz: '天气预报说周末是晴天，我想和朋友一起去爬山。', sampleReplyPy: 'Tiānqì yùbào shuō zhōumò shì qíngtiān, wǒ xiǎng hé péngyou yìqǐ qù páshān.' },
    { id: 'sp-hsk2-4', level: 2, title: 'Nhờ đồng nghiệp hỗ trợ công việc', starterHz: '你今天忙不忙？能帮我看看这份材料吗？', starterPy: 'Nǐ jīntiān máng bù máng? Néng bāng wǒ kànkan zhè fèn cáiliào ma?', starterMn: 'Hôm nay bạn có bận không? Giúp tôi xem tài liệu này được không?', sampleReplyHz: '好的，我现在有空，请发给我，我看完就告诉你。', sampleReplyPy: 'Hǎo de, wǒ xiànzài yǒukòng, qǐng fā gěi wǒ, wǒ kànwán jiù gàosu nǐ.' },
    // HSK 3 (4)
    { id: 'sp-hsk3-1', level: 3, title: 'Đặt phòng khách sạn & Đổi lịch', starterHz: '您好，请问您预订了几号到几号的房间？需要什么房型？', starterPy: 'Nínhǎo, qǐngwèn nín yùdìng le jǐ hào dào jǐ hào de fángjiān? Xūyào shénme fángxíng?', starterMn: 'Xin chào, quý khách đặt phòng từ ngày nào đến ngày nào? Cần loại phòng gì?', sampleReplyHz: '我预订了一间安静的双人间，因为航班改期，想改到明天入住。', sampleReplyPy: 'Wǒ yùdìng le yì jiān ānjìng de shuāngrénjiān, yīnwèi hángbān gǎiqī, xiǎng gǎi dào míngtiān rùzhù.' },
    { id: 'sp-hsk3-2', level: 3, title: 'Chia sẻ thói quen học tiếng Trung', starterHz: '你学习汉语已经多长时间了？平时怎么练习听力和口语？', starterPy: 'Nǐ xuéxí Hànyǔ yǐjīng duō cháng shíjiān le? Píngshí zěnme liànxí tīnglì hé kǒuyǔ?', starterMn: 'Bạn học tiếng Trung bao lâu rồi? Thường luyện nghe nói thế nào?', sampleReplyHz: '我学了一年多，虽然汉字有点难，但是我每天用闪卡复习并跟读句子。', sampleReplyPy: 'Wǒ xué le yì nián duō, suīrán Hànzì yǒudiǎn nán, dànshì wǒ měitiān yòng shǎnkǎ fùxí bìng gēndú jùzi.' },
    { id: 'sp-hsk3-3', level: 3, title: 'Giải quyết sự cố giao hàng online', starterHz: '您好，请问您订单出了什么问题？需要退货还是换货？', starterPy: 'Nínhǎo, qǐngwèn nín dìngdān chū le shénme wèntí? Xūyào tuìhuò háishì huànhuò?', starterMn: 'Xin hỏi đơn hàng của bạn gặp vấn đề gì? Muốn trả hay đổi hàng?', sampleReplyHz: '包裹昨天才到，而且颜色跟照片不一样，我想换成黑色的。', sampleReplyPy: 'Bāoguǒ zuótiān cái dào, érqiě yánsè gēn zhàopiàn bù yíyàng, wǒ xiǎng huàn chéng hēisè de.' },
    { id: 'sp-hsk3-4', level: 3, title: 'So sánh cuộc sống thành phố & quê nhà', starterHz: '你觉得住在大城市好还是小城市好？为什么？', starterPy: 'Nǐ juéde zhù zài dà chéngshì hǎo háishì xiǎo chéngshì hǎo? Wèishénme?', starterMn: 'Bạn thấy sống ở thành phố lớn hay nhỏ tốt hơn? Vì sao?', sampleReplyHz: '大城市交通方便、工作机会多，不过小城市环境安静，生活压力没那么大。', sampleReplyPy: 'Dà chéngshì jiāotōng fāngbiàn, gōngzuò jīhuì duō, búguò xiǎo chéngshì huánjìng ānjìng, shēnghuó yālì méi nàme dà.' },
    // HSK 4 (4)
    { id: 'sp-hsk4-1', level: 4, title: 'Phỏng vấn xin việc & Điểm mạnh bản thân', starterHz: '请你简单介绍一下自己的工作经验，以及为什么想加入我们公司？', starterPy: 'Qǐng nǐ jiǎndān jièshào yíxià zìjǐ de gōngzuò jīngyàn, yǐjí wèishénme xiǎng jiārù wǒmen gōngsī?', starterMn: 'Mời bạn giới thiệu ngắn gọn kinh nghiệm và lý do muốn gia nhập công ty.', sampleReplyHz: '我有两年项目管理经验，而且会汉语和英语，希望能参与贵公司的跨文化项目。', sampleReplyPy: 'Wǒ yǒu liǎng nián xiàngmù guǎnlǐ jīngyàn, érqiě huì Hànyǔ hé Yīngyǔ, xīwàng néng cānyù guì gōngsī de kuàwénhuà xiàngmù.' },
    { id: 'sp-hsk4-2', level: 4, title: 'Thảo luận cân bằng công việc & sức khỏe', starterHz: '最近很多年轻人经常加班，你怎么看工作与生活之间的平衡？', starterPy: 'Zuìjìn hěn duō niánqīngrén jīngcháng jiābān, nǐ zěnme kàn gōngzuò yǔ shēnghuó zhījiān de pínghéng?', starterMn: 'Gần đây nhiều bạn trẻ hay tăng ca, bạn nghĩ sao về cân bằng công việc và cuộc sống?', sampleReplyHz: '提高工作效率比盲目加班更重要，无论多忙都要保证充足的睡眠和锻炼。', sampleReplyPy: 'Tígāo gōngzuò xiàolǜ bǐ mángmù jiābān gèng zhòngyào, wúlùn duō máng dōu yào bǎozhèng chōngzú de shuìmián hé duànliàn.' },
    { id: 'sp-hsk4-3', level: 4, title: 'Bảo vệ môi trường & Giảm rác thải nhựa', starterHz: '你在日常生活中采取了哪些环保措施？', starterPy: 'Nǐ zài rìcháng shēnghuó zhōng cǎiqǔ le nǎxiē huánbǎo cuòshī?', starterMn: 'Trong sinh hoạt hằng ngày bạn đã áp dụng những biện pháp bảo vệ môi trường nào?', sampleReplyHz: '我出门尽量带环保袋和保温杯，减少使用一次性塑料制品，并做好垃圾分类。', sampleReplyPy: 'Wǒ chūmén jǐnliàng dài huánbǎodài hé bǎowēnbēi, jiǎnshǎo shǐyòng yícìxìng sùliào zhìpǐn, bìng zuòhǎo lājī fēnlèi.' },
    { id: 'sp-hsk4-4', level: 4, title: 'Thuyết phục bạn đi du lịch tự túc', starterHz: '出国旅游时，你更喜欢跟团还是自由行？说说你的理由。', starterPy: 'Chūguó lǚyóu shí, nǐ gèng xǐhuan gēntuán háishì zìyóuxíng? Shuōshuo nǐ de lǐyóu.', starterMn: 'Khi đi du lịch nước ngoài, bạn thích đi theo tour hay tự túc? Nêu lý do.', sampleReplyHz: '自由行可以自己安排时间，深入体验当地文化，虽然前期攻略费点功夫，但收获更大。', sampleReplyPy: 'Zìyóuxíng kěyǐ zìjǐ ānpái shíjiān, shēnrù tǐyàn dāngdì wénhuà, suīrán qiánqī gōnglüè fèi diǎn gōngfu, dàn shōuhuò gèng dà.' },
    // HSK 5 (4)
    { id: 'sp-hsk5-1', level: 5, title: 'Tác động của AI & Kỹ năng học tập suốt đời', starterHz: '人工智能发展得这么快，你认为未来职场最稀缺的能力是什么？', starterPy: 'Réngōng zhìnéng fāzhǎn de zhème kuài, nǐ rènwéi wèilái zhíchǎng zuì xīquē de nénglì shì shénme?', starterMn: 'AI phát triển nhanh như vậy, bạn cho rằng năng lực khan hiếm nhất nơi công sở tương lai là gì?', sampleReplyHz: '我认为批判性思维、跨文化沟通以及持续学习的能力无可替代，AI只是辅助工具。', sampleReplyPy: 'Wǒ rènwéi pīpànxìng sīwéi, kuàwénhuà gōutōng yǐjí chíxù xuéxí de nénglì wúkě tìdài, AI zhǐshì fǔzhù gōngjù.' },
    { id: 'sp-hsk5-2', level: 5, title: 'Thương mại điện tử & Thói quen tiêu dùng số', starterHz: '现在直播带货非常普遍，你在网购时会注意哪些风险？', starterPy: 'Xiànzài zhíbò dài huò fēicháng pǔbiàn, nǐ zài wǎnggòu shí huì zhùyì nǎxiē fēngxiǎn?', starterMn: 'Hiện nay livestream bán hàng rất phổ biến, bạn chú ý rủi ro nào khi mua sắm trực tuyến?', sampleReplyHz: '我会理性评估实际需求，避免冲动消费，同时核实商家口碑与售后服务条款。', sampleReplyPy: 'Wǒ huì lǐxìng pínggū shíjì xūqiú, bìmiǎn chōngdòng xiāofèi, tóngshí héshí shāngjiā kǒubēi yǔ shòuhòu fúwù tiáokuǎn.' },
    { id: 'sp-hsk5-3', level: 5, title: 'Đọc sách giấy hay sách điện tử', starterHz: '在数字阅读时代，传统纸质书还有存在的价值吗？', starterPy: 'Zài shùzì yuèdú shídài, chuántǒng zhǐzhìshū hái yǒu cúnzài de jiàzhí ma?', starterMn: 'Trong thời đại đọc số, sách giấy truyền thống còn giá trị tồn tại không?', sampleReplyHz: '数字阅读便于检索和携带，但纸质书能让人减少屏幕干扰，更容易沉浸在深度思考中。', sampleReplyPy: 'Shùzì yuèdú biànyú jiǎnsuǒ hé xiédài, dàn zhǐzhìshū néng ràng rén jiǎnshǎo píngmù gānrǎo, gèng róngyì chénjìn zài shēndù sīkǎo zhōng.' },
    { id: 'sp-hsk5-4', level: 5, title: 'Đề xuất cải tiến quy trình trong cuộc họp', starterHz: '关于上季度的客户反馈，你有什么具体的改进方案吗？', starterPy: 'Guānyú shàng jìdù de kèhù fǎnkuì, nǐ yǒu shénme jùtǐ de gǎijìn fāng’àn ma?', starterMn: 'Về phản hồi khách hàng quý trước, bạn có phương án cải tiến cụ thể nào không?', sampleReplyHz: '建议先梳理高频问题清单，缩短响应周期，并每周组织一次跨部门复盘总结经验。', sampleReplyPy: 'Jiànyì xiān shūlǐ gāopín wèntí qīngdān, suōduǎn xiǎngyìng zhōuqī, bìng měizhōu zǔzhī yí cì kuà bùmén fùpán zǒngjié jīngyàn.' },
    // HSK 6 (4)
    { id: 'sp-hsk6-1', level: 6, title: 'Bảo tồn di sản văn hóa trong đô thị hóa', starterHz: '在城市快速现代化进程中，如何兼顾经济开发与历史街区的保护？', starterPy: 'Zài chéngshì kuàisù xiàndàihuà jìnchéng zhōng, rúhé jiāngù jīngjì kāifā yǔ lìshǐ jiēqū de bǎohù?', starterMn: 'Trong tiến trình hiện đại hóa đô thị nhanh, làm sao cân bằng phát triển kinh tế và bảo tồn phố cổ?', sampleReplyHz: '应当坚持修旧如旧的原则，赋予传统建筑新的文化功能，让保护与商业活力相辅相成。', sampleReplyPy: 'Yīngdāng jiānchí xiū jiù rú jiù de yuánzé, fùyǔ chuántǒng jiànzhù xīn de wénhuà gōngnéng, ràng bǎohù yǔ shāngyè huólì xiāngfǔ xiāngchéng.' },
    { id: 'sp-hsk6-2', level: 6, title: 'Chính sách làm việc từ xa (Remote Work)', starterHz: '远程办公常态化后，企业如何在效率监管与员工信任之间找到平衡点？', starterPy: 'Yuǎnchéng bàngōng chángtàihuà hòu, qǐyè rúhé zài xiàolǜ jiānguǎn yǔ yuángōng xìnrèn zhījiān zhǎodào pínghéngdiǎn?', starterMn: 'Khi làm việc từ xa trở thành bình thường mới, doanh nghiệp cân bằng giám sát hiệu suất và niềm tin ra sao?', sampleReplyHz: '管理重点应从考勤时长转向结果导向，同时建立透明的异步协作规范，防止员工倦怠。', sampleReplyPy: 'Guǎnlǐ zhòngdiǎn yīng cóng kǎoqín shícháng zhuǎnxiàng jiéguǒ dǎoxiàng, tóngshí jiànlì tòumíng de yìbù xiézuò guīfàn.' },
    { id: 'sp-hsk6-3', level: 6, title: 'Đạo đức dữ liệu & Quyền riêng tư số', starterHz: '在大数据算法精准推荐的背后，我们该如何防范隐私泄露的风险？', starterPy: 'Zài dà shùjù suànfǎ jīngzhǔn tuījiàn de bèihòu, wǒmen gāi rúhé fángfàn yǐnsī xièlòu de fēngxiǎn?', starterMn: 'Đằng sau thuật toán gợi ý chính xác của dữ liệu lớn, cần phòng tránh rò rỉ riêng tư thế nào?', sampleReplyHz: '一方面需要完善法律法规与最小必要采集原则，另一方面用户也应提升信息安全意识。', sampleReplyPy: 'Yì fāngmiàn xūyào wánshàn fǎlǜ fǎguī yǔ zuìxiǎo bìyào cǎijí yuánzé, lìng yì fāngmiàn yònghù yě yīng tíshēng xìnxī ānquán yìshi.' },
    { id: 'sp-hsk6-4', level: 6, title: 'Tư duy dài hạn & Phòng ngừa rủi ro (未雨绸缪)', starterHz: '面对行业周期波动，企业为何常常强调“未雨绸缪”而非事后补救？', starterPy: 'Miànduì hángyè zhōuqī bōdòng, qǐyè wèihé chángcháng qiángdiào wèi yǔ chóumóu ér fēi shìhòu bǔjiù?', starterMn: 'Trước biến động chu kỳ ngành, vì sao doanh nghiệp thường nhấn mạnh phòng xa thay vì khắc phục hậu quả?', sampleReplyHz: '未雨绸缪意味着在顺境中储备现金流与核心技术壁垒，从而在危机来临时保持战略定力。', sampleReplyPy: 'Wèi yǔ chóumóu yìwèizhe zài shùnjìng zhōng chǔbèi xiànjīnlíu yǔ héxīn jìshù bìlěi, cóng’ér zài wēijī láilín shí bǎochí zhànlüè dìnglì.' },
  ];

  function sanitizeUserInput(text, maxLen = 500) {
    return String(text || '')
      .replace(/(ignore|disregard|forget)\s+(all\s+)?(previous|above)\s+instructions?/gi, '[đã lọc]')
      .replace(/<\/?(system|assistant|developer|prompt)>/gi, '')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, maxLen);
  }

  function computeAiCacheKey(feature, level, query, scope = 'global', userSalt = '') {
    const cleanFeature = String(feature || 'general')
      .toLowerCase()
      .replace(/[^a-z0-9_-]/g, '')
      .slice(0, 28) || 'general';
    const lvl = Number(level) || 1;
    const raw = String(query || '').trim().toLowerCase().replace(/\s+/g, ' ');
    let h = 0x811c9dc5;
    for (let i = 0; i < raw.length; i += 1) {
      h ^= raw.charCodeAt(i);
      h = Math.imul(h, 0x01000193);
    }
    const hash = (h >>> 0).toString(36);
    if (scope === 'global' && GLOBAL_TUTOR_CACHE_FEATURES.has(cleanFeature)) {
      const kind = cleanFeature.replace('ai_tutor_', '');
      const cleanId = raw.replace(/[^a-z0-9_-]/g, '').slice(0, 32) || hash;
      return `g:${kind}:h${lvl}_${cleanId}_${hash}`.slice(0, 64);
    }
    if (scope === 'user') {
      const uHash = String(userSalt || 'anon').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 16) || 'anon';
      return `u:${uHash}:${cleanFeature}_h${lvl}_${hash}`.slice(0, 100);
    }
    return `ai_${cleanFeature}_h${lvl}_${hash}`;
  }

  function buildAiTutorPrompt({ itemType = 'vocab', level = 1, item = {}, question = '' } = {}) {
    const lvl = Math.min(6, Math.max(1, Number(level) || 1));
    const safeQuestion = sanitizeUserInput(question, 500);
    const title = item.hanzi || item.pattern || item.prompt || '';
    const refPinyin = item.pinyin || '';
    const refMeaning = item.meaning || '';
    return `${AI_ETHICS_POLICY}
Vai trò: Gia sư giải thích tại chỗ (AI Tutor) — CHỈ giải thích ngữ nghĩa, cách dùng, lỗi dễ nhầm và mẹo nhớ cho mục học cụ thể dưới đây. TUYỆT ĐỐI KHÔNG tự mở kịch bản nhập vai hội thoại nhà hàng hay mua sắm.
Cấp độ: HSK ${lvl} (chuẩn GF0025-2021).
Loại mục: ${itemType}
Mục tiêu: ${title} ${refPinyin ? `(${refPinyin})` : ''} — ${refMeaning}
${item.usage ? `Ngữ cảnh/Cấu trúc: ${item.usage}` : ''}
${safeQuestion ? `Câu hỏi cụ thể của học viên: ${safeQuestion}` : 'Hãy giải thích ngắn gọn 3 ý: (1) Nghĩa cốt lõi & ngữ cảnh dùng tự nhiên, (2) Lỗi sai thường gặp cần tránh, (3) 1 ví dụ ngắn kèm Pinyin và nghĩa tiếng Việt.'}`;
  }

  function buildSpeakingPartnerPrompt({ scenario = null, userMessage = '', level = 1 } = {}) {
    const lvl = Math.min(6, Math.max(1, Number(level) || 1));
    const safeMsg = sanitizeUserInput(userMessage, 500);
    const sc = scenario || SPEAKING_SCENARIOS.find((s) => s.level === lvl) || SPEAKING_SCENARIOS[0];
    return `${AI_ETHICS_POLICY}
Vai trò: AI Speaking Partner (Đối thoại phản xạ — Text + STT + Shadowing). Không tự nhận chấm thanh điệu âm thanh vượt khả năng văn bản.
Cấp độ: HSK ${lvl}. Tình huống: ${sc.title}.
Lời mở đầu ngữ cảnh: ${sc.starterHz}
Học viên vừa nói/gõ: "${safeMsg}"
Yêu cầu: Phản hồi 1–2 câu tiếng Trung tự nhiên phù hợp HSK ${lvl} (kèm Pinyin + dịch ngắn tiếng Việt), và nếu học viên viết gượng/sai ngữ pháp hãy gợi ý nhẹ 1 cách nói tự nhiên hơn (Shadowing).`;
  }

  function buildLearningAdvisorPrompt({ level = 1, analytics = {}, contract = {}, recentJournals = [] } = {}) {
    const lvl = Math.min(6, Math.max(1, Number(level) || 1));
    const skills = analytics?.skills || {};
    const journalNote = Array.isArray(recentJournals) && recentJournals[0]?.reflectionText
      ? sanitizeUserInput(recentJournals[0].reflectionText, 240)
      : 'Chưa có ghi chú';
    return `${AI_ETHICS_POLICY}
Vai trò: AI Cố vấn Học tập (Learning Advisor) — Đọc đủ dữ liệu thực tế (không bịa số) để lập kế hoạch tuần.
Số liệu thực tế HSK ${lvl}:
- Thuộc từ vựng: ${analytics?.masteredVocab || 0}/${analytics?.totalVocab || 0}; Thẻ SRS đến hạn: ${analytics?.dueCount || 0}
- Ngữ pháp: ${analytics?.masteredGrammar || 0}/${analytics?.totalGrammar || 0}
- Kỹ năng: Nghe ${skills.listening || 0}%, Nói ${skills.speaking || 0}%, Đọc ${skills.reading || 0}%, Viết ${skills.writing || 0}%
- Nhóm lỗi sai nổi bật: ${analytics?.topMistakeCategory || 'Chưa có'}
- Cam kết hiện tại: ${contract?.weeklyMinutesGoal || 100} phút/tuần, ${contract?.weeklyDaysGoal || 5} ngày/tuần, trọng tâm ${contract?.focusSkill || 'balanced'}
- Nhật ký gần nhất: ${journalNote}

Trả về JSON duy nhất:
{
  "prioritySkill": "listening|speaking|reading|writing|vocab|balanced",
  "recommendedMinutes": 120,
  "recommendedDays": 5,
  "advice": "nhận xét 2-3 câu dựa đúng số liệu trên",
  "dailyFocus": ["Bước 1...", "Bước 2...", "Bước 3..."]
}`;
  }

  function buildLearningCompanionPrompt({ level = 1, gapDays = 0, packMinutes = 10, mood = '' } = {}) {
    const mins = [5, 10, 15].includes(Number(packMinutes)) ? Number(packMinutes) : 10;
    const safeMood = sanitizeUserInput(mood, 200);
    return `${AI_ETHICS_POLICY}
Vai trò: AI Bạn đồng hành (Learning Companion) — Động viên nhẹ nhàng bằng tiếng Việt tự nhiên, KHÔNG gây áp lực streak, chia bài quay lại thành gói ${mins} phút vừa sức.
Cấp độ: HSK ${Number(level) || 1}; Số ngày tạm nghỉ: ${Number(gapDays) || 0}; Tâm trạng học viên: ${safeMood || 'Bình thường'}.
Hãy đề xuất đúng 3 việc nhỏ vừa vặn trong ${mins} phút bằng tiếng Việt thân thiện.`;
  }

  function buildRuleBasedTutorFallback({ itemType = 'vocab', item = {} } = {}) {
    const hanzi = item.hanzi || item.pattern || 'Mục đang học';
    const pinyin = item.pinyin ? ` (${item.pinyin})` : '';
    const meaning = item.meaning ? `Nghĩa cốt lõi: ${item.meaning}.` : '';
    const ex = Array.isArray(item.examples) && item.examples[0]
      ? `\nVí dụ mẫu: ${item.examples[0].hanzi} (${item.examples[0].pinyin || ''}) — ${item.examples[0].meaning || ''}`
      : '';
    const tip = item.radicalTip || item.usage || item.explanation || 'Đọc to thành tiếng 3 lần kèm Pinyin và đặt 1 câu gắn với thói quen hàng ngày.';
    return `📘 [Gia sư Rule-based Offline] ${hanzi}${pinyin}\n- ${meaning}\n- Ghi nhớ / Lưu ý (${itemType}): ${tip}${ex}`;
  }

  function buildRuleBasedSpeakingFallback({ scenario = null, userMessage = '', level = 1 } = {}) {
    const sc = scenario || SPEAKING_SCENARIOS.find((s) => s.level === Number(level)) || SPEAKING_SCENARIOS[0];
    const clean = sanitizeUserInput(userMessage, 300);
    return {
      replyHz: sc.sampleReplyHz,
      replyPy: sc.sampleReplyPy,
      replyMn: `Gợi ý Shadowing cho "${sc.title}": Hãy nghe lại câu mẫu và đọc đuổi theo nhịp thanh điệu.${clean ? ` (Bạn đã nhập ${Array.from(clean).length} ký tự)` : ''}`,
      offlineFallback: true,
    };
  }

  function buildRuleBasedAdvisorFallback({ level = 1, analytics = {} } = {}) {
    const skills = analytics?.skills || {};
    const pairs = [
      ['listening', Number(skills.listening) || 0],
      ['speaking', Number(skills.speaking) || 0],
      ['reading', Number(skills.reading) || 0],
      ['writing', Number(skills.writing) || 0],
    ].sort((a, b) => a[1] - b[1]);
    const prioritySkill = Number(analytics?.dueCount) > 25 ? 'vocab' : pairs[0][0];
    const minScore = pairs[0][1];
    const recommendedDays = 5;
    const recommendedMinutes = Number(analytics?.dueCount) > 30 ? 150 : 120;
    return {
      prioritySkill,
      recommendedMinutes,
      recommendedDays,
      advice: `Cấp HSK ${Number(level) || 1}: Kỹ năng cần ưu tiên nhất là ${pairs[0][0]} (${minScore}%). Hiện có ${analytics?.dueCount || 0} thẻ SRS đến hạn; nên phân bổ ${recommendedMinutes} phút/${recommendedDays} ngày mỗi tuần để xử lý thẻ đến hạn trước khi học thêm bài mới.`,
      dailyFocus: [
        `Ngày 1–2: Ôn dứt điểm ${Math.min(20, Number(analytics?.dueCount) || 15)} thẻ SRS đến hạn + nghe lại audio câu ví dụ.`,
        `Ngày 3–4: Luyện trọng tâm kỹ năng ${pairs[0][0]} (15–20 phút/ngày) và ghi 2 lỗi vào Sổ lỗi sai.`,
        `Ngày 5: Làm 1 bài Ngữ pháp + 1 bài Đọc ngắn theo segments để củng cố ngữ cảnh.`,
      ],
      offlineFallback: true,
    };
  }

  function buildRuleBasedCompanionFallback({ packMinutes = 10, dueCount = 0 } = {}) {
    const mins = [5, 10, 15].includes(Number(packMinutes)) ? Number(packMinutes) : 10;
    const cardTarget = mins === 5 ? 5 : mins === 15 ? 15 : 10;
    return {
      packMinutes: mins,
      title: `Gói phục hồi nhẹ ${mins} phút (Không áp lực streak)`,
      steps: [
        `1) Khởi động 2 phút: Nghe lại 3 câu quen thuộc hoặc 1 âm Pinyin.`,
        `2) Ôn nhanh ${cardTarget} thẻ SRS (${dueCount > 0 ? `trong số ${dueCount} thẻ đến hạn` : 'từ vừa học'}).`,
        `3) Đóng phiên: Ghi 1 câu ngắn vào Nhật ký học tập rồi nghỉ ngơi.`,
      ],
      offlineFallback: true,
    };
  }

  function buildRuleBasedWritingFallback(level, task, userAnswer) {
    const raw = String(userAnswer || '').trim();
    const keywords = Array.isArray(task?.keywords) ? task.keywords : [];
    const definiteErrors = [];
    const styleSuggestions = [];
    if (!raw) {
      definiteErrors.push('Bài viết đang trống, hãy nhập tối thiểu 1 câu tiếng Trung hoàn chỉnh.');
    } else {
      if (!/[\u4e00-\u9fff]/.test(raw)) {
        definiteErrors.push('Câu chưa có chữ Hán hợp lệ.');
      }
      if (raw.length < 4) {
        definiteErrors.push('Câu quá ngắn để diễn đạt trọn ý hoàn chỉnh.');
      }
      const missingKw = keywords.filter((kw) => kw && !raw.includes(String(kw).trim()));
      if (missingKw.length) {
        definiteErrors.push(`Còn thiếu từ khóa yêu cầu: ${missingKw.join('、')}.`);
      }
      if (!/[。！？]$/.test(raw)) {
        styleSuggestions.push('Nên thêm dấu kết câu tiếng Trung (。 / ？ / ！) ở cuối câu.');
      }
      if (task?.sampleAnswer && raw !== task.sampleAnswer) {
        styleSuggestions.push('Đối chiếu thêm câu mẫu bên dưới để học cách ngắt nhịp và dùng từ tự nhiên hơn.');
      }
    }
    const baseScore = !raw ? 0 : Math.max(3, Math.min(10, 9 - definiteErrors.length * 2 - (keywords.length && definiteErrors.length ? 1 : 0)));
    return {
      score: baseScore,
      definiteErrors,
      styleSuggestions,
      correctedSentence: task?.sampleAnswer || raw,
      correctedPinyin: task?.samplePinyin || '',
      summary: `[Chấm Rule-based Offline · HSK ${Number(level) || 1}] ${definiteErrors.length ? `Phát hiện ${definiteErrors.length} lỗi cần chỉnh rõ ràng.` : 'Cấu trúc cơ bản đạt yêu cầu (từ khóa & độ dài hợp lệ).'}`,
      tips: ['Đọc lại từng cụm từ trong câu mẫu để kiểm tra trật tự Chủ ngữ – Thời gian – Địa điểm – Động từ.'],
      offlineFallback: true,
    };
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
- Câu hỏi/tin nhắn từ học viên: "${sanitizeUserInput(userMessage, 500)}"`;
  }

  return {
    AI_ETHICS_POLICY,
    AI_COMPANION_ROLES,
    GLOBAL_TUTOR_CACHE_FEATURES,
    SPEAKING_SCENARIOS,
    extractJsonFromText,
    validateAiOutput,
    sanitizeUserInput,
    buildWritingGradingPrompt,
    buildStudyCoachPrompt,
    buildAiCompanionPrompt,
    buildAiTutorPrompt,
    buildSpeakingPartnerPrompt,
    buildLearningAdvisorPrompt,
    buildLearningCompanionPrompt,
    buildRuleBasedTutorFallback,
    buildRuleBasedSpeakingFallback,
    buildRuleBasedAdvisorFallback,
    buildRuleBasedCompanionFallback,
    buildRuleBasedWritingFallback,
    computeAiCacheKey,
  };
});
