/* ==========================================================================
   HSK Learning & Practice Hub — HSK 3.0 Blueprint, HSKK Official Exams & Validator
   Pure zero-build UMD module (Browser globalThis.HSKK_DATA + Node CJS)
   ========================================================================== */

(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.HSKK_DATA = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window, function () {
  'use strict';

  const HSK30_EXAM_BLUEPRINT = {
    1: {
      level: 1,
      band: 'Sơ cấp (HSK 3.0 · Cấp 1)',
      examMinutes: 40,
      officialQuestions: 40,
      skills: ['Nghe hiểu (听力)', 'Đọc hiểu (阅读 · có Pinyin hỗ trợ)'],
      scoreMax: 200,
      passScore: 120,
      hskkPair: null,
      highlightNote: 'HSK 1 chuẩn 3.0 gồm 2 kỹ năng Nghe + Đọc (300 từ vựng tích lũy), chưa bắt buộc phần Viết tự luận.',
    },
    2: {
      level: 2,
      band: 'Sơ cấp (HSK 3.0 · Cấp 2)',
      examMinutes: 55,
      officialQuestions: 60,
      skills: ['Nghe hiểu (听力)', 'Đọc hiểu (阅读)', 'Viết câu cơ bản (书写 · mới ở HSK 3.0)'],
      scoreMax: 300,
      passScore: 180,
      hskkPair: null,
      highlightNote: 'Điểm mới HSK 3.0: HSK 2 bổ sung phần Viết câu cơ bản, tổng điểm 300 (đạt từ 180).',
    },
    3: {
      level: 3,
      band: 'Sơ cấp hoàn chỉnh (HSK 3.0 · Cấp 3)',
      examMinutes: 80,
      officialQuestions: 70,
      skills: ['Nghe hiểu (听力)', 'Đọc hiểu (阅读)', 'Viết (书写)', 'Kèm HSKK Sơ cấp'],
      scoreMax: 300,
      passScore: 180,
      hskkPair: 'so',
      highlightNote: 'HSK 3 chuẩn mới gồm Nghe · Đọc · Viết (300 điểm, đạt 180) và thi kèm HSKK Sơ cấp.',
    },
    4: {
      level: 4,
      band: 'Trung cấp (HSK 3.0 · Cấp 4)',
      examMinutes: 85,
      officialQuestions: 70,
      skills: ['Nghe hiểu (听力)', 'Đọc hiểu (阅读)', 'Viết câu & đoạn ngắn (书写)', 'Kèm HSKK Trung cấp'],
      scoreMax: 300,
      passScore: 180,
      hskkPair: 'trung',
      highlightNote: 'HSK 4 chuẩn 3.0 thi trên 3 kỹ năng (300 điểm, đạt 180) kết hợp thi bắt buộc HSKK Trung cấp.',
    },
    5: {
      level: 5,
      band: 'Trung cấp cao (HSK 3.0 · Cấp 5)',
      examMinutes: 110,
      officialQuestions: 72,
      skills: ['Nghe hiểu (听力)', 'Đọc hiểu (阅读)', 'Viết đoạn văn từ khóa (书写)', 'Kèm HSKK Trung/Cao cấp'],
      scoreMax: 300,
      passScore: 180,
      hskkPair: 'trung',
      highlightNote: 'HSK 5 kiểm tra đọc đoạn dài và viết đoạn văn theo từ khóa cho sẵn (tổng 300 điểm, đạt 180).',
    },
    6: {
      level: 6,
      band: 'Trung-Cao cấp (HSK 3.0 · Cấp 6)',
      examMinutes: 125,
      officialQuestions: 82,
      skills: ['Nghe hiểu (听力)', 'Đọc hiểu & Ngữ dụng (阅读)', 'Viết học thuật (书写)', 'Kèm HSKK Cao cấp'],
      scoreMax: 300,
      passScore: 180,
      hskkPair: 'cao',
      highlightNote: 'HSK 6 đánh giá toàn diện Nghe · Đọc · Viết học thuật (300 điểm, đạt 180) và đi kèm HSKK Cao cấp.',
    },
  };

  const TIERS = {
    so: {
      id: 'so',
      scoreKey: 'hskk-so',
      title: 'HSKK Sơ cấp (初级)',
      targetHsk: 'Tương đương HSK 1–3 (~200–600 từ)',
      durationMinutes: 20,
      prepMinutes: 7,
      officialQuestions: 27,
      totalScore: 100,
      passScore: 60,
      source: 'Chuẩn đề thi HSKK Sơ cấp (chinesetest.cn)',
      description: 'Đánh giá phản xạ khẩu ngữ cơ bản: Nghe & nhắc lại, Nghe & trả lời nhanh, và Trả lời câu hỏi mở (≥ 5 câu).',
      partsSummary: [
        'Phần 1: Nghe và nhắc lại (听后重复 · 35đ)',
        'Phần 2: Nghe và trả lời ngắn (听后回答 · 30đ)',
        'Phần 3: Trả lời câu hỏi mở ≥ 5 câu (回答问题 · 35đ)',
      ],
      exams: [
        {
          id: 'hskk-so-1',
          title: 'Đề chuẩn HSKK Sơ cấp – Số 1',
          durationMinutes: 20,
          parts: [
            {
              id: 'p1',
              title: 'Phần 1: Nghe và nhắc lại (听后重复)',
              instruction: 'Bấm nghe từng câu rồi đọc lại chính xác câu vừa nghe.',
              taskType: 'repeat',
              weight: 35,
              questions: [
                { id: 'so1-p1-1', targetHanzi: '他在看书。', pinyin: 'Tā zài kànshū.', meaning: 'Anh ấy đang đọc sách.' },
                { id: 'so1-p1-2', targetHanzi: '张小姐，请喝水。', pinyin: 'Zhāng xiǎojiě, qǐng hē shuǐ.', meaning: 'Cô Trương, mời uống nước.' },
                { id: 'so1-p1-3', targetHanzi: '这些东西不是我的。', pinyin: 'Zhèxiē dōngxi bú shì wǒ de.', meaning: 'Những đồ này không phải của tôi.' },
                { id: 'so1-p1-4', targetHanzi: '你的字写得真漂亮！', pinyin: 'Nǐ de zì xiě de zhēn piàoliang!', meaning: 'Chữ của bạn viết thật đẹp!' },
                { id: 'so1-p1-5', targetHanzi: '我家离机场有点儿远。', pinyin: 'Wǒ jiā lí jīchǎng yǒudiǎnr yuǎn.', meaning: 'Nhà tôi cách sân bay hơi xa một chút.' },
                { id: 'so1-p1-6', targetHanzi: '今天天气很好，我们去公园吧。', pinyin: 'Jīntiān tiānqì hěn hǎo, wǒmen qù gōngyuán ba.', meaning: 'Hôm nay thời tiết rất đẹp, chúng ta đi công viên nhé.' },
              ],
            },
            {
              id: 'p2',
              title: 'Phần 2: Nghe và trả lời câu hỏi (听后回答)',
              instruction: 'Bấm nghe câu hỏi và trả lời ngắn gọn, đúng trọng tâm bằng tiếng Trung.',
              taskType: 'listen_answer',
              weight: 30,
              questions: [
                {
                  id: 'so1-p2-1',
                  audioText: '一星期有多少天？',
                  pinyin: 'Yì xīngqī yǒu duōshao tiān?',
                  meaning: 'Một tuần có bao nhiêu ngày?',
                  keywords: ['七', '天'],
                  sampleAnswer: '一星期有七天。',
                  samplePinyin: 'Yì xīngqī yǒu qī tiān.',
                },
                {
                  id: 'so1-p2-2',
                  audioText: '你会做中国菜吗？',
                  pinyin: 'Nǐ huì zuò Zhōngguó cài ma?',
                  meaning: 'Bạn có biết nấu món Trung Quốc không?',
                  keywords: ['会', '做', '菜'],
                  sampleAnswer: '我会做一点儿中国菜，比如炒鸡蛋。',
                  samplePinyin: 'Wǒ huì zuò yìdiǎnr Zhōngguó cài, bǐrú chǎo jīdàn.',
                },
                {
                  id: 'so1-p2-3',
                  audioText: '今天天气怎么样？',
                  pinyin: 'Jīntiān tiānqì zěnmeyàng?',
                  meaning: 'Thời tiết hôm nay thế nào?',
                  keywords: ['天气', '好', '冷', '热', '晴'],
                  sampleAnswer: '今天天气很好，不冷也不热。',
                  samplePinyin: 'Jīntiān tiānqì hěn hǎo, bù lěng yě bú rè.',
                },
                {
                  id: 'so1-p2-4',
                  audioText: '你最喜欢什么运动？',
                  pinyin: 'Nǐ zuì xǐhuan shénme yùndòng?',
                  meaning: 'Bạn thích môn thể thao nào nhất?',
                  keywords: ['喜欢', '跑步', '游泳', '踢足球', '打篮球', '羽毛球'],
                  sampleAnswer: '我最喜欢跑步和踢足球。',
                  samplePinyin: 'Wǒ zuì xǐhuan pǎobù hé tī zúqiú.',
                },
                {
                  id: 'so1-p2-5',
                  audioText: '你每天早上几点起床？',
                  pinyin: 'Nǐ měitiān zǎoshang jǐ diǎn qǐchuáng?',
                  meaning: 'Mỗi sáng bạn thức dậy lúc mấy giờ?',
                  keywords: ['点', '起床'],
                  sampleAnswer: '我每天早上六点半起床。',
                  samplePinyin: 'Wǒ měitiān zǎoshang liù diǎn bàn qǐchuáng.',
                },
              ],
            },
            {
              id: 'p3',
              title: 'Phần 3: Trả lời câu hỏi (回答问题)',
              instruction: 'Đọc câu hỏi (có Pinyin) và trình bày câu trả lời tối thiểu 5 câu tiếng Trung.',
              taskType: 'open_question',
              weight: 35,
              questions: [
                {
                  id: 'so1-p3-1',
                  promptHanzi: '请介绍一下你的一个好朋友。',
                  promptPinyin: 'Qǐng jièshào yíxià nǐ de yí gè hǎo péngyou.',
                  meaning: 'Hãy giới thiệu một người bạn tốt của bạn.',
                  outline: ['Tên bạn ấy là gì, quen nhau ở đâu?', 'Tính cách và sở thích của bạn ấy?', 'Hai bạn thường làm gì cùng nhau?'],
                  keywords: ['朋友', '叫', '喜欢', '一起'],
                  sampleAnswer: '我有一个好朋友叫小兰，我们是大学同学。她今年二十岁，性格非常热情、开朗。她很喜欢看电影和听音乐，学习也很努力。周末的时候，我们常常一起去图书馆学习，或者去咖啡馆聊天。有这样的好朋友，我感到非常高兴。',
                  samplePinyin: 'Wǒ yǒu yí gè hǎo péngyou jiào Xiǎolán, wǒmen shì dàxué tóngxué...',
                },
                {
                  id: 'so1-p3-2',
                  promptHanzi: '医生这个工作怎么样？为什么？',
                  promptPinyin: 'Yīshēng zhège gōngzuò zěnmeyàng? Wèishénme?',
                  meaning: 'Công việc bác sĩ thế nào? Vì sao?',
                  outline: ['Nhận xét chung (bận rộn, quan trọng)', 'Bác sĩ giúp đỡ mọi người thế nào?', 'Cảm nghĩ của bản thân'],
                  keywords: ['医生', '工作', '医院', '帮助', '因为'],
                  sampleAnswer: '我觉得医生是一个非常好的工作，也非常重要。虽然医生每天在医院工作很忙、很累，但是他们可以帮助很多生病的人恢复健康。我小时候生病去医院，医生都非常温柔地照顾我。所以我觉得医生是一个很伟大的职业，我很尊重他们。',
                  samplePinyin: 'Wǒ juéde yīshēng shì yí gè fēicháng hǎo de gōngzuò...',
                },
              ],
            },
          ],
        },
        {
          id: 'hskk-so-2',
          title: 'Đề chuẩn HSKK Sơ cấp – Số 2',
          durationMinutes: 20,
          parts: [
            {
              id: 'p1',
              title: 'Phần 1: Nghe và nhắc lại (听后重复)',
              instruction: 'Nghe từng câu mẫu và nhắc lại thật rõ thanh điệu.',
              taskType: 'repeat',
              weight: 35,
              questions: [
                { id: 'so2-p1-1', targetHanzi: '请问，现在几点了？', pinyin: 'Qǐngwèn, xiànzài jǐ diǎn le?', meaning: 'Xin hỏi, bây giờ là mấy giờ rồi?' },
                { id: 'so2-p1-2', targetHanzi: '我买了一件白色的衣服。', pinyin: 'Wǒ mǎi le yí jiàn báisè de yīfu.', meaning: 'Tôi đã mua một chiếc áo màu trắng.' },
                { id: 'so2-p1-3', targetHanzi: '弟弟在房间里听音乐呢。', pinyin: 'Dìdi zài fángjiān li tīng yīnyuè ne.', meaning: 'Em trai đang nghe nhạc trong phòng.' },
                { id: 'so2-p1-4', targetHanzi: '明天上午我有一个汉语考试。', pinyin: 'Míngtiān shàngwǔ wǒ yǒu yí gè Hànyǔ kǎoshì.', meaning: 'Sáng mai tôi có một kỳ thi tiếng Trung.' },
                { id: 'so2-p1-5', targetHanzi: '妈妈做的面条真好吃！', pinyin: 'Māma zuò de miàntiáo zhēn hǎochī!', meaning: 'Mì mẹ nấu thật ngon!' },
                { id: 'so2-p1-6', targetHanzi: '我们坐出租车去火车站吧。', pinyin: 'Wǒmen zuò chūzūchē qù huǒchēzhàn ba.', meaning: 'Chúng ta đi taxi ra ga tàu hỏa nhé.' },
              ],
            },
            {
              id: 'p2',
              title: 'Phần 2: Nghe và trả lời câu hỏi (听后回答)',
              instruction: 'Nghe câu hỏi và phản xạ trả lời tự nhiên bằng tiếng Trung.',
              taskType: 'listen_answer',
              weight: 30,
              questions: [
                {
                  id: 'so2-p2-1',
                  audioText: '你家有几口人？',
                  pinyin: 'Nǐ jiā yǒu jǐ kǒu rén?',
                  meaning: 'Gia đình bạn có mấy người?',
                  keywords: ['家', '口', '人'],
                  sampleAnswer: '我家有四口人：爸爸、妈妈、姐姐和我。',
                  samplePinyin: 'Wǒ jiā yǒu sì kǒu rén: bàba, māma, jiějie hé wǒ.',
                },
                {
                  id: 'so2-p2-2',
                  audioText: '你喜欢喝茶还是喝咖啡？',
                  pinyin: 'Nǐ xǐhuan hē chá háishi hē kāfēi?',
                  meaning: 'Bạn thích uống trà hay uống cà phê?',
                  keywords: ['喜欢', '喝', '茶', '咖啡'],
                  sampleAnswer: '我更喜欢喝茶，每天早上都喝一杯热茶。',
                  samplePinyin: 'Wǒ gèng xǐhuan hē chá, měitiān zǎoshang dōu hē yì bēi rè chá.',
                },
                {
                  id: 'so2-p2-3',
                  audioText: '周末你常做什么？',
                  pinyin: 'Zhōumò nǐ cháng zuò shénme?',
                  meaning: 'Cuối tuần bạn thường làm gì?',
                  keywords: ['周末', '去', '看', '学', '吃'],
                  sampleAnswer: '周末我常常在家看书，或者和朋友去买东西。',
                  samplePinyin: 'Zhōumò wǒ chángcháng zài jiā kànshū, huòzhě hé péngyou qù mǎi dōngxi.',
                },
                {
                  id: 'so2-p2-4',
                  audioText: '你学汉语多长时间了？',
                  pinyin: 'Nǐ xué Hànyǔ duō cháng shíjiān le?',
                  meaning: 'Bạn học tiếng Trung bao lâu rồi?',
                  keywords: ['学', '汉语', '月', '年'],
                  sampleAnswer: '我学汉语半年了，我觉得汉语很有意思。',
                  samplePinyin: 'Wǒ xué Hànyǔ bàn nián le, wǒ juéde Hànyǔ hěn yǒuyìsi.',
                },
                {
                  id: 'so2-p2-5',
                  audioText: '你去过中国吗？',
                  pinyin: 'Nǐ qù guo Zhōngguó ma?',
                  meaning: 'Bạn từng đi Trung Quốc chưa?',
                  keywords: ['去', '过', '中国'],
                  sampleAnswer: '我还没去过中国，但是以后很想去北京旅游。',
                  samplePinyin: 'Wǒ hái méi qù guo Zhōngguó, dànshì yǐhòu hěn xiǎng qù Běijīng lǚyóu.',
                },
              ],
            },
            {
              id: 'p3',
              title: 'Phần 3: Trả lời câu hỏi (回答问题)',
              instruction: 'Trả lời mỗi câu tối thiểu 5 câu tiếng Trung mạch lạc.',
              taskType: 'open_question',
              weight: 35,
              questions: [
                {
                  id: 'so2-p3-1',
                  promptHanzi: '你最喜欢哪个季节？为什么？',
                  promptPinyin: 'Nǐ zuì xǐhuan nǎ gè jìjié? Wèishénme?',
                  meaning: 'Bạn thích mùa nào nhất? Vì sao?',
                  outline: ['Nêu mùa yêu thích', 'Mô tả thời tiết mùa đó', 'Các hoạt động bạn thích làm vào mùa này'],
                  keywords: ['喜欢', '天气', '因为', '所以'],
                  sampleAnswer: '在一年四个季节中，我最喜欢秋天。因为秋天的天气不冷也不热，非常凉爽。风轻轻地吹，树叶都变成黄色，风景特别漂亮。秋天的时候，我常常和朋友一起去爬山或者拍照片。每次到了秋天，我的心情都非常好。',
                  samplePinyin: 'Zài yì nián sì gè jìjié zhōng, wǒ zuì xǐhuan qiūtiān...',
                },
                {
                  id: 'so2-p3-2',
                  promptHanzi: '平时你喜欢看什么书或者电影？',
                  promptPinyin: 'Píngshí nǐ xǐhuan kàn shénme shū huòzhě diànyǐng?',
                  meaning: 'Bình thường bạn thích đọc sách hay xem phim gì?',
                  outline: ['Thể loại sách/phim yêu thích', 'Thời gian bạn thường đọc/xem', 'Lợi ích mang lại cho việc học tiếng Trung'],
                  keywords: ['喜欢', '看', '电影', '书', '汉语'],
                  sampleAnswer: '平时我非常喜欢看中国电影和简单的小说。下班或者下课以后，我每天看半个小时。看电影不仅能让我放松休息，而且能帮我学习很多常用的汉语词和发音。我特别喜欢看家庭故事的电影，觉得既感人又有意思。',
                  samplePinyin: 'Píngshí wǒ fēicháng xǐhuan kàn Zhōngguó diànyǐng hé jiǎndān de xiǎoshuō...',
                },
              ],
            },
          ],
        },
      ],
    },

    trung: {
      id: 'trung',
      scoreKey: 'hskk-trung',
      title: 'HSKK Trung cấp (中级)',
      targetHsk: 'Tương đương HSK 4 (~900–1.500 từ)',
      durationMinutes: 23,
      prepMinutes: 10,
      officialQuestions: 14,
      totalScore: 100,
      passScore: 60,
      source: 'Chuẩn đề thi HSKK Trung cấp (chinesetest.cn)',
      description: 'Đánh giá khả năng phản xạ câu phức, miêu tả tranh (看图说话) trong 2 phút và bày tỏ quan điểm cá nhân.',
      partsSummary: [
        'Phần 1: Nghe và nhắc lại câu dài (听后重复 · 35đ)',
        'Phần 2: Miêu tả tranh (看图说话 · 30đ · 2 phút/tranh)',
        'Phần 3: Trả lời câu hỏi mở rộng (回答问题 · 35đ)',
      ],
      exams: [
        {
          id: 'hskk-trung-1',
          title: 'Đề chuẩn HSKK Trung cấp – Số 1',
          durationMinutes: 23,
          parts: [
            {
              id: 'p1',
              title: 'Phần 1: Nghe và nhắc lại (听后重复)',
              instruction: 'Nghe câu dài và nhắc lại chính xác từng từ, giữ đúng ngữ điệu.',
              taskType: 'repeat',
              weight: 35,
              questions: [
                { id: 'tr1-p1-1', targetHanzi: '虽然今天下雨了，但是我还是坚持去图书馆复习。', pinyin: 'Suīrán jīntiān xiàyǔ le, dànshì wǒ háishi jiānchí qù túshūguǎn fùxí.', meaning: 'Tuy hôm nay trời mưa nhưng tôi vẫn kiên trì đến thư viện ôn tập.' },
                { id: 'tr1-p1-2', targetHanzi: '请你把桌子上那份重要的材料发到我的邮箱里。', pinyin: 'Qǐng nǐ bǎ zhuōzi shàng nà fèn zhòngyào de cáiliào fā dào wǒ de yóuxiāng li.', meaning: 'Làm ơn gửi tập tài liệu quan trọng trên bàn vào hòm thư của tôi.' },
                { id: 'tr1-p1-3', targetHanzi: '只要每天认真练习半个小时，你的口语一定会越来越好。', pinyin: 'Zhǐyào měitiān rènzhēn liànxí bàn gè xiǎoshí, nǐ de kǒuyǔ yídìng huì yuèláiyuè hǎo.', meaning: 'Chỉ cần mỗi ngày chăm chỉ luyện nửa tiếng, khẩu ngữ của bạn nhất định sẽ ngày càng tốt hơn.' },
                { id: 'tr1-p1-4', targetHanzi: '这个周末我们打算和同学一起去郊外爬山和野餐。', pinyin: 'Zhège zhōumò wǒmen dǎsuàn hé tóngxué yìqǐ qù jiāowài páshān hé yěcān.', meaning: 'Cuối tuần này chúng tôi dự định cùng bạn học đi ngoại ô leo núi và dã ngoại.' },
                { id: 'tr1-p1-5', targetHanzi: '他不仅工作非常努力，而且还常常热心帮助新同事。', pinyin: 'Tā bùjǐn gōngzuò fēicháng nǔlì, érqiě hái chángcháng rèxīn bāngzhù xīn tóngshì.', meaning: 'Anh ấy không chỉ làm việc rất chăm chỉ mà còn hay nhiệt tình giúp đồng nghiệp mới.' },
              ],
            },
            {
              id: 'p2',
              title: 'Phần 2: Miêu tả tranh (看图说话)',
              instruction: 'Quan sát bức tranh dưới đây, sắp xếp ý và nói đoạn miêu tả hoàn chỉnh (gợi ý 6–8 câu).',
              taskType: 'picture_talk',
              weight: 30,
              questions: [
                {
                  id: 'tr1-p2-1',
                  sceneId: 'library_study',
                  sceneCaption: 'Tranh 1: Hai bạn trẻ cùng đọc sách và ghi chép trên bàn học ở thư viện.',
                  outline: ['Địa điểm & nhân vật (Ai đang ở đâu?)', 'Họ đang làm gì? Trên bàn có những đồ vật nào?', 'Cảm nhận về thái độ học tập & ý nghĩa'],
                  keywords: ['图书馆', '看书', '笔记', '认真', '讨论'],
                  sampleAnswer: '在这张图片里，有一位男生和一位女生正在安静的图书馆里一起学习。桌子上放着几本厚厚的书、笔记本和电脑。他们看书看得非常认真，一边阅读一边互相讨论问题，记下重点内容。我觉得大家一起学习不仅能提高效率，还能互相鼓励，是很好的学习方式。',
                  samplePinyin: 'Zài zhè zhāng túpiàn li, yǒu yí wèi nánshēng hé yí wèi nǚshēng zhèngzài ānjìng de túshūguǎn li yìqǐ xuéxí...',
                },
                {
                  id: 'tr1-p2-2',
                  sceneId: 'family_birthday',
                  sceneCaption: 'Tranh 2: Cả gia đình quây quần bên bàn ăn chúc mừng sinh nhật với bánh kem thắp nến.',
                  outline: ['Bối cảnh buổi tiệc (Ai tham gia?)', 'Trên bàn có gì? Mọi người biểu cảm ra sao?', 'Suy nghĩ về tình cảm gia đình'],
                  keywords: ['生日', '蛋糕', '家人', '高兴', '幸福'],
                  sampleAnswer: '图片里展示了一个非常温馨的家庭聚会。爸爸、妈妈和孩子们正围坐在餐桌旁边，桌子上摆着一个漂亮的生日蛋糕，上面插着点燃的蜡烛。大家都面带微笑，看起来开心极了。无论平时工作多忙，一家人能聚在一起过生日，真的让人感到非常幸福和温暖。',
                  samplePinyin: 'Túpiàn li zhǎnshì le yí gè fēicháng wēnxīn de jiātíng jùhuì...',
                },
              ],
            },
            {
              id: 'p3',
              title: 'Phần 3: Trả lời câu hỏi (回答问题)',
              instruction: 'Đọc câu hỏi và trình bày quan điểm cá nhân rõ ràng, có lý lẽ và ví dụ minh họa.',
              taskType: 'open_question',
              weight: 35,
              questions: [
                {
                  id: 'tr1-p3-1',
                  promptHanzi: '周末你一般是怎么安排的？',
                  promptPinyin: 'Zhōumò nǐ yìbān shì zěnme ānpái de?',
                  meaning: 'Cuối tuần bạn thường sắp xếp thời gian thế nào?',
                  outline: ['Nêu thói quen sáng / chiều / tối cuối tuần', 'Cân bằng giữa nghỉ ngơi, thể thao và học tập', 'Kết luận vì sao cách sắp xếp này hiệu quả'],
                  keywords: ['周末', '安排', '休息', '运动', '学习'],
                  sampleAnswer: '我一般把周末分为休息和充电两部分。星期六上午我会睡个懒觉，然后打扫房间、洗衣服。下午我喜欢去公园跑步或者和朋友喝茶聊天，放松一下一周的工作压力。到了星期天，我会安排两个小时复习汉语生词、练习口语，顺便准备下周的计划。这样安排既轻松又充实。',
                  samplePinyin: 'Wǒ yìbān bǎ zhōumò fēnwéi xiūxi hé chōngdiàn liǎng bùfen...',
                },
                {
                  id: 'tr1-p3-2',
                  promptHanzi: '交朋友时，你最看重对方什么品质？为什么？',
                  promptPinyin: 'Jiāo péngyou shí, nǐ zuì kànzhòng duìfāng shénme pǐnzhì? Wèishénme?',
                  meaning: 'Khi kết bạn, bạn coi trọng phẩm chất nào nhất ở đối phương? Vì sao?',
                  outline: ['Nêu 1–2 phẩm chất cốt lõi (真诚 chân thành / 可靠 đáng tin)', 'Giải thích lý do + ví dụ ngắn', 'Kết luận về tình bạn lâu dài'],
                  keywords: ['朋友', '真诚', '信任', '互相', '帮助'],
                  sampleAnswer: '交朋友的时候，我最看重的是“真诚”和“守信用”。我觉得不管一个人的性格是安静还是外向，只要他待人真诚、答应别人的事能做到，就值得深交。生活中难免会遇到困难，真诚的朋友不会只在顺利时出现，而是会在你需要时给予真心帮助和信任。',
                  samplePinyin: 'Jiāo péngyou de shíhou, wǒ zuì kànzhòng de shì zhēnchéng hé shǒu xìnyòng...',
                },
              ],
            },
          ],
        },
        {
          id: 'hskk-trung-2',
          title: 'Đề chuẩn HSKK Trung cấp – Số 2',
          durationMinutes: 23,
          parts: [
            {
              id: 'p1',
              title: 'Phần 1: Nghe và nhắc lại (听后重复)',
              instruction: 'Nghe từng câu và nhắc lại đầy đủ cấu trúc câu.',
              taskType: 'repeat',
              weight: 35,
              questions: [
                { id: 'tr2-p1-1', targetHanzi: '由于堵车很严重，我们坐地铁去火车站可能更快一些。', pinyin: 'Yóuyú dǔchē hěn yánzhòng, wǒmen zuò dìtiě qù huǒchēzhàn kěnéng gèng kuài yìxiē.', meaning: 'Do tắc đường rất nghiêm trọng, chúng ta đi tàu điện ngầm ra ga tàu có lẽ nhanh hơn.' },
                { id: 'tr2-p1-2', targetHanzi: '不管遇到什么麻烦，大家都要保持冷静，慢慢想办法解决。', pinyin: 'Bùguǎn yùdào shénme máfan, dàjiā dōu yào bǎochí lěngjìng, mànmàn xiǎng bànfǎ jiějué.', meaning: 'Bất kể gặp rắc rối gì, mọi người đều phải giữ bình tĩnh, từ từ tìm cách giải quyết.' },
                { id: 'tr2-p1-3', targetHanzi: '刚来到一个新的城市生活，刚开始难免会觉得有些不习惯。', pinyin: 'Gāng láidào yí gè xīn de chéngshì shēnghuó, gāng kāishǐ nánmiǎn huì juéde yǒuxiē bù xíguàn.', meaning: 'Mới đến một thành phố mới sinh sống, ban đầu khó tránh khỏi cảm thấy hơi chưa quen.' },
                { id: 'tr2-p1-4', targetHanzi: '医生建议我每天早睡早起，还要少看手机，多注意保护眼睛。', pinyin: 'Yīshēng jiànyì wǒ měitiān zǎoshuì zǎoqǐ, hái yào shǎo kàn shǒujī, duō zhùyì bǎohù yǎnjing.', meaning: 'Bác sĩ khuyên tôi mỗi ngày ngủ sớm dậy sớm, ít nhìn điện thoại và chú ý bảo vệ mắt.' },
                { id: 'tr2-p1-5', targetHanzi: '这次比赛虽然没有拿到第一名，但我们学到了很多宝贵的经验。', pinyin: 'Zhè cì bǐsài suīrán méiyǒu nádào dì yī míng, dàn wǒmen xuédào le hěn duō bǎoguì de jīngyàn.', meaning: 'Cuộc thi lần này tuy không giành giải Nhất nhưng chúng tôi học được rất nhiều kinh nghiệm quý báu.' },
              ],
            },
            {
              id: 'p2',
              title: 'Phần 2: Miêu tả tranh (看图说话)',
              instruction: 'Quan sát tranh minh họa và miêu tả mạch lạc bằng tiếng Trung.',
              taskType: 'picture_talk',
              weight: 30,
              questions: [
                {
                  id: 'tr2-p2-1',
                  sceneId: 'park_jogging',
                  sceneCaption: 'Tranh 1: Hai người đang chạy bộ buổi sáng trong công viên có cây xanh và mặt trời mọc.',
                  outline: ['Thời gian & khung cảnh công viên', 'Hoạt động của hai người trong tranh', 'Lợi ích của việc tập thể dục buổi sáng'],
                  keywords: ['公园', '早上', '跑步', '空气', '健康'],
                  sampleAnswer: '在清晨的公园里，太阳刚刚升起来，空气非常清新。有两位年轻人穿着运动服，正沿着绿树成荫的小路一起跑步。他们看起来精力充沛。现在大家平时学习工作都很忙，每天早上抽半小时到公园锻炼身体，不仅能增强体质，还能让一天的心情都很愉快。',
                  samplePinyin: 'Zài qīngchén de gōngyuán li, tàiyáng gānggāng shēng qǐlái...',
                },
                {
                  id: 'tr2-p2-2',
                  sceneId: 'clothes_shop',
                  sceneCaption: 'Tranh 2: Khách hàng đang xem và chọn thử áo tại cửa hàng quần áo, nhân viên mỉm cười tư vấn.',
                  outline: ['Địa điểm: cửa hàng quần áo', 'Hành động của người mua và nhân viên', 'Nhận xét về trải nghiệm mua sắm'],
                  keywords: ['商店', '衣服', '颜色', '服务员', '合适'],
                  sampleAnswer: '这张图画的是一家明亮的服装店。一位顾客正在认真地挑选挂在架子上的衣服，旁边的服务员面带微笑，热情地给她介绍衣服的款式和尺码。虽然现在网上购物很方便，但在实体店里能亲自试穿，看看颜色和大小是不是真正合适，也是一种很好的体验。',
                  samplePinyin: 'Zhè zhāng tú huà de shì yì jiā míngliàng de fúzhuāngdiàn...',
                },
              ],
            },
            {
              id: 'p3',
              title: 'Phần 3: Trả lời câu hỏi (回答问题)',
              instruction: 'Nêu quan điểm và lập luận đầy đủ trong khoảng 2 phút mỗi câu.',
              taskType: 'open_question',
              weight: 35,
              questions: [
                {
                  id: 'tr2-p3-1',
                  promptHanzi: '你更喜欢网上购物还是去商店买东西？为什么？',
                  promptPinyin: 'Nǐ gèng xǐhuan wǎngshàng gòuwù háishi qù shāngdiàn mǎi dōngxi? Wèishénme?',
                  meaning: 'Bạn thích mua sắm online hay ra cửa hàng mua trực tiếp hơn? Vì sao?',
                  outline: ['Chọn lựa chọn ưu tiên', 'So sánh ưu/nhược điểm (tiện lợi, giá cả vs chất lượng, thử trực tiếp)', 'Thói quen mua sắm của bản thân'],
                  keywords: ['网上购物', '商店', '方便', '便宜', '质量'],
                  sampleAnswer: '这两种方式各有优点，但我平时更经常网上购物。因为工作很忙，网购非常省时间，在手机上就能比较不同品牌的价格和评价，而且选择特别多。不过买鞋子或者正式的衣服时，我还是喜欢去商店亲自试穿，这样可以确保大小合适、质量放心。',
                  samplePinyin: 'Zhè liǎng zhǒng fāngshì gè yǒu yōudiǎn, dàn wǒ píngshí gèng jīngcháng wǎngshàng gòuwù...',
                },
                {
                  id: 'tr2-p3-2',
                  promptHanzi: '父亲或母亲过生日时，你想送什么礼物？',
                  promptPinyin: 'Fùqīn huò mǔqīn guò shēngrì shí, nǐ xiǎng sòng shénme lǐwù?',
                  meaning: 'Khi bố hoặc mẹ đón sinh nhật, bạn muốn tặng món quà gì?',
                  outline: ['Món quà dự định tặng', 'Lý do chọn món quà đó', 'Điều quan trọng nhất đối với cha mẹ'],
                  keywords: ['生日', '礼物', '健康', '陪', '开心'],
                  sampleAnswer: '妈妈过生日的时候，我想送她一件保暖又好看的衣服，再亲手给她做一顿丰盛的晚饭。因为妈妈平时总是照顾家里人，很少给自己买新东西。其实我觉得对父母来说，最珍贵的礼物不是多贵重的东西，而是孩子多抽时间陪在他们身边，一家人开开心心地聊聊天。',
                  samplePinyin: 'Māma guò shēngrì de shíhou, wǒ xiǎng sòng tā yí jiàn bǎonuǎn yòu hǎokàn de yīfu...',
                },
              ],
            },
          ],
        },
      ],
    },

    cao: {
      id: 'cao',
      scoreKey: 'hskk-cao',
      title: 'HSKK Cao cấp (高级)',
      targetHsk: 'Tương đương HSK 5–6 (≥ 3.000 từ)',
      durationMinutes: 24,
      prepMinutes: 10,
      officialQuestions: 6,
      totalScore: 100,
      passScore: 60,
      source: 'Chuẩn đề thi HSKK Cao cấp (chinesetest.cn)',
      description: 'Kiểm tra năng lực nghe thuật lại đoạn văn (听后复述), đọc diễn cảm văn bản học thuật (朗读) và biện luận xã hội.',
      partsSummary: [
        'Phần 1: Nghe đoạn văn và thuật lại (听后复述 · 35đ)',
        'Phần 2: Đọc to đoạn văn chuẩn ngữ điệu (朗读 · 30đ)',
        'Phần 3: Trình bày quan điểm chuyên sâu (回答问题 · 35đ)',
      ],
      exams: [
        {
          id: 'hskk-cao-1',
          title: 'Đề chuẩn HSKK Cao cấp – Số 1',
          durationMinutes: 24,
          parts: [
            {
              id: 'p1',
              title: 'Phần 1: Nghe và thuật lại (听后复述)',
              instruction: 'Bấm nghe đoạn văn/câu chuyện mẫu rồi thuật lại đầy đủ ý chính và bài học bằng lời của bạn.',
              taskType: 'retell',
              weight: 35,
              questions: [
                {
                  id: 'cao1-p1-1',
                  audioText: '有个盲人在夜晚走路的时候，手里总是提着一盏明亮的灯笼。别人见了觉得很奇怪，就问他：“你自己看不见，为什么还要提着灯笼走路呢？”盲人微笑着回答说：“我提灯笼虽然不能给自己照明，却可以为别人照亮道路，同时也能让别人看见我，避免撞到一起。其实照亮别人，也是在保护自己。”',
                  pinyin: 'Yǒu gè mángrén zài yèwǎn zǒulù de shíhou, shǒulǐ zǒngshì tí zhe yì zhǎn míngliàng de dēnglóng...',
                  meaning: 'Câu chuyện người mù xách đèn lồng ban đêm để soi đường cho người khác và giúp mọi người tránh va vào mình.',
                  keywords: ['盲人', '灯笼', '照亮', '别人', '自己'],
                  sampleAnswer: '有位盲人晚上出门总是提着灯笼。有人不理解，问他自己既然看不见为什么还要点灯。盲人解释说，提灯笼既能帮别人照路，又能让路人看到自己，避免发生碰撞。帮助别人的同时其实也是在保护自己。',
                  samplePinyin: 'Yǒu wèi mángrén wǎnshang chūmén zǒngshì tí zhe dēnglóng...',
                },
                {
                  id: 'cao1-p1-2',
                  audioText: '一位著名画家在成名前，画了很多作品却始终卖不出去。于是他决定把画作的价格提高一倍，结果不仅很快售罄，而且订单接连不断。朋友问他原因，画家说：“以前人们看到价格低，就怀疑作品质量不好；现在价格体现了我付出的心血，大家反而愿意认真欣赏它背后的价值。”',
                  pinyin: 'Yí wèi zhùmíng huàjiā zài chéngmíng qián, huà le hěn duō zuòpǐn què shǐzhōng mài bu chūqù...',
                  meaning: 'Câu chuyện họa sĩ nâng giá tranh để thể hiện đúng giá trị tâm huyết và được người xem trân trọng.',
                  keywords: ['画家', '作品', '价格', '价值', '质量'],
                  sampleAnswer: '一位画家最初画作卖不出去，后来他反而把价格提高了一倍，没想到作品很快就被买光了。原来以前价格太低让人怀疑质量，提高价格后反而体现了作品的价值与心血，赢得了大家的认可。',
                  samplePinyin: 'Yí wèi huàjiā zuìchū huàzuò mài bu chūqù...',
                },
              ],
            },
            {
              id: 'p2',
              title: 'Phần 2: Đọc đoạn văn (朗读)',
              instruction: 'Đọc to toàn bộ đoạn văn bên dưới với tốc độ ổn định, ngắt nghỉ tự nhiên và phát âm chuẩn xác.',
              taskType: 'read_aloud',
              weight: 30,
              questions: [
                {
                  id: 'cao1-p2-1',
                  targetHanzi: '微笑是对生活的一种态度，跟贫富、地位、处境没有必然的联系。只要心里有阳光，无论身处顺境还是逆境，我们都能保持积极的心态去面对挑战。生活始终是一面镜子，当我们微笑着迎接每一天时，世界也会回馈给我们更多的温暖与善意。',
                  pinyin: 'Wēixiào shì duì shēnghuó de yì zhǒng tàidù, gēn pínfù, dìwèi, chǔjìng méiyǒu bìrán de liánxì...',
                  meaning: 'Nụ cười là thái độ sống tích cực, không phụ thuộc giàu nghèo; khi ta mỉm cười với cuộc sống, thế giới cũng đáp lại bằng sự ấm áp.',
                },
              ],
            },
            {
              id: 'p3',
              title: 'Phần 3: Trả lời câu hỏi chuyên sâu (回答问题)',
              instruction: 'Phân tích vấn đề đa chiều (nguyên nhân, tác động hai mặt và giải pháp cá nhân).',
              taskType: 'open_question',
              weight: 35,
              questions: [
                {
                  id: 'cao1-p3-1',
                  promptHanzi: '现在很多人一有空就低头看手机，被称为“低头族”。你怎么看待这个现象？',
                  promptPinyin: 'Xiànzài hěn duō rén yì yǒukòng jiù dītóu kàn shǒujī, bèi chēngwéi “dītóuzú”. Nǐ zěnme kàndài zhège xiànxiàng?',
                  meaning: 'Hiện nay nhiều người hễ rảnh là cúi đầu xem điện thoại ("hội cúi đầu"). Bạn nhìn nhận hiện tượng này thế nào?',
                  outline: ['Thực trạng & nguyên nhân phổ biến smartphone', 'Tác hại (sức khỏe, khoảng cách giao tiếp thực tế)', 'Giải pháp cân bằng sử dụng công nghệ'],
                  keywords: ['手机', '低头', '沟通', '健康', '合理'],
                  sampleAnswer: '“低头族”已经成为信息时代非常普遍的社会现象。一方面，智能手机确实给工作查询、线上交流和获取资讯带来了极大便利；但另一方面，过度依赖手机不仅容易导致视力下降和颈椎疲劳，还会冲淡亲友面对面沟通的情感温度。我认为关键在于自我约束，在聚会或陪伴家人时主动放下手机，把注意力留给真实生活中的人。',
                  samplePinyin: 'Dītóuzú yǐjīng chéngwéi xìnxī shídài fēicháng pǔbiàn de shèhuì xiànxiàng...',
                },
                {
                  id: 'cao1-p3-2',
                  promptHanzi: '人工智能快速发展，有人担心它会取代很多人类工作，你的看法是什么？',
                  promptPinyin: 'Réngōng zhìnéng kuàisù fāzhǎn, yǒurén dānxīn tā huì qǔdài hěn duō rénlèi gōngzuò, nǐ de kànfǎ shì shénme?',
                  meaning: 'Trí tuệ nhân tạo phát triển nhanh khiến nhiều người lo bị thay thế công việc. Quan điểm của bạn là gì?',
                  outline: ['Thừa nhận tác động thay đổi thị trường lao động', 'Phân tích công việc lặp lại vs năng lực sáng tạo/đồng cảm', 'Khuyên người lao động chủ động học hỏi công cụ mới'],
                  keywords: ['人工智能', '工作', '效率', '创造力', '学习'],
                  sampleAnswer: '人工智能的普及确实改变了许多行业的运作模式，一些重复性、流程化的岗位面临转型压力。但与此同时，AI也大幅提高了生产效率，并催生了新的职业需求。人类的创造力、共情能力以及跨领域决策判断仍然不可替代。面对技术浪潮，我们应当保持终身学习的态度，把AI当作提升个人能力的得力助手，而不是被动焦虑。',
                  samplePinyin: 'Réngōng zhìnéng de pǔjí quèshí gǎibiàn le hěn duō hángyè de yùnzuò móshì...',
                },
              ],
            },
          ],
        },
        {
          id: 'hskk-cao-2',
          title: 'Đề chuẩn HSKK Cao cấp – Số 2',
          durationMinutes: 24,
          parts: [
            {
              id: 'p1',
              title: 'Phần 1: Nghe và thuật lại (听后复述)',
              instruction: 'Nghe đoạn câu chuyện triết lý ngắn và thuật lại mạch lạc.',
              taskType: 'retell',
              weight: 35,
              questions: [
                {
                  id: 'cao2-p1-1',
                  audioText: '一位老木匠准备退休了，老板请他临走前再帮忙盖最后一座房子。老木匠虽然答应了，但心思已经不在工作上，选材马虎，做工也不像从前那样细致。房子完工后，老板把钥匙递给他说：“这是我送给你的退休礼物。”老木匠听后羞愧不已，后悔当初没有用心对待最后一份工作。',
                  pinyin: 'Yí wèi lǎo mùjiang zhǔnbèi tuìxiū le, lǎobǎn qǐng tā línzǒu qián zài bāngmáng gài zuìhòu yí zuò fángzi...',
                  meaning: 'Câu chuyện bác thợ mộc làm qua loa ngôi nhà cuối cùng trước khi nghỉ hưu mà không ngờ đó chính là quà tặng cho mình.',
                  keywords: ['木匠', '退休', '房子', '礼物', '后悔'],
                  sampleAnswer: '一位老木匠退休前帮老板盖最后一座房子，因为心不在焉而做工马虎。没想到完工时，老板竟然把钥匙送给了他作为退休礼物。老木匠这才非常后悔，原来我们在工作中每一分认真负责，最终受益的都是自己。',
                  samplePinyin: 'Yí wèi lǎo mùjiang tuìxiū qián bāng lǎobǎn gài zuìhòu yí zuò fángzi...',
                },
                {
                  id: 'cao2-p1-2',
                  audioText: '两只青蛙不小心掉进了一个深水桶里。一只青蛙看了看高高的桶壁，觉得无论怎么跳都出不去，很快放弃了努力；而另一只青蛙则不停地尝试跳跃，即使每次都掉下来也不灰心，最终它竟然在桶壁找到了一处凸起并成功跳出了水桶。很多时候，决定成败的正是坚持到底的信念。',
                  pinyin: 'Liǎng zhī qīngwā bù xiǎoxīn diào jìn le yí gè shēn shuǐtǒng li...',
                  meaning: 'Hai chú ếch rơi xuống thùng sâu: một chú bỏ cuộc sớm, chú kia kiên trì nhảy đến cùng và thoát ra ngoài.',
                  keywords: ['青蛙', '水桶', '放弃', '坚持', '成功'],
                  sampleAnswer: '两只青蛙掉进深水桶，其中一只认为绝对跳不出去而选择放弃，另一只却不断尝试、绝不气馁，最终成功脱险。这个故事告诉我们，面对困境时不要轻易自我设限，坚持下去往往能迎来转机。',
                  samplePinyin: 'Liǎng zhī qīngwā diào jìn shēn shuǐtǒng...',
                },
              ],
            },
            {
              id: 'p2',
              title: 'Phần 2: Đọc đoạn văn (朗读)',
              instruction: 'Đọc to đoạn văn học thuật dưới đây, chú ý ngắt nhịp câu dài và thanh điệu.',
              taskType: 'read_aloud',
              weight: 30,
              questions: [
                {
                  id: 'cao2-p2-1',
                  targetHanzi: '阅读不仅是一种获取知识的方式，更是一种沉淀心灵的习惯。在快节奏的现代社会里，每天抽出一点时间静静地翻开一本书，能够让我们暂时远离喧嚣，倾听自己内心的声音，从而在纷繁复杂的世界中找到前行的方向。',
                  pinyin: 'Yuèdú bùjǐn shì yì zhǒng huòqǔ zhīshi de fāngshì, gèng shì yì zhǒng chéndiàn xīnlíng de xíguàn...',
                  meaning: 'Đọc sách không chỉ là cách tiếp thu tri thức mà còn là thói quen lắng đọng tâm hồn giữa nhịp sống hối hả.',
                },
              ],
            },
            {
              id: 'p3',
              title: 'Phần 3: Trả lời câu hỏi chuyên sâu (回答问题)',
              instruction: 'Trình bày luận điểm rõ ràng, có dẫn chứng thực tế.',
              taskType: 'open_question',
              weight: 35,
              questions: [
                {
                  id: 'cao2-p3-1',
                  promptHanzi: '你认为“失败是成功之母”这句话在今天依然有道理吗？请结合例子说明。',
                  promptPinyin: 'Nǐ rènwéi “shībài shì chénggōng zhī mǔ” zhè jù huà zài jīntiān yīrán yǒu dàolǐ ma? Qǐng jiéhé lìzi shuōmíng.',
                  meaning: 'Bạn có cho rằng câu "Thất bại là mẹ thành công" ngày nay vẫn đúng không? Hãy lấy ví dụ minh họa.',
                  outline: ['Khẳng định quan điểm + điều kiện ("biết rút kinh nghiệm")', 'Ví dụ thực tế trong học tập/khởi nghiệp/nghiên cứu', 'Kết luận tổng hợp'],
                  keywords: ['失败', '成功', '经验', '总结', '坚持'],
                  sampleAnswer: '我认为这句话至今依然非常有道理，但前提是我们必须从失败中认真总结原因，而不是简单地重复错误。比如科学家在研发新材料时，往往要经历成百上千次实验失败才能找到正确配方；学习外语也是如此，敢于在错误中不断修正发音和语法，才能真正实现突破。',
                  samplePinyin: 'Wǒ rènwéi zhè jù huà zhìjīn yīrán fēicháng yǒu dàolǐ...',
                },
                {
                  id: 'cao2-p3-2',
                  promptHanzi: '在全球化背景下，学习外语除了找工作以外，还有哪些深远意义？',
                  promptPinyin: 'Zài quánqiúhuà bèijǐng xià, xuéxí wàiyǔ chúle zhǎo gōngzuò yǐwài, hái yǒu nǎxiē shēnyuǎn yìyì?',
                  meaning: 'Trong bối cảnh toàn cầu hóa, ngoài tìm việc làm, việc học ngoại ngữ còn mang lại ý nghĩa sâu xa nào?',
                  outline: ['Mở rộng góc nhìn văn hóa & tư duy đa chiều', 'Rèn luyện trí nhớ và khả năng thích ứng', 'Kết nối con người vượt qua rào cản ngôn ngữ'],
                  keywords: ['外语', '文化', '交流', '视野', '思维'],
                  sampleAnswer: '学习一门外语不仅能增加职业竞争力，更像是打开了一扇通往不同文化世界的窗户。通过直接阅读原版作品和与母语者交流，我们能够跳出单一思维模式，学会站在多元文化角度看待问题，同时也有助于锻炼大脑专注力与跨文化沟通的包容力。',
                  samplePinyin: 'Xuéxí yì mén wàiyǔ bùjǐn néng zēngjiā zhíyè jìngzhēnglì...',
                },
              ],
            },
          ],
        },
      ],
    },
  };

  function evaluateHskkExam(exam, responsesMap, similarityFn) {
    const safeMap = responsesMap && typeof responsesMap === 'object' ? responsesMap : {};
    const parts = Array.isArray(exam?.parts) ? exam.parts : [];
    const simCheck = typeof similarityFn === 'function' ? similarityFn : null;

    let totalWeightedScore = 0;
    const partScores = [];
    const itemReviews = [];

    parts.forEach((part) => {
      const qs = Array.isArray(part.questions) ? part.questions : [];
      const weight = Number(part.weight) || Math.round(100 / Math.max(1, parts.length));
      const perQuestionMax = qs.length ? weight / qs.length : 0;
      let partEarned = 0;

      qs.forEach((q) => {
        const resp = safeMap[q.id] || {};
        const userText = String(resp.transcript || '').trim();
        const hasRecording = Boolean(resp.audioUrl);
        let pct = 0;
        let charBreakdown = [];
        let weakChars = [];
        let matchedKeywords = [];
        let feedback = '';

        if ((part.taskType === 'repeat' || part.taskType === 'read_aloud') && q.targetHanzi) {
          if (userText && simCheck) {
            const ev = simCheck(userText, q.targetHanzi, q.pinyin || '');
            pct = Number(ev.scorePct) || 0;
            charBreakdown = ev.charBreakdown || [];
            weakChars = ev.weakChars || [];
            feedback = ev.feedbackSummary || '';
          } else if (hasRecording) {
            pct = 0;
            feedback = 'Đã lưu bản ghi âm nhưng trình duyệt chưa nhận diện được giọng nói tiếng Trung (chưa cộng điểm tự động). Hãy bấm "AI chấm chi tiết" hoặc nhập lại lời nói để chấm.';
          } else {
            pct = 0;
            feedback = 'Chưa có dữ liệu ghi âm hoặc văn bản trả lời.';
          }
        } else {
          // listen_answer / picture_talk / retell / open_question
          const hanziCount = (userText.match(/[\u4e00-\u9fff]/g) || []).length;
          const kws = Array.isArray(q.keywords) ? q.keywords : [];
          matchedKeywords = kws.filter((kw) => userText.includes(kw));

          if (hanziCount > 0) {
            const minChars = part.taskType === 'listen_answer' ? 3 : part.taskType === 'open_question' ? 20 : 14;
            const lengthScore = Math.min(70, Math.round((hanziCount / minChars) * 70));
            const kwScore = kws.length
              ? Math.min(30, Math.round((matchedKeywords.length / Math.min(3, kws.length)) * 30))
              : 30;
            pct = Math.min(100, lengthScore + kwScore);
            feedback =
              pct >= 60
                ? `Trả lời tốt (${hanziCount} chữ Hán${matchedKeywords.length ? `, trúng từ khóa: ${matchedKeywords.join(', ')}` : ''}).`
                : `Câu trả lời hơi ngắn (${hanziCount} chữ Hán). Hãy mở rộng thêm ý theo dàn ý gợi ý.`;
          } else if (hasRecording) {
            pct = 0;
            feedback = 'Đã lưu bản ghi âm nhưng trình duyệt chưa nhận diện được giọng nói tiếng Trung (chưa cộng điểm tự động). Hãy bấm "AI chấm chi tiết" hoặc nhập lại lời nói để chấm.';
          } else {
            pct = 0;
            feedback = 'Chưa trả lời câu này.';
          }
        }

        const ungradedAudio = Boolean(hasRecording && pct === 0 && !userText);
        const earned = (pct / 100) * perQuestionMax;
        partEarned += earned;
        itemReviews.push({
          partId: part.id,
          partTitle: part.title,
          taskType: part.taskType,
          questionId: q.id,
          promptText: q.targetHanzi || q.promptHanzi || q.audioText || q.sceneCaption || '',
          userText,
          hasRecording,
          ungradedAudio,
          audioUrl: resp.audioUrl || '',
          pct,
          earned: Math.round(earned * 10) / 10,
          maxPoints: Math.round(perQuestionMax * 10) / 10,
          charBreakdown,
          weakChars,
          matchedKeywords,
          sampleAnswer: q.sampleAnswer || q.targetHanzi || '',
          samplePinyin: q.samplePinyin || q.pinyin || '',
          feedback,
        });
      });

      totalWeightedScore += partEarned;
      partScores.push({
        id: part.id,
        title: part.title,
        score: Math.round(partEarned),
        maxScore: weight,
      });
    });

    const totalScore = Math.min(100, Math.round(totalWeightedScore));
    return {
      totalScore,
      maxScore: 100,
      passed: totalScore >= 60,
      partScores,
      itemReviews,
    };
  }

  function validateImportedMockExam(rawData, defaultLevel = 1) {
    let parsed = rawData;
    if (typeof rawData === 'string') {
      try {
        parsed = JSON.parse(rawData);
      } catch (err) {
        return { ok: false, error: `JSON không hợp lệ: ${err.message}` };
      }
    }

    const rawQuestions = Array.isArray(parsed)
      ? parsed
      : parsed && typeof parsed === 'object' && Array.isArray(parsed.questions)
        ? parsed.questions
        : null;

    if (!rawQuestions || !rawQuestions.length) {
      return {
        ok: false,
        error: 'Dữ liệu đề thi phải là JSON chứa mảng "questions" không rỗng.',
      };
    }

    const levelNum = Number(parsed?.level) || Number(defaultLevel) || 1;
    const safeLevel = levelNum >= 1 && levelNum <= 6 ? levelNum : 1;
    const spec = HSK30_EXAM_BLUEPRINT[safeLevel] || HSK30_EXAM_BLUEPRINT[1];
    const cleanQuestions = [];

    for (let i = 0; i < rawQuestions.length; i += 1) {
      const q = rawQuestions[i];
      if (!q || typeof q !== 'object') {
        return { ok: false, error: `Câu #${i + 1} không phải đối tượng JSON hợp lệ.` };
      }
      const skill = ['listening', 'reading', 'writing'].includes(q.skill) ? q.skill : 'reading';
      const prompt = String(q.prompt || '').trim();
      if (!prompt) {
        return { ok: false, error: `Câu #${i + 1} đang thiếu trường "prompt" (nội dung câu hỏi).` };
      }

      const out = {
        id: String(q.id || `imp-hsk${safeLevel}-${Date.now()}-${i + 1}`),
        skill,
        prompt,
        promptPinyin: String(q.promptPinyin || '').trim(),
        hanzi: String(q.hanzi || q.passage || '').trim(),
        passage: String(q.passage || '').trim(),
        audioText: String(q.audioText || (skill === 'listening' ? q.hanzi || '' : '')).trim(),
        explanation: String(q.explanation || '').trim(),
      };

      if (q.subType === 'word_order' && Array.isArray(q.words) && q.words.length >= 2 && q.correctAnswer) {
        out.subType = 'word_order';
        out.words = q.words.map((w) => String(w || '').trim()).filter(Boolean);
        out.correctAnswer = String(q.correctAnswer).trim();
      } else if (q.subType === 'keyword_essay' && Array.isArray(q.keywords) && q.keywords.length >= 1) {
        out.subType = 'keyword_essay';
        out.keywords = q.keywords.map((k) => String(k || '').trim()).filter(Boolean);
        out.sampleAnswer = String(q.sampleAnswer || '').trim();
      } else if (Array.isArray(q.options) && q.options.length >= 2) {
        const ansIdx = Number(q.answerIndex);
        if (!Number.isInteger(ansIdx) || ansIdx < 0 || ansIdx >= q.options.length) {
          return {
            ok: false,
            error: `Câu #${i + 1} có "answerIndex" (${q.answerIndex}) nằm ngoài phạm vi "options".`,
          };
        }
        if (q.subType) out.subType = String(q.subType);
        out.options = q.options.map((opt) => String(opt ?? '').trim());
        out.answerIndex = ansIdx;
      } else {
        return {
          ok: false,
          error: `Câu #${i + 1} cần có mảng "options" (tối thiểu 2 đáp án) hoặc dạng "word_order" / "keyword_essay".`,
        };
      }

      cleanQuestions.push(out);
    }

    const title = String(parsed?.title || `Đề nhập ngoài HSK ${safeLevel} (${cleanQuestions.length} câu)`).trim();
    const examMinutes = Math.max(5, Math.min(200, Number(parsed?.examMinutes) || spec.examMinutes));
    const source = String(parsed?.source || 'Đề nhập từ mạng / file JSON').trim();

    return {
      ok: true,
      exam: {
        id: String(parsed?.id || `imp-exam-${Date.now()}`),
        title,
        level: safeLevel,
        examMinutes,
        source,
        isImported: true,
        importedAt: new Date().toISOString(),
        questions: cleanQuestions,
      },
    };
  }

  const SAMPLE_IMPORT_TEMPLATE = {
    title: 'Đề luyện HSK 3 (HSK 3.0) – Bộ đề nhập mẫu',
    level: 3,
    examMinutes: 80,
    source: 'https://www.chinesetest.cn/',
    questions: [
      {
        skill: 'listening',
        audioText: '请问，去图书馆怎么走？',
        prompt: 'Người nói muốn đi đâu?',
        options: ['Thư viện', 'Bệnh viện', 'Nhà ga', 'Ngân hàng'],
        answerIndex: 0,
        explanation: '"去图书馆" nghĩa là đi thư viện.',
      },
      {
        skill: 'reading',
        subType: 'fill_blank',
        passage: '虽然下着雨，但是他（　）按时来上课了。',
        prompt: 'Chọn từ nối phù hợp hoàn chỉnh câu:',
        options: ['还是', '因为', '所以', '或者'],
        answerIndex: 0,
        explanation: 'Cấu trúc "虽然……，但是……还是……" nhấn mạnh kết quả vẫn diễn ra.',
      },
      {
        skill: 'writing',
        subType: 'word_order',
        prompt: 'Sắp xếp thành câu hoàn chỉnh:',
        words: ['把', '他', '做完了', '作业', '已经'],
        correctAnswer: '他已经把作业做完了',
        explanation: 'Chủ ngữ + 已经 + 把 + Tân ngữ + Động từ + Bổ ngữ kết quả.',
      },
    ],
  };

  return {
    HSK30_EXAM_BLUEPRINT,
    TIERS,
    evaluateHskkExam,
    validateImportedMockExam,
    SAMPLE_IMPORT_TEMPLATE,
  };
});
