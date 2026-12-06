/* ==========================================================================
   HSK Hub — Level 0 Foundation: Pinyin, 4 Tones & Sandhi (HSK 3.0 GF0025-2021)
   Dual-target export: window.HSK_PINYIN_DATA & module.exports (Node tests)
   ========================================================================== */

((root) => {
  'use strict';

  const HSK_PINYIN_DATA = {
    source: 'HSK 3.0 (GF0025-2021) · Nền tảng Pinyin & Thanh điệu HSK Hub',
    tones: [
      {
        id: 'tone-1',
        number: 1,
        mark: 'ˉ',
        contour: '55',
        name: 'Thanh 1 (Âm bình)',
        samplePinyin: 'mā',
        sampleHanzi: '妈',
        meaning: 'mẹ',
        tip: 'Cao và ngang đều từ đầu đến cuối, giữ giọng cao ổn định như ngân một nốt nhạc.',
      },
      {
        id: 'tone-2',
        number: 2,
        mark: 'ˊ',
        contour: '35',
        name: 'Thanh 2 (Dương bình)',
        samplePinyin: 'má',
        sampleHanzi: '麻',
        meaning: 'cây gai / tê',
        tip: 'Đi từ tầm trung vút thẳng lên cao, giống âm cuối câu hỏi "Hả?" trong tiếng Việt.',
      },
      {
        id: 'tone-3',
        number: 3,
        mark: 'ˇ',
        contour: '214',
        name: 'Thanh 3 (Thượng thanh)',
        samplePinyin: 'mǎ',
        sampleHanzi: '马',
        meaning: 'con ngựa',
        tip: 'Hạ giọng xuống thấp rồi uốn nhẹ lên (trong câu nói nhanh thường đọc nửa thanh trầm 21).',
      },
      {
        id: 'tone-4',
        number: 4,
        mark: 'ˋ',
        contour: '51',
        name: 'Thanh 4 (Khứ thanh)',
        samplePinyin: 'mà',
        sampleHanzi: '骂',
        meaning: 'mắng',
        tip: 'Từ đỉnh cao rơi nhanh, dứt khoát xuống đáy thấp như giọng ra lệnh ngắn gọn.',
      },
      {
        id: 'tone-0',
        number: 0,
        mark: '',
        contour: '0',
        name: 'Thanh nhẹ (Khinh thanh)',
        samplePinyin: 'ma',
        sampleHanzi: '吗',
        meaning: 'trợ từ nghi vấn',
        tip: 'Đọc ngắn, nhẹ, không mang dấu thanh; cao độ phụ thuộc thanh điệu âm tiết đứng trước.',
      },
    ],
    semiVowelsNote:
      'Lưu ý quy ước viết HSK 3.0: y và w đóng vai trò bán nguyên âm đầu âm tiết thay cho i/u/ü đứng đầu (ví dụ i → yi, u → wu, ü → yu), không tính vào 21 thanh mẫu chuẩn.',
    initialsGroups: [
      {
        id: 'labials',
        title: 'Âm hai môi & Môi-răng (4 thanh mẫu)',
        items: [
          { symbol: 'b', viTip: 'Như "p" tiếng Việt nhưng không bật hơi', examplePinyin: 'bàba', exampleHanzi: '爸爸', exampleMeaning: 'bố' },
          { symbol: 'p', viTip: 'Mím môi bật hơi mạnh (giấy trước miệng rung rõ)', examplePinyin: 'péngyou', exampleHanzi: '朋友', exampleMeaning: 'bạn bè' },
          { symbol: 'm', viTip: 'Đọc giống "m" tiếng Việt', examplePinyin: 'māma', exampleHanzi: '妈妈', exampleMeaning: 'mẹ' },
          { symbol: 'f', viTip: 'Đọc giống "ph" tiếng Việt', examplePinyin: 'fēijī', exampleHanzi: '飞机', exampleMeaning: 'máy bay' },
        ],
      },
      {
        id: 'alveolars',
        title: 'Âm đầu lưỡi giữa (4 thanh mẫu)',
        items: [
          { symbol: 'd', viTip: 'Như "t" tiếng Việt không bật hơi', examplePinyin: 'dà', exampleHanzi: '大', exampleMeaning: 'to, lớn' },
          { symbol: 't', viTip: 'Như "th" tiếng Việt nhưng bật hơi mạnh từ đầu lưỡi', examplePinyin: 'tā', exampleHanzi: '他', exampleMeaning: 'anh ấy' },
          { symbol: 'n', viTip: 'Đọc giống "n" tiếng Việt', examplePinyin: 'nǐ', exampleHanzi: '你', exampleMeaning: 'bạn' },
          { symbol: 'l', viTip: 'Đọc giống "l" tiếng Việt', examplePinyin: 'lǎoshī', exampleHanzi: '老师', exampleMeaning: 'giáo viên' },
        ],
      },
      {
        id: 'velars',
        title: 'Âm gốc lưỡi (3 thanh mẫu)',
        items: [
          { symbol: 'g', viTip: 'Như "c/k" tiếng Việt không bật hơi', examplePinyin: 'gēge', exampleHanzi: '哥哥', exampleMeaning: 'anh trai' },
          { symbol: 'k', viTip: 'Như "kh" nhưng bật luồng hơi mạnh từ cuống họng', examplePinyin: 'kāfēi', exampleHanzi: '咖啡', exampleMeaning: 'cà phê' },
          { symbol: 'h', viTip: 'Giữa "h" và "kh" nhẹ tiếng Việt, ma sát ở cuống họng', examplePinyin: 'hǎo', exampleHanzi: '好', exampleMeaning: 'tốt' },
        ],
      },
      {
        id: 'palatals',
        title: 'Âm mặt lưỡi (3 thanh mẫu)',
        items: [
          { symbol: 'j', viTip: 'Giống "ch" nhẹ không bật hơi, lưỡi áp vòm cứng (chỉ ghép i, ü)', examplePinyin: 'jiā', exampleHanzi: '家', exampleMeaning: 'nhà' },
          { symbol: 'q', viTip: 'Giống "ch" bật hơi rõ ràng qua khe mặt lưỡi', examplePinyin: 'qù', exampleHanzi: '去', exampleMeaning: 'đi' },
          { symbol: 'x', viTip: 'Giống "x" nhẹ, đầu lưỡi hạ sau răng dưới', examplePinyin: 'xièxie', exampleHanzi: '谢谢', exampleMeaning: 'cảm ơn' },
        ],
      },
      {
        id: 'retroflex',
        title: 'Âm đầu lưỡi uốn / Cong lưỡi (4 thanh mẫu)',
        items: [
          { symbol: 'zh', viTip: 'Uốn đầu lưỡi lên ngạc cứng, tương cận "tr" không bật hơi', examplePinyin: 'Zhōngguó', exampleHanzi: '中国', exampleMeaning: 'Trung Quốc' },
          { symbol: 'ch', viTip: 'Uốn lưỡi tương tự zh nhưng bật luồng hơi mạnh', examplePinyin: 'chī', exampleHanzi: '吃', exampleMeaning: 'ăn' },
          { symbol: 'sh', viTip: 'Uốn lưỡi lên ngạc cứng, ma sát giống "s" nặng miền Nam', examplePinyin: 'shū', exampleHanzi: '书', exampleMeaning: 'sách' },
          { symbol: 'r', viTip: 'Uốn lưỡi giống sh nhưng rung dây thanh (như "r" tiếng Anh nhẹ)', examplePinyin: 'rén', exampleHanzi: '人', exampleMeaning: 'người' },
        ],
      },
      {
        id: 'dentals',
        title: 'Âm đầu lưỡi trước / Thẳng lưỡi (3 thanh mẫu)',
        items: [
          { symbol: 'z', viTip: 'Đầu lưỡi chạm mặt sau răng trên, gần "ch/dz" không bật hơi', examplePinyin: 'zài', exampleHanzi: '在', exampleMeaning: 'ở, tại' },
          { symbol: 'c', viTip: 'Như z nhưng bật hơi xì sắc nét ("ts")', examplePinyin: 'cài', exampleHanzi: '菜', exampleMeaning: 'món ăn, rau' },
          { symbol: 's', viTip: 'Thẳng lưỡi ma sát nhẹ như "x" sắc tiếng Việt', examplePinyin: 'sān', exampleHanzi: '三', exampleMeaning: 'số ba' },
        ],
      },
    ],
    finalsGroups: [
      {
        id: 'simple-finals',
        title: 'Vận mẫu đơn (6 nguyên âm cơ bản)',
        items: [
          { symbol: 'a', viTip: 'Mở miệng rộng như "a"', examplePinyin: 'bā', exampleHanzi: '八', exampleMeaning: 'số tám' },
          { symbol: 'o', viTip: 'Tròn môi hơi khép như "ua/ô"', examplePinyin: 'wǒ', exampleHanzi: '我', exampleMeaning: 'tôi' },
          { symbol: 'e', viTip: 'Hơi lùi lưỡi về sau như "ơ/ưa"', examplePinyin: 'hē', exampleHanzi: '喝', exampleMeaning: 'uống' },
          { symbol: 'i', viTip: 'Như "i" tiếng Việt (sau zh/ch/sh/r/z/c/s đọc thành âm ư trầm)', examplePinyin: 'yī', exampleHanzi: '一', exampleMeaning: 'số một' },
          { symbol: 'u', viTip: 'Chúm tròn môi hết cỡ như "u"', examplePinyin: 'wǔ', exampleHanzi: '五', exampleMeaning: 'số năm' },
          { symbol: 'ü', viTip: 'Lưỡi đặt vị trí "i" nhưng môi chúm tròn giữ nguyên như "u"', examplePinyin: 'nǚ', exampleHanzi: '女', exampleMeaning: 'nữ' },
        ],
      },
      {
        id: 'compound-finals',
        title: 'Vận mẫu kép & Âm uốn lưỡi (14 vận mẫu)',
        items: [
          { symbol: 'ai', viTip: 'Gần "ai" tiếng Việt', examplePinyin: 'ài', exampleHanzi: '爱', exampleMeaning: 'yêu' },
          { symbol: 'ei', viTip: 'Gần "ây" tiếng Việt', examplePinyin: 'bēi', exampleHanzi: '杯', exampleMeaning: 'cốc, ly' },
          { symbol: 'ao', viTip: 'Gần "ao" tròn môi rõ phần u/o cuối', examplePinyin: 'hǎo', exampleHanzi: '好', exampleMeaning: 'tốt' },
          { symbol: 'ou', viTip: 'Gần "âu"', examplePinyin: 'gǒu', exampleHanzi: '狗', exampleMeaning: 'con chó' },
          { symbol: 'ia', viTip: 'Trượt nhanh i + a ("ia")', examplePinyin: 'jiā', exampleHanzi: '家', exampleMeaning: 'nhà' },
          { symbol: 'ie', viTip: 'Trượt nhanh i + ê ("iê")', examplePinyin: 'xiě', exampleHanzi: '写', exampleMeaning: 'viết' },
          { symbol: 'ua', viTip: 'Trượt nhanh u + a ("oa")', examplePinyin: 'huā', exampleHanzi: '花', exampleMeaning: 'hoa' },
          { symbol: 'uo', viTip: 'Trượt nhanh u + ô ("uô")', examplePinyin: 'duō', exampleHanzi: '多', exampleMeaning: 'nhiều' },
          { symbol: 'üe', viTip: 'Trượt nhanh ü + ê (sau j/q/x/y viết thành ue)', examplePinyin: 'xué', exampleHanzi: '学', exampleMeaning: 'học' },
          { symbol: 'iao', viTip: 'i + ao liền mạch', examplePinyin: 'xiǎo', exampleHanzi: '小', exampleMeaning: 'nhỏ' },
          { symbol: 'iu (iou)', viTip: 'i + ou (lược o ở giữa thành iu)', examplePinyin: 'liù', exampleHanzi: '六', exampleMeaning: 'số sáu' },
          { symbol: 'uai', viTip: 'u + ai ("oai")', examplePinyin: 'kuài', exampleHanzi: '快', exampleMeaning: 'nhanh' },
          { symbol: 'ui (uei)', viTip: 'u + ei (lược e ở giữa thành ui)', examplePinyin: 'shuǐ', exampleHanzi: '水', exampleMeaning: 'nước' },
          { symbol: 'er', viTip: 'Đọc "ơ" rồi cong đầu lưỡi lên (âm uốn lưỡi độc lập)', examplePinyin: 'èr', exampleHanzi: '二', exampleMeaning: 'số hai' },
        ],
      },
      {
        id: 'front-nasals',
        title: 'Vận mẫu mũi trước -n (8 vận mẫu)',
        items: [
          { symbol: 'an', viTip: 'an mở miệng trước', examplePinyin: 'sān', exampleHanzi: '三', exampleMeaning: 'số ba' },
          { symbol: 'en', viTip: 'ân ngắn đầu lưỡi', examplePinyin: 'rén', exampleHanzi: '人', exampleMeaning: 'người' },
          { symbol: 'in', viTip: 'in nhẹ đầu lưỡi', examplePinyin: 'xīn', exampleHanzi: '新', exampleMeaning: 'mới' },
          { symbol: 'ian', viTip: 'i + en (a đọc gần ê, "iên")', examplePinyin: 'tiān', exampleHanzi: '天', exampleMeaning: 'trời, ngày' },
          { symbol: 'uan', viTip: 'u + an ("oan")', examplePinyin: 'guān', exampleHanzi: '关', exampleMeaning: 'đóng' },
          { symbol: 'un (uen)', viTip: 'u + en ("uân", lược e thành un)', examplePinyin: 'chūn', exampleHanzi: '春', exampleMeaning: 'mùa xuân' },
          { symbol: 'üan', viTip: 'ü + an ("uyên")', examplePinyin: 'yuǎn', exampleHanzi: '远', exampleMeaning: 'xa' },
          { symbol: 'ün', viTip: 'ü + n (sau j/q/x/y viết thành un)', examplePinyin: 'yún', exampleHanzi: '云', exampleMeaning: 'mây' },
        ],
      },
      {
        id: 'back-nasals',
        title: 'Vận mẫu mũi sau -ng (8 vận mẫu)',
        items: [
          { symbol: 'ang', viTip: 'ang vang cuống họng', examplePinyin: 'máng', exampleHanzi: '忙', exampleMeaning: 'bận' },
          { symbol: 'eng', viTip: 'ơng vang cuống họng', examplePinyin: 'fēng', exampleHanzi: '风', exampleMeaning: 'gió' },
          { symbol: 'ing', viTip: 'ing vang mũi sau', examplePinyin: 'tīng', exampleHanzi: '听', exampleMeaning: 'nghe' },
          { symbol: 'ong', viTip: 'ung tròn môi sâu', examplePinyin: 'dōng', exampleHanzi: '东', exampleMeaning: 'phía đông' },
          { symbol: 'iang', viTip: 'i + ang', examplePinyin: 'xiǎng', exampleHanzi: '想', exampleMeaning: 'muốn, nhớ' },
          { symbol: 'uang', viTip: 'u + ang ("oang")', examplePinyin: 'huáng', exampleHanzi: '黄', exampleMeaning: 'màu vàng' },
          { symbol: 'ueng', viTip: 'u + eng (thường viết weng)', examplePinyin: 'wēng', exampleHanzi: '翁', exampleMeaning: 'ông lão' },
          { symbol: 'iong', viTip: 'i + ong tròn môi', examplePinyin: 'yòng', exampleHanzi: '用', exampleMeaning: 'dùng' },
        ],
      },
    ],
    sandhiRules: [
      {
        id: 'sandhi-3-3',
        title: 'Hai thanh 3 đi liền nhau (3 + 3 → 2 + 3)',
        formula: 'ˇ + ˇ  →  ˊ + ˇ',
        explanation: 'Khi hai âm tiết thanh 3 đứng cạnh nhau, chữ viết Pinyin vẫn giữ nguyên thanh 3 nhưng khi phát âm, âm tiết đầu đọc thành thanh 2.',
        examples: [
          {
            hanzi: '你好',
            writtenPinyin: 'nǐ hǎo',
            spokenPinyin: 'ní hǎo',
            meaning: 'xin chào',
            syllables: [
              { hanzi: '你', basePinyin: 'nǐ', sandhiPinyin: 'ní', changed: true },
              { hanzi: '好', basePinyin: 'hǎo', sandhiPinyin: 'hǎo', changed: false },
            ],
          },
          {
            hanzi: '很好',
            writtenPinyin: 'hěn hǎo',
            spokenPinyin: 'hén hǎo',
            meaning: 'rất tốt',
            syllables: [
              { hanzi: '很', basePinyin: 'hěn', sandhiPinyin: 'hén', changed: true },
              { hanzi: '好', basePinyin: 'hǎo', sandhiPinyin: 'hǎo', changed: false },
            ],
          },
        ],
      },
      {
        id: 'sandhi-bu',
        title: 'Biến điệu của 不 (bù)',
        formula: 'bù + Thanh 4  →  bú + Thanh 4',
        explanation: 'Chữ 不 đọc thanh 4 (bù) khi đứng một mình hoặc trước thanh 1/2/3; đổi sang thanh 2 (bú) khi đứng ngay trước âm tiết thanh 4.',
        examples: [
          {
            hanzi: '不是',
            writtenPinyin: 'bù shì',
            spokenPinyin: 'bú shì',
            meaning: 'không phải',
            syllables: [
              { hanzi: '不', basePinyin: 'bù', sandhiPinyin: 'bú', changed: true },
              { hanzi: '是', basePinyin: 'shì', sandhiPinyin: 'shì', changed: false },
            ],
          },
          {
            hanzi: '不去',
            writtenPinyin: 'bù qù',
            spokenPinyin: 'bú qù',
            meaning: 'không đi',
            syllables: [
              { hanzi: '不', basePinyin: 'bù', sandhiPinyin: 'bú', changed: true },
              { hanzi: '去', basePinyin: 'qù', sandhiPinyin: 'qù', changed: false },
            ],
          },
        ],
      },
      {
        id: 'sandhi-yi',
        title: 'Biến điệu của 一 (yī)',
        formula: 'yī + T4 → yí  |  yī + T1/2/3 → yì',
        explanation: 'Đọc yī khi đếm số hoặc đứng cuối; trước thanh 4 đọc thành yí (thanh 2); trước thanh 1, 2, 3 đọc thành yì (thanh 4).',
        examples: [
          {
            hanzi: '一个',
            writtenPinyin: 'yī gè',
            spokenPinyin: 'yí ge',
            meaning: 'một cái',
            syllables: [
              { hanzi: '一', basePinyin: 'yī', sandhiPinyin: 'yí', changed: true },
              { hanzi: '个', basePinyin: 'gè', sandhiPinyin: 'ge', changed: false },
            ],
          },
          {
            hanzi: '一起',
            writtenPinyin: 'yī qǐ',
            spokenPinyin: 'yì qǐ',
            meaning: 'cùng nhau',
            syllables: [
              { hanzi: '一', basePinyin: 'yī', sandhiPinyin: 'yì', changed: true },
              { hanzi: '起', basePinyin: 'qǐ', sandhiPinyin: 'qǐ', changed: false },
            ],
          },
        ],
      },
      {
        id: 'spelling-u-umlaut',
        title: 'Quy tắc bỏ hai chấm trên ü',
        formula: 'j / q / x / y + ü  →  ju / qu / xu / yu',
        explanation: 'j, q, x, y không bao giờ ghép với "u" thường, nên dấu hai chấm trên ü được lược bỏ khi viết chính tả (vẫn đọc âm ü!). Sau n, l phải giữ nguyên ü (nǚ, lǜ).',
        examples: [
          {
            hanzi: '去',
            writtenPinyin: 'qù',
            spokenPinyin: 'qǜ (đọc âm ü)',
            meaning: 'đi',
            syllables: [{ hanzi: '去', basePinyin: 'qù', sandhiPinyin: 'qǜ', changed: false }],
          },
          {
            hanzi: '鱼',
            writtenPinyin: 'yú',
            spokenPinyin: 'ǘ (đọc âm ü)',
            meaning: 'cá',
            syllables: [{ hanzi: '鱼', basePinyin: 'yú', sandhiPinyin: 'ǘ', changed: false }],
          },
        ],
      },
    ],
    drills: [
      {
        id: 'pd-01',
        category: 'Thanh điệu',
        audioHanzi: '妈',
        prompt: 'Nghe âm tiết và chọn phiên âm đúng (nghĩa: mẹ):',
        options: ['mā (Thanh 1)', 'má (Thanh 2)', 'mǎ (Thanh 3)', 'mà (Thanh 4)'],
        answerIndex: 0,
        explanation: '妈 (mā) mang Thanh 1 cao ngang 55.',
      },
      {
        id: 'pd-02',
        category: 'Thanh điệu',
        audioHanzi: '马',
        prompt: 'Nghe âm tiết và chọn phiên âm đúng (nghĩa: con ngựa):',
        options: ['mā (Thanh 1)', 'má (Thanh 2)', 'mǎ (Thanh 3)', 'mà (Thanh 4)'],
        answerIndex: 2,
        explanation: '马 (mǎ) mang Thanh 3 hạ trầm rồi uốn lên (214).',
      },
      {
        id: 'pd-03',
        category: 'Thanh điệu',
        audioHanzi: '骂',
        prompt: 'Nghe âm tiết và chọn thanh điệu đúng (nghĩa: mắng):',
        options: ['Thanh 1 (mā)', 'Thanh 2 (má)', 'Thanh 3 (mǎ)', 'Thanh 4 (mà)'],
        answerIndex: 3,
        explanation: '骂 (mà) mang Thanh 4 rơi mạnh dứt khoát (51).',
      },
      {
        id: 'pd-04',
        category: 'Bật hơi b / p',
        audioHanzi: '朋友',
        prompt: 'Từ bạn vừa nghe bắt đầu bằng thanh mẫu nào?',
        options: ['b (không bật hơi)', 'p (bật hơi mạnh)', 'm', 'f'],
        answerIndex: 1,
        explanation: '朋友 (péngyou — bạn bè) bắt đầu bằng p bật hơi.',
      },
      {
        id: 'pd-05',
        category: 'Bật hơi d / t',
        audioHanzi: '他',
        prompt: 'Âm tiết "tā" (anh ấy) dùng thanh mẫu nào?',
        options: ['d (không bật hơi)', 't (bật hơi)', 'n', 'l'],
        answerIndex: 1,
        explanation: '他 đọc là tā với thanh mẫu t bật hơi.',
      },
      {
        id: 'pd-06',
        category: 'Bật hơi g / k',
        audioHanzi: '咖啡',
        prompt: 'Âm tiết đầu tiên trong từ vừa nghe là gì?',
        options: ['gā', 'kā (bật hơi)', 'hā', 'chā'],
        answerIndex: 1,
        explanation: '咖啡 (kāfēi — cà phê) bắt đầu bằng k bật hơi.',
      },
      {
        id: 'pd-07',
        category: 'Cong lưỡi zh / z',
        audioHanzi: '中国',
        prompt: 'Chữ đầu tiên đọc là thanh mẫu nào?',
        options: ['z (thẳng lưỡi)', 'zh (cong lưỡi)', 'j (mặt lưỡi)', 'c (bật hơi)'],
        answerIndex: 1,
        explanation: '中国 (Zhōngguó — Trung Quốc) dùng thanh mẫu cong lưỡi zh.',
      },
      {
        id: 'pd-08',
        category: 'Cong lưỡi sh / s',
        audioHanzi: '书',
        prompt: 'Chọn phiên âm chuẩn của từ vừa nghe (sách):',
        options: ['sū', 'shū (cong lưỡi)', 'xū', 'chū'],
        answerIndex: 1,
        explanation: '书 (shū) dùng thanh mẫu cong lưỡi sh.',
      },
      {
        id: 'pd-09',
        category: 'Mặt lưỡi j / q / x',
        audioHanzi: '去',
        prompt: 'Chọn cách viết Pinyin đúng của từ "đi":',
        options: ['qǜ', 'qù (bỏ 2 chấm trên ü)', 'jù', 'xù'],
        answerIndex: 1,
        explanation: 'Sau j, q, x, y luôn lược bỏ dấu hai chấm của ü → viết là qù.',
      },
      {
        id: 'pd-10',
        category: 'Biến điệu 3+3',
        audioHanzi: '你好',
        prompt: 'Khi nói tự nhiên, hai thanh 3 trong "你好" (nǐ hǎo) đọc thành:',
        options: ['nǐ hǎo (giữ nguyên)', 'ní hǎo (2 + 3)', 'nì hǎo (4 + 3)', 'nī hǎo (1 + 3)'],
        answerIndex: 1,
        explanation: 'Quy tắc biến điệu hai thanh 3 liền nhau: nǐ hǎo → đọc thành ní hǎo.',
      },
      {
        id: 'pd-11',
        category: 'Biến điệu 不',
        audioHanzi: '不是',
        prompt: 'Chữ 不 trước 是 (shì — thanh 4) đọc biến điệu thành:',
        options: ['bù shì', 'bú shì (thanh 2)', 'bǔ shì', 'bū shì'],
        answerIndex: 1,
        explanation: '不 đứng trước âm tiết thanh 4 (shì) đổi sang thanh 2 → bú shì.',
      },
      {
        id: 'pd-12',
        category: 'Biến điệu 一',
        audioHanzi: '一起',
        prompt: 'Chữ 一 trước 起 (qǐ — thanh 3) đọc biến điệu thành:',
        options: ['yī qǐ', 'yí qǐ', 'yì qǐ (thanh 4)', 'yǐ qǐ'],
        answerIndex: 2,
        explanation: '一 đứng trước thanh 1, 2, 3 đọc thành thanh 4 → yì qǐ.',
      },
    ],
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = HSK_PINYIN_DATA;
  }
  if (root) {
    root.HSK_PINYIN_DATA = HSK_PINYIN_DATA;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
