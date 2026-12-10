/* ==========================================================================
   HSK Learning & Practice Hub (HSK 1–6) — Application Engine
   ========================================================================== */

(() => {
  'use strict';

  const Core = globalThis.HSKCore;
  const AudioSvc = globalThis.HSKAudio;
  const DataLoader = globalThis.HSKDataLoader || null;
  const PlatformUI = globalThis.HSKPlatformUI || null;
  const AiSvc = globalThis.HSKAiService || null;
  const HanziLookup = globalThis.HSKHanziLookup || null;
  if (!Core || !AudioSvc) {
    throw new Error('Thiếu module lõi (HSKCore / HSKAudio). Vui lòng tải lại trang.');
  }

  let lookupDictIndex = HanziLookup ? HanziLookup.createDictionaryIndex() : null;
  let fullLookupWarmed = false;
  let fullLookupWarmPromise = null;
  let lastGlobalLookupTrigger = null;

  const STATE_KEY = 'hsk_hub_state_v1';
  const GUEST_STATE_KEY = 'hsk_hub_state_guest_v1';
  const GUEST_MODE_KEY = 'hsk_hub_guest_mode_v1';
  const A11Y_PREFS_KEY = 'hsk_hub_a11y_v1';
  const API_CONFIG_KEY = 'hsk_hub_api_config_v1';
  const ADMIN_SESSION_KEY = 'hsk_hub_admin_session_v1';
  const USER_SESSION_KEY = 'hsk_hub_user_session_v1';
  const THEME_KEY = 'hsk_hub_theme_v1';
  const IMPORTED_EXAMS_KEY = 'hsk_hub_imported_exams_v1';
  const EXAM_DRAFT_KEY = 'hsk_hub_active_exam_draft_v1';
  const FONT_SCALES = ['normal', 'large', 'xlarge', 'hanzi-large'];
  let activeAiRole = 'partner';
  let authOverlayRequested = false;
  let onboardingStep = 1;
  let onboardingChoice = { startTarget: 'learn', level: 1 };
  let importedExamsCache = null;
  let activeExamDraftCache = null;
  let lastFocusBeforeDisplayModal = null;
  let lastFocusBeforeAuthModal = null;
  let isGuestMode = (() => {
    try {
      return sessionStorage.getItem(GUEST_MODE_KEY) === '1';
    } catch (_) {
      return false;
    }
  })();

  function getLegacyIdMap() {
    return globalThis.HSK_LEGACY_VOCAB_ID_MAP || null;
  }
  const DEFAULT_PROXY_URL = 'https://hsk-gemini-proxy.ngcthnh-trn1628.workers.dev';
  const DEFAULT_GEMINI_MODEL = 'gemini-3.5-flash-lite';
  const FALLBACK_GEMINI_MODELS = [
    'gemini-3.5-flash-lite',
    'gemini-3.6-flash',
    'gemini-3.7-flash',
    'gemini-3.8-flash',
  ];
  const VALID_GEMINI_MODELS = [
    'gemini-3.5-flash-lite',
    'gemini-3.8-flash',
    'gemini-3.7-flash',
    'gemini-3.6-flash',
    'gemini-3.1-pro-preview',
    'gemini-2.5-flash',
    'gemini-2.5-pro',
  ];
  const DAY_MS = Core.DAY_MS;

  const speechController = AudioSvc.createSpeechController({
    getProxyUrl: () => getEffectiveProxyUrl(),
    preferExpressiveProxy: true,
    onError: (msg) => showToast(msg, 'error'),
  });

  // --------------------------------------------------------------------------
  // Runtime State & Ephemeral UI State
  // --------------------------------------------------------------------------
  let userSession = loadUserSession();
  let cloudSyncTimerId = null;
  let lastCloudSyncAt = null;
  let state = loadState();
  let apiConfig = loadApiConfig();
  let adminSession = loadAdminSession();
  let adminUsersCache = [];
  let adminUsersActivePanel = null;
  let currentRole = 'user';
  let adminScopeActive = false; // true khi đang chạy tác vụ chỉ dành cho Admin

  let activeTab = 'dashboard';
  let activeSkillTab = 'listening';
  let activeMistakeFilter = 'all';
  let mockRoomMode = 'hsk';
  let activeHskkTier = 'so';
  let activeHskkExam = null;
  let hskkMediaRecorder = null;
  let hskkMediaStream = null;
  let hskkSpeechRec = null;
  let hskkAudioChunks = [];
  let hskkRecordingQid = null;
  let fcSpeed = 1.0;
  let fcDeck = [];
  let fcIndex = 0;
  let fcSessionRelearnIds = [];
  let fcQueueMeta = { dueReviewCount: 0, newAvailableCount: 0, newQuotaRemaining: 0, dailyNewLimit: 15 };
  let fcPracticeView = 'flashcard';
  let fcPyBatchSize = 10;
  let fcPyStrictTone = false;
  let fcPyBatch = [];
  let fcPyState = {};
  let fcPySrsSaved = false;

  let hwWord = null;
  let hwChars = [];
  let hwCharIndex = 0;
  let hwInstance = null;
  let hwOutlineVisible = true;

  let activeExam = null; // { level, skill, durationMode, questions, answers, remainingSeconds, timerId }
  let newsSpeed = 1.0;
  let selectedNewsId = null;

  let chatSpeed = 1.0;
  let chatSelectedScenarioId = 'restaurant';
  let chatHintsOpen = false;
  let chatLoading = false;
  let chatReflexTimerId = null;
  let chatTurnStartedAt = null;
  let chatReflexRemaining = 0;
  let chatRecognition = null;
  let chatIsRecording = false;

  const CHAT_SCENARIOS = [
    {
      id: 'restaurant',
      emoji: '',
      title: 'Đặt món tại nhà hàng',
      roleAi: 'Phục vụ nhà hàng',
      roleUser: 'Thực khách',
      demoOpener: {
        hanzi: '你好，欢迎光临！请问你们几位？想喝点儿什么？',
        pinyin: 'Nǐ hǎo, huānyíng guānglín! Qǐngwèn nǐmen jǐ wèi? Xiǎng hē diǎnr shénme?',
        meaning: 'Xin chào, hoan nghênh quý khách! Xin hỏi các bạn đi mấy người? Muốn uống chút gì ạ?',
        suggestions: [
          {
            hanzi: '两位，请给我一杯热茶。',
            pinyin: 'Liǎng wèi, qǐng gěi wǒ yì bēi rè chá.',
            meaning: 'Hai người ạ, làm ơn cho tôi một cốc trà nóng.',
          },
          {
            hanzi: '我一个人，请给我看看菜单。',
            pinyin: 'Wǒ yí gè rén, qǐng gěi wǒ kànkan càidān.',
            meaning: 'Tôi đi một mình, cho tôi xem thực đơn với.',
          },
        ],
      },
      demoReplies: [
        {
          hanzi: '好的，茶马上就来。我们的牛肉面很有名，你要不要尝一尝？',
          pinyin: 'Hǎo de, chá mǎshàng jiù lái. Wǒmen de niúròumiàn hěn yǒumíng, nǐ yào bú yào cháng yi cháng?',
          meaning: 'Vâng, trà sẽ có ngay. Mì bò bên tôi rất nổi tiếng, bạn có muốn thử không?',
          suggestions: [
            {
              hanzi: '好啊，来一碗牛肉面，不要太辣。',
              pinyin: 'Hǎo a, lái yì wǎn niúròumiàn, búyào tài là.',
              meaning: 'Được đấy, cho một bát mì bò, đừng cay quá nhé.',
            },
            {
              hanzi: '请问一碗多少钱？',
              pinyin: 'Qǐngwèn yì wǎn duōshao qián?',
              meaning: 'Xin hỏi một bát bao nhiêu tiền ạ?',
            },
          ],
        },
        {
          hanzi: '没问题！请稍等十分钟，菜很快就好。',
          pinyin: 'Méi wèntí! Qǐng shāoděng shí fēnzhōng, cài hěn kuài jiù hǎo.',
          meaning: 'Không vấn đề! Xin vui lòng đợi 10 phút, món ăn sẽ xong ngay.',
          suggestions: [
            {
              hanzi: '谢谢，可以买单了吗？',
              pinyin: 'Xièxie, kěyǐ mǎidān le ma?',
              meaning: 'Cảm ơn, tôi có thể thanh toán chưa?',
            },
          ],
        },
      ],
    },
    {
      id: 'shopping',
      emoji: '',
      title: 'Mua sắm & Mặc cả',
      roleAi: 'Chủ cửa hàng',
      roleUser: 'Khách hàng',
      demoOpener: {
        hanzi: '欢迎来看一看！你想买衣服还是买礼物？',
        pinyin: 'Huānyíng lái kàn yi kàn! Nǐ xiǎng mǎi yīfu háishi mǎi lǐwù?',
        meaning: 'Hoan nghênh vào xem! Bạn muốn mua quần áo hay mua quà tặng?',
        suggestions: [
          {
            hanzi: '我想买一件白色的衬衫。',
            pinyin: 'Wǒ xiǎng mǎi yí jiàn báisè de chènshān.',
            meaning: 'Tôi muốn mua một chiếc áo sơ mi màu trắng.',
          },
          {
            hanzi: '这件衣服多少钱？可以试穿吗？',
            pinyin: 'Zhè jiàn yīfu duōshao qián? Kěyǐ shìchuān ma?',
            meaning: 'Bộ quần áo này bao nhiêu tiền? Có thể mặc thử không?',
          },
        ],
      },
      demoReplies: [
        {
          hanzi: '这件质量很好，原价两百块，今天给你打八折。',
          pinyin: 'Zhè jiàn zhìliàng hěn hǎo, yuánjià liǎngbǎi kuài, jīntiān gěi nǐ dǎ bā zhé.',
          meaning: 'Chiếc này chất lượng rất tốt, giá gốc 200 tệ, hôm nay giảm 20% cho bạn.',
          suggestions: [
            {
              hanzi: '太贵了，便宜一点儿好吗？',
              pinyin: 'Tài guì le, piányi yìdiǎnr hǎo ma?',
              meaning: 'Đắt quá, rẻ hơn một chút được không?',
            },
          ],
        },
      ],
    },
    {
      id: 'directions',
      emoji: '',
      title: 'Hỏi đường & Đi taxi',
      roleAi: 'Tài xế taxi',
      roleUser: 'Hành khách',
      demoOpener: {
        hanzi: '你好，请问你要去哪里？',
        pinyin: 'Nǐ hǎo, qǐngwèn nǐ yào qù nǎlǐ?',
        meaning: 'Chào bạn, xin hỏi bạn muốn đi đâu ạ?',
        suggestions: [
          {
            hanzi: '师傅，请送我去北京火车站。',
            pinyin: 'Shīfu, qǐng sòng wǒ qù Běijīng huǒchēzhàn.',
            meaning: 'Bác tài ơi, làm ơn đưa tôi đến ga tàu Bắc Kinh.',
          },
          {
            hanzi: '去机场大概要多长时间？',
            pinyin: 'Qù jīchǎng dàgài yào duō cháng shíjiān?',
            meaning: 'Đi sân bay khoảng mất bao lâu ạ?',
          },
        ],
      },
      demoReplies: [
        {
          hanzi: '好的，现在路上有点儿堵车，大概需要半个小时。',
          pinyin: 'Hǎo de, xiànzài lùshang yǒudiǎnr dǔchē, dàgài xūyào bàn gè xiǎoshí.',
          meaning: 'Được rồi, bây giờ trên đường hơi tắc xe, chắc mất khoảng nửa tiếng.',
          suggestions: [
            {
              hanzi: '没关系，我还不算很着急。',
              pinyin: 'Méi guānxi, wǒ hái bú suàn hěn zháojí.',
              meaning: 'Không sao, tôi vẫn chưa vội lắm.',
            },
          ],
        },
      ],
    },
    {
      id: 'friends',
      emoji: '☕',
      title: 'Làm quen bạn mới',
      roleAi: 'Bạn người Trung Quốc',
      roleUser: 'Sinh viên Việt Nam',
      demoOpener: {
        hanzi: '嗨，你好！你是新来的同学吗？你叫什么名字？',
        pinyin: 'Hāi, nǐ hǎo! Nǐ shì xīn lái de tóngxué ma? Nǐ jiào shénme míngzi?',
        meaning: 'Chào bạn! Bạn là bạn học mới đến à? Bạn tên là gì?',
        suggestions: [
          {
            hanzi: '你好！我叫阿明，我来自越南。',
            pinyin: 'Nǐ hǎo! Wǒ jiào Ā Míng, wǒ láizì Yuènán.',
            meaning: 'Chào bạn! Mình tên là Minh, mình đến từ Việt Nam.',
          },
          {
            hanzi: '很高兴认识你！你平时喜欢做什么？',
            pinyin: 'Hěn gāoxìng rènshi nǐ! Nǐ píngshí xǐhuan zuò shénme?',
            meaning: 'Rất vui được làm quen với bạn! Bình thường bạn thích làm gì?',
          },
        ],
      },
      demoReplies: [
        {
          hanzi: '太好了！我也很喜欢越南咖啡，你的汉语说得真不错！',
          pinyin: 'Tài hǎo le! Wǒ yě hěn xǐhuan Yuènán kāfēi, nǐ de Hànyǔ shuō de zhēn búcuò!',
          meaning: 'Tuyệt quá! Mình cũng rất thích cà phê Việt Nam, tiếng Trung của bạn nói khá thật đấy!',
          suggestions: [
            {
              hanzi: '哪里哪里，我还在努力学习呢。',
              pinyin: 'Nǎlǐ nǎlǐ, wǒ hái zài nǔlì xuéxí ne.',
              meaning: 'Đâu có đâu, mình vẫn đang cố gắng học tập thôi.',
            },
          ],
        },
      ],
    },
    {
      id: 'work',
      emoji: '',
      title: 'Phỏng vấn & Công sở',
      roleAi: 'Nhà tuyển dụng',
      roleUser: 'Ứng viên',
      demoOpener: {
        hanzi: '你好，请坐。能先简单介绍一下你自己吗？',
        pinyin: 'Nǐ hǎo, qǐng zuò. Néng xiān jiǎndān jièshào yíxià nǐ zìjǐ ma?',
        meaning: 'Xin chào, mời ngồi. Bạn có thể giới thiệu ngắn gọn về bản thân trước được không?',
        suggestions: [
          {
            hanzi: '您好，我大学学的是计算机专业，工作很认真。',
            pinyin: 'Nínhǎo, wǒ dàxué xué de shì jìsuànjī zhuānyè, gōngzuò hěn rènzhēn.',
            meaning: 'Chào anh/chị, đại học tôi học chuyên ngành CNTT, làm việc rất nghiêm túc.',
          },
        ],
      },
      demoReplies: [
        {
          hanzi: '很好。你为什么想来我们公司工作？',
          pinyin: 'Hěn hǎo. Nǐ wèishénme xiǎng lái wǒmen gōngsī gōngzuò?',
          meaning: 'Rất tốt. Tại sao bạn muốn đến làm việc tại công ty chúng tôi?',
          suggestions: [
            {
              hanzi: '因为贵公司发展很快，我希望在这里提高能力。',
              pinyin: 'Yīnwèi guì gōngsī fāzhǎn hěn kuài, wǒ xīwàng zài zhèlǐ tígāo nénglì.',
              meaning: 'Vì quý công ty phát triển rất nhanh, tôi hy vọng nâng cao năng lực tại đây.',
            },
          ],
        },
      ],
    },
    {
      id: 'doctor',
      emoji: '',
      title: 'Khám bệnh & Hiệu thuốc',
      roleAi: 'Bác sĩ',
      roleUser: 'Bệnh nhân',
      demoOpener: {
        hanzi: '请问你哪里不舒服？是从什么时候开始的？',
        pinyin: 'Qǐngwèn nǐ nǎlǐ bù shūfu? Shì cóng shénme shíhou kāishǐ de?',
        meaning: 'Xin hỏi bạn khó chịu ở đâu? Bắt đầu từ khi nào vậy?',
        suggestions: [
          {
            hanzi: '医生，我昨天开始头疼，还有点儿发烧。',
            pinyin: 'Yīshēng, wǒ zuótiān kāishǐ tóuténg, hái yǒudiǎnr fāshāo.',
            meaning: 'Bác sĩ ơi, từ hôm qua tôi bắt đầu đau đầu, còn hơi sốt nữa.',
          },
        ],
      },
      demoReplies: [
        {
          hanzi: '可能是感冒了。多喝热水，记得按时吃药、好好休息。',
          pinyin: 'Kěnéng shì gǎnmào le. Duō hē rèshuǐ, jìde ànshí chī yào, hǎohao xiūxi.',
          meaning: 'Có thể bị cảm rồi. Uống nhiều nước ấm, nhớ uống thuốc đúng giờ và nghỉ ngơi nhé.',
          suggestions: [
            {
              hanzi: '谢谢医生，这药一天吃几次？',
              pinyin: 'Xièxie yīshēng, zhè yào yì tiān chī jǐ cì?',
              meaning: 'Cảm ơn bác sĩ, thuốc này một ngày uống mấy lần ạ?',
            },
          ],
        },
      ],
    },
    {
      id: 'travel',
      emoji: '✈️',
      title: 'Du lịch & Khách sạn',
      roleAi: 'Lễ tân khách sạn',
      roleUser: 'Du khách',
      demoOpener: {
        hanzi: '您好，欢迎入住！请问您预订房间了吗？',
        pinyin: 'Nínhǎo, huānyíng rùzhù! Qǐngwèn nín yùdìng fángjiān le ma?',
        meaning: 'Xin chào, chào mừng nhận phòng! Xin hỏi quý khách đã đặt phòng chưa ạ?',
        suggestions: [
          {
            hanzi: '我已经在网上订了一间双人房，住三天。',
            pinyin: 'Wǒ yǐjīng zài wǎngshàng dìng le yì jiān shuāngrénfáng, zhù sān tiān.',
            meaning: 'Tôi đã đặt trên mạng một phòng đôi rồi, ở ba ngày.',
          },
        ],
      },
      demoReplies: [
        {
          hanzi: '查到了，这是您的房卡。早上七点到九点一楼有免费早餐。',
          pinyin: 'Chá dào le, zhè shì nín de fángkǎ. Zǎoshang qī diǎn dào jiǔ diǎn yī lóu yǒu miǎnfèi zǎocān.',
          meaning: 'Tôi tìm thấy rồi, đây là thẻ phòng của bạn. Tầng 1 có bữa sáng miễn phí từ 7h đến 9h.',
          suggestions: [
            {
              hanzi: '太棒了！请问Wi-Fi密码是多少？',
              pinyin: 'Tài bàng le! Qǐngwèn Wi-Fi mìmǎ shì duōshao?',
              meaning: 'Tuyệt quá! Xin hỏi mật khẩu Wi-Fi là gì ạ?',
            },
          ],
        },
      ],
    },
    {
      id: 'tech',
      emoji: '',
      title: 'Công nghệ & Đời sống',
      roleAi: 'Đồng nghiệp IT',
      roleUser: 'Kỹ sư / Sinh viên',
      demoOpener: {
        hanzi: '最近人工智能发展真快！你平时用什么AI工具学习或工作？',
        pinyin: 'Zuìjìn réngōng zhìnéng fāzhǎn zhēn kuài! Nǐ píngshí yòng shénme AI gōngjù xuéxí huò gōngzuò?',
        meaning: 'Gần đây trí tuệ nhân tạo phát triển nhanh thật! Bình thường bạn dùng công cụ AI nào để học hoặc làm việc?',
        suggestions: [
          {
            hanzi: '我常用AI练习汉语对话，还可以帮我检查代码。',
            pinyin: 'Wǒ cháng yòng AI liànxí Hànyǔ duìhuà, hái kěyǐ bāng wǒ jiǎnchá dàimǎ.',
            meaning: 'Tôi thường dùng AI để luyện hội thoại tiếng Trung, còn có thể giúp kiểm tra code.',
          },
        ],
      },
      demoReplies: [
        {
          hanzi: '确实很方便！不过我们也要自己多思考，不能完全依赖它。',
          pinyin: 'Quèshí hěn fāngbiàn! Búguò wǒmen yě yào zìjǐ duō sīkǎo, bù néng wánquán yīlài tā.',
          meaning: 'Đúng là rất tiện! Tuy nhiên chúng ta cũng cần tự suy nghĩ nhiều hơn, không thể phụ thuộc hoàn toàn vào nó.',
          suggestions: [
            {
              hanzi: '我完全同意你的看法！',
              pinyin: 'Wǒ wánquán tóngyì nǐ de kànfǎ!',
              meaning: 'Tôi hoàn toàn đồng ý với quan điểm của bạn!',
            },
          ],
        },
      ],
    },
  ];

  const $ = (id) => document.getElementById(id);

  // --------------------------------------------------------------------------
  // Utilities
  // --------------------------------------------------------------------------
  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getLocalDateStr(date = new Date()) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function getYesterdayDateStr() {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    return getLocalDateStr(d);
  }

  function formatDateTime(isoStr) {
    if (!isoStr) return 'Chưa cập nhật';
    const d = new Date(isoStr);
    if (Number.isNaN(d.getTime())) return 'Chưa cập nhật';
    return d.toLocaleString('vi-VN', {
      hour: '2-digit',
      minute: '2-digit',
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  }

  function generateId(prefix) {
    return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  }

  function showToast(message, type = 'info') {
    const container = $('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.classList.add('toast-leaving');
      setTimeout(() => toast.remove(), 300);
    }, 3400);
  }

  function setButtonLoading(btn, isLoading, loadingText) {
    if (!btn) return;
    if (isLoading) {
      btn.dataset.origText = btn.innerHTML;
      btn.disabled = true;
      if (loadingText) btn.textContent = loadingText;
    } else {
      btn.disabled = false;
      if (btn.dataset.origText) {
        btn.innerHTML = btn.dataset.origText;
        delete btn.dataset.origText;
      }
    }
  }

  // --------------------------------------------------------------------------
  // Persistence & Backup (localStorage)
  // --------------------------------------------------------------------------
  function getDefaultState() {
    return Core.getDefaultState();
  }

  function getActiveStateKey() {
    if (userSession?.user?.username && userSession.user.role !== 'admin') {
      return `hsk_hub_state_user_${userSession.user.username}`;
    }
    if (isGuestMode) {
      return GUEST_STATE_KEY;
    }
    return STATE_KEY;
  }

  function normalizeDeletedMistakes(rawMap) {
    return Core.normalizeDeletedMistakes(rawMap);
  }

  function migrateSrsRecords(rawSrs) {
    return Core.migrateSrsRecords(rawSrs, getLegacyIdMap());
  }

  function normalizeStateObject(parsed) {
    return Core.normalizeStateObject(parsed, getLegacyIdMap());
  }

  function loadState(keyOverride) {
    const base = getDefaultState();
    try {
      const storageKey = keyOverride || getActiveStateKey();
      const raw = localStorage.getItem(storageKey);
      if (!raw) return base;
      const parsed = JSON.parse(raw);
      return normalizeStateObject(parsed);
    } catch (e) {
      return base;
    }
  }

  function saveState(skipCloudSync = false) {
    try {
      if (!skipCloudSync) {
        state.updatedAt = Date.now();
      }
      const activeKey = getActiveStateKey();
      const idbPromise = DataLoader?.idbUserSet?.(activeKey, state);
      let lsSaved = false;
      try {
        const serialized = JSON.stringify(state);
        if (serialized.length <= 950000) {
          localStorage.setItem(activeKey, serialized);
          lsSaved = true;
        }
      } catch (_) {}
      if (!idbPromise && !lsSaved) {
        showToast('Không thể lưu dữ liệu vào trình duyệt (bộ nhớ đầy).', 'error');
      }
      if (!skipCloudSync && userSession?.token && userSession?.user?.role !== 'admin') {
        if (typeof navigator !== 'undefined' && navigator.onLine === false) {
          DataLoader?.enqueuePendingSync({
            type: 'progress_sync',
            updatedAt: state.updatedAt,
            level: state.activeLevel,
          });
          updateOfflineBanner();
        } else {
          scheduleCloudProgressSync();
        }
      }
    } catch (e) {
      showToast('Không thể lưu dữ liệu vào trình duyệt.', 'error');
    }
  }

  async function hydrateUserStorageFromIdb() {
    if (!DataLoader?.idbUserGet) return;
    const activeKey = getActiveStateKey();
    try {
      const idbState = await DataLoader.idbUserGet(activeKey);
      if (idbState && typeof idbState === 'object') {
        const normIdb = normalizeStateObject(idbState);
        const idbTs = Number(normIdb.updatedAt) || 0;
        const curTs = Number(state?.updatedAt) || 0;
        if (idbTs > curTs || (!hasMeaningfulProgress(state) && hasMeaningfulProgress(normIdb))) {
          state = normIdb;
        }
      } else if (hasMeaningfulProgress(state)) {
        await DataLoader.idbUserSet(activeKey, state);
      }
    } catch (_) {}

    try {
      const idbExams = await DataLoader.idbUserGet(IMPORTED_EXAMS_KEY);
      if (idbExams && typeof idbExams === 'object') {
        importedExamsCache = idbExams;
      } else {
        const legacyExams = loadImportedExamsMap();
        if (Object.keys(legacyExams).length > 0) {
          importedExamsCache = legacyExams;
          await DataLoader.idbUserSet(IMPORTED_EXAMS_KEY, legacyExams);
        } else {
          importedExamsCache = {};
        }
      }
    } catch (_) {}

    try {
      const idbDraft = await DataLoader.idbUserGet(EXAM_DRAFT_KEY);
      if (idbDraft && typeof idbDraft === 'object') {
        activeExamDraftCache = idbDraft;
      }
    } catch (_) {}
  }

  function hasMeaningfulProgress(st) {
    return Core.hasMeaningfulProgress(st);
  }

  function mergeLearningStates(localRaw, remoteRaw) {
    return Core.mergeLearningStates(localRaw, remoteRaw, getLegacyIdMap());
  }

  function prepareCloudSyncPayload(srcState) {
    return Core.prepareCloudSyncPayload(srcState, getLegacyIdMap());
  }

  function loadApiConfig() {
    const base = { apiKey: '', proxyUrl: '', model: DEFAULT_GEMINI_MODEL, useGrounding: false };
    try {
      const raw = localStorage.getItem(API_CONFIG_KEY);
      if (!raw) return base;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return base;
      // Bảo mật (§10.2): KHÔNG bao giờ giữ API key ở trình duyệt — xóa khóa cũ nếu còn tồn tại.
      const apiKey = '';
      if (typeof parsed.apiKey === 'string' && parsed.apiKey) {
        try {
          localStorage.setItem(API_CONFIG_KEY, JSON.stringify({ ...parsed, apiKey: '' }));
        } catch (_) {}
      }
      let model = VALID_GEMINI_MODELS.includes(parsed.model)
        ? parsed.model
        : DEFAULT_GEMINI_MODEL;
      if (model === 'gemini-2.5-flash' || model === 'gemini-2.5-pro') {
        model = DEFAULT_GEMINI_MODEL;
      }
      return {
        apiKey,
        proxyUrl: typeof parsed.proxyUrl === 'string' ? parsed.proxyUrl.trim() : '',
        model,
        useGrounding:
          typeof parsed.useGrounding === 'boolean' ? parsed.useGrounding : false,
      };
    } catch (e) {
      return base;
    }
  }

  function getEffectiveProxyUrl(overrideProxy) {
    const raw =
      overrideProxy !== undefined
        ? overrideProxy
        : apiConfig.proxyUrl || DEFAULT_PROXY_URL || '';
    return String(raw || '').trim().replace(/\/+$/, '');
  }

  function hasAiCredentials(overrideKey, overrideProxy) {
    const key = (overrideKey !== undefined ? overrideKey : apiConfig.apiKey || '').trim();
    const proxy = getEffectiveProxyUrl(overrideProxy);
    return Boolean(key || proxy);
  }

  function saveApiConfig() {
    try {
      localStorage.setItem(API_CONFIG_KEY, JSON.stringify(apiConfig));
    } catch (e) {
      showToast('Không thể lưu cấu hình API.', 'error');
    }
  }

  function loadAdminSession() {
    try {
      const raw = localStorage.getItem(ADMIN_SESSION_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed.token !== 'string' || !parsed.token) return null;
      if (Number(parsed.expiresAt) <= Date.now()) {
        localStorage.removeItem(ADMIN_SESSION_KEY);
        return null;
      }
      return { token: parsed.token, expiresAt: Number(parsed.expiresAt) };
    } catch (_) {
      return null;
    }
  }

  function saveAdminSession(sessionObj) {
    adminSession = sessionObj;
    try {
      localStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(sessionObj));
    } catch (_) {}
  }

  function clearAdminSession() {
    adminSession = null;
    currentRole = 'user';
    try {
      localStorage.removeItem(ADMIN_SESSION_KEY);
    } catch (_) {}
  }

  function isAdmin() {
    return currentRole === 'admin';
  }

  function isAuthenticated() {
    return Boolean(isAdmin() || isUserLoggedIn());
  }

  function setGuestMode(active) {
    isGuestMode = Boolean(active);
    try {
      if (isGuestMode) {
        sessionStorage.setItem(GUEST_MODE_KEY, '1');
      } else {
        sessionStorage.removeItem(GUEST_MODE_KEY);
      }
    } catch (_) {}
  }

  // --------------------------------------------------------------------------
  // R1.2 & R1.3: Accessibility Preferences, Offline Banner & 3-Step Onboarding
  // --------------------------------------------------------------------------
  function loadA11yPrefs() {
    try {
      const raw = localStorage.getItem(A11Y_PREFS_KEY);
      if (!raw) return { fontScale: 'normal', simpleMode: false, toneColors: true, ageGroup: 'beginner' };
      const parsed = JSON.parse(raw);
      return {
        fontScale: FONT_SCALES.includes(parsed?.fontScale) ? parsed.fontScale : 'normal',
        simpleMode: Boolean(parsed?.simpleMode),
        toneColors: typeof parsed?.toneColors === 'boolean' ? parsed.toneColors : true,
        ageGroup: ['beginner', 'student', 'exam', 'senior_work'].includes(parsed?.ageGroup)
          ? parsed.ageGroup
          : 'beginner',
      };
    } catch (_) {
      return { fontScale: 'normal', simpleMode: false, toneColors: true, ageGroup: 'beginner' };
    }
  }

  function saveA11yPrefs(prefs) {
    try {
      localStorage.setItem(A11Y_PREFS_KEY, JSON.stringify(prefs));
    } catch (_) {}
  }

  function renderTonePinyinHtml(rawPinyin) {
    if (!rawPinyin) return '';
    if (globalThis.HSKCurriculum && typeof globalThis.HSKCurriculum.formatToneColoredPinyin === 'function') {
      return globalThis.HSKCurriculum.formatToneColoredPinyin(rawPinyin, escapeHtml);
    }
    return escapeHtml(rawPinyin);
  }

  function applyAccessibilityUI(syncFromProfile = false) {
    const saved = loadA11yPrefs();
    const prof = state.profile || {};
    const fontScale = syncFromProfile && FONT_SCALES.includes(prof.fontScale) ? prof.fontScale : saved.fontScale;
    const simpleMode = syncFromProfile && typeof prof.simpleMode === 'boolean' ? prof.simpleMode : saved.simpleMode;
    const toneColors =
      syncFromProfile && typeof prof.toneColors === 'boolean' ? prof.toneColors : saved.toneColors;
    const ageGroup = syncFromProfile && prof.ageGroup ? prof.ageGroup : saved.ageGroup;

    document.documentElement.dataset.fontScale = fontScale;
    document.body.classList.toggle('mode-simple', Boolean(simpleMode));
    document.body.classList.toggle('tone-colors-on', toneColors !== false);

    if (state.profile) {
      state.profile.fontScale = fontScale;
      state.profile.simpleMode = Boolean(simpleMode);
      state.profile.toneColors = toneColors !== false;
      state.profile.ageGroup = ageGroup;
    }

    document.querySelectorAll('[data-font-scale]').forEach((btn) => {
      const active = btn.dataset.fontScale === fontScale;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    if ($('toggle-simple-mode')) $('toggle-simple-mode').checked = Boolean(simpleMode);
    if ($('toggle-tone-colors')) $('toggle-tone-colors').checked = toneColors !== false;
    if ($('ob-simple-mode-checkbox')) $('ob-simple-mode-checkbox').checked = Boolean(simpleMode);
    if ($('select-age-group')) $('select-age-group').value = ageGroup;

    document.querySelectorAll('[data-ob-age]').forEach((btn) => {
      const selected = btn.dataset.obAge === ageGroup;
      btn.classList.toggle('selected', selected);
      btn.setAttribute('aria-pressed', String(selected));
    });

    const tabLabels = simpleMode
      ? {
          learn: `${window.HSKIcons?.svg('map', { size: 15 }) || ''} Bài học`,
          flashcards: `${window.HSKIcons?.svg('layers', { size: 15 }) || ''} Học từ mới`,
          analytics: `${window.HSKIcons?.svg('bar-chart', { size: 15 }) || ''} Kết quả`,
        }
      : {
          learn: `${window.HSKIcons?.svg('map', { size: 15 }) || ''} Lộ trình`,
          flashcards: `${window.HSKIcons?.svg('layers', { size: 15 }) || ''} Từ vựng &amp; SRS`,
          analytics: `${window.HSKIcons?.svg('bar-chart', { size: 15 }) || ''} Tiến độ`,
        };
    Object.entries(tabLabels).forEach(([tabKey, html]) => {
      const btn = document.querySelector(`#main-tabs [data-tab="${tabKey}"]`);
      if (btn) btn.innerHTML = html;
    });
    const dueOpt = document.querySelector('#fc-mode-select option[value="due"]');
    if (dueOpt) {
      dueOpt.textContent = simpleMode ? 'Ôn bài hôm nay' : 'Cần ôn hôm nay (SRS)';
    }
  }

  function updateA11ySettings(patch, persistProfile = true) {
    const cur = loadA11yPrefs();
    const next = {
      fontScale: FONT_SCALES.includes(patch.fontScale) ? patch.fontScale : cur.fontScale,
      simpleMode: typeof patch.simpleMode === 'boolean' ? patch.simpleMode : cur.simpleMode,
      toneColors: typeof patch.toneColors === 'boolean' ? patch.toneColors : cur.toneColors,
      ageGroup: ['beginner', 'student', 'exam', 'senior_work'].includes(patch.ageGroup)
        ? patch.ageGroup
        : cur.ageGroup,
    };
    saveA11yPrefs(next);
    if (state.profile) {
      state.profile.fontScale = next.fontScale;
      state.profile.simpleMode = next.simpleMode;
      state.profile.toneColors = next.toneColors;
      state.profile.ageGroup = next.ageGroup;
      state.profile.updatedAt = Date.now();
    }
    applyAccessibilityUI(false);
    if (persistProfile) saveState();
  }

  function updateOfflineBanner() {
    const isOffline = typeof navigator !== 'undefined' && navigator.onLine === false;
    const pendingCount = DataLoader?.getPendingSyncQueue?.().length || 0;
    const banner = $('offline-status-banner');
    if (banner) {
      banner.classList.toggle('hidden', !isOffline);
    }
    const indicator = $('offline-sync-indicator');
    if (indicator) {
      if (isOffline) {
        indicator.textContent = `Đang ngoại tuyến (Offline) · Đã lưu cục bộ${pendingCount ? ` (${pendingCount} mục chờ đồng bộ)` : ''}`;
      } else {
        indicator.textContent = pendingCount
          ? `Đang trực tuyến · Đang đồng bộ ${pendingCount} thay đổi ngoại tuyến...`
          : 'Trạng thái mạng: Trực tuyến · Sẵn sàng lưu ngoại tuyến (IndexedDB)';
      }
    }
  }

  function openDisplaySettingsModal() {
    const modal = $('modal-display-settings');
    if (!modal) return;
    lastFocusBeforeDisplayModal = document.activeElement;
    applyAccessibilityUI(false);
    updateOfflineBanner();
    refreshMediaOfflineStats();
    modal.classList.remove('hidden');
    setTimeout(() => $('btn-close-display-modal')?.focus(), 20);
  }

  function closeDisplaySettingsModal() {
    const modal = $('modal-display-settings');
    if (!modal || modal.classList.contains('hidden')) return;
    modal.classList.add('hidden');
    if (lastFocusBeforeDisplayModal && typeof lastFocusBeforeDisplayModal.focus === 'function') {
      lastFocusBeforeDisplayModal.focus();
      lastFocusBeforeDisplayModal = null;
    }
  }

  async function refreshMediaOfflineStats() {
    const el = $('offline-media-stats');
    if (!el || typeof DataLoader?.getOfflineStorageStats !== 'function') return;
    try {
      const stats = await DataLoader.getOfflineStorageStats();
      const usageMb = stats.usageBytes ? (stats.usageBytes / (1024 * 1024)).toFixed(1) : '0.0';
      const quotaMb = stats.quotaBytes ? Math.round(stats.quotaBytes / (1024 * 1024)) : null;
      const quotaText = quotaTextLabel(usageMb, quotaMb);
      el.textContent = `${stats.audioCount} audio · ${stats.strokeCount} nét chữ${quotaText}`;
    } catch (_) {
      el.textContent = 'Chưa có dữ liệu media cache';
    }
  }

  function quotaTextLabel(usageMb, quotaMb) {
    return quotaMb ? ` · Đã dùng ${usageMb} / ${quotaMb} MB` : '';
  }

  let isDownloadingPinyinPack = false;
  async function handleDownloadPinyinOffline() {
    if (isDownloadingPinyinPack) return;
    if (typeof DataLoader?.downloadPinyinOfflinePack !== 'function') {
      showToast('Chưa sẵn sàng bộ tải Offline.', 'error');
      return;
    }
    if (navigator.onLine === false) {
      showToast('Bạn đang ngoại tuyến. Hãy bật mạng để tải gói âm thanh Pinyin.', 'warning');
      return;
    }
    isDownloadingPinyinPack = true;
    const btnSettings = $('btn-download-pinyin-pack');
    const btnLab = $('btn-py-download-offline');
    const progressEl = $('pinyin-dl-progress');
    if (btnSettings) btnSettings.disabled = true;
    if (btnLab) btnLab.disabled = true;
    if (progressEl) progressEl.textContent = '⏳ Đang kiểm tra danh sách âm thanh Pinyin Cấp 0...';

    try {
      const res = await DataLoader.downloadPinyinOfflinePack({
        batchSize: 20,
        onProgress: (info) => {
          if (progressEl) {
            const doneCount = info.completed ?? info.done ?? 0;
            progressEl.textContent = `Đã lưu ${doneCount}/${info.total} âm tiết (tải mới: ${info.downloaded}, có sẵn: ${info.skipped})...`;
          }
        },
      });
      if (progressEl) {
        progressEl.textContent = `Hoàn tất ${res.downloaded + res.skipped}/${res.total} file âm thanh Pinyin Cấp 0 (lỗi: ${res.failed}).`;
      }
      showToast(`Đã tải xong âm thanh Pinyin Offline (${res.downloaded + res.skipped}/${res.total})!`, 'success');
      await refreshMediaOfflineStats();
    } catch (err) {
      if (progressEl) progressEl.textContent = `Không hoàn tất tải: ${err?.message || 'Lỗi mạng'}`;
      showToast(`Không thể tải gói Pinyin Offline: ${err?.message || 'Lỗi mạng'}`, 'error');
    } finally {
      isDownloadingPinyinPack = false;
      if (btnSettings) btnSettings.disabled = false;
      if (btnLab) btnLab.disabled = false;
    }
  }

  async function handleClearMediaOfflineCache() {
    if (typeof DataLoader?.clearMediaOfflineCaches !== 'function') return;
    try {
      const res = await DataLoader.clearMediaOfflineCaches();
      const progressEl = $('pinyin-dl-progress');
      if (progressEl) {
        progressEl.textContent = res.cleared
          ? 'Đã xóa bộ nhớ đệm âm thanh & nét chữ Offline (100% tiến độ SRS vẫn được giữ nguyên).'
          : 'Bộ nhớ đệm media đang trống.';
      }
      await refreshMediaOfflineStats();
      showToast('Đã xóa cache media Offline (giữ nguyên toàn bộ SRS & nhật ký học).', 'success');
    } catch (_) {
      showToast('Không thể xóa bộ nhớ đệm media.', 'error');
    }
  }

  let activeReportTarget = null;
  let lastFocusBeforeReportModal = null;

  function openContentReportModal(info = {}) {
    const modal = $('modal-content-report');
    if (!modal) return;
    lastFocusBeforeReportModal = document.activeElement;
    activeReportTarget = {
      itemType: String(info.itemType || 'vocab').trim(),
      itemId: String(info.itemId || 'unknown').trim(),
      level: Number(info.level) || Number(state.activeLevel) || 0,
      title: String(info.title || info.itemId || '').trim(),
    };
    if ($('cr-item-summary')) {
      $('cr-item-summary').textContent = `Mục đang chọn: [${activeReportTarget.itemType}] ${activeReportTarget.title || activeReportTarget.itemId} · HSK ${activeReportTarget.level}`;
    }
    if ($('cr-error-type')) $('cr-error-type').value = 'pinyin_tone';
    if ($('cr-note')) $('cr-note').value = '';
    if ($('cr-status')) {
      $('cr-status').textContent = '';
      $('cr-status').className = 'auth-status-msg';
    }
    modal.classList.remove('hidden');
    setTimeout(() => $('cr-error-type')?.focus(), 20);
  }

  function closeContentReportModal() {
    const modal = $('modal-content-report');
    if (!modal || modal.classList.contains('hidden')) return;
    modal.classList.add('hidden');
    if (lastFocusBeforeReportModal && typeof lastFocusBeforeReportModal.focus === 'function') {
      lastFocusBeforeReportModal.focus();
      lastFocusBeforeReportModal = null;
    }
  }

  async function submitContentReport() {
    if (!activeReportTarget) return;
    const errorType = $('cr-error-type')?.value || 'other';
    const note = ($('cr-note')?.value || '').trim().slice(0, 300);
    const statusEl = $('cr-status');
    const submitBtn = $('btn-cr-submit');
    const contentVersion = DataLoader?.getMeta?.()?.contentVersion || '1.1.0';

    if (!userSession?.token) {
      try {
        const key = 'hsk_pending_reports_v1';
        const prev = JSON.parse(localStorage.getItem(key) || '[]');
        prev.push({ ...activeReportTarget, errorType, note, contentVersion, savedAt: Date.now() });
        localStorage.setItem(key, JSON.stringify(prev.slice(-20)));
      } catch (_) {}
      if (statusEl) {
        statusEl.textContent = 'Bạn đang học ở chế độ Khách. Báo lỗi đã được lưu nháp trên máy; hãy đăng nhập tài khoản để gửi về Ban biên tập.';
        statusEl.className = 'auth-status-msg is-error';
      }
      showToast('Hãy đăng nhập tài khoản để gửi báo lỗi trực tiếp lên hệ thống.', 'info');
      return;
    }

    if (submitBtn) submitBtn.disabled = true;
    try {
      const res = await fetch(`${getEffectiveProxyUrl()}/user/content-reports`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${userSession.token}`,
        },
        body: JSON.stringify({
          itemType: activeReportTarget.itemType,
          itemId: activeReportTarget.itemId,
          level: activeReportTarget.level,
          errorType,
          note,
          contentVersion,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.status === 201 && json.ok) {
        if (statusEl) {
          statusEl.textContent = 'Cảm ơn bạn! Báo lỗi đã được ghi nhận vào hàng đợi rà soát.';
          statusEl.className = 'auth-status-msg is-ok';
        }
        showToast('Đã gửi báo lỗi học liệu thành công!', 'success');
        setTimeout(() => closeContentReportModal(), 700);
        return;
      }
      const msg = json?.error?.message || `Không thể gửi báo lỗi (HTTP ${res.status}).`;
      if (statusEl) {
        statusEl.textContent = msg;
        statusEl.className = 'auth-status-msg is-error';
      }
      showToast(msg, 'warning');
    } catch (_) {
      if (statusEl) {
        statusEl.textContent = 'Mất kết nối mạng nên chưa thể gửi báo lỗi lúc này.';
        statusEl.className = 'auth-status-msg is-error';
      }
      showToast('Không thể kết nối máy chủ để gửi báo lỗi.', 'error');
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  }

  function goOnboardingStep(step) {
    const target = Math.min(3, Math.max(1, Number(step) || 1));
    onboardingStep = target;
    [1, 2, 3].forEach((n) => {
      const panel = $(`ob-step-${n}`);
      if (panel) {
        panel.classList.toggle('hidden', n !== target);
        panel.classList.toggle('is-active', n === target);
      }
      const pill = document.querySelector(`[data-ob-indicator="${n}"]`);
      if (pill) pill.classList.toggle('active', n <= target);
    });
    const bar = document.querySelector('.onboarding-progress');
    if (bar) bar.setAttribute('aria-valuenow', String(target));
  }

  function showOnboarding(force = false) {
    if (force && state.profile) {
      state.profile.onboardingCompleted = false;
    }
    authOverlayRequested = false;
    goOnboardingStep(1);
    applyAccessibilityUI(false);
    applyAuthGate();
  }

  async function finishOnboarding({ startTarget = 'dashboard', level = null } = {}) {
    if (!isAuthenticated() && !isGuestMode) {
      setGuestMode(true);
    }
    authOverlayRequested = false;
    state.profile = {
      ...(state.profile || Core.getDefaultProfile()),
      onboardingCompleted: true,
      updatedAt: Date.now(),
    };
    const targetLvl = [1, 2, 3, 4, 5, 6].includes(Number(level)) ? Number(level) : state.activeLevel || 1;
    state.activeLevel = targetLvl;
    saveState();
    applyAuthGate();
    await DataLoader?.ensureLevelPack?.(targetLvl).catch(() => null);
    if (startTarget === 'pinyin') {
      await DataLoader?.ensurePinyinPack?.().catch(() => null);
    }
    renderAll();
    if (startTarget === 'pinyin') {
      switchTab('pinyin');
    } else if (startTarget === 'placement') {
      switchTab('dashboard');
      PlatformUI?.openPlacementModal?.();
    } else if (startTarget === 'learn') {
      switchTab('learn');
    } else {
      switchTab('dashboard');
    }
    showToast('Chào mừng! Bạn đã sẵn sàng học cùng HSK Hub.', 'success');
  }

  function applyAuthGate() {
    const authed = isAuthenticated();
    if (!authed && !isGuestMode) {
      setGuestMode(true);
    }
    const locked = !authed && authOverlayRequested;
    const showOb = !authed && !authOverlayRequested && !Boolean(state.profile?.onboardingCompleted);
    const guestActive = !authed && !locked && !showOb;

    document.body.classList.toggle('auth-locked', locked);
    document.body.classList.toggle('onboarding-active', showOb);
    document.body.classList.toggle('mode-guest', guestActive);

    const obScreen = $('onboarding-screen');
    if (obScreen) obScreen.classList.toggle('hidden', !showOb);

    const guestBanner = $('guest-trial-banner');
    if (guestBanner) guestBanner.classList.toggle('hidden', !guestActive);

    if (locked) {
      if ($('input-login-password')) $('input-login-password').value = '';
      if ($('panel-auth-register')?.classList.contains('hidden')) {
        $('tab-auth-login')?.classList.add('active');
        $('tab-auth-register')?.classList.remove('active');
      }
    }
  }

  function updateAiQuotaBadge({ unlimited = false, remaining = null, limit = 20, hidden = false } = {}) {
    const badge = $('ai-quota-badge');
    if (!badge) return;
    if (hidden) {
      badge.classList.add('hidden');
      badge.classList.remove('is-low');
      return;
    }
    badge.classList.remove('hidden');
    if (unlimited) {
      badge.textContent = 'AI: Admin';
      badge.title = 'Quyền Admin — không giới hạn lượt AI hằng ngày';
      badge.classList.remove('is-low');
      return;
    }
    const maxVal = Math.max(1, Number(limit) || 20);
    const remVal = remaining === null || remaining === undefined ? maxVal : Math.max(0, Number(remaining) || 0);
    badge.textContent = `AI: ${remVal}/${maxVal}`;
    badge.title = `Còn ${remVal}/${maxVal} lượt AI miễn phí hôm nay (tự làm mới 00:00)`;
    badge.classList.toggle('is-low', remVal <= 3);
  }

  async function refreshAiQuotaBadge() {
    if (isAdmin() && adminSession?.token) {
      updateAiQuotaBadge({ unlimited: true, hidden: false });
      return;
    }
    if (!isUserLoggedIn() || !userSession?.token) {
      updateAiQuotaBadge({ hidden: true });
      return;
    }
    const proxyUrl = getEffectiveProxyUrl();
    if (!proxyUrl) {
      updateAiQuotaBadge({ hidden: true });
      return;
    }
    try {
      const res = await fetch(`${proxyUrl}/user/ai-quota`, {
        method: 'GET',
        headers: { Authorization: `Bearer ${userSession.token}` },
      });
      if (!res.ok) return;
      const data = await res.json().catch(() => null);
      if (data?.ok) {
        updateAiQuotaBadge({
          unlimited: Boolean(data.unlimited),
          remaining: data.remaining,
          limit: data.limit || 20,
          hidden: false,
        });
      }
    } catch (_) {}
  }

  function enterGuestTrialMode() {
    authOverlayRequested = false;
    setGuestMode(true);
    state = loadState();
    state.profile = {
      ...(state.profile || Core.getDefaultProfile()),
      onboardingCompleted: true,
      updatedAt: Date.now(),
    };
    saveState(true);
    applyAuthGate();
    applyRoleUI();
    applyAuthUI();
    applyAccessibilityUI(true);
    renderAll();
    updateAiQuotaBadge({ hidden: true });
    showToast('Đã vào chế độ Học thử! Bạn có thể làm Kiểm tra đầu vào hoặc học ngay.', 'info');
  }

  function exitGuestTrialToAuth(tab = 'register') {
    closeUserAuthModal();
    authOverlayRequested = true;
    applyAuthGate();
    updateAiQuotaBadge({ hidden: true });
    switchAuthTab(tab);
  }

  function applyRoleUI() {
    const admin = isAdmin();
    document.body.classList.toggle('role-admin', admin);
    const btn = $('btn-role-auth');
    if (btn) {
      btn.classList.toggle('is-admin', admin);
      btn.textContent = admin ? 'Admin (Đăng xuất)' : 'Admin';
      btn.title = admin ? 'Đang ở chế độ Admin (bấm để đăng xuất)' : 'Đăng nhập quyền Admin';
    }
    applyAuthGate();
  }

  async function verifyStoredAdminSession() {
    if (!adminSession || !adminSession.token) {
      currentRole = 'user';
      applyRoleUI();
      return;
    }
    const proxyUrl = getEffectiveProxyUrl();
    if (!proxyUrl) {
      clearAdminSession();
      applyRoleUI();
      return;
    }
    try {
      const res = await fetch(`${proxyUrl}/auth/verify`, {
        method: 'GET',
        headers: { Authorization: `Bearer ${adminSession.token}` },
      });
      if (res.ok) {
        const data = await res.json();
        if (data && data.ok && data.role === 'admin') {
          currentRole = 'admin';
          applyRoleUI();
          refreshAiQuotaBadge();
          return;
        }
      }
    } catch (_) {}
    clearAdminSession();
    applyRoleUI();
  }

  function logoutAdmin() {
    clearAdminSession();
    setGuestMode(false);
    closeApiModal();
    closeAdminUsersModal();
    applyRoleUI();
    applyAuthUI();
    updateAiQuotaBadge({ hidden: true });
    switchAuthTab('login');
    showToast('Đã đăng xuất tài khoản Admin.', 'info');
  }

  // --------------------------------------------------------------------------
  // User Account Registration, Login, Change Password & Cloud Progress Sync
  // --------------------------------------------------------------------------
  function loadUserSession() {
    try {
      const raw = localStorage.getItem(USER_SESSION_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed.token !== 'string' || !parsed.token || !parsed.user?.username) {
        return null;
      }
      if (Number(parsed.expiresAt) <= Date.now()) {
        localStorage.removeItem(USER_SESSION_KEY);
        return null;
      }
      return {
        token: parsed.token,
        expiresAt: Number(parsed.expiresAt),
        user: parsed.user,
      };
    } catch (_) {
      return null;
    }
  }

  function saveUserSession(sessionObj) {
    userSession = sessionObj;
    try {
      localStorage.setItem(USER_SESSION_KEY, JSON.stringify(sessionObj));
    } catch (_) {}
  }

  function clearUserSession() {
    if (cloudSyncTimerId) {
      clearTimeout(cloudSyncTimerId);
      cloudSyncTimerId = null;
    }
    userSession = null;
    lastCloudSyncAt = null;
    try {
      localStorage.removeItem(USER_SESSION_KEY);
    } catch (_) {}
  }

  function isUserLoggedIn() {
    return Boolean(userSession?.token && userSession?.user?.username && userSession.user.role !== 'admin');
  }

  function updateSyncStatusLabel(text) {
    const el = $('account-sync-status');
    if (el) el.textContent = text;
  }

  function applyAuthUI() {
    const loggedIn = isUserLoggedIn();
    const admin = isAdmin();
    const btn = $('btn-user-auth');
    if (btn) {
      btn.classList.toggle('is-logged-in', loggedIn || admin);
      if (admin) {
        btn.textContent = 'Admin';
        btn.title = 'Tài khoản quản trị & công cụ học tập';
      } else if (loggedIn) {
        const label = userSession.user.displayName || userSession.user.username;
        btn.textContent = `${label}`;
        btn.title = `Tài khoản: @${userSession.user.username} (bấm để xem hoặc đồng bộ)`;
      } else {
        btn.textContent = 'Tài khoản';
        btn.title = 'Đăng nhập đồng bộ và công cụ học tập';
      }
    }

    $('guest-account-panel')?.classList.toggle('hidden', loggedIn || admin);
    $('user-account-profile')?.classList.toggle('hidden', !loggedIn);

    if (loggedIn) {
      const display = userSession.user.displayName || userSession.user.username;
      if ($('account-avatar-letter')) {
        $('account-avatar-letter').textContent = display.trim().charAt(0).toUpperCase() || 'U';
      }
      if ($('account-profile-name')) {
        $('account-profile-name').textContent = display;
      }
      if ($('account-profile-username')) {
        $('account-profile-username').textContent = `@${userSession.user.username}`;
      }
      if (lastCloudSyncAt) {
        const timeStr = new Date(lastCloudSyncAt).toLocaleTimeString('vi-VN', {
          hour: '2-digit',
          minute: '2-digit',
        });
        updateSyncStatusLabel(`Đã đồng bộ lúc ${timeStr}`);
      } else {
        updateSyncStatusLabel('Sẵn sàng đồng bộ tiến độ học');
      }
    }

    applyAuthGate();
  }

  function switchAuthTab(tab = 'login') {
    const isRegister = tab === 'register';
    $('tab-auth-login')?.classList.toggle('active', !isRegister);
    $('tab-auth-register')?.classList.toggle('active', isRegister);
    $('tab-auth-login')?.setAttribute('aria-selected', String(!isRegister));
    $('tab-auth-register')?.setAttribute('aria-selected', String(isRegister));
    $('panel-auth-login')?.classList.toggle('hidden', isRegister);
    $('panel-auth-register')?.classList.toggle('hidden', !isRegister);
    if ($('user-auth-status')) {
      $('user-auth-status').textContent = '';
      $('user-auth-status').className = 'api-test-status';
    }
    setTimeout(() => {
      if (isRegister) {
        $('input-reg-displayname')?.focus();
      } else {
        $('input-login-username')?.focus();
      }
    }, 30);
  }

  function openUserAuthModal() {
    const modal = $('modal-user-auth');
    if (!modal) return;
    lastFocusBeforeAuthModal = document.activeElement;
    if ($('change-pass-status')) {
      $('change-pass-status').textContent = '';
      $('change-pass-status').className = 'api-test-status';
    }
    $('panel-change-password')?.classList.add('hidden');
    applyAuthUI();
    modal.classList.remove('hidden');
    setTimeout(() => $('btn-close-user-auth-modal')?.focus(), 20);
  }

  function closeUserAuthModal() {
    const modal = $('modal-user-auth');
    if (!modal || modal.classList.contains('hidden')) return;
    modal.classList.add('hidden');
    if (lastFocusBeforeAuthModal && typeof lastFocusBeforeAuthModal.focus === 'function') {
      lastFocusBeforeAuthModal.focus();
      lastFocusBeforeAuthModal = null;
    }
  }

  function scheduleCloudProgressSync() {
    if (!isUserLoggedIn()) return;
    if (cloudSyncTimerId) clearTimeout(cloudSyncTimerId);
    cloudSyncTimerId = setTimeout(() => {
      cloudSyncTimerId = null;
      pushCloudProgress(true);
    }, 1800);
  }

  async function pushCloudProgress(silent = false) {
    if (!isUserLoggedIn()) return false;
    const proxyUrl = getEffectiveProxyUrl();
    if (!proxyUrl) return false;
    updateSyncStatusLabel('Đang lưu lên đám mây...');
    try {
      const legacyMap = getLegacyIdMap();
      const sinceTs = Number(lastCloudSyncAt) || 0;
      const chunks =
        typeof Core.chunkCloudSyncDeltaPayloads === 'function'
          ? Core.chunkCloudSyncDeltaPayloads(state, sinceTs, legacyMap, 180000)
          : [{ srs: {}, meta: prepareCloudSyncPayload(state) }];

      let latestUpdatedAt = Date.now();
      for (let idx = 0; idx < chunks.length; idx += 1) {
        const res = await fetch(`${proxyUrl}/user/progress`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${userSession.token}`,
          },
          body: JSON.stringify({ delta: chunks[idx] }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data?.ok) {
          throw new Error(data?.error?.message || 'Không thể đồng bộ tiến độ.');
        }
        if (data.updatedAt) latestUpdatedAt = data.updatedAt;
      }

      lastCloudSyncAt = latestUpdatedAt;
      const timeStr = new Date(lastCloudSyncAt).toLocaleTimeString('vi-VN', {
        hour: '2-digit',
        minute: '2-digit',
      });
      updateSyncStatusLabel(`Đã đồng bộ lúc ${timeStr}`);
      if (!silent) showToast('Đã đồng bộ tiến độ học lên đám mây!', 'success');
      return true;
    } catch (err) {
      if (isUserLoggedIn()) {
        DataLoader?.enqueuePendingSync?.({
          type: 'progress_sync',
          updatedAt: Date.now(),
          level: state.activeLevel,
        });
      }
      updateSyncStatusLabel('Chưa đồng bộ được (sẽ thử lại sau)');
      if (!silent) showToast(`Đồng bộ thất bại: ${err.message}`, 'error');
      return false;
    }
  }

  async function syncCloudProgressSafely() {
    if (!isUserLoggedIn()) return false;
    return pullCloudProgress({ uploadLocalIfCloudEmpty: true });
  }

  async function pullCloudProgress(opts = {}) {
    if (!isUserLoggedIn()) return false;
    const proxyUrl = getEffectiveProxyUrl();
    if (!proxyUrl) return false;
    updateSyncStatusLabel('Đang tải tiến độ từ đám mây...');
    try {
      const res = await fetch(`${proxyUrl}/user/progress`, {
        method: 'GET',
        headers: { Authorization: `Bearer ${userSession.token}` },
      });
      if (!res.ok) return false;
      const data = await res.json().catch(() => ({}));
      if (!data?.ok) return false;

      if (data.state && typeof data.state === 'object') {
        const remoteNormalized = normalizeStateObject(data.state);
        if (hasMeaningfulProgress(state)) {
          const merged = mergeLearningStates(state, remoteNormalized);
          const remoteStr = JSON.stringify(prepareCloudSyncPayload(remoteNormalized));
          const mergedStr = JSON.stringify(prepareCloudSyncPayload(merged));
          state = merged;
          saveState(true);
          lastCloudSyncAt = data.updatedAt || Date.now();
          await DataLoader?.ensureLevelPack?.(state.activeLevel).catch(() => null);
          applyAccessibilityUI(true);
          applyAuthUI();
          renderAll();
          if (mergedStr !== remoteStr) {
            await pushCloudProgress(true);
          }
        } else {
          state = remoteNormalized;
          saveState(true);
          lastCloudSyncAt = data.updatedAt || Date.now();
          await DataLoader?.ensureLevelPack?.(state.activeLevel).catch(() => null);
          applyAccessibilityUI(true);
          applyAuthUI();
          renderAll();
        }
        return true;
      }
      if (opts.uploadLocalIfCloudEmpty) {
        await pushCloudProgress(true);
      } else {
        updateSyncStatusLabel('Tài khoản mới (chưa có dữ liệu cũ)');
      }
      return true;
    } catch (_) {
      updateSyncStatusLabel('Không thể kết nối đồng bộ');
      return false;
    }
  }

  async function verifyStoredUserSession() {
    if (!isUserLoggedIn()) {
      applyAuthUI();
      return;
    }
    const proxyUrl = getEffectiveProxyUrl();
    if (!proxyUrl) {
      applyAuthUI();
      return;
    }
    try {
      const res = await fetch(`${proxyUrl}/auth/me`, {
        method: 'GET',
        headers: { Authorization: `Bearer ${userSession.token}` },
      });
      if (res.ok) {
        const data = await res.json().catch(() => ({}));
        if (data?.ok && data?.user?.username) {
          saveUserSession({
            token: userSession.token,
            expiresAt: data.expiresAt || userSession.expiresAt,
            user: data.user,
          });
          applyAuthUI();
          pullCloudProgress({ uploadLocalIfCloudEmpty: true });
          refreshAiQuotaBadge();
          loadUserV3Extensions();
          return;
        }
      }
      if (res.status === 401) {
        clearUserSession();
        state = loadState();
        applyAuthUI();
        renderAll();
      }
    } catch (_) {
      applyAuthUI();
    }
  }

  async function handleUserLogin() {
    const username = ($('input-login-username')?.value || '').trim().toLowerCase();
    const password = $('input-login-password')?.value || '';
    const statusEl = $('user-auth-status');
    const btn = $('btn-user-login-submit');
    const proxyUrl = getEffectiveProxyUrl();

    if (!username || !password) {
      if (statusEl) {
        statusEl.textContent = 'Vui lòng nhập đầy đủ tên đăng nhập và mật khẩu.';
        statusEl.className = 'api-test-status error';
      }
      return;
    }
    if (!proxyUrl) {
      if (statusEl) {
        statusEl.textContent = 'Chưa có máy chủ xác thực Cloudflare Worker.';
        statusEl.className = 'api-test-status error';
      }
      return;
    }

    setButtonLoading(btn, true, '⏳ Đang đăng nhập...');
    if (statusEl) {
      statusEl.textContent = 'Đang xác thực với máy chủ...';
      statusEl.className = 'api-test-status';
    }

    try {
      const res = await fetch(`${proxyUrl}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.ok || !data?.token) {
        throw new Error(data?.error?.message || 'Đăng nhập thất bại.');
      }

      if (data.role === 'admin') {
        clearUserSession();
        authOverlayRequested = false;
        setGuestMode(false);
        saveAdminSession({ token: data.token, expiresAt: data.expiresAt });
        currentRole = 'admin';
        state = loadState();
        applyRoleUI();
        applyAuthUI();
        refreshAiQuotaBadge();
        renderAll();
        if ($('input-login-password')) $('input-login-password').value = '';
        if (statusEl) {
          statusEl.textContent = '';
          statusEl.className = 'api-test-status';
        }
        showToast('Đã đăng nhập quyền Admin!', 'success');
        return;
      }

      clearAdminSession();
      authOverlayRequested = false;
      setGuestMode(false);
      currentRole = 'user';
      saveUserSession({
        token: data.token,
        expiresAt: data.expiresAt,
        user: data.user,
      });
      state = loadState();
      await hydrateUserStorageFromIdb();
      applyRoleUI();
      applyAuthUI();
      applyAccessibilityUI(true);
      refreshAiQuotaBadge();
      loadUserV3Extensions();
      await DataLoader?.ensureLevelPack?.(state.activeLevel).catch(() => null);
      renderAll();
      await pullCloudProgress({ uploadLocalIfCloudEmpty: false });
      if ($('input-login-password')) $('input-login-password').value = '';
      if (statusEl) {
        statusEl.textContent = '';
        statusEl.className = 'api-test-status';
      }
      showToast(`Chào mừng ${data.user?.displayName || username} quay trở lại!`, 'success');
    } catch (err) {
      if (statusEl) {
        statusEl.textContent = `${err.message}`;
        statusEl.className = 'api-test-status error';
      }
    } finally {
      setButtonLoading(btn, false);
    }
  }

  async function handleUserRegister() {
    const displayName = ($('input-reg-displayname')?.value || '').trim();
    const username = ($('input-reg-username')?.value || '').trim().toLowerCase();
    const password = $('input-reg-password')?.value || '';
    const confirm = $('input-reg-confirm')?.value || '';
    const statusEl = $('user-auth-status');
    const btn = $('btn-user-register-submit');
    const proxyUrl = getEffectiveProxyUrl();

    const setErr = (msg) => {
      if (statusEl) {
        statusEl.textContent = msg;
        statusEl.className = 'api-test-status error';
      }
    };

    if (!/^[a-z0-9_]{3,24}$/.test(username)) {
      setErr('Tên đăng nhập dài 3–24 ký tự, chỉ gồm chữ thường a-z, số 0-9 hoặc dấu _.');
      return;
    }
    if (password.length < 6 || password.length > 128) {
      setErr('Mật khẩu phải có từ 6 đến 128 ký tự.');
      return;
    }
    if (password !== confirm) {
      setErr('Mật khẩu nhập lại không khớp.');
      return;
    }
    if (!proxyUrl) {
      setErr('Chưa có máy chủ xác thực Cloudflare Worker.');
      return;
    }

    setButtonLoading(btn, true, '⏳ Đang tạo tài khoản...');
    if (statusEl) {
      statusEl.textContent = 'Đang đăng ký tài khoản...';
      statusEl.className = 'api-test-status';
    }

    try {
      const res = await fetch(`${proxyUrl}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username,
          displayName: displayName || username,
          password,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.ok || !data?.token) {
        throw new Error(data?.error?.message || 'Đăng ký thất bại.');
      }

      clearAdminSession();
      authOverlayRequested = false;
      const guestSnapshot = isGuestMode ? loadState(GUEST_STATE_KEY) : null;
      setGuestMode(false);
      currentRole = 'user';
      saveUserSession({
        token: data.token,
        expiresAt: data.expiresAt,
        user: data.user,
      });
      const baseState = loadState();
      state =
        guestSnapshot && Core.hasMeaningfulProgress(guestSnapshot)
          ? Core.mergeLearningStates(baseState, guestSnapshot, getLegacyIdMap())
          : baseState;
      try {
        localStorage.removeItem(GUEST_STATE_KEY);
      } catch (_) {}
      saveState(true);
      await pushCloudProgress(true);
      applyRoleUI();
      applyAuthUI();
      refreshAiQuotaBadge();
      loadUserV3Extensions();
      renderAll();
      if ($('input-reg-password')) $('input-reg-password').value = '';
      if ($('input-reg-confirm')) $('input-reg-confirm').value = '';
      if (statusEl) {
        statusEl.textContent = '';
        statusEl.className = 'api-test-status';
      }
      showToast(`Tạo tài khoản thành công! Chào ${data.user?.displayName || username}.`, 'success');
    } catch (err) {
      setErr(`${err.message}`);
    } finally {
      setButtonLoading(btn, false);
    }
  }

  async function handleUserLogout() {
    if (cloudSyncTimerId) {
      clearTimeout(cloudSyncTimerId);
      cloudSyncTimerId = null;
      await pushCloudProgress(true);
    }
    const proxyUrl = getEffectiveProxyUrl();
    const activeToken = userSession?.token;
    if (proxyUrl && activeToken) {
      try {
        await fetch(`${proxyUrl}/auth/logout`, {
          method: 'POST',
          headers: { Authorization: `Bearer ${activeToken}` },
        });
      } catch (_) {}
    }
    clearUserSession();
    setGuestMode(false);
    closeUserAuthModal();
    state = loadState();
    applyAuthUI();
    applyRoleUI();
    updateAiQuotaBadge({ hidden: true });
    switchAuthTab('login');
    showToast('Đã đăng xuất tài khoản.', 'info');
  }

  async function handleChangePassword() {
    const currentPassword = $('input-cur-pass')?.value || '';
    const newPassword = $('input-new-pass')?.value || '';
    const confirmPassword = $('input-new-pass-confirm')?.value || '';
    const statusEl = $('change-pass-status');
    const btn = $('btn-change-pass-submit');
    const proxyUrl = getEffectiveProxyUrl();

    const setErr = (msg) => {
      if (statusEl) {
        statusEl.textContent = msg;
        statusEl.className = 'api-test-status error';
      }
    };

    if (!isUserLoggedIn()) {
      setErr('Vui lòng đăng nhập tài khoản học viên trước.');
      return;
    }
    if (!currentPassword) {
      setErr('Vui lòng nhập mật khẩu hiện tại.');
      return;
    }
    if (newPassword.length < 6 || newPassword.length > 128) {
      setErr('Mật khẩu mới phải có từ 6 đến 128 ký tự.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setErr('Xác nhận mật khẩu mới không khớp.');
      return;
    }

    setButtonLoading(btn, true, '⏳ Đang lưu...');
    if (statusEl) {
      statusEl.textContent = 'Đang cập nhật mật khẩu...';
      statusEl.className = 'api-test-status';
    }

    try {
      const res = await fetch(`${proxyUrl}/auth/change-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${userSession.token}`,
        },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.ok) {
        throw new Error(data?.error?.message || 'Đổi mật khẩu thất bại.');
      }

      if (data.token) {
        saveUserSession({
          token: data.token,
          expiresAt: data.expiresAt || userSession.expiresAt,
          user: userSession.user,
        });
      }

      if ($('input-cur-pass')) $('input-cur-pass').value = '';
      if ($('input-new-pass')) $('input-new-pass').value = '';
      if ($('input-new-pass-confirm')) $('input-new-pass-confirm').value = '';
      if (statusEl) {
        statusEl.textContent = 'Đã đổi mật khẩu thành công!';
        statusEl.className = 'api-test-status success';
      }
      showToast('Đã đổi mật khẩu thành công!', 'success');
    } catch (err) {
      setErr(`${err.message}`);
    } finally {
      setButtonLoading(btn, false);
    }
  }

  async function handleDeleteOwnAccount() {
    const password = $('input-delete-acc-pass')?.value || '';
    const statusEl = $('delete-acc-status');
    const btn = $('btn-delete-account-submit');
    const proxyUrl = getEffectiveProxyUrl();
    const setErr = (msg) => {
      if (statusEl) {
        statusEl.textContent = msg;
        statusEl.className = 'api-test-status error';
      }
    };
    if (!isUserLoggedIn() || !userSession?.token) {
      setErr('Vui lòng đăng nhập tài khoản học viên trước.');
      return;
    }
    if (!password) {
      setErr('Vui lòng nhập mật khẩu hiện tại để xác nhận.');
      return;
    }
    if (!proxyUrl) {
      setErr('Chưa kết nối được máy chủ Worker.');
      return;
    }
    setButtonLoading(btn, true, '⏳ Đang xóa tài khoản...');
    try {
      const res = await fetch(`${proxyUrl}/auth/delete-account`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${userSession.token}`,
        },
        body: JSON.stringify({ password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.ok) {
        throw new Error(data?.error?.message || 'Không thể xóa tài khoản.');
      }
      const userKey = getActiveStateKey();
      try {
        if (userKey && userKey.startsWith('hsk_hub_state_user_')) {
          localStorage.removeItem(userKey);
        }
      } catch (_) {}
      if ($('input-delete-acc-pass')) $('input-delete-acc-pass').value = '';
      clearUserSession();
      setGuestMode(false);
      closeUserAuthModal();
      state = loadState();
      applyAuthUI();
      applyRoleUI();
      updateAiQuotaBadge({ hidden: true });
      switchAuthTab('login');
      showToast('Đã xóa vĩnh viễn tài khoản và dữ liệu D1.', 'info');
    } catch (err) {
      setErr(`${err.message}`);
    } finally {
      setButtonLoading(btn, false);
    }
  }

  // --------------------------------------------------------------------------
  // Admin User Management (List, Search, Progress Summary, Reset PW, Delete)
  // --------------------------------------------------------------------------
  function formatVnDateTime(ts, fallback = 'Chưa đồng bộ') {
    const n = Number(ts);
    if (!n || Number.isNaN(n)) return fallback;
    try {
      return new Date(n).toLocaleString('vi-VN', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch (_) {
      return fallback;
    }
  }

  function updateAdminUsersCountBadge(filteredCount, totalCount) {
    const badge = $('admin-users-count-badge');
    if (!badge) return;
    if (filteredCount !== undefined && filteredCount !== totalCount) {
      badge.textContent = `${filteredCount} / ${totalCount} tài khoản`;
    } else {
      badge.textContent = `${totalCount} tài khoản`;
    }
  }

  function closeAdminUsersModal() {
    const modal = $('modal-admin-users');
    if (modal) modal.classList.add('hidden');
    adminUsersActivePanel = null;
  }

  function openAdminUsersModal() {
    if (!isAdmin()) {
      showToast('Chỉ Admin mới có quyền quản lý người dùng.', 'error');
      return;
    }
    const modal = $('modal-admin-users');
    if (!modal) return;
    adminUsersActivePanel = null;
    if ($('input-admin-users-search')) $('input-admin-users-search').value = '';
    if ($('admin-users-status')) {
      $('admin-users-status').textContent = '';
      $('admin-users-status').className = 'api-test-status';
    }
    modal.classList.remove('hidden');
    fetchAdminUsers();
  }

  async function fetchAdminUsers() {
    if (!isAdmin() || !adminSession?.token) return;
    const proxyUrl = getEffectiveProxyUrl();
    const statusEl = $('admin-users-status');
    const refreshBtn = $('btn-admin-users-refresh');
    if (!proxyUrl) return;

    setButtonLoading(refreshBtn, true, '⏳ Đang tải...');
    if (statusEl) {
      statusEl.textContent = 'Đang tải danh sách tài khoản từ Cloudflare D1...';
      statusEl.className = 'api-test-status';
    }

    try {
      const res = await fetch(`${proxyUrl}/admin/users`, {
        method: 'GET',
        headers: { Authorization: `Bearer ${adminSession.token}` },
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.ok) {
        throw new Error(data?.error?.message || 'Không tải được danh sách người dùng.');
      }

      adminUsersCache = Array.isArray(data.users) ? data.users : [];
      if (statusEl) {
        statusEl.textContent = '';
        statusEl.className = 'api-test-status';
      }
      renderAdminUsersList();
    } catch (err) {
      if (statusEl) {
        statusEl.textContent = `${err.message}`;
        statusEl.className = 'api-test-status error';
      }
    } finally {
      setButtonLoading(refreshBtn, false);
    }
  }

  function renderAdminUsersList() {
    const listEl = $('admin-users-list');
    if (!listEl) return;

    const query = ($('input-admin-users-search')?.value || '').trim().toLowerCase();
    const totalCount = adminUsersCache.length;
    const filtered = query
      ? adminUsersCache.filter(
          (u) =>
            String(u.displayName || '').toLowerCase().includes(query) ||
            String(u.username || '').toLowerCase().includes(query)
        )
      : adminUsersCache;

    updateAdminUsersCountBadge(filtered.length, totalCount);

    if (!totalCount) {
      listEl.innerHTML =
        '<div class="admin-user-empty">Chưa có tài khoản học viên nào đăng ký.</div>';
      return;
    }

    if (!filtered.length) {
      listEl.innerHTML = `<div class="admin-user-empty">Không tìm thấy tài khoản khớp với "${escapeHtml(
        query
      )}".</div>`;
      return;
    }

    listEl.innerHTML = filtered
      .map((u) => {
        const display = u.displayName || u.username || 'Học viên';
        const initial = display.trim().charAt(0).toUpperCase() || 'U';
        const s = u.stats || {};
        const showReset =
          adminUsersActivePanel?.type === 'reset' && adminUsersActivePanel.userId === u.id;
        const showDelete =
          adminUsersActivePanel?.type === 'delete' && adminUsersActivePanel.userId === u.id;

        return `
          <div class="admin-user-card" data-user-card="${escapeHtml(u.id)}">
            <div class="admin-user-top">
              <div class="admin-user-identity">
                <div class="admin-user-avatar" aria-hidden="true">${escapeHtml(initial)}</div>
                <div class="admin-user-names">
                  <strong>${escapeHtml(display)}</strong>
                  <span class="muted-meta">@${escapeHtml(u.username)}</span>
                </div>
              </div>
              <div class="admin-user-dates">
                <span>Tạo: ${escapeHtml(formatVnDateTime(u.createdAt, '—'))}</span>
                <span>Đồng bộ: ${escapeHtml(formatVnDateTime(u.progressUpdatedAt, 'Chưa đồng bộ'))}</span>
              </div>
            </div>

            <div class="admin-user-stats">
              <span class="admin-stat-chip">${window.HSKIcons?.svg('book', { size: 14 }) || ''} HSK ${Number(s.activeLevel) || 1}</span>
              <span class="admin-stat-chip">${window.HSKIcons?.svg('flame', { size: 14 }) || ''} ${Number(s.streak) || 0} ngày</span>
              <span class="admin-stat-chip">${window.HSKIcons?.svg('layers', { size: 14 }) || ''} ${Number(s.masteredVocab) || 0} từ</span>
              <span class="admin-stat-chip">${window.HSKIcons?.svg('ruler', { size: 14 }) || ''} ${Number(s.masteredGrammar) || 0} ngữ pháp</span>
              <span class="admin-stat-chip">${window.HSKIcons?.svg('file-text', { size: 14 }) || ''} ${Number(s.examsCount) || 0} đề</span>
              <span class="admin-stat-chip">${window.HSKIcons?.svg('alert-triangle', { size: 14 }) || ''} ${Number(s.mistakesCount) || 0} lỗi sai</span>
            </div>

            <div class="admin-user-actions">
              <button
                type="button"
                class="btn btn-outline btn-sm"
                data-open-reset="${escapeHtml(u.id)}"
              >
                ${window.HSKIcons?.svg('lock', { size: 14 }) || ''} Đặt lại MK
              </button>
              <button
                type="button"
                class="btn btn-outline btn-sm"
                data-open-delete="${escapeHtml(u.id)}"
              >
                ${window.HSKIcons?.svg('trash', { size: 14 }) || ''} Xóa
              </button>
            </div>

            ${
              showReset
                ? `
              <div class="admin-user-inline-form">
                <input
                  type="password"
                  class="form-input"
                  id="input-admin-reset-${escapeHtml(u.id)}"
                  data-reset-input="${escapeHtml(u.id)}"
                  placeholder="Mật khẩu mới (6–128 ký tự)..."
                  autocomplete="new-password"
                />
                <button
                  type="button"
                  class="btn btn-primary btn-sm"
                  data-submit-reset="${escapeHtml(u.id)}"
                >
                  Lưu MK
                </button>
                <button type="button" class="btn btn-outline btn-sm" data-cancel-inline="1">
                  Hủy
                </button>
              </div>
            `
                : ''
            }

            ${
              showDelete
                ? `
              <div class="admin-user-inline-form is-danger">
                <span class="admin-user-inline-warn">Xóa vĩnh viễn @${escapeHtml(
                  u.username
                )} và tiến độ học?</span>
                <button
                  type="button"
                  class="btn btn-primary btn-sm"
                  data-confirm-delete="${escapeHtml(u.id)}"
                  data-delete-username="${escapeHtml(u.username)}"
                >
                  Xác nhận xóa
                </button>
                <button type="button" class="btn btn-outline btn-sm" data-cancel-inline="1">
                  Hủy
                </button>
              </div>
            `
                : ''
            }
          </div>
        `;
      })
      .join('');

    if (adminUsersActivePanel?.type === 'reset') {
      setTimeout(() => $(`input-admin-reset-${adminUsersActivePanel.userId}`)?.focus(), 20);
    }
  }

  async function handleAdminResetUserPassword(userId, newPassword, btn) {
    if (!isAdmin() || !adminSession?.token) return;
    const statusEl = $('admin-users-status');
    const proxyUrl = getEffectiveProxyUrl();
    const pass = String(newPassword || '');

    if (pass.length < 6 || pass.length > 128) {
      if (statusEl) {
        statusEl.textContent = 'Mật khẩu mới phải có từ 6 đến 128 ký tự.';
        statusEl.className = 'api-test-status error';
      }
      return;
    }

    setButtonLoading(btn, true, '⏳ Đang lưu...');
    try {
      const res = await fetch(
        `${proxyUrl}/admin/users/${encodeURIComponent(userId)}/reset-password`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${adminSession.token}`,
          },
          body: JSON.stringify({ newPassword: pass }),
        }
      );
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.ok) {
        throw new Error(data?.error?.message || 'Không thể đặt lại mật khẩu.');
      }

      adminUsersActivePanel = null;
      if (statusEl) {
        statusEl.textContent = `Đã đặt lại mật khẩu cho @${data.username}.`;
        statusEl.className = 'api-test-status success';
      }
      renderAdminUsersList();
      showToast(`Đã đặt lại mật khẩu cho @${data.username}!`, 'success');
    } catch (err) {
      if (statusEl) {
        statusEl.textContent = `${err.message}`;
        statusEl.className = 'api-test-status error';
      }
    } finally {
      setButtonLoading(btn, false);
    }
  }

  async function handleAdminDeleteUser(userId, username, btn) {
    if (!isAdmin() || !adminSession?.token) return;
    const statusEl = $('admin-users-status');
    const proxyUrl = getEffectiveProxyUrl();

    setButtonLoading(btn, true, '⏳ Đang xóa...');
    try {
      const res = await fetch(`${proxyUrl}/admin/users/${encodeURIComponent(userId)}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${adminSession.token}` },
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.ok) {
        throw new Error(data?.error?.message || 'Không thể xóa tài khoản.');
      }

      adminUsersCache = adminUsersCache.filter((u) => u.id !== userId);
      adminUsersActivePanel = null;
      if (statusEl) {
        statusEl.textContent = `Đã xóa tài khoản @${username || data.username}.`;
        statusEl.className = 'api-test-status success';
      }
      renderAdminUsersList();
      showToast(`Đã xóa tài khoản @${username || data.username}.`, 'info');
    } catch (err) {
      if (statusEl) {
        statusEl.textContent = `${err.message}`;
        statusEl.className = 'api-test-status error';
      }
    } finally {
      setButtonLoading(btn, false);
    }
  }

  function getEffectiveStreakCount() {
    const today = getLocalDateStr();
    const yesterday = getYesterdayDateStr();
    const last = state.streak?.lastStudyDate;
    if (!last) return 0;
    if (last === today || last === yesterday) {
      return Number(state.streak.count) || 0;
    }
    return 0;
  }

  function bgSyncUserApi(path, method, body) {
    if (!isUserLoggedIn() || isAdmin()) return;
    const proxyUrl = getEffectiveProxyUrl();
    if (!proxyUrl || !userSession?.token) return;
    fetch(`${proxyUrl}${path}`, {
      method,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${userSession.token}`,
      },
      body: JSON.stringify(body || {}),
    }).catch(() => {});
  }

  function recordStudyMetric(delta = {}) {
    const today = getLocalDateStr();
    state.studyLog = Core.recordStudyLogEntry(state.studyLog, today, delta);
    recordStudyAction();
  }

  function recordStudyAction() {
    const today = getLocalDateStr();
    const yesterday = getYesterdayDateStr();
    if (!state.streak || typeof state.streak !== 'object') {
      state.streak = { count: 0, lastStudyDate: null };
    }
    if (state.streak.lastStudyDate === today) {
      return;
    }
    if (state.streak.lastStudyDate === yesterday) {
      state.streak.count = (Number(state.streak.count) || 0) + 1;
    } else {
      state.streak.count = 1;
    }
    state.streak.lastStudyDate = today;
    saveState();
    renderHeaderControls();
  }

  function exportLearningData() {
    if (!isAdmin()) {
      showToast('Chỉ Admin mới có quyền xuất dữ liệu JSON.', 'warning');
      return;
    }
    // NEVER export apiKey or anything from API_CONFIG_KEY
    const payload = {
      app: 'HSK Learning & Practice Hub',
      schemaVersion: 1,
      exportedAt: new Date().toISOString(),
      data: {
        activeLevel: state.activeLevel,
        activeTopic: state.activeTopic,
        hidePinyin: state.hidePinyin,
        hideMeaning: state.hideMeaning,
        streak: state.streak,
        srs: state.srs,
        masteredGrammar: state.masteredGrammar,
        mockScores: state.mockScores,
        mistakes: state.mistakes,
        customContent: state.customContent,
        chatSessions: state.chatSessions,
      },
    };
    const jsonStr = JSON.stringify(payload, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `hsk-hub-backup-${getLocalDateStr()}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('Đã xuất dữ liệu học tập (không bao gồm API key).', 'success');
  }

  function importLearningData(file) {
    if (!isAdmin()) {
      showToast('Chỉ Admin mới có quyền nhập dữ liệu JSON.', 'warning');
      return;
    }
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ''));
        if (!parsed || typeof parsed !== 'object') {
          throw new Error('File JSON không hợp lệ.');
        }
        const incoming = parsed.data && typeof parsed.data === 'object' ? parsed.data : parsed;
        const hasKnownField =
          'srs' in incoming ||
          'masteredGrammar' in incoming ||
          'mockScores' in incoming ||
          'mistakes' in incoming ||
          'customContent' in incoming ||
          'streak' in incoming;
        if (!hasKnownField) {
          throw new Error('Cấu trúc file sao lưu không khớp với HSK Hub.');
        }

        state = mergeLearningStates(state, incoming);
        saveState();
        renderAll();
        showToast('Nhập dữ liệu sao lưu thành công!', 'success');
      } catch (err) {
        showToast(`Lỗi nhập JSON: ${err.message}`, 'error');
      }
    };
    reader.onerror = () => showToast('Không thể đọc file đã chọn.', 'error');
    reader.readAsText(file, 'utf-8');
  }

  function exportPersonalData() {
    if (!isUserLoggedIn() && !isAdmin()) {
      showToast('Vui lòng đăng nhập để xuất sao lưu cá nhân.', 'warning');
      return;
    }
    const clean = Core.prepareCloudSyncPayload(state, getLegacyIdMap());
    const payload = {
      app: 'HSK Learning & Practice Hub',
      schemaVersion: 3,
      exportedAt: new Date().toISOString(),
      data: clean,
    };
    const jsonStr = JSON.stringify(payload, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `hsk-hub-personal-${getLocalDateStr()}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('Đã tải xuống bản sao lưu tiến độ cá nhân (không chứa secret/token).', 'success');
  }

  function importPersonalData(file) {
    if (!isUserLoggedIn() && !isAdmin()) {
      showToast('Vui lòng đăng nhập trước khi khôi phục dữ liệu.', 'warning');
      return;
    }
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ''));
        if (!parsed || typeof parsed !== 'object') {
          throw new Error('File JSON không hợp lệ.');
        }
        const incoming = parsed.data && typeof parsed.data === 'object' ? parsed.data : parsed;
        if (!('srs' in incoming) && !('masteredGrammar' in incoming) && !('mockScores' in incoming) && !('studyLog' in incoming)) {
          throw new Error('Cấu trúc file sao lưu không khớp với HSK Hub.');
        }
        state = mergeLearningStates(state, incoming);
        saveState();
        renderAll();
        showToast('Khôi phục dữ liệu cá nhân thành công!', 'success');
      } catch (err) {
        showToast(`Lỗi khôi phục JSON: ${err.message}`, 'error');
      }
    };
    reader.onerror = () => showToast('Không thể đọc file đã chọn.', 'error');
    reader.readAsText(file, 'utf-8');
  }

  function recordMistakeEntry(entry) {
    if (!entry || !entry.id || !entry.prompt) return;
    const cat = Core.classifyMistake(entry);
    const idx = state.mistakes.findIndex((m) => m.id === entry.id);
    const prevCount = idx >= 0 ? Number(state.mistakes[idx].wrongCount) || 1 : 0;
    const record = {
      id: String(entry.id),
      level: Number(entry.level) || state.activeLevel,
      skill: entry.skill || 'listening',
      subType: entry.subType || 'listening_mcq',
      category: cat,
      prompt: String(entry.prompt),
      audioText: entry.audioText || '',
      options: Array.isArray(entry.options) ? entry.options : null,
      answerIndex: entry.answerIndex !== undefined ? entry.answerIndex : 0,
      correctAnswer: String(entry.correctAnswer || ''),
      userAnswer: String(entry.userAnswer || ''),
      explanation: String(entry.explanation || ''),
      wrongCount: prevCount + 1,
      wrongAt: new Date().toISOString(),
    };
    if (state.deletedMistakeIds && typeof state.deletedMistakeIds === 'object') {
      delete state.deletedMistakeIds[record.id];
    }
    if (idx >= 0) {
      state.mistakes[idx] = record;
    } else {
      state.mistakes.unshift(record);
    }
    saveState();
    renderDashboard();
    renderMistakesNotebook();
    bgSyncUserApi('/user/mistakes', 'POST', {
      id: record.id,
      category: record.category,
      skill: record.skill,
      level: record.level,
      prompt: record.prompt,
      correctAnswer: record.correctAnswer,
      userAnswer: record.userAnswer,
    });
  }

  // --------------------------------------------------------------------------
  // Seed + Custom Data Accessors & Deduplication
  // --------------------------------------------------------------------------
  function ensureCustomBucket(level) {
    const key = String(level);
    if (!state.customContent[key] || typeof state.customContent[key] !== 'object') {
      state.customContent[key] = {
        vocab: [],
        grammar: [],
        confusables: [],
        mockQuestions: [],
        news: [],
        updatedAt: null,
      };
    }
    const b = state.customContent[key];
    if (!Array.isArray(b.vocab)) b.vocab = [];
    if (!Array.isArray(b.grammar)) b.grammar = [];
    if (!Array.isArray(b.confusables)) b.confusables = [];
    if (!Array.isArray(b.mockQuestions)) b.mockQuestions = [];
    if (!Array.isArray(b.news)) b.news = [];
    return b;
  }

  function mergeCustomArrays(target, incoming) {
    Core.mergeCustomArrays(target, incoming);
  }

  let cmsPublishedItems = [];

  async function loadPublishedCmsContent() {
    const proxyUrl = getEffectiveProxyUrl();
    if (!proxyUrl) return;
    try {
      const res = await fetch(`${proxyUrl}/content/published`, { method: 'GET' });
      if (!res.ok) return;
      const data = await res.json().catch(() => ({}));
      if (data?.ok && Array.isArray(data.items)) {
        cmsPublishedItems = data.items;
        renderAll();
      }
    } catch (_) {}
  }

  async function loadPublishedKnowledgeContent() {
    const proxyUrl = getEffectiveProxyUrl();
    try {
      if (DataLoader && typeof DataLoader.ensurePublishedKnowledgeCache === 'function') {
        const items = await DataLoader.ensurePublishedKnowledgeCache(proxyUrl);
        if (Array.isArray(items) && items.length) {
          PlatformUI?.setPublishedKnowledge?.(items);
        }
        return;
      }
      if (!proxyUrl) return;
      const res = await fetch(`${proxyUrl}/knowledge/published`, { method: 'GET' });
      if (!res.ok) return;
      const data = await res.json().catch(() => ({}));
      if (data?.ok && Array.isArray(data.items)) {
        PlatformUI?.setPublishedKnowledge?.(data.items);
      }
    } catch (_) {}
  }

  async function loadUserV3Extensions() {
    if (!isUserLoggedIn() || isAdmin() || !userSession?.token) return;
    const proxyUrl = getEffectiveProxyUrl();
    if (!proxyUrl) return;
    try {
      const headers = { Authorization: `Bearer ${userSession.token}` };
      const [cRes, jRes] = await Promise.all([
        fetch(`${proxyUrl}/user/contract`, { headers }).catch(() => null),
        fetch(`${proxyUrl}/user/journals`, { headers }).catch(() => null),
      ]);
      let changed = false;
      if (cRes?.ok) {
        const cData = await cRes.json().catch(() => ({}));
        if (cData?.ok && cData.contract) {
          const remoteTs = Number(cData.contract.updatedAt) || 0;
          const localTs = Number(state.contract?.updatedAt) || 0;
          if (remoteTs > localTs) {
            state.contract = cData.contract;
            changed = true;
          }
        }
      }
      if (jRes?.ok) {
        const jData = await jRes.json().catch(() => ({}));
        if (jData?.ok && Array.isArray(jData.journals) && jData.journals.length) {
          const merged = Core.mergeLearningStates(
            state,
            { journals: jData.journals },
            getLegacyIdMap()
          );
          state.journals = merged.journals;
          changed = true;
        }
      }
      if (changed) {
        saveState(true);
        PlatformUI?.renderDashboardActionPanel?.();
      }
    } catch (_) {}
  }

  async function ensureFullLookupDictWarmed() {
    if (!HanziLookup || !lookupDictIndex || fullLookupWarmed) return;
    if (fullLookupWarmPromise) return fullLookupWarmPromise;
    fullLookupWarmPromise = (async () => {
      for (let lvl = 1; lvl <= 6; lvl += 1) {
        try {
          await DataLoader?.ensureLevelPack?.(lvl).catch(() => null);
          const d = getLevelData(lvl);
          if (d?.vocab?.length) HanziLookup.addVocabToIndex(lookupDictIndex, d.vocab, lvl);
        } catch (_) {}
      }
      fullLookupWarmed = true;
    })();
    return fullLookupWarmPromise;
  }

  function renderTappableHanziHtml(text, extraVocabList = null) {
    const raw = String(text || '');
    if (!raw || !HanziLookup || !lookupDictIndex) return escapeHtml(raw);
    const activeData = getLevelData(state.activeLevel);
    if (activeData?.vocab?.length) {
      HanziLookup.addVocabToIndex(lookupDictIndex, activeData.vocab, state.activeLevel);
    }
    if (Array.isArray(extraVocabList) && extraVocabList.length) {
      HanziLookup.addVocabToIndex(lookupDictIndex, extraVocabList, state.activeLevel);
    }
    return HanziLookup.renderTappableHtml(raw, lookupDictIndex, escapeHtml);
  }

  function renderRadicalBreakdownHtml(hanzi, vocabEntry = null, liveStrokeCount = null) {
    if (!HanziLookup || !hanzi) return '';
    const vocabPool = lookupDictIndex?.allVocab?.length
      ? lookupDictIndex.allVocab
      : getLevelData(state.activeLevel).vocab || [];
    const analysis = HanziLookup.analyzeWordRadicals(hanzi, vocabEntry, vocabPool);
    if (!analysis?.chars?.length) return '';

    const cardsHtml = analysis.chars
      .map((c, idx) => {
        const strokesNum = idx === 0 && Number(liveStrokeCount) > 0 ? Number(liveStrokeCount) : c.strokes;
        const strokesLabel = strokesNum ? `${strokesNum} nét` : 'Nhiều nét';
        return `
          <div class="radical-char-card">
            <span class="radical-glyph-badge" lang="zh-Hans" title="Bộ thủ ${escapeHtml(c.radicalNameVi)}">${escapeHtml(c.radical)}</span>
            <div class="radical-char-body">
              <div class="radical-char-title">
                <strong lang="zh-Hans">${escapeHtml(c.char)}</strong>
                <span class="pill-badge">Bộ ${escapeHtml(c.radicalNameVi)} (${escapeHtml(c.radical)})</span>
                <span class="pill-badge">${escapeHtml(strokesLabel)}</span>
              </div>
              <div><strong>Cấu tạo:</strong> ${escapeHtml(c.components)}</div>
              ${c.mnemonic ? `<p class="radical-mnemonic">${escapeHtml(c.mnemonic)}</p>` : ''}
            </div>
          </div>`;
      })
      .join('');

    const primary = analysis.chars[0];
    const sameHtml = analysis.sameRadicalWords?.length
      ? `
        <div class="same-radical-section">
          <span class="same-radical-label">Từ HSK cùng bộ ${escapeHtml(primary.radicalNameVi)} (${escapeHtml(primary.radical)}):</span>
          <div class="same-radical-list">
            ${analysis.sameRadicalWords
              .map(
                (w) => `
                <button type="button" class="same-radical-pill" data-same-radical-word="${escapeHtml(w.hanzi)}" data-same-radical-id="${escapeHtml(w.id || '')}" title="${escapeHtml(w.meaning)}">
                  <span lang="zh-Hans"><strong>${escapeHtml(w.hanzi)}</strong></span>
                  <span class="muted-meta">${escapeHtml(w.pinyin || '')}</span>
                </button>`
              )
              .join('')}
          </div>
        </div>`
      : '';

    return `
      <div class="radical-panel-card">
        <div class="radical-panel-header">
          <span>Chiết tự &amp; Bộ thủ (Offline)</span>
          ${primary ? `<span class="muted-meta">Bộ chính: ${escapeHtml(primary.radical)} · ${escapeHtml(primary.radicalMeaningVi)}</span>` : ''}
        </div>
        <div class="radical-char-grid">${cardsHtml}</div>
        ${sameHtml}
      </div>`;
  }

  function closeHanziLookupPopover() {
    const pop = $('hanzi-lookup-popover');
    if (pop) pop.classList.add('hidden');
    if (lastGlobalLookupTrigger) {
      lastGlobalLookupTrigger.classList.remove('is-active');
      lastGlobalLookupTrigger = null;
    }
  }

  function positionLookupPopover(pop, anchorEl) {
    if (!pop || !anchorEl || typeof window === 'undefined') return;
    if (window.innerWidth <= 640) {
      pop.style.left = '';
      pop.style.top = '';
      return;
    }
    const rect = anchorEl.getBoundingClientRect();
    const popWidth = Math.min(360, window.innerWidth - 24);
    const popHeight = pop.offsetHeight || 240;
    const left = Math.min(Math.max(12, rect.left), Math.max(12, window.innerWidth - popWidth - 12));
    const spaceBelow = window.innerHeight - rect.bottom;
    const top = spaceBelow >= popHeight + 16 || rect.top < popHeight + 20
      ? Math.min(rect.bottom + 8, Math.max(12, window.innerHeight - popHeight - 12))
      : Math.max(12, rect.top - popHeight - 8);
    pop.style.left = `${Math.round(left)}px`;
    pop.style.top = `${Math.round(top)}px`;
  }

  function renderPopoverBody(pop, hanzi, customEntry = null) {
    const activeData = getLevelData(state.activeLevel);
    if (HanziLookup && lookupDictIndex && activeData?.vocab?.length) {
      HanziLookup.addVocabToIndex(lookupDictIndex, activeData.vocab, state.activeLevel);
    }
    const info = HanziLookup ? HanziLookup.lookupWord(hanzi, lookupDictIndex) : null;
    const entry = info?.entry || customEntry || { id: '', hanzi, pinyin: '', meaning: '' };
    const srsId = entry.id || `lookup:${hanzi}`;
    const inSrs = Boolean(state.srs && (state.srs[srsId] || (entry.id && state.srs[entry.id])));
    const firstChar = info?.chars?.[0] || null;

    pop.dataset.lookupTarget = hanzi;
    pop.dataset.lookupId = srsId;
    pop.innerHTML = `
      <div class="lookup-pop-head">
        <div class="lookup-pop-title">
          <span class="lookup-pop-hanzi hanzi" lang="zh-Hans">${escapeHtml(hanzi)}</span>
          ${entry.pinyin ? `<span class="lookup-pop-pinyin">${renderTonePinyinHtml(entry.pinyin)}</span>` : ''}
        </div>
        <button type="button" class="btn-icon" data-pop-close="1" aria-label="Đóng cửa sổ tra từ">✕</button>
      </div>
      <div class="lookup-pop-meta">
        ${entry.level ? `<span class="pill-badge">HSK ${escapeHtml(String(entry.level))}</span>` : ''}
        ${entry.pos ? `<span class="pill-badge pos-badge">${escapeHtml(entry.pos)}</span>` : ''}
      </div>
      <p class="lookup-pop-meaning">${escapeHtml(entry.meaning || 'Chưa có nghĩa sẵn trong gói đang mở — đang kiểm tra toàn kho 5.456 từ...')}</p>
      ${
        firstChar
          ? `<div class="lookup-pop-radical">
              <strong>Bộ ${escapeHtml(firstChar.radicalNameVi)} (${escapeHtml(firstChar.radical)})</strong>${firstChar.strokes ? ` · ${firstChar.strokes} nét` : ''} — ${escapeHtml(firstChar.components)}
            </div>`
          : ''
      }
      <div class="lookup-pop-actions">
        <button type="button" class="btn btn-outline btn-xs" data-speak="${escapeHtml(hanzi)}">${window.HSKIcons?.svg('volume', { size: 14 }) || ''} Nghe</button>
        <button type="button" class="btn ${inSrs ? 'btn-outline' : 'btn-jade-soft'} btn-xs" data-pop-add-srs="${escapeHtml(hanzi)}" ${inSrs ? 'disabled' : ''}>${inSrs ? '✓ Đã có trong SRS' : '+ Thêm vào SRS'}</button>
        <button type="button" class="btn btn-outline btn-xs" data-pop-write="${escapeHtml(hanzi)}">Chiết tự &amp; Viết</button>
      </div>
    `;
  }

  function openHanziLookupPopover(hanzi, anchorEl = null, customEntry = null) {
    const clean = String(hanzi || '').trim();
    const pop = $('hanzi-lookup-popover');
    if (!clean || !pop) return;

    if (lastGlobalLookupTrigger && lastGlobalLookupTrigger !== anchorEl) {
      lastGlobalLookupTrigger.classList.remove('is-active');
    }
    lastGlobalLookupTrigger = anchorEl || null;
    if (lastGlobalLookupTrigger) lastGlobalLookupTrigger.classList.add('is-active');

    renderPopoverBody(pop, clean, customEntry);
    pop.classList.remove('hidden');
    positionLookupPopover(pop, anchorEl);

    if (!fullLookupWarmed) {
      ensureFullLookupDictWarmed().then(() => {
        if (!pop.classList.contains('hidden') && pop.dataset.lookupTarget === clean) {
          renderPopoverBody(pop, clean, customEntry);
          positionLookupPopover(pop, anchorEl);
        }
      });
    }
  }

  function getCmsBucket(level) {
    const out = { vocab: [], grammar: [], confusables: [], mockQuestions: [], news: [] };
    cmsPublishedItems
      .filter((it) => Number(it.level) === Number(level) && it.payload && typeof it.payload === 'object')
      .forEach((it) => {
        const p = { ...it.payload, id: it.payload.id || it.id, source: it.sourceLabel };
        if (it.itemType === 'vocab') out.vocab.push({ topic: it.topic || 'Đời sống', ...p });
        else if (it.itemType === 'grammar') out.grammar.push(p);
        else if (it.itemType === 'news') out.news.push(p);
        else if (it.itemType === 'mock') out.mockQuestions.push(p);
      });
    return out;
  }

  function getLevelData(level) {
    const cms = getCmsBucket(level);
    const defaultMap = globalThis.HSK_DEFAULT_DATA || {};
    const base0 = defaultMap[level] || null;
    const base = base0
      ? {
          ...base0,
          vocab: [...(base0.vocab || []), ...cms.vocab],
          grammar: [...(base0.grammar || []), ...cms.grammar],
          mockQuestions: [...(base0.mockQuestions || []), ...cms.mockQuestions],
          news: [...(base0.news || []), ...cms.news],
        }
      : null;
    return getLevelDataInternal(level, base);
  }

  function getLevelDataInternal(level, baseOverride) {
    const base = baseOverride || {
      level,
      title: `HSK ${level}`,
      band: '',
      examMinutes: 40,
      targetVocab: 500,
      topics: [],
      vocab: [],
      grammar: [],
      confusables: [],
      mockQuestions: [],
      news: [],
    };
    const custom = state.customContent[String(level)] || {};
    const vocab = [...(base.vocab || []), ...(Array.isArray(custom.vocab) ? custom.vocab : [])];
    const grammar = [
      ...(base.grammar || []),
      ...(Array.isArray(custom.grammar) ? custom.grammar : []),
    ];
    const confusables = [
      ...(base.confusables || []),
      ...(Array.isArray(custom.confusables) ? custom.confusables : []),
    ];
    const mockQuestions = [
      ...(base.mockQuestions || []),
      ...(Array.isArray(custom.mockQuestions) ? custom.mockQuestions : []),
    ];
    const news = [
      ...(Array.isArray(base.reading) ? base.reading : []),
      ...(Array.isArray(base.news) ? base.news : []),
      ...(Array.isArray(custom.news) ? custom.news : []),
    ];
    const listening = Array.isArray(base.listening) ? base.listening : [];
    const mockExams = Array.isArray(base.mockExams) ? base.mockExams : [];

    const topicSet = new Set(Array.isArray(base.topics) ? base.topics : []);
    vocab.forEach((v) => {
      if (v.topic) topicSet.add(v.topic);
    });
    if (HanziLookup && lookupDictIndex) {
      HanziLookup.addVocabToIndex(lookupDictIndex, vocab, level);
    }

    return {
      ...base,
      vocab,
      grammar,
      confusables,
      mockQuestions,
      mockExams,
      listening,
      news,
      topics: Array.from(topicSet),
      updatedAt: custom.updatedAt || null,
    };
  }

  // --------------------------------------------------------------------------
  // Speech Synthesis (zh-CN via services/audio-service.js)
  // --------------------------------------------------------------------------
  function extractChineseForSpeech(text) {
    return AudioSvc.extractChineseForSpeech(text);
  }

  function splitTextForAudioTts(text, maxLen = 150) {
    return AudioSvc.splitTextForAudioTts(text, maxLen);
  }

  function playAudioTtsFallback(cleanText, rate = 1.0) {
    speechController.playAudioTtsFallback(cleanText, rate);
  }

  function speakChinese(text, rate = 1.0, opts = {}) {
    speechController.speakChinese(text, rate, opts);
  }

  function stopSpeaking() {
    speechController.stopSpeaking();
  }

  // --------------------------------------------------------------------------
  // Header, Level Switcher, Dashboard, Tabs
  // --------------------------------------------------------------------------
  function renderHeaderControls() {
    document.body.classList.toggle('hide-pinyin', Boolean(state.hidePinyin));
    document.body.classList.toggle('hide-meaning', Boolean(state.hideMeaning));

    const btnPinyin = $('btn-toggle-pinyin');
    if (btnPinyin) {
      btnPinyin.classList.toggle('active', !state.hidePinyin);
      btnPinyin.setAttribute('aria-pressed', String(!state.hidePinyin));
      btnPinyin.textContent = state.hidePinyin ? 'Hiện Pinyin' : 'Ẩn Pinyin';
    }

    const btnMeaning = $('btn-toggle-meaning');
    if (btnMeaning) {
      btnMeaning.classList.toggle('active', !state.hideMeaning);
      btnMeaning.setAttribute('aria-pressed', String(!state.hideMeaning));
      btnMeaning.textContent = state.hideMeaning ? 'Hiện Nghĩa' : 'Ẩn Nghĩa';
    }

    const streakBadge = $('streak-badge');
    if (streakBadge) {
      const count = getEffectiveStreakCount();
      streakBadge.textContent = `${count} ngày`;
      streakBadge.title = state.streak?.lastStudyDate
        ? `Học gần nhất: ${state.streak.lastStudyDate}`
        : 'Hãy hoàn thành 1 thẻ hoặc bài tập để tính chuỗi ngày học!';
    }

    const headerSelect = $('header-level-select');
    if (headerSelect) {
      headerSelect.value = String(state.activeLevel || 1);
    }

    const dot = $('api-status-dot');
    if (dot) {
      const connected = hasAiCredentials();
      const viaProxy = !String(apiConfig.apiKey || '').trim() && Boolean(getEffectiveProxyUrl());
      dot.classList.toggle('connected', connected);
      dot.classList.toggle('disconnected', !connected);
      dot.title = connected
        ? `Đã cấu hình Gemini (${apiConfig.model}${viaProxy ? ' · qua Proxy' : ''})`
        : 'Chưa cấu hình Gemini API Key hoặc Proxy';
    }
  }

  function renderDashboard() {
    const lvl = state.activeLevel;
    const data = getLevelData(lvl);
    const now = Date.now();

    // Level switcher active state
    const switcher = $('level-switcher');
    if (switcher) {
      switcher.querySelectorAll('[data-level]').forEach((btn) => {
        btn.classList.toggle('active', Number(btn.dataset.level) === lvl);
      });
    }

    if ($('level-title')) $('level-title').textContent = data.title || `HSK ${lvl}`;
    if ($('level-band-badge')) {
      const mSum = DataLoader?.getMeta?.()?.levelSummary?.[String(lvl)] || DataLoader?.getMeta?.()?.levelSummary?.[lvl];
      const covLabel = mSum && typeof mSum.coveragePct === 'number'
        ? ` • Độ phủ học liệu: ${mSum.coveragePct}%`
        : '';
      $('level-band-badge').textContent = `${data.band || ''} • Mục tiêu ${data.targetVocab} từ${covLabel}`;
    }

    // Vocab mastery & due vs new count
    const totalVocab = data.vocab.length;
    let masteredVocab = 0;
    data.vocab.forEach((v) => {
      const rec = state.srs[v.id];
      if (rec && rec.level === 'mastered') masteredVocab++;
    });
    const queueInfo = Core.buildSrsQueue(data.vocab, state.srs, {
      mode: 'due',
      nowMs: now,
      dailyNewLimit: state.profile?.dailyNewCardsLimit || Core.DEFAULT_DAILY_NEW_CARDS || 15,
      sessionRelearnIds: fcSessionRelearnIds,
    });
    const vocabPct = totalVocab ? Math.round((masteredVocab / totalVocab) * 100) : 0;

    if ($('stat-vocab-progress')) {
      $('stat-vocab-progress').textContent = `${masteredVocab}/${totalVocab} (${vocabPct}%)`;
    }
    if ($('bar-vocab-progress')) {
      $('bar-vocab-progress').style.setProperty('--prog-scale', (vocabPct / 100).toFixed(3));
      $('bar-vocab-progress').style.transform = `scaleX(${(vocabPct / 100).toFixed(3)})`;
    }
    if ($('stat-due-count')) {
      $('stat-due-count').textContent = `${queueInfo.dueReviewCount} ôn · ${queueInfo.newQuotaRemaining} mới`;
    }

    // Grammar mastery
    const totalGrammar = data.grammar.length;
    const masteredGrammarCount = data.grammar.filter((g) => Boolean(state.masteredGrammar[g.id])).length;
    const grammarPct = totalGrammar ? Math.round((masteredGrammarCount / totalGrammar) * 100) : 0;
    if ($('stat-grammar-progress')) {
      $('stat-grammar-progress').textContent = `${masteredGrammarCount}/${totalGrammar} (${grammarPct}%)`;
    }
    if ($('bar-grammar-progress')) {
      $('bar-grammar-progress').style.setProperty('--prog-scale', (grammarPct / 100).toFixed(3));
      $('bar-grammar-progress').style.transform = `scaleX(${(grammarPct / 100).toFixed(3)})`;
    }

    // Last mock test score
    const scores = state.mockScores[String(lvl)] || [];
    const last = scores.length ? scores[scores.length - 1] : null;
    if ($('stat-last-score')) {
      $('stat-last-score').textContent = last ? `${last.score}/${last.total}` : '--';
    }

    // Live updated timestamp
    if ($('live-updated-at')) {
      $('live-updated-at').textContent = data.updatedAt
        ? `Cập nhật AI: ${formatDateTime(data.updatedAt)}`
        : 'Bộ dữ liệu chuẩn HSK 3.0';
    }

    // Topic Filter Bar
    const topicBar = $('topic-filter-bar');
    if (topicBar) {
      if (state.activeTopic !== 'all' && !data.topics.includes(state.activeTopic)) {
        state.activeTopic = 'all';
      }
      const topicsHtml = [
        `<button type="button" class="topic-chip ${state.activeTopic === 'all' ? 'active' : ''}" data-topic="all">Tất cả (${totalVocab})</button>`,
        ...data.topics.map((t) => {
          const cnt = data.vocab.filter((v) => v.topic === t).length;
          return `<button type="button" class="topic-chip ${state.activeTopic === t ? 'active' : ''}" data-topic="${escapeHtml(t)}">${escapeHtml(t)} (${cnt})</button>`;
        }),
      ].join('');
      topicBar.innerHTML = topicsHtml;
    }

    // Mistakes badge
    if ($('mistakes-count-badge')) {
      $('mistakes-count-badge').textContent = String(state.mistakes.length);
    }
  }

  const SKILL_SUBTABS = ['pinyin', 'listening', 'chat', 'news', 'writinglab', 'writing', 'grammar'];

  function switchTab(tab) {
    if (activeTab === 'chat' && tab !== 'chat') {
      stopChatMic();
      stopChatReflexTimer();
      stopSpeaking();
    }
    if (activeTab === 'mocktest' && tab !== 'mocktest') {
      stopHskkRecording();
    }

    let resolvedPanel = tab;
    let mainGroup = tab;
    if (tab === 'skills') {
      mainGroup = 'skills';
      resolvedPanel = activeSkillTab || 'listening';
    } else if (SKILL_SUBTABS.includes(tab)) {
      mainGroup = 'skills';
      activeSkillTab = tab;
      resolvedPanel = tab;
    }

    activeTab = resolvedPanel;
    const tabsEl = $('main-tabs');
    if (tabsEl) {
      tabsEl.querySelectorAll('[data-tab]').forEach((btn) => {
        const isMatch = btn.dataset.tab === mainGroup;
        btn.classList.toggle('active', isMatch);
        btn.setAttribute('aria-selected', String(isMatch));
      });
    }

    const subnav = $('skills-subnav');
    if (subnav) {
      subnav.classList.toggle('hidden', mainGroup !== 'skills');
      subnav.querySelectorAll('[data-skill-tab]').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.skillTab === resolvedPanel);
      });
    }

    const panels = [
      'dashboard',
      'learn',
      'flashcards',
      'pinyin',
      'listening',
      'chat',
      'news',
      'writinglab',
      'writing',
      'grammar',
      'mocktest',
      'analytics',
      'library',
    ];
    panels.forEach((p) => {
      const panel = $(`panel-${p}`);
      if (!panel) return;
      const show = p === resolvedPanel;
      panel.classList.toggle('active', show);
      panel.classList.toggle('hidden', !show);
    });

    if (resolvedPanel === 'writing') {
      ensureWritingLoaded();
    } else if (resolvedPanel === 'chat') {
      renderChatPanel();
    } else if (resolvedPanel === 'pinyin') {
      PlatformUI?.renderPinyinPanel?.();
      if (!globalThis.HSK_PINYIN_DATA && DataLoader?.ensurePinyinPack) {
        DataLoader.ensurePinyinPack()
          .then(() => {
            if (activeTab === 'pinyin') PlatformUI?.renderPinyinPanel?.();
          })
          .catch(() => {
            const rootEl = $('pinyin-lab-root');
            if (activeTab === 'pinyin' && rootEl && !globalThis.HSK_PINYIN_DATA) {
              rootEl.innerHTML = '<div class="card"><p class="muted-meta">Không thể tải dữ liệu Pinyin (mất kết nối máy chủ hoặc chưa lưu ngoại tuyến).</p><button type="button" class="btn btn-outline btn-sm" style="margin-top:0.5rem;" data-retry-reload="1">Thử tải lại</button></div>';
              rootEl.querySelector('[data-retry-reload]')?.addEventListener('click', () => window.location.reload());
            }
          });
      }
    } else if (resolvedPanel === 'library') {
      PlatformUI?.renderKnowledgeLibraryPanel?.();
      if (!globalThis.HSK_KNOWLEDGE_DATA && DataLoader?.ensureKnowledgePack) {
        DataLoader.ensureKnowledgePack()
          .then(() => {
            if (activeTab === 'library') PlatformUI?.renderKnowledgeLibraryPanel?.();
          })
          .catch(() => {
            const rootEl = $('library-root');
            if (activeTab === 'library' && rootEl && !globalThis.HSK_KNOWLEDGE_DATA) {
              rootEl.innerHTML = '<div class="card"><p class="muted-meta">Không thể tải Thư viện Kiến thức (mất kết nối máy chủ hoặc chưa lưu ngoại tuyến).</p><button type="button" class="btn btn-outline btn-sm" style="margin-top:0.5rem;" data-retry-reload="1">Thử tải lại</button></div>';
              rootEl.querySelector('[data-retry-reload]')?.addEventListener('click', () => window.location.reload());
            }
          });
      }
    } else if (
      resolvedPanel === 'dashboard' ||
      resolvedPanel === 'learn' ||
      resolvedPanel === 'listening' ||
      resolvedPanel === 'writinglab' ||
      resolvedPanel === 'analytics'
    ) {
      PlatformUI?.renderAll();
    }
  }

  // --------------------------------------------------------------------------
  // Panel 1: Flashcards & SRS
  // --------------------------------------------------------------------------
  function getSrsStatusInfo(vocabId) {
    const rec = state.srs[vocabId];
    if (!rec) return { key: 'new', label: 'Mới', cls: 'srs-new' };
    if (rec.level === 'mastered') {
      const isDue = (Number(rec.nextReview) || 0) <= Date.now();
      return isDue
        ? { key: 'due', label: 'Cần ôn lại', cls: 'srs-due' }
        : { key: 'mastered', label: `Đã thuộc (${rec.intervalDays}d)`, cls: 'srs-mastered' };
    }
    if (rec.level === 'forgot') return { key: 'forgot', label: 'Khó / Quên', cls: 'srs-hard' };
    return { key: 'vague', label: `Đang học (${rec.intervalDays}d)`, cls: 'srs-learning' };
  }

  function buildFlashcardDeck() {
    const data = getLevelData(state.activeLevel);
    const mode = $('fc-mode-select')?.value || 'due';
    const search = ($('fc-search')?.value || '').trim().toLowerCase();
    const now = Date.now();

    const topicFiltered = data.vocab.filter((v) => {
      if (state.activeTopic !== 'all' && v.topic !== state.activeTopic) return false;
      if (search) {
        const hay = `${v.hanzi} ${v.pinyin} ${v.meaning} ${v.topic || ''}`.toLowerCase();
        if (!hay.includes(search)) return false;
      }
      return true;
    });

    const queueRes = Core.buildSrsQueue(topicFiltered, state.srs, {
      mode,
      nowMs: now,
      dailyNewLimit: state.profile?.dailyNewCardsLimit || Core.DEFAULT_DAILY_NEW_CARDS || 15,
      sessionRelearnIds: fcSessionRelearnIds,
    });
    fcQueueMeta = queueRes;
    fcDeck = queueRes.items;
    if (fcIndex >= fcDeck.length) fcIndex = 0;
    if (fcIndex < 0) fcIndex = 0;
  }

  function renderFlashcardView(rebuild = true) {
    if (rebuild) buildFlashcardDeck();
    const card = $('flashcard-card');
    if (card) card.classList.remove('is-flipped');

    const counter = $('fc-counter');
    if (counter) {
      counter.textContent = fcDeck.length ? `${fcIndex + 1} / ${fcDeck.length}` : '0 / 0';
    }

    const current = fcDeck[fcIndex] || null;
    if (!current) {
      if ($('fc-srs-badge')) {
        $('fc-srs-badge').textContent = 'Trống';
        $('fc-srs-badge').className = 'srs-badge srs-new';
      }
      if ($('fc-front-hanzi')) $('fc-front-hanzi').textContent = '';
      if ($('fc-front-pinyin')) {
        const curMode = $('fc-mode-select')?.value || 'due';
        $('fc-front-pinyin').textContent =
          curMode === 'due' && fcQueueMeta.newQuotaRemaining > 0
            ? `Không có thẻ cũ đến hạn ôn — còn ${fcQueueMeta.newQuotaRemaining} thẻ mới hôm nay`
            : 'Không có thẻ nào trong bộ lọc này';
      }
      if ($('fc-back-hanzi')) $('fc-back-hanzi').textContent = '';
      if ($('fc-back-pinyin')) $('fc-back-pinyin').textContent = '';
      if ($('fc-back-pos')) $('fc-back-pos').textContent = '';
      if ($('fc-back-meaning')) {
        const curMode = $('fc-mode-select')?.value || 'due';
        $('fc-back-meaning').textContent =
          curMode === 'due' && fcQueueMeta.newQuotaRemaining > 0
            ? 'Hãy chuyển chế độ lọc sang "Thẻ mới hôm nay" ở phía trên để học từ mới.'
            : 'Hãy chuyển chế độ sang "Thẻ mới hôm nay" / "Tất cả" hoặc xóa từ khóa tìm kiếm.';
      }
      if ($('fc-back-example')) $('fc-back-example').textContent = '';
      if ($('fc-back-example-pinyin')) $('fc-back-example-pinyin').textContent = '';
      if ($('fc-back-example-meaning')) $('fc-back-example-meaning').textContent = '';
      if ($('fc-back-examples-extra')) $('fc-back-examples-extra').innerHTML = '';
      if ($('btn-fc-report')) {
        $('btn-fc-report').removeAttribute('data-report-item');
      }
      if ($('fc-back-radical')) $('fc-back-radical').textContent = '';
    } else {
      const facet = $('fc-facet-select')?.value || 'meaning';
      const srsInfo = getSrsStatusInfo(current.id);
      if ($('fc-srs-badge')) {
        $('fc-srs-badge').textContent = srsInfo.label;
        $('fc-srs-badge').className = `srs-badge ${srsInfo.cls}`;
      }
      if ($('fc-front-hanzi')) {
        if (facet === 'listening') {
          $('fc-front-hanzi').textContent = 'Nghe & Nhớ chữ';
        } else if (facet === 'usage') {
          $('fc-front-hanzi').textContent = current.example || current.hanzi || '';
        } else {
          $('fc-front-hanzi').textContent = current.hanzi || '';
        }
      }
      if ($('fc-front-pinyin')) {
        if (facet === 'listening') {
          $('fc-front-pinyin').textContent = 'Bấm để nghe rồi tự nhớ Hán tự & nghĩa';
        } else if (facet === 'reading') {
          $('fc-front-pinyin').textContent = 'Tự đọc Pinyin trước khi lật thẻ';
        } else if (facet === 'usage') {
          $('fc-front-pinyin').innerHTML = renderTonePinyinHtml(current.examplePinyin || current.pinyin || '');
        } else {
          $('fc-front-pinyin').innerHTML = renderTonePinyinHtml(current.pinyin || '');
        }
      }

      if ($('fc-back-hanzi')) $('fc-back-hanzi').textContent = current.hanzi || '';
      if ($('fc-back-pinyin')) $('fc-back-pinyin').innerHTML = renderTonePinyinHtml(current.pinyin || '');
      if ($('fc-back-pos')) $('fc-back-pos').textContent = current.pos || 'Từ vựng';
      if ($('fc-back-meaning')) $('fc-back-meaning').textContent = current.meaning || '';
      if ($('fc-back-example')) {
        $('fc-back-example').innerHTML = renderTappableHanziHtml(current.example || '');
      }
      if ($('fc-back-example-pinyin')) {
        $('fc-back-example-pinyin').innerHTML = renderTonePinyinHtml(current.examplePinyin || '');
      }
      if ($('fc-back-example-meaning')) {
        $('fc-back-example-meaning').textContent = current.exampleMeaning || '';
      }
      if ($('fc-back-examples-extra')) {
        const extraEx = Array.isArray(current.examples) ? current.examples.slice(1) : [];
        $('fc-back-examples-extra').innerHTML = extraEx
          .map(
            (ex, idx) => `
            <div class="fc-extra-ex-item">
              <div class="fc-extra-ex-top">
                <span class="fc-extra-ex-badge">Ví dụ ${idx + 2}</span>
                <button type="button" class="btn-icon" data-speak="${escapeHtml(ex.hanzi)}" title="Nghe ví dụ ${idx + 2}" aria-label="Nghe ví dụ ${idx + 2}"><svg class="ui-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg></button>
              </div>
              <p class="fc-example-hanzi" lang="zh-Hans">${renderTappableHanziHtml(ex.hanzi || '')}</p>
              <p class="fc-example-pinyin pinyin-toggleable">${renderTonePinyinHtml(ex.pinyin || '')}</p>
              <p class="fc-example-meaning meaning-toggleable">${escapeHtml(ex.meaning || '')}</p>
            </div>
          `
          )
          .join('');
      }
      if ($('btn-fc-report')) {
        $('btn-fc-report').dataset.reportItem = `vocab:${current.id}:${state.activeLevel}`;
        $('btn-fc-report').dataset.reportTitle = `${current.hanzi || ''} (${current.meaning || ''})`;
      }
      if ($('fc-ai-tutor-slot')) {
        $('fc-ai-tutor-slot').classList.add('hidden');
        $('fc-ai-tutor-slot').innerHTML = '';
      }
      if ($('fc-back-radical')) {
        $('fc-back-radical').textContent = current.radicalTip
          ? `Chiết tự: ${current.radicalTip}`
          : '';
      }
      if ($('fc-radical-breakdown')) {
        $('fc-radical-breakdown').innerHTML = renderRadicalBreakdownHtml(current.hanzi || '', current);
      }
      if ($('fc-back-histories')) {
        const rec = state.srs[current.id];
        const hv = current.hanViet ? `Âm Hán-Việt: ${current.hanViet} · ` : '';
        $('fc-back-histories').textContent = rec
          ? `${hv}Số lần ôn: ${Number(rec.reviewsCount) || 1} · Số lần quên: ${Number(rec.lapses) || 0}`
          : `${hv}Chưa ôn lần nào`;
      }
    }

    renderVocabGrid(current?.id);
    if (rebuild && fcPracticeView === 'pinyin_typing') {
      renderPinyinDrillView(true);
    }
  }

  function switchFlashcardPracticeView(view) {
    fcPracticeView = view === 'pinyin_typing' ? 'pinyin_typing' : 'flashcard';
    const isPinyin = fcPracticeView === 'pinyin_typing';

    const btnCard = $('btn-fc-view-card');
    const btnPy = $('btn-fc-view-pinyin');
    if (btnCard) {
      btnCard.classList.toggle('active', !isPinyin);
      btnCard.setAttribute('aria-selected', isPinyin ? 'false' : 'true');
    }
    if (btnPy) {
      btnPy.classList.toggle('active', isPinyin);
      btnPy.setAttribute('aria-selected', isPinyin ? 'true' : 'false');
    }

    $('fc-flashcard-stage')?.classList.toggle('hidden', isPinyin);
    $('fc-pinyin-drill-stage')?.classList.toggle('hidden', !isPinyin);

    if (isPinyin) {
      renderPinyinDrillView(fcPyBatch.length === 0);
    }
  }

  function getPinyinPool() {
    if (fcDeck.length) return [...fcDeck];
    const data = getLevelData(state.activeLevel);
    const search = ($('fc-search')?.value || '').trim().toLowerCase();
    return (data.vocab || []).filter((v) => {
      if (state.activeTopic !== 'all' && v.topic !== state.activeTopic) return false;
      if (search) {
        const hay = `${v.hanzi} ${v.pinyin} ${v.meaning} ${v.topic || ''}`.toLowerCase();
        if (!hay.includes(search)) return false;
      }
      return true;
    });
  }

  function buildPinyinDrillBatch(forceShuffle = false) {
    let pool = getPinyinPool();
    if (forceShuffle && pool.length > 1) {
      for (let i = pool.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
    }
    fcPyBatch = pool.slice(0, fcPyBatchSize);
    fcPyState = {};
    fcPySrsSaved = false;
  }

  function renderPinyinDrillView(rebuild = false) {
    const rowsEl = $('fc-py-rows');
    if (!rowsEl) return;
    if (rebuild || !fcPyBatch.length) {
      buildPinyinDrillBatch(false);
    }

    const total = fcPyBatch.length;
    let unlockedCount = 0;
    let correctCount = 0;
    fcPyBatch.forEach((v) => {
      const st = fcPyState[v.id];
      if (st?.status === 'correct') {
        unlockedCount += 1;
        correctCount += 1;
      } else if (st?.status === 'revealed') {
        unlockedCount += 1;
      }
    });

    if ($('fc-py-progress-badge')) {
      $('fc-py-progress-badge').textContent = `Đã mở khóa: ${unlockedCount} / ${total}`;
    }
    if ($('fc-py-progress-fill')) {
      const scale = total ? (unlockedCount / total).toFixed(3) : '0';
      $('fc-py-progress-fill').style.transform = `scaleX(${scale})`;
    }

    if (!total) {
      rowsEl.innerHTML = '<div class="empty-state">Không có từ vựng phù hợp trong bộ lọc hiện tại. Hãy chọn "Tất cả từ vựng" hoặc xóa từ khóa tìm kiếm.</div>';
      $('fc-py-summary')?.classList.add('hidden');
      return;
    }

    rowsEl.innerHTML = fcPyBatch
      .map((v, idx) => {
        const st = fcPyState[v.id] || { status: 'pending', typed: '', hintShown: false };
        const isUnlocked = st.status === 'correct' || st.status === 'revealed';
        const rowCls = st.status === 'correct' ? 'is-correct' : st.status === 'revealed' ? 'is-revealed' : '';
        const hintText = st.hintShown && window.HSKCurriculum?.buildPinyinHint
          ? window.HSKCurriculum.buildPinyinHint(v.pinyin)
          : '';

        const rightColHtml = isUnlocked
          ? `
            <div class="fc-py-unlocked" data-py-unlocked="${escapeHtml(v.id)}">
              <div class="fc-py-hanzi-group">
                <span class="fc-py-hanzi-reveal hanzi" lang="zh-Hans">${escapeHtml(v.hanzi)}</span>
                <span class="fc-py-pinyin-reveal">${escapeHtml(v.pinyin)}</span>
              </div>
              <div class="fc-py-unlocked-actions">
                <span class="pill-badge ${st.status === 'correct' ? 'srs-mastered' : ''}">
                  ${st.status === 'correct' ? 'Đúng ✓' : 'Đã xem'}
                </span>
                <button type="button" class="btn-icon" data-py-speak="${escapeHtml(v.hanzi)}" title="Nghe phát âm"></button>
                <button type="button" class="btn btn-jade-soft btn-xs" data-py-write="${escapeHtml(v.id)}">Viết nét</button>
              </div>
            </div>
          `
          : `
            <div class="fc-py-input-wrap">
              <input
                type="text"
                class="form-input fc-py-input"
                data-py-input="${escapeHtml(v.id)}"
                value="${escapeHtml(st.typed || '')}"
                placeholder="${fcPyStrictTone ? 'Gõ pinyin kèm thanh (vd: ni3 hao3)...' : 'Gõ pinyin (vd: ni hao)...'}"
                autocomplete="off"
                autocapitalize="off"
                spellcheck="false"
                aria-label="Gõ Pinyin cho nghĩa ${escapeHtml(v.meaning)}"
              />
              <button type="button" class="btn btn-outline btn-xs" data-py-hint="${escapeHtml(v.id)}">Gợi ý</button>
              <button type="button" class="btn btn-ghost btn-xs" data-py-reveal="${escapeHtml(v.id)}">Xem</button>
            </div>
            ${hintText ? `<div class="fc-py-hint-line">Gợi ý Pinyin: <code>${escapeHtml(hintText)}</code></div>` : ''}
          `;

        return `
          <div class="fc-py-row ${rowCls}" data-py-row="${escapeHtml(v.id)}">
            <div class="fc-py-col-vi">
              <div class="fc-py-vi-top">
                <span class="fc-py-num">${idx + 1}</span>
                <strong class="fc-py-meaning">${escapeHtml(v.meaning)}</strong>
              </div>
              <div class="fc-py-vi-meta">
                ${v.pos ? `<span class="vocab-topic-tag">${escapeHtml(v.pos)}</span>` : ''}
                ${v.topic ? `<span class="vocab-topic-tag">${escapeHtml(v.topic)}</span>` : ''}
                <button type="button" class="btn btn-ghost btn-xs" data-py-speak="${escapeHtml(v.hanzi)}" title="Nghe gợi ý phát âm">Nghe gợi ý</button>
              </div>
            </div>
            <div class="fc-py-col-py">${rightColHtml}</div>
          </div>
        `;
      })
      .join('');

    // Inject speaker SVG icons into dynamically created icon-only buttons
    rowsEl.querySelectorAll('.btn-icon[data-py-speak]').forEach((btn) => {
      if (window.HSKIcons?.svg) {
        btn.innerHTML = window.HSKIcons.svg('volume', { size: 15 });
      } else {
        btn.textContent = 'Nghe';
      }
    });

    const summaryEl = $('fc-py-summary');
    if (summaryEl) {
      if (unlockedCount === total && total > 0) {
        summaryEl.classList.remove('hidden');
        summaryEl.innerHTML = `
          <div>
            <strong>Hoàn thành lượt luyện (${correctCount}/${total} từ tự gõ đúng Pinyin)!</strong>
            <p class="muted-meta">${fcPySrsSaved ? 'Các từ gõ đúng đã được đồng bộ vào SRS.' : 'Bạn có thể lưu các từ gõ đúng vào SRS hoặc đổi bộ từ tiếp theo.'}</p>
          </div>
          <div class="toolbar-group">
            <button type="button" class="btn btn-outline btn-sm" id="btn-fc-py-summary-next">Đổi bộ từ tiếp theo</button>
          </div>
        `;
      } else {
        summaryEl.classList.add('hidden');
        summaryEl.innerHTML = '';
      }
    }
  }

  function checkPinyinRowInput(vocabId, rawValue, isEnterSubmit = false) {
    const v = fcPyBatch.find((item) => item.id === vocabId);
    if (!v) return;
    if (!fcPyState[vocabId]) fcPyState[vocabId] = { status: 'pending', typed: '', hintShown: false };
    fcPyState[vocabId].typed = rawValue;

    const trimmed = String(rawValue || '').trim();
    if (!trimmed) return;

    const matchedPinyin =
      window.HSKCurriculum && typeof window.HSKCurriculum.isPinyinMatch === 'function'
        ? window.HSKCurriculum.isPinyinMatch(trimmed, v.pinyin, { strictTone: fcPyStrictTone })
        : false;
    const matchedHanzi = trimmed === v.hanzi;

    if (matchedPinyin || matchedHanzi) {
      fcPyState[vocabId] = { status: 'correct', typed: rawValue, hintShown: false };
      recordStudyMetric({ cards: 1, minutes: 0.25 });
      saveState();
      renderDashboard();
      renderPinyinDrillView(false);

      const unlockedEl = $('fc-py-rows')?.querySelector(`[data-py-unlocked="${vocabId}"] .fc-py-hanzi-reveal`);
      if (unlockedEl) window.HSKIcons?.triggerAnswerFeedback?.(unlockedEl, true, '+10 XP');

      // Focus next pending input for smooth continuous typing
      const nextInput = $('fc-py-rows')?.querySelector('.fc-py-input');
      if (nextInput) nextInput.focus();
      return;
    }

    if (isEnterSubmit) {
      fcPyState[vocabId].hintShown = true;
      renderPinyinDrillView(false);
      const inp = $('fc-py-rows')?.querySelector(`[data-py-input="${vocabId}"]`);
      if (inp) {
        inp.focus();
        inp.setSelectionRange(inp.value.length, inp.value.length);
        window.HSKIcons?.triggerAnswerFeedback?.(inp, false);
      }
    }
  }

  function renderVocabGrid(activeVocabId) {
    const grid = $('vocab-list-grid');
    if (!grid) return;
    const data = getLevelData(state.activeLevel);
    const search = ($('fc-search')?.value || '').trim().toLowerCase();

    const filtered = data.vocab.filter((v) => {
      if (state.activeTopic !== 'all' && v.topic !== state.activeTopic) return false;
      if (search) {
        const hay = `${v.hanzi} ${v.pinyin} ${v.meaning} ${v.topic || ''}`.toLowerCase();
        if (!hay.includes(search)) return false;
      }
      return true;
    });

    if (!filtered.length) {
      grid.innerHTML = `<div class="empty-state">Không tìm thấy từ vựng phù hợp.</div>`;
      return;
    }

    grid.innerHTML = filtered
      .map((v) => {
        const srsInfo = getSrsStatusInfo(v.id);
        const isActive = v.id === activeVocabId;
        return `
          <div class="vocab-card ${isActive ? 'active' : ''}" data-vocab-id="${escapeHtml(v.id)}">
            <div class="vocab-card-top">
              <span class="vocab-card-hanzi" lang="zh-Hans">${escapeHtml(v.hanzi)}</span>
              <span class="srs-badge ${srsInfo.cls}">${escapeHtml(srsInfo.label)}</span>
            </div>
            <div class="vocab-card-pinyin pinyin-toggleable">${renderTonePinyinHtml(v.pinyin)}</div>
            <div class="vocab-card-meaning meaning-toggleable">${escapeHtml(v.meaning)}</div>
            <div class="vocab-card-meta">
              <span class="vocab-topic-tag">${escapeHtml(v.topic || '')}</span>
              <button type="button" class="btn-icon vocab-speak-btn" data-speak="${escapeHtml(v.hanzi)}" title="Nghe phát âm"></button>
            </div>
          </div>
        `;
      })
      .join('');
  }

  function addCustomVocab() {
    const hanzi = ($('cv-hanzi')?.value || '').trim();
    const pinyin = ($('cv-pinyin')?.value || '').trim();
    const meaning = ($('cv-meaning')?.value || '').trim();
    if (!hanzi || !pinyin || !meaning) {
      showToast('Cần nhập đủ Hán tự, Pinyin và Nghĩa tiếng Việt.', 'warning');
      return;
    }
    if (!/[\u4e00-\u9fff]/.test(hanzi)) {
      showToast('Hán tự phải chứa ít nhất 1 chữ Hán.', 'warning');
      return;
    }
    const data = getLevelData(state.activeLevel);
    if (data.vocab.some((v) => v.hanzi === hanzi)) {
      showToast(`"${hanzi}" đã có trong bộ từ HSK ${state.activeLevel}.`, 'info');
      return;
    }
    const bucket = ensureCustomBucket(state.activeLevel);
    bucket.vocab.push({
      id: generateId(`hsk${state.activeLevel}_cv`),
      hanzi,
      pinyin,
      hanViet: ($('cv-hanviet')?.value || '').trim(),
      pos: 'Từ cá nhân',
      meaning,
      example: ($('cv-example')?.value || '').trim() || hanzi,
      examplePinyin: '',
      exampleMeaning: '',
      radicalTip: '',
      topic: ($('cv-topic')?.value || '').trim() || 'Bộ từ cá nhân',
      isCustom: true,
    });
    bucket.updatedAt = new Date().toISOString();
    ['cv-hanzi', 'cv-pinyin', 'cv-hanviet', 'cv-meaning', 'cv-example', 'cv-topic'].forEach((id) => {
      if ($(id)) $(id).value = '';
    });
    saveState();
    renderDashboard();
    renderFlashcardView();
    showToast(`Đã thêm "${hanzi}" vào Bộ từ cá nhân!`, 'success');
  }

  function addQuickVocab({ hanzi, pinyin = '', meaning = '', level = 1 } = {}) {
    const cleanHz = String(hanzi || '').trim();
    if (!cleanHz) return;
    const lvl = [1, 2, 3, 4, 5, 6].includes(Number(level)) ? Number(level) : state.activeLevel || 1;
    const data = getLevelData(lvl);
    if (data.vocab.some((v) => v.hanzi === cleanHz)) {
      showToast(`"${cleanHz}" đã có trong HSK ${lvl}.`, 'info');
      return;
    }
    const bucket = ensureCustomBucket(lvl);
    bucket.vocab.push({
      id: generateId(`hsk${lvl}_cv`),
      hanzi: cleanHz,
      pinyin: String(pinyin || '').trim(),
      pos: 'Từ thư viện',
      meaning: String(meaning || '').trim() || cleanHz,
      example: cleanHz,
      examplePinyin: '',
      exampleMeaning: '',
      radicalTip: '',
      topic: 'Thư viện kiến thức',
      isCustom: true,
    });
    bucket.updatedAt = new Date().toISOString();
    saveState();
    renderDashboard();
    renderFlashcardView();
    showToast(`Đã lưu "${cleanHz}" vào Bộ từ cá nhân (HSK ${lvl})!`, 'success');
  }

  function rateCurrentCard(rating) {
    const current = fcDeck[fcIndex];
    if (!current) {
      showToast('Không có thẻ hiện tại để đánh giá.', 'info');
      return;
    }
    const facet = $('fc-facet-select')?.value || 'meaning';
    const prev = state.srs[current.id];
    const nextRec = Core.computeSrsRating(prev, rating, Date.now(), facet);
    state.srs[current.id] = nextRec;

    if (rating === 'forgot') {
      fcSessionRelearnIds = fcSessionRelearnIds.filter((id) => id !== current.id);
      fcSessionRelearnIds.push(current.id);
      msg = `Đã đưa "${current.hanzi}" vào hàng đợi ôn lại ngay trong phiên này.`;
    } else {
      fcSessionRelearnIds = fcSessionRelearnIds.filter((id) => id !== current.id);
      if (nextRec.level === 'vague') {
        msg = `Đã rút ngắn lịch ôn "${current.hanzi}" còn ${nextRec.intervalDays} ngày (hệ số ${nextRec.easeFactor}).`;
      } else {
        msg = `Tuyệt vời! "${current.hanzi}" ôn lại sau ${nextRec.intervalDays} ngày (hệ số ${nextRec.easeFactor}).`;
      }
    }

    recordStudyMetric({ cards: 1, minutes: 0.5 });
    saveState();
    bgSyncUserApi('/user/srs-review', 'POST', {
      vocabId: current.id,
      facet,
      rating,
      intervalDays: nextRec.intervalDays,
    });
    showToast(msg, rating === 'mastered' ? 'success' : 'info');
    if (rating === 'mastered') {
      window.HSKIcons?.triggerAnswerFeedback?.($('btn-srs-mastered'), true, '+10 XP');
      window.HSKIcons?.triggerProgressShimmer?.($('bar-vocab-progress'));
    } else if (rating === 'forgot') {
      window.HSKIcons?.triggerAnswerFeedback?.($('btn-srs-forgot'), false);
    }

    const mode = $('fc-mode-select')?.value || 'due';
    if (mode !== 'due' && mode !== 'new') {
      fcIndex = (fcIndex + 1) % Math.max(1, fcDeck.length);
    }
    renderDashboard();
    renderFlashcardView();
    PlatformUI?.renderAll();
  }

  // --------------------------------------------------------------------------
  // Panel 2: Hanzi Writer (Luyện viết nét)
  // --------------------------------------------------------------------------
  function ensureWritingLoaded() {
    renderWritingWordList();
    if (!hwWord) {
      const data = getLevelData(state.activeLevel);
      if (data.vocab.length) {
        loadWritingWord(data.vocab[0].hanzi, data.vocab[0]);
      } else {
        loadWritingWord('你好', null);
      }
    }
  }

  function renderWritingWordList() {
    const listEl = $('hw-word-select-list');
    if (!listEl) return;
    const data = getLevelData(state.activeLevel);
    const words =
      state.activeTopic === 'all'
        ? data.vocab
        : data.vocab.filter((v) => v.topic === state.activeTopic);

    const displayList = words.length ? words : data.vocab;
    listEl.innerHTML = displayList
      .map((v) => {
        const isActive = hwWord && hwWord.hanzi === v.hanzi;
        return `
          <button type="button" class="hw-word-item ${isActive ? 'active' : ''}" data-hanzi="${escapeHtml(v.hanzi)}" data-vocab-id="${escapeHtml(v.id)}">
            <span class="hanzi">${escapeHtml(v.hanzi)}</span>
            <span class="hw-item-pinyin pinyin-toggleable">${escapeHtml(v.pinyin)}</span>
            <span class="hw-item-meaning meaning-toggleable">${escapeHtml(v.meaning)}</span>
          </button>
        `;
      })
      .join('');
  }

  function loadWritingWord(hanzi, vocabObj = null) {
    const chars = String(hanzi || '').match(/[\u4e00-\u9fff]/g) || [];
    if (!chars.length) {
      showToast('Vui lòng nhập ít nhất 1 chữ Hán hợp lệ.', 'error');
      return;
    }

    if (!vocabObj) {
      const data = getLevelData(state.activeLevel);
      vocabObj = data.vocab.find((v) => v.hanzi === hanzi) || null;
    }

    hwWord = vocabObj || { hanzi: chars.join(''), pinyin: '', meaning: 'Chữ Hán tùy chọn' };
    hwChars = chars;
    hwCharIndex = 0;

    // Render word info
    const infoEl = $('hw-word-info');
    if (infoEl) {
      infoEl.innerHTML = `
        <div class="hw-info-main">
          <span class="hw-info-hanzi" lang="zh-Hans">${escapeHtml(hwWord.hanzi)}</span>
          ${hwWord.pinyin ? `<span class="hw-info-pinyin pinyin-toggleable">${renderTonePinyinHtml(hwWord.pinyin)}</span>` : ''}
          ${hwWord.meaning ? `<span class="hw-info-meaning meaning-toggleable">— ${escapeHtml(hwWord.meaning)}</span>` : ''}
        </div>
        ${hwWord.radicalTip ? `<div class="hw-info-radical">${escapeHtml(hwWord.radicalTip)}</div>` : ''}
      `;
    }

    renderCharPills();
    renderWritingWordList();
    loadWritingChar(hwChars[0]);
  }

  function renderCharPills() {
    const pillsEl = $('hw-char-pills');
    if (!pillsEl) return;
    pillsEl.innerHTML = hwChars
      .map(
        (ch, idx) =>
          `<button type="button" class="hw-char-pill ${idx === hwCharIndex ? 'active' : ''}" lang="zh-Hans" data-char-idx="${idx}">${escapeHtml(ch)}</button>`
      )
      .join('');
    updateHwHistoryBadge();
  }

  function loadWritingChar(char) {
    const target = $('hanzi-writer-target');
    const feedback = $('hw-feedback');
    if (!target) return;

    // Always clear previous HanziWriter instance/SVG
    target.innerHTML = '';
    hwInstance = null;

    if (feedback) {
      feedback.textContent = `Đang xem chữ "${char}". Bấm "Tự viết kiểm tra" để tự luyện nét trên khung 田字格.`;
      feedback.className = 'hw-feedback';
    }

    if ($('hw-radical-card')) {
      $('hw-radical-card').innerHTML = renderRadicalBreakdownHtml(char, hwWord);
    }

    if (typeof HanziWriter === 'undefined') {
      target.innerHTML = `
        <div class="hw-fallback">
          <div class="hw-fallback-char" lang="zh-Hans">${escapeHtml(char)}</div>
          <p class="hw-fallback-msg">Không thể tải thư viện Hanzi Writer (kiểm tra kết nối CDN). Bạn vẫn có thể xem chữ mẫu và luyện đọc.</p>
        </div>
      `;
      return;
    }

    if (typeof HanziWriter.loadCharacterData === 'function') {
      Promise.resolve(HanziWriter.loadCharacterData(char))
        .then((charData) => {
          const strokeCount = Array.isArray(charData?.strokes) ? charData.strokes.length : 0;
          if (strokeCount && hwChars[hwCharIndex] === char && $('hw-radical-card')) {
            $('hw-radical-card').innerHTML = renderRadicalBreakdownHtml(char, hwWord, strokeCount);
          }
        })
        .catch(() => {});
    }

    const boxSize = Math.min(target.clientWidth || 280, 280);
    const isDark = document.documentElement.dataset.theme === 'dark';
    hwOutlineVisible = true;
    hwInstance = HanziWriter.create('hanzi-writer-target', char, {
      width: boxSize,
      height: boxSize,
      padding: 16,
      showOutline: hwOutlineVisible,
      strokeAnimationSpeed: 1,
      delayBetweenStrokes: 180,
      strokeColor: isDark ? '#f1f5f9' : '#0f172a',
      radicalColor: isDark ? '#f87171' : '#dc2626',
      outlineColor: isDark ? '#475569' : '#cbd5e1',
      drawingColor: isDark ? '#2dd4bf' : '#0d9488',
      drawingWidth: 20,
      showHintAfterMisses: 2,
      highlightOnComplete: true,
    });
  }

  function updateHwHistoryBadge() {
    const badge = $('hw-history-badge');
    if (!badge) return;
    const hist = state.writingHistory || {};
    const chars = Object.keys(hist).length;
    const total = Object.values(hist).reduce((a, h) => a + (Number(h.count) || 0), 0);
    const cur = hwChars[hwCharIndex];
    const curCount = cur && hist[cur] ? Number(hist[cur].count) || 0 : 0;
    badge.textContent = `Đã luyện viết ${chars} chữ · ${total} lần hoàn thành${cur ? ` · Chữ "${cur}": ${curCount} lần` : ''}`;
  }

  function startHwQuiz(memoryMode = false) {
    const feedback = $('hw-feedback');
    if (!hwInstance) {
      showToast('Hanzi Writer chưa sẵn sàng để chấm nét.', 'error');
      return;
    }
    const char = hwChars[hwCharIndex] || '';
    if (memoryMode) {
      try {
        hwInstance.hideOutline();
        hwOutlineVisible = false;
      } catch (_) {}
    }
    if (feedback) {
      feedback.textContent = memoryMode
        ? `Viết theo trí nhớ chữ "${char}" (đã ẩn nét mờ). Lưu ý: hệ thống chỉ so khớp thứ tự/hình nét mô phỏng, không phải nhận diện chữ viết tay tự do.`
        : `Hãy dùng chuột hoặc ngón tay viết chữ "${char}" theo đúng thứ tự nét...`;
      feedback.className = 'hw-feedback feedback-info';
    }
    hwInstance.quiz({
      onMistake(strokeData) {
        if (feedback) {
          feedback.textContent = `Sai nét thứ ${strokeData.strokeNum + 1}! Số lỗi ở nét này: ${strokeData.mistakesOnStroke}. Thử lại từ điểm gợi ý nhé.`;
          feedback.className = 'hw-feedback feedback-error';
        }
      },
      onCorrectStroke(strokeData) {
        if (feedback) {
          feedback.textContent = `Đúng nét ${strokeData.strokeNum + 1}! Còn ${strokeData.strokesRemaining} nét nữa.`;
          feedback.className = 'hw-feedback feedback-info';
        }
      },
      onComplete(summaryData) {
        if (!state.writingHistory || typeof state.writingHistory !== 'object') state.writingHistory = {};
        const ch = summaryData.character || char;
        const prev = state.writingHistory[ch] || { count: 0, quizPassed: 0 };
        state.writingHistory[ch] = {
          count: (Number(prev.count) || 0) + 1,
          quizPassed: (Number(prev.quizPassed) || 0) + (summaryData.totalMistakes === 0 ? 1 : 0),
          memoryCount: (Number(prev.memoryCount) || 0) + (memoryMode ? 1 : 0),
          lastPracticed: Date.now(),
        };
        recordStudyMetric({ writing: 1, minutes: 1 });
        saveState();
        updateHwHistoryBadge();
        PlatformUI?.renderAll();
        if (feedback) {
          feedback.textContent = `Hoàn thành chữ "${summaryData.character}"! Tổng số lần sai: ${summaryData.totalMistakes}.`;
          feedback.className = 'hw-feedback feedback-success';
        }
        showToast(`Hoàn thành luyện viết chữ "${summaryData.character}"!`, 'success');
      },
    });
  }

  // --------------------------------------------------------------------------
  // Panel 3: Grammar & Confusables
  // --------------------------------------------------------------------------
  function renderGrammarPanel() {
    const data = getLevelData(state.activeLevel);
    const grammarList = $('grammar-list');
    const confusableList = $('confusable-list');

    if (grammarList) {
      if (!data.grammar.length) {
        grammarList.innerHTML = `<div class="empty-state">Chưa có điểm ngữ pháp cho cấp độ này.</div>`;
      } else {
        grammarList.innerHTML = data.grammar
          .map((g) => {
            const mastered = Boolean(state.masteredGrammar[g.id]);
            const examplesHtml = (g.examples || [])
              .map(
                (ex) => `
                  <div class="grammar-example-item">
                    <div class="grammar-ex-top">
                      <span class="hanzi" lang="zh-Hans">${renderTappableHanziHtml(ex.hanzi)}</span>
                      <button type="button" class="btn-icon grammar-speak-btn" data-speak="${escapeHtml(ex.hanzi)}" title="Nghe ví dụ"></button>
                    </div>
                    <div class="grammar-ex-pinyin pinyin-toggleable">${escapeHtml(ex.pinyin)}</div>
                    <div class="grammar-ex-meaning meaning-toggleable">${escapeHtml(ex.meaning)}</div>
                  </div>
                `
              )
              .join('');

            return `
              <article class="grammar-card ${mastered ? 'is-mastered' : ''}" data-grammar-id="${escapeHtml(g.id)}">
                <div class="grammar-card-header">
                  <div>
                    <h4 class="grammar-title">${escapeHtml(g.title)}</h4>
                    <div class="grammar-pattern">${escapeHtml(g.pattern)}</div>
                  </div>
                </div>
                <p class="grammar-explanation">${escapeHtml(g.explanation)}</p>
                ${
                  Array.isArray(g.structureDiagram) && g.structureDiagram.length
                    ? `<div class="grammar-diagram" aria-label="Sơ đồ cấu trúc câu">${g.structureDiagram
                        .map((part, i) => `${i ? '<span class="gd-plus">+</span>' : ''}<span class="gd-block">${escapeHtml(part)}</span>`)
                        .join('')}</div>`
                    : ''
                }
                <div class="grammar-examples">${examplesHtml}</div>
                ${
                  g.commonMistake
                    ? `<div class="grammar-mistake-box">
                        <div class="gm-wrong">${window.HSKIcons?.svg('x-circle', { size: 14 }) || ''} <span class="hanzi">${escapeHtml(g.commonMistake.wrong)}</span></div>
                        <div class="gm-right">${window.HSKIcons?.svg('check-circle', { size: 14 }) || ''} <span class="hanzi">${escapeHtml(g.commonMistake.right)}</span></div>
                        <div class="muted-meta">${escapeHtml(g.commonMistake.reason || '')}</div>
                      </div>`
                    : ''
                }
                ${
                  g.drill && Array.isArray(g.drill.options)
                    ? `<div class="grammar-drill" data-drill-for="${escapeHtml(g.id)}">
                        <div class="gm-drill-title">${window.HSKIcons?.svg('file-text', { size: 14 }) || ''} Bài tập nhanh: ${escapeHtml(g.drill.prompt)}</div>
                        <div class="options-list">${g.drill.options
                          .map(
                            (opt, oi) =>
                              `<button type="button" class="option-pill" data-grammar-drill="${escapeHtml(g.id)}:${oi}">${String.fromCharCode(65 + oi)}. ${escapeHtml(opt)}</button>`
                          )
                          .join('')}</div>
                        <div class="mistake-retry-feedback" id="grammar-drill-fb-${escapeHtml(g.id)}"></div>
                      </div>`
                    : ''
                }
                <div class="grammar-card-actions">
                  <button type="button" class="btn btn-sm ${mastered ? 'btn-jade' : 'btn-outline'}" data-grammar-toggle="${escapeHtml(g.id)}">
                    ${mastered ? 'Đã nắm vững' : 'Đánh dấu đã nắm vững'}
                  </button>
                  <button type="button" class="btn btn-sm btn-jade-soft" data-grammar-ai="${escapeHtml(g.id)}">
                    ${window.HSKIcons?.svg('bot', { size: 14 }) || ''} AI Giải thích thêm ví dụ
                  </button>
                  <button type="button" class="btn btn-ghost btn-xs btn-report-flag" data-report-item="grammar:${escapeHtml(g.id)}:${state.activeLevel}" data-report-title="${escapeHtml(g.title)}">
                    ${window.HSKIcons?.svg('flag', { size: 14 }) || ''} Báo lỗi
                  </button>
                </div>
                <div class="ai-tutor-slot hidden" id="ai-grammar-slot-${escapeHtml(g.id)}"></div>
              </article>
            `;
          })
          .join('');
      }
    }

    if (confusableList) {
      if (!data.confusables.length) {
        confusableList.innerHTML = `<div class="empty-state">Chưa có cặp từ dễ nhầm lẫn cho cấp độ này.</div>`;
      } else {
        confusableList.innerHTML = data.confusables
          .map(
            (c) => `
              <article class="confusable-card">
                <h4 class="confusable-title">${escapeHtml(c.pair)}</h4>
                <div class="confusable-compare">
                  <div class="left compare-side">
                    <div class="confusable-term-row">
                      <span class="compare-word">${escapeHtml(c.left?.term || '')}</span>
                      <button type="button" class="btn-icon" data-speak="${escapeHtml(extractChineseForSpeech(c.left?.term))}" title="Nghe phát âm"></button>
                    </div>
                    <p class="confusable-usage">${escapeHtml(c.left?.usage || '')}</p>
                    <div class="confusable-example">
                      <span class="hanzi" lang="zh-Hans">${escapeHtml(c.left?.example || '')}</span>
                      <button type="button" class="btn-icon" data-speak="${escapeHtml(extractChineseForSpeech(c.left?.example))}" title="Nghe ví dụ"></button>
                    </div>
                  </div>
                  <div class="right compare-side">
                    <div class="confusable-term-row">
                      <span class="compare-word">${escapeHtml(c.right?.term || '')}</span>
                      <button type="button" class="btn-icon" data-speak="${escapeHtml(extractChineseForSpeech(c.right?.term))}" title="Nghe phát âm"></button>
                    </div>
                    <p class="confusable-usage">${escapeHtml(c.right?.usage || '')}</p>
                    <div class="confusable-example">
                      <span class="hanzi" lang="zh-Hans">${escapeHtml(c.right?.example || '')}</span>
                      <button type="button" class="btn-icon" data-speak="${escapeHtml(extractChineseForSpeech(c.right?.example))}" title="Nghe ví dụ"></button>
                    </div>
                  </div>
                </div>
                <div class="confusable-tip">${window.HSKIcons?.svg('lightbulb', { size: 14 }) || ''} ${escapeHtml(c.summary)}</div>
              </article>
            `
          )
          .join('');
      }
    }
  }

  // --------------------------------------------------------------------------
  // Panel 4: Mock Test (HSK 3.0 + Imported Exams + HSKK) & Mistake Notebook
  // --------------------------------------------------------------------------
  function loadImportedExamsMap() {
    if (importedExamsCache && typeof importedExamsCache === 'object') {
      return importedExamsCache;
    }
    try {
      const raw = localStorage.getItem(IMPORTED_EXAMS_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      importedExamsCache = parsed && typeof parsed === 'object' ? parsed : {};
      return importedExamsCache;
    } catch (_) {
      return {};
    }
  }

  function saveImportedExamsMap(map) {
    const safeMap = map && typeof map === 'object' ? map : {};
    importedExamsCache = safeMap;
    DataLoader?.idbUserSet?.(IMPORTED_EXAMS_KEY, safeMap);
    try {
      const json = JSON.stringify(safeMap);
      if (json.length <= 200000) {
        localStorage.setItem(IMPORTED_EXAMS_KEY, json);
      } else {
        localStorage.removeItem(IMPORTED_EXAMS_KEY);
      }
    } catch (_) {
      try {
        localStorage.removeItem(IMPORTED_EXAMS_KEY);
      } catch (__) {}
    }
  }

  function saveActiveExamDraft() {
    if (!activeExam) return;
    const draft = {
      level: activeExam.level,
      title: activeExam.title,
      skill: activeExam.skill,
      durationMode: activeExam.durationMode,
      untimed: Boolean(activeExam.untimed),
      questions: activeExam.questions,
      answers: activeExam.answers,
      remainingSeconds: activeExam.remainingSeconds,
      elapsedSeconds: activeExam.elapsedSeconds,
      savedAt: Date.now(),
    };
    activeExamDraftCache = draft;
    DataLoader?.idbUserSet?.(EXAM_DRAFT_KEY, draft);
    try {
      const json = JSON.stringify(draft);
      if (json.length <= 450000) {
        localStorage.setItem(EXAM_DRAFT_KEY, json);
      }
    } catch (_) {}
  }

  function loadActiveExamDraft() {
    const MAX_AGE_MS = 6 * 3600000;
    let draft = activeExamDraftCache;
    if (!draft) {
      try {
        const raw = localStorage.getItem(EXAM_DRAFT_KEY);
        if (raw) draft = JSON.parse(raw);
      } catch (_) {}
    }
    if (
      !draft ||
      typeof draft !== 'object' ||
      !Array.isArray(draft.questions) ||
      !draft.questions.length ||
      Date.now() - (Number(draft.savedAt) || 0) > MAX_AGE_MS
    ) {
      return null;
    }
    return draft;
  }

  function clearActiveExamDraft() {
    activeExamDraftCache = null;
    DataLoader?.idbUserDelete?.(EXAM_DRAFT_KEY);
    try {
      localStorage.removeItem(EXAM_DRAFT_KEY);
    } catch (_) {}
    renderExamDraftBanner();
  }

  function renderExamDraftBanner() {
    const banner = $('mock-draft-banner');
    if (!banner) return;
    const draft = !activeExam ? loadActiveExamDraft() : null;
    if (!draft) {
      banner.classList.add('hidden');
      banner.innerHTML = '';
      return;
    }
    const total = draft.questions.length;
    const answered = draft.questions.filter((q) =>
      isExamQuestionAnswered(q, draft.answers?.[q.id])
    ).length;
    const minsLeft = Math.floor((Number(draft.remainingSeconds) || 0) / 60);
    const timeNote = draft.untimed ? 'Không giới hạn giờ' : `Còn ~${minsLeft} phút`;
    banner.classList.remove('hidden');
    banner.innerHTML = `
      <div>
        <strong>Phát hiện bài thi làm dở (${escapeHtml(draft.title || `HSK ${draft.level}`)})</strong>
        <div class="muted-meta">Đã làm ${answered}/${total} câu · ${timeNote}. Tiếp tục để không mất bài!</div>
      </div>
      <div class="toolbar-group">
        <button type="button" class="btn btn-primary btn-sm" id="btn-resume-exam-draft">Tiếp tục làm bài</button>
        <button type="button" class="btn btn-outline btn-sm" id="btn-discard-exam-draft">Hủy bài nháp</button>
      </div>
    `;
    $('btn-resume-exam-draft')?.addEventListener('click', resumeActiveExamDraft);
    $('btn-discard-exam-draft')?.addEventListener('click', () => {
      clearActiveExamDraft();
      showToast('Đã xóa bài thi nháp.', 'info');
    });
  }

  function startMockExamTimer() {
    if (!activeExam) return;
    if (activeExam.timerId) clearInterval(activeExam.timerId);
    let tickCount = 0;
    activeExam.timerId = setInterval(() => {
      if (!activeExam) return;
      tickCount += 1;
      if (activeExam.untimed) {
        activeExam.elapsedSeconds += 1;
        updateExamTimerDisplay();
        if (tickCount % 5 === 0) saveActiveExamDraft();
        return;
      }
      activeExam.remainingSeconds = Math.max(0, activeExam.remainingSeconds - 1);
      updateExamTimerDisplay();
      if (tickCount % 5 === 0) saveActiveExamDraft();
      if (activeExam.remainingSeconds === 0) {
        showToast('Hết giờ! Hệ thống tự động nộp bài.', 'info');
        submitMockExam();
      }
    }, 1000);
  }

  function resumeActiveExamDraft() {
    const draft = loadActiveExamDraft();
    if (!draft) {
      showToast('Không còn bài nháp khả dụng.', 'info');
      clearActiveExamDraft();
      return;
    }
    if (activeExam?.timerId) clearInterval(activeExam.timerId);
    activeExam = {
      level: Number(draft.level) || state.activeLevel || 1,
      title: draft.title || `Đề HSK ${draft.level || 1}`,
      skill: draft.skill || 'all',
      durationMode: draft.durationMode || 'official',
      untimed: Boolean(draft.untimed),
      questions: draft.questions,
      answers: draft.answers && typeof draft.answers === 'object' ? draft.answers : {},
      remainingSeconds: Math.max(0, Number(draft.remainingSeconds) || 0),
      elapsedSeconds: Math.max(0, Number(draft.elapsedSeconds) || 0),
      timerId: null,
    };
    renderExamQuestions();
    updateExamHeader();
    showMockView('active');
    startMockExamTimer();
    showToast('Đã khôi phục bài thi đang làm dở!', 'success');
  }

  function getImportedExamsForLevel(lvl) {
    const map = loadImportedExamsMap();
    const list = map[String(lvl)];
    return Array.isArray(list) ? list : [];
  }

  function getHsk30Blueprint(lvl) {
    const data = getLevelData(lvl);
    return (
      data?.hsk30ExamSpec ||
      globalThis.HSKK_DATA?.HSK30_EXAM_BLUEPRINT?.[Number(lvl)] || {
        level: Number(lvl) || 1,
        band: `HSK ${lvl}`,
        examMinutes: Number(data?.examMinutes) || 40,
        officialQuestions: 40,
        skills: ['Nghe hiểu', 'Đọc hiểu', 'Viết'],
        scoreMax: Number(lvl) === 1 ? 200 : 300,
        passScore: Number(lvl) === 1 ? 120 : 180,
        hskkPair: null,
        highlightNote: '',
      }
    );
  }

  function renderMockLobbyMeta() {
    const lvl = Number(state.activeLevel) || 1;
    const data = getLevelData(lvl);
    const spec = getHsk30Blueprint(lvl);

    const lvlBar = $('mock-level-bar');
    if (lvlBar) {
      lvlBar.querySelectorAll('[data-mock-level]').forEach((btn) => {
        btn.classList.toggle('active', Number(btn.dataset.mockLevel) === lvl);
      });
    }

    const specBox = $('mock-hsk30-spec');
    if (specBox) {
      const hskkLabels = {
        so: 'HSKK Sơ cấp',
        trung: 'HSKK Trung cấp',
        cao: 'HSKK Cao cấp',
      };
      const pairBtn = spec.hskkPair
        ? `<button type="button" class="btn btn-jade-soft btn-xs" data-jump-hskk="${spec.hskkPair}">Mở phòng ${hskkLabels[spec.hskkPair]} →</button>`
        : '<span class="pill-badge">Không bắt buộc HSKK riêng</span>';
      specBox.innerHTML = `
        <div class="mock-spec-top">
          <div>
            <strong>${escapeHtml(spec.band)}</strong>
            <span class="pill-badge">Chuẩn ${spec.officialQuestions} câu · ${spec.examMinutes} phút</span>
            <span class="pill-badge">Đạt ${spec.passScore}/${spec.scoreMax} điểm</span>
          </div>
          ${pairBtn}
        </div>
        <div class="mock-spec-skills">
          ${(spec.skills || []).map((sk) => `<span class="lesson-chip is-done">${escapeHtml(sk)}</span>`).join('')}
        </div>
        ${spec.highlightNote ? `<p class="muted-meta" style="margin:0.45rem 0 0;">${escapeHtml(spec.highlightNote)}</p>` : ''}
      `;
    }

    renderExamDraftBanner();
    const examSel = $('mock-exam-select');
    if (examSel) {
      const prevVal = examSel.value;
      const builtIns = Array.isArray(data.mockExams) ? data.mockExams : [];
      const imported = getImportedExamsForLevel(lvl);
      const qCount = Number(spec.officialQuestions) || 40;
      const opts = [
        `<option value="full:0">Đề Full chuẩn HSK ${lvl} (3.0) – Đề 1 (${qCount} câu · ${spec.examMinutes}p)</option>`,
        `<option value="full:1">Đề Full chuẩn HSK ${lvl} (3.0) – Đề 2 (${qCount} câu · ${spec.examMinutes}p)</option>`,
        `<option value="full:2">Đề Full chuẩn HSK ${lvl} (3.0) – Đề 3 (${qCount} câu · ${spec.examMinutes}p)</option>`,
        ...builtIns.map(
          (ex, idx) =>
            `<option value="builtin:${idx}">[Luyện nhanh] ${escapeHtml(ex.title || `Đề rút gọn ${idx + 1}`)} (${(ex.questions || []).length} câu)</option>`
        ),
        ...imported.map(
          (ex) =>
            `<option value="imported:${escapeHtml(ex.id)}">[Đã nhập] ${escapeHtml(ex.title)} (${(ex.questions || []).length} câu)</option>`
        ),
      ];
      examSel.innerHTML = opts.join('');
      if (
        prevVal &&
        prevVal !== 'all' &&
        Array.from(examSel.options).some((o) => o.value === prevVal)
      ) {
        examSel.value = prevVal;
      } else {
        examSel.value = 'full:0';
      }
    }

    const skillSel = $('mock-skill-select');
    if (skillSel) {
      const prevSkill = skillSel.value;
      if (lvl === 1) {
        skillSel.innerHTML = `
          <option value="all">Tổng hợp chuẩn HSK 1 (20 Nghe + 20 Đọc)</option>
          <option value="listening">Nghe hiểu (听力 · 20 câu)</option>
          <option value="reading">Đọc hiểu (阅读 · 20 câu)</option>
        `;
        skillSel.value = ['all', 'listening', 'reading'].includes(prevSkill) ? prevSkill : 'all';
      } else {
        skillSel.innerHTML = `
          <option value="all">Tổng hợp chuẩn HSK ${lvl} (Nghe + Đọc + Viết)</option>
          <option value="listening">Nghe hiểu (听力)</option>
          <option value="reading">Đọc hiểu (阅读)</option>
          <option value="writing">Viết &amp; Sắp xếp câu (书写)</option>
        `;
        skillSel.value = ['all', 'listening', 'reading', 'writing'].includes(prevSkill) ? prevSkill : 'all';
      }
    }

    const impListEl = $('mock-imported-list');
    if (impListEl) {
      const imported = getImportedExamsForLevel(lvl);
      if (!imported.length) {
        impListEl.innerHTML = '';
      } else {
        impListEl.innerHTML = `
          <div class="muted-meta" style="margin-bottom:0.35rem;"><strong>Đề đã nhập cho HSK ${lvl}:</strong></div>
          ${imported
            .map(
              (ex) => `
            <div class="mock-imported-item">
              <span><strong>${escapeHtml(ex.title)}</strong> (${(ex.questions || []).length} câu · ${escapeHtml(ex.source || 'JSON')})</span>
              <div class="toolbar-group">
                <button type="button" class="btn btn-outline btn-xs" data-pick-imported="${escapeHtml(ex.id)}">Chọn thi</button>
                <button type="button" class="btn btn-ghost btn-xs" data-del-imported="${escapeHtml(ex.id)}">Xóa</button>
              </div>
            </div>`
            )
            .join('')}
        `;
      }
    }
  }

  function handleImportMockObject(rawInput) {
    const Hskk = globalThis.HSKK_DATA;
    const statusEl = $('mock-import-status');
    if (!Hskk || typeof Hskk.validateImportedMockExam !== 'function') return;
    const res = Hskk.validateImportedMockExam(rawInput, state.activeLevel);
    if (!res.ok) {
      if (statusEl) statusEl.textContent = res.error;
      showToast(res.error, 'error');
      return;
    }
    const exam = res.exam;
    const targetLvl = Number(exam.level) || state.activeLevel;
    const map = loadImportedExamsMap();
    const key = String(targetLvl);
    const list = Array.isArray(map[key]) ? map[key] : [];
    map[key] = [exam, ...list.filter((e) => e.id !== exam.id)].slice(0, 12);
    saveImportedExamsMap(map);

    if ($('mock-import-json')) $('mock-import-json').value = '';
    if ($('mock-import-url')) $('mock-import-url').value = '';
    if (statusEl) {
      statusEl.textContent = `Đã nhập "${exam.title}" (${exam.questions.length} câu) vào HSK ${targetLvl}.`;
    }
    showToast(`Đã thêm đề "${exam.title}" vào HSK ${targetLvl}!`, 'success');

    if (targetLvl !== Number(state.activeLevel) && bindLevelSwitcherRef) {
      Promise.resolve(bindLevelSwitcherRef(targetLvl)).then(() => {
        renderMockLobbyMeta();
        if ($('mock-exam-select')) $('mock-exam-select').value = `imported:${exam.id}`;
      });
    } else {
      renderMockLobbyMeta();
      if ($('mock-exam-select')) $('mock-exam-select').value = `imported:${exam.id}`;
    }
  }

  async function fetchMockExamFromUrl() {
    const url = ($('mock-import-url')?.value || '').trim();
    const statusEl = $('mock-import-status');
    if (!/^https?:\/\/\S+/i.test(url)) {
      showToast('Hãy nhập đường dẫn http:// hoặc https:// tới file JSON đề thi.', 'warning');
      return;
    }
    const btn = $('btn-mock-fetch-url');
    setButtonLoading(btn, true, 'Đang tải...');
    if (statusEl) statusEl.textContent = 'Đang tải dữ liệu đề thi từ URL...';
    try {
      const resp = await fetch(url);
      if (!resp.ok) throw new Error(`Máy chủ trả về HTTP ${resp.status}`);
      const text = await resp.text();
      handleImportMockObject(text);
    } catch (err) {
      const msg = `Không thể tải trực tiếp từ URL (${err.message}). Nếu trang web chặn CORS, hãy mở link đó copy JSON rồi dán vào khung bên dưới.`;
      if (statusEl) statusEl.textContent = msg;
      showToast('Không tải trực tiếp được từ URL — hãy thử tải file .json hoặc dán JSON bên dưới.', 'warning');
    } finally {
      setButtonLoading(btn, false);
    }
  }

  function showMockView(viewName) {
    const views = {
      lobby: $('mock-lobby'),
      active: $('mock-active'),
      results: $('mock-results'),
      mistakes: $('mock-mistakes'),
    };
    Object.entries(views).forEach(([k, el]) => {
      if (!el) return;
      el.classList.toggle('hidden', k !== viewName);
    });
    if (viewName === 'lobby') {
      renderMockLobbyMeta();
      renderMockScoreHistory();
    }
  }

  function startMockExam() {
    const data = getLevelData(state.activeLevel);
    const skill = $('mock-skill-select')?.value || 'all';
    const examPick = $('mock-exam-select')?.value || 'full:0';
    const durationMode = $('mock-duration-select')?.value || 'official';
    const spec = getHsk30Blueprint(state.activeLevel);

    let basePool = data.mockQuestions || [];
    let examMins = Number(spec.examMinutes || data.examMinutes) || 40;
    let examTitle = `Đề Full chuẩn HSK ${state.activeLevel}`;

    if (examPick === 'all' || examPick.startsWith('full:')) {
      const variantIdx = examPick.startsWith('full:') ? Number(examPick.slice(5)) || 0 : 0;
      if (globalThis.HSKCurriculum && typeof globalThis.HSKCurriculum.buildOfficialHsk30Exam === 'function') {
        const fullExam = globalThis.HSKCurriculum.buildOfficialHsk30Exam(state.activeLevel, data, variantIdx);
        basePool = Array.isArray(fullExam.questions) ? fullExam.questions : basePool;
        examMins = Number(fullExam.examMinutes) || examMins;
        examTitle = fullExam.title || examTitle;
      }
    } else if (examPick.startsWith('builtin:') && Array.isArray(data.mockExams)) {
      const idx = Number(examPick.slice(8));
      const pickedExam = data.mockExams[idx];
      if (pickedExam) {
        basePool = Array.isArray(pickedExam.questions) ? pickedExam.questions : basePool;
        examMins = Number(pickedExam.examMinutes) || examMins;
        examTitle = pickedExam.title || examTitle;
      }
    } else if (examPick.startsWith('imported:')) {
      const impId = examPick.slice(9);
      const imported = getImportedExamsForLevel(state.activeLevel).find((e) => e.id === impId);
      if (imported) {
        basePool = Array.isArray(imported.questions) ? imported.questions : basePool;
        examMins = Number(imported.examMinutes) || examMins;
        examTitle = imported.title || examTitle;
      }
    } else if (examPick !== 'all' && Array.isArray(data.mockExams) && data.mockExams[Number(examPick)]) {
      const pickedExam = data.mockExams[Number(examPick)];
      basePool = Array.isArray(pickedExam.questions) ? pickedExam.questions : basePool;
      examMins = Number(pickedExam.examMinutes) || examMins;
      examTitle = pickedExam.title || examTitle;
    }

    let questions = basePool.filter((q) => (skill === 'all' ? true : q.skill === skill));
    if (!questions.length) {
      showToast('Không có câu hỏi cho kỹ năng đã chọn ở bộ đề này.', 'error');
      return;
    }

    // Sắp xếp chuẩn thứ tự phần thi HSK 3.0: listening -> reading -> writing, đồng thời xáo trộn mọi word_order chưa trộn
    const skillRank = { listening: 1, reading: 2, writing: 3 };
    questions = [...questions]
      .sort((a, b) => (skillRank[a.skill] || 9) - (skillRank[b.skill] || 9))
      .map((q) => {
        if (q.subType === 'word_order' && Array.isArray(q.words) && q.words.length >= 2) {
          const cleanAns = String(q.correctAnswer || '').replace(/[。！？.!?，,\s]+/g, '');
          if (q.words.join('').replace(/[。！？.!?，,\s]+/g, '') === cleanAns) {
            const shuffled = [...q.words.slice(1), q.words[0]];
            return { ...q, words: shuffled };
          }
        }
        return q;
      });

    const answers = {};
    questions.forEach((q) => {
      if (q.subType === 'word_order') answers[q.id] = [];
      else if (q.subType === 'keyword_essay') answers[q.id] = '';
      else answers[q.id] = null;
    });

    const isUntimed = durationMode === 'untimed';
    const totalSec = isUntimed ? 0 : durationMode === 'quick' ? 15 * 60 : examMins * 60;
    if (activeExam?.timerId) clearInterval(activeExam.timerId);

    activeExam = {
      level: state.activeLevel,
      title: examTitle,
      skill,
      durationMode,
      untimed: isUntimed,
      questions,
      answers,
      remainingSeconds: totalSec,
      elapsedSeconds: 0,
      timerId: null,
    };

    renderExamQuestions();
    updateExamHeader();
    showMockView('active');
    saveActiveExamDraft();
    startMockExamTimer();
  }

  function updateExamTimerDisplay() {
    const timerEl = $('exam-timer');
    if (!timerEl || !activeExam) return;
    if (activeExam.untimed) {
      const e = activeExam.elapsedSeconds || 0;
      timerEl.textContent = `♾️ Không giới hạn · đã làm ${String(Math.floor(e / 60)).padStart(2, '0')}:${String(e % 60).padStart(2, '0')}`;
      timerEl.classList.remove('timer-warning');
      return;
    }
    const sec = activeExam.remainingSeconds;
    const mins = Math.floor(sec / 60);
    const rem = sec % 60;
    timerEl.textContent = `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
    timerEl.classList.toggle('timer-warning', sec <= 120);
  }

  function renderMockScoreHistory() {
    const el = $('mock-score-history');
    if (!el) return;
    const rows = [];
    Object.entries(state.mockScores || {}).forEach(([lvl, arr]) => {
      if (String(lvl).startsWith('hskk-')) return;
      (Array.isArray(arr) ? arr : []).forEach((s) => rows.push({ lvl, ...s }));
    });
    rows.sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
    if (!rows.length) {
      el.innerHTML = '<div class="muted-meta">Chưa có lịch sử thi thử. Hãy làm bài đầu tiên!</div>';
      return;
    }
    const recent = rows.slice(0, 8);
    const maxPct = 100;
    el.innerHTML = `
      <div class="score-history-bars">
        ${recent
          .slice()
          .reverse()
          .map((r) => {
            const pct = r.total ? Math.round((Number(r.score) / Number(r.total)) * 100) : 0;
            return `<div class="sh-col" title="HSK ${escapeHtml(r.lvl)} · ${escapeHtml(r.skill || 'all')} · ${r.score}/${r.total}">
              <div class="sh-bar" style="height:${Math.max(6, (pct / maxPct) * 100)}%"></div>
              <span class="sh-val">${pct}%</span>
              <span class="sh-lbl">HSK${escapeHtml(r.lvl)}</span>
            </div>`;
          })
          .join('')}
      </div>
      <div class="muted-meta">So sánh ${recent.length} lần thi gần nhất${
        recent.length > 1
          ? ` · Lần mới nhất ${
              Math.round((recent[0].score / Math.max(1, recent[0].total)) * 100) -
                Math.round((recent[1].score / Math.max(1, recent[1].total)) * 100) >= 0
                ? '↑ tăng/giữ'
                : '↓ giảm'
            } so với lần trước`
          : ''
      }.</div>`;
  }

  function isExamQuestionAnswered(q, ans) {
    if (q.subType === 'word_order') return Array.isArray(ans) && ans.length > 0;
    if (q.subType === 'keyword_essay') return typeof ans === 'string' && ans.trim().length > 0;
    return ans !== null && ans !== undefined;
  }

  function updateExamHeader() {
    updateExamTimerDisplay();
    const progEl = $('exam-progress-text');
    if (!progEl || !activeExam) return;
    const total = activeExam.questions.length;
    const answered = activeExam.questions.filter((q) =>
      isExamQuestionAnswered(q, activeExam.answers[q.id])
    ).length;
    progEl.textContent = `${activeExam.title ? `${activeExam.title} · ` : ''}Đã làm ${answered} / ${total} câu`;

    const navEl = $('exam-question-nav');
    if (navEl) {
      navEl.innerHTML = activeExam.questions
        .map((q, idx) => {
          const ok = isExamQuestionAnswered(q, activeExam.answers[q.id]);
          return `<button type="button" class="exam-nav-btn ${ok ? 'is-answered' : ''}" data-jump-qid="${escapeHtml(q.id)}" title="Đi tới câu ${idx + 1}">${idx + 1}</button>`;
        })
        .join('');
    }
  }

  function skillBadgeLabel(skill, subType) {
    if (skill === 'listening') return 'Nghe hiểu';
    if (skill === 'reading') {
      if (subType === 'fill_blank') return 'Đọc — Điền từ';
      if (subType === 'sentence_order') return 'Đọc — Sắp xếp câu';
      return 'Đọc — Đọc hiểu đoạn văn';
    }
    if (subType === 'word_order') return 'Viết — Sắp xếp từ thành câu';
    return 'Viết — Viết đoạn văn theo từ khóa';
  }

  function renderExamQuestions() {
    const container = $('exam-questions-container');
    if (!container || !activeExam) return;

    const sectionTitles = {
      listening: 'Phần 1 · 听力 Nghe hiểu',
      reading: 'Phần 2 · 阅读 Đọc hiểu',
      writing: 'Phần 3 · 书写 Viết & Cấu trúc câu',
    };
    let lastSkill = '';

    container.innerHTML = activeExam.questions
      .map((q, idx) => {
        const num = idx + 1;
        const badge = skillBadgeLabel(q.skill, q.subType);
        let sectionBanner = '';
        if (q.skill !== lastSkill) {
          lastSkill = q.skill;
          sectionBanner = `<div class="mock-section-divider">${escapeHtml(sectionTitles[q.skill] || q.skill)}</div>`;
        }

        if (q.skill === 'listening') {
          const optsHtml = (q.options || [])
            .map(
              (opt, oIdx) => `
              <button type="button" class="option-pill ${activeExam.answers[q.id] === oIdx ? 'selected' : ''}" data-qid="${escapeHtml(q.id)}" data-opt-idx="${oIdx}">
                <span class="opt-letter">${String.fromCharCode(65 + oIdx)}.</span>
                <span class="opt-text">${escapeHtml(opt)}</span>
              </button>`
            )
            .join('');
          return `${sectionBanner}
            <div class="exam-question-card" data-qid="${escapeHtml(q.id)}">
              <div class="question-meta-row">
                <span class="pill-badge">Câu ${num}</span>
                <span class="pill-badge">${escapeHtml(q.partLabel || badge)}</span>
                <button type="button" class="btn btn-ghost btn-xs btn-report-flag" data-report-item="mock:${escapeHtml(q.id)}:${state.activeLevel}" data-report-title="Câu ${num} (${badge})"></button>
              </div>
              <div class="exam-audio-bar">
                <button type="button" class="btn btn-primary btn-sm" data-speak="${escapeHtml(q.audioText || '')}" data-rate="1">Nghe (1.0x)</button>
                <button type="button" class="btn btn-outline btn-sm" data-speak="${escapeHtml(q.audioText || '')}" data-rate="0.75">Nghe chậm (0.75x)</button>
              </div>
              ${
                q.subType === 'true_false' && q.statement
                  ? `<div class="exam-tf-statement"><strong>Nhận định đối chiếu:</strong> ${escapeHtml(q.statement)}</div>`
                  : ''
              }
              <p class="question-prompt">${escapeHtml(q.prompt)}</p>
              <div class="options-list">${optsHtml}</div>
            </div>
          `;
        }

        if (q.subType === 'word_order') {
          const selectedIndices = Array.isArray(activeExam.answers[q.id])
            ? activeExam.answers[q.id]
            : [];
          const usedSet = new Set(selectedIndices);
          const trayHtml = selectedIndices.length
            ? selectedIndices
                .map(
                  (wIdx, pos) =>
                    `<button type="button" class="word-chip in-tray" data-qid="${escapeHtml(q.id)}" data-tray-pos="${pos}">${escapeHtml((q.words || [])[wIdx] || '')}</button>`
                )
                .join('')
            : `<span class="muted-meta">Nhấn vào các thẻ từ bên dưới để ghép thành câu hoàn chỉnh...</span>`;

          const bankHtml = (q.words || [])
            .map((w, wIdx) => {
              const isUsed = usedSet.has(wIdx);
              return `<button type="button" class="word-chip in-bank ${isUsed ? 'is-used' : ''}" data-qid="${escapeHtml(q.id)}" data-word-idx="${wIdx}" ${isUsed ? 'disabled' : ''}>${escapeHtml(w)}</button>`;
            })
            .join('');

          return `${sectionBanner}
            <div class="exam-question-card" data-qid="${escapeHtml(q.id)}">
              <div class="question-meta-row">
                <span class="pill-badge">Câu ${num}</span>
                <span class="pill-badge">${badge}</span>
                <button type="button" class="btn btn-ghost btn-xs btn-report-flag" data-report-item="mock:${escapeHtml(q.id)}:${state.activeLevel}" data-report-title="Câu ${num} (${badge})"></button>
              </div>
              <p class="question-prompt">${escapeHtml(q.prompt)}</p>
              <div class="word-order-zone">
                <div class="word-tray" id="tray-${escapeHtml(q.id)}">${trayHtml}</div>
                <div class="word-bank" id="bank-${escapeHtml(q.id)}">${bankHtml}</div>
                <div class="word-order-actions">
                  <button type="button" class="btn btn-outline btn-xs" data-reset-qid="${escapeHtml(q.id)}">↺ Đặt lại câu</button>
                </div>
              </div>
            </div>
          `;
        }

        if (q.subType === 'keyword_essay') {
          const userText = String(activeExam.answers[q.id] || '');
          const kwBadges = (q.keywords || [])
            .map((kw) => {
              const hit = userText.includes(kw);
              return `<span class="keyword-badge ${hit ? 'matched' : ''}">${hit ? '✓ ' : ''}${escapeHtml(kw)}</span>`;
            })
            .join('');
          return `${sectionBanner}
            <div class="exam-question-card" data-qid="${escapeHtml(q.id)}">
              <div class="question-meta-row">
                <span class="pill-badge">Câu ${num}</span>
                <span class="pill-badge">${badge}</span>
                <button type="button" class="btn btn-ghost btn-xs btn-report-flag" data-report-item="mock:${escapeHtml(q.id)}:${state.activeLevel}" data-report-title="Câu ${num} (${badge})"></button>
              </div>
              <p class="question-prompt">${escapeHtml(q.prompt)}</p>
              <div class="keyword-list" id="kw-row-${escapeHtml(q.id)}">${kwBadges}</div>
              <textarea class="exam-essay-textarea" rows="4" data-essay-qid="${escapeHtml(q.id)}" placeholder="Nhập câu hoặc đoạn văn tiếng Trung có chứa các từ khóa trên...">${escapeHtml(userText)}</textarea>
            </div>
          `;
        }

        // Reading MCQ & Writing MCQ (cloze / sentence selection)
        const displayPassage = q.passage || (q.skill === 'writing' ? q.hanzi : '') || '';
        const optsHtml = (q.options || [])
          .map(
            (opt, oIdx) => `
            <button type="button" class="option-pill ${activeExam.answers[q.id] === oIdx ? 'selected' : ''}" data-qid="${escapeHtml(q.id)}" data-opt-idx="${oIdx}">
              <span class="opt-letter">${String.fromCharCode(65 + oIdx)}.</span>
              <span class="opt-text">${escapeHtml(opt)}</span>
            </button>`
          )
          .join('');
        return `${sectionBanner}
          <div class="exam-question-card" data-qid="${escapeHtml(q.id)}">
            <div class="question-meta-row">
              <span class="pill-badge">Câu ${num}</span>
              <span class="pill-badge">${badge}</span>
              <button type="button" class="btn btn-ghost btn-xs btn-report-flag" data-report-item="mock:${escapeHtml(q.id)}:${state.activeLevel}" data-report-title="Câu ${num} (${badge})"></button>
            </div>
            ${displayPassage ? `<div class="question-passage" lang="zh-Hans">${escapeHtml(displayPassage)}</div>` : ''}
            <p class="question-prompt">${escapeHtml(q.prompt)}</p>
            ${q.promptPinyin ? `<p class="exam-q-pinyin pinyin-toggleable">${renderTonePinyinHtml(q.promptPinyin)}</p>` : ''}
            <div class="options-list">${optsHtml}</div>
          </div>
        `;
      })
      .join('');
  }

  function refreshWordOrderCard(qId) {
    const q = activeExam?.questions.find((item) => item.id === qId);
    if (!q) return;
    const tray = $(`tray-${qId}`);
    const bank = $(`bank-${qId}`);
    const selectedIndices = Array.isArray(activeExam.answers[qId]) ? activeExam.answers[qId] : [];
    const usedSet = new Set(selectedIndices);

    if (tray) {
      tray.innerHTML = selectedIndices.length
        ? selectedIndices
            .map(
              (wIdx, pos) =>
                `<button type="button" class="word-chip in-tray" data-qid="${escapeHtml(q.id)}" data-tray-pos="${pos}">${escapeHtml((q.words || [])[wIdx] || '')}</button>`
            )
            .join('')
        : `<span class="tray-placeholder">Nhấn vào các thẻ từ bên dưới để ghép thành câu hoàn chỉnh...</span>`;
    }
    if (bank) {
      bank.innerHTML = (q.words || [])
        .map((w, wIdx) => {
          const isUsed = usedSet.has(wIdx);
          return `<button type="button" class="word-chip in-bank ${isUsed ? 'is-used' : ''}" data-qid="${escapeHtml(q.id)}" data-word-idx="${wIdx}" ${isUsed ? 'disabled' : ''}>${escapeHtml(w)}</button>`;
        })
        .join('');
    }
  }

  function normalizeChineseSentence(str) {
    return String(str || '').replace(/[\s]+/g, '').trim();
  }

  function evaluateExamQuestion(q, rawAnswer) {
    if (q.subType === 'word_order') {
      const indices = Array.isArray(rawAnswer) ? rawAnswer : [];
      const assembled = indices.map((i) => (q.words || [])[i] || '').join('');
      const normUser = normalizeChineseSentence(assembled);
      const normTarget = normalizeChineseSentence(q.correctAnswer);
      const stripPunct = (s) => s.replace(/[。！？.!?]+$/g, '');
      const isCorrect =
        normUser.length > 0 &&
        (normUser === normTarget || stripPunct(normUser) === stripPunct(normTarget));
      return {
        isCorrect,
        userDisplay: assembled || '(Chưa sắp xếp)',
        correctDisplay: q.correctAnswer || '',
      };
    }

    if (q.subType === 'keyword_essay') {
      const text = String(rawAnswer || '').trim();
      const keywords = Array.isArray(q.keywords) ? q.keywords : [];
      const matched = keywords.filter((kw) => text.includes(kw));
      const missing = keywords.filter((kw) => !text.includes(kw));
      const isCorrect =
        text.length >= 4 &&
        (keywords.length === 0 || matched.length === keywords.length);
      return {
        isCorrect,
        userDisplay: text || '(Chưa viết bài)',
        correctDisplay: q.sampleAnswer || '',
        matchedKeywords: matched,
        missingKeywords: missing,
      };
    }

    // MCQ (listening / reading)
    const opts = Array.isArray(q.options) ? q.options : [];
    const ansIdx = Number(q.answerIndex);
    const picked = rawAnswer !== null && rawAnswer !== undefined ? Number(rawAnswer) : -1;
    const isCorrect = picked === ansIdx;
    return {
      isCorrect,
      userDisplay: picked >= 0 && opts[picked] ? `${String.fromCharCode(65 + picked)}. ${opts[picked]}` : '(Chưa chọn)',
      correctDisplay: opts[ansIdx] ? `${String.fromCharCode(65 + ansIdx)}. ${opts[ansIdx]}` : '',
    };
  }

  function submitMockExam() {
    if (!activeExam) return;
    if (activeExam.timerId) clearInterval(activeExam.timerId);
    stopSpeaking();

    const exam = activeExam;
    activeExam = null;
    clearActiveExamDraft();

    let score = 0;
    const total = exam.questions.length;
    const reviewItems = [];
    const batchMistakes = [];

    exam.questions.forEach((q) => {
      const evalRes = evaluateExamQuestion(q, exam.answers[q.id]);
      if (evalRes.isCorrect) {
        score++;
      } else {
        const mistakeEntry = {
          id: q.id,
          level: exam.level,
          skill: q.skill,
          subType: q.subType,
          prompt: q.prompt,
          promptPinyin: q.promptPinyin || '',
          audioText: q.audioText || '',
          audioPinyin: q.audioPinyin || '',
          passage: q.passage || '',
          options: q.options || null,
          answerIndex: q.answerIndex,
          words: q.words || null,
          correctAnswer: q.correctAnswer || '',
          answerPinyin: q.answerPinyin || '',
          keywords: q.keywords || null,
          sampleAnswer: q.sampleAnswer || '',
          explanation: q.explanation || '',
          userAnswer: evalRes.userDisplay,
          wrongAt: new Date().toISOString(),
        };
        mistakeEntry.category = Core.classifyMistake(mistakeEntry);
        if (state.deletedMistakeIds && typeof state.deletedMistakeIds === 'object') {
          delete state.deletedMistakeIds[q.id];
        }
        const existingIdx = state.mistakes.findIndex((m) => m.id === q.id);
        if (existingIdx >= 0) {
          state.mistakes[existingIdx] = mistakeEntry;
        } else {
          state.mistakes.unshift(mistakeEntry);
        }
        batchMistakes.push({
          id: mistakeEntry.id,
          category: mistakeEntry.category,
          skill: mistakeEntry.skill,
          level: mistakeEntry.level,
          prompt: mistakeEntry.prompt,
          correctAnswer: evalRes.correctDisplay,
          userAnswer: evalRes.userDisplay,
        });
      }
      reviewItems.push({ q, evalRes });
    });

    if (batchMistakes.length > 0) {
      bgSyncUserApi('/user/mistakes', 'POST', { mistakes: batchMistakes });
    }

    const examScoreSummary = globalThis.HSKCurriculum?.computeHsk30ExamScore
      ? globalThis.HSKCurriculum.computeHsk30ExamScore(exam.level, reviewItems)
      : null;

    const lvlKey = String(exam.level);
    if (!Array.isArray(state.mockScores[lvlKey])) state.mockScores[lvlKey] = [];
    state.mockScores[lvlKey].push({
      date: new Date().toISOString(),
      score: examScoreSummary ? examScoreSummary.totalScore : score,
      total: examScoreSummary ? examScoreSummary.scoreMax : total,
      correctCount: score,
      questionTotal: total,
      skill: exam.skill,
    });

    const elapsedSec = exam.untimed
      ? Math.max(60, Number(exam.elapsedSeconds) || 300)
      : Math.max(60, exam.questions.length * 45 - (Number(exam.remainingSeconds) || 0));
    recordStudyMetric({ quizzes: 1, minutes: Math.max(1, Math.round(elapsedSec / 60)) });
    saveState();
    bgSyncUserApi('/user/sessions', 'POST', {
      skill: exam.skill || 'mock',
      level: exam.level,
      durationSec: elapsedSec,
      itemsCount: total,
      accuracy: total ? score / total : 0,
    });
    renderExamResults(exam.level, score, total, reviewItems);
    showMockView('results');
    try {
      renderDashboard();
      PlatformUI?.renderAll();
    } catch (_) {}
    showToast(
      `Đã nộp bài: ${examScoreSummary ? `${examScoreSummary.totalScore}/${examScoreSummary.scoreMax} điểm (${score}/${total} câu đúng)` : `${score}/${total} câu đúng`}!`,
      examScoreSummary?.passed ? 'success' : 'info'
    );
  }

  function cancelMockExam() {
    if (activeExam?.timerId) clearInterval(activeExam.timerId);
    activeExam = null;
    clearActiveExamDraft();
    stopSpeaking();
    showMockView('lobby');
  }

  function renderExamResults(level, score, total, reviewItems) {
    const pct = total ? Math.round((score / total) * 100) : 0;
    const hsk30 = globalThis.HSKCurriculum?.computeHsk30ExamScore
      ? globalThis.HSKCurriculum.computeHsk30ExamScore(level, reviewItems)
      : null;
    const scoreMax = hsk30 ? hsk30.scoreMax : Number(level) === 1 ? 200 : 300;
    const passScore = hsk30 ? hsk30.passScore : Math.round(scoreMax * 0.6);
    const scaledScore = hsk30 ? hsk30.totalScore : total ? Math.round((score / total) * scoreMax) : 0;
    const passed = scaledScore >= passScore;

    const skillBuckets = hsk30
      ? hsk30.skills
      : {
          listening: { name: 'Nghe (听力)', ok: 0, total: 0, score: 0 },
          reading: { name: 'Đọc (阅读)', ok: 0, total: 0, score: 0 },
          writing: { name: 'Viết (书写)', ok: 0, total: 0, score: 0 },
        };
    if (!hsk30) {
      reviewItems.forEach(({ q, evalRes }) => {
        const b = skillBuckets[q.skill];
        if (!b) return;
        b.total += 1;
        if (evalRes.isCorrect) b.ok += 1;
      });
    }
    const skillChips = Object.values(skillBuckets)
      .filter((b) => b.total > 0)
      .map((b) => `<span class="pill-badge">${b.name}: ${b.score}/100đ (${b.ok}/${b.total})</span>`)
      .join(' ');

    const summaryEl = $('result-summary');
    if (summaryEl) {
      summaryEl.innerHTML = `
        <div class="result-score-card">
          <div class="result-score-big">${scaledScore} / ${scoreMax} điểm <span>(${score}/${total} câu · ${pct}%)</span></div>
          <div class="result-score-meta">HSK ${level} (Chuẩn 3.0) • ${passed ? 'ĐẠT YÊU CẦU' : 'CHƯA ĐẠT'} (Ngưỡng ${passScore}/${scoreMax})</div>
          <div class="hskk-part-scores" style="margin-top:0.55rem;">${skillChips}</div>
          <p class="result-score-note">Các câu trả lời sai đã được tự động lưu vào <strong>Sổ lỗi sai</strong>.</p>
        </div>
      `;
    }

    const reviewEl = $('result-review-list');
    if (reviewEl) {
      window.__lastReviewItems = reviewItems;
      reviewEl.innerHTML = reviewItems
        .map(({ q, evalRes }, idx) => {
          const showAiBtn = q.skill === 'writing' || !evalRes.isCorrect;
          const kwCheckHtml =
            q.subType === 'keyword_essay'
              ? `<div class="review-kw-status">
                  Từ khóa đạt: ${(evalRes.matchedKeywords || []).map((k) => `<span class="kw-ok">✓ ${escapeHtml(k)}</span>`).join(' ') || 'Không có'}
                  ${(evalRes.missingKeywords || []).length ? ` | Thiếu: ${evalRes.missingKeywords.map((k) => `<span class="kw-miss">✗ ${escapeHtml(k)}</span>`).join(' ')}` : ''}
                </div>`
              : '';
          return `
            <article class="review-card ${evalRes.isCorrect ? 'is-correct' : 'is-wrong'}">
              <div class="review-head">
                <span>Câu ${idx + 1} • ${skillBadgeLabel(q.skill, q.subType)}</span>
                <span class="review-badge ${evalRes.isCorrect ? 'badge-ok' : 'badge-err'}">${evalRes.isCorrect ? 'Đúng' : 'Cần xem lại'}</span>
              </div>
              ${q.audioText ? `<div class="review-audio-text">Script: ${escapeHtml(q.audioText)} <span class="pinyin-toggleable">(${escapeHtml(q.audioPinyin || '')})</span> <button type="button" class="btn-icon" data-speak="${escapeHtml(q.audioText)}"></button></div>` : ''}
              ${q.passage ? `<div class="question-passage">${escapeHtml(q.passage)}</div>` : ''}
              <p class="review-prompt"><strong>Đề:</strong> ${escapeHtml(q.prompt)}</p>
              <div class="review-answers">
                <div><strong>Bài làm của bạn:</strong> ${escapeHtml(evalRes.userDisplay)}</div>
                <div><strong>Đáp án chuẩn / Mẫu:</strong> ${escapeHtml(evalRes.correctDisplay)}</div>
              </div>
              ${kwCheckHtml}
              ${q.explanation ? `<div class="review-explanation">${escapeHtml(q.explanation)}</div>` : ''}
              ${
                showAiBtn
                  ? `<div class="review-ai-actions">
                      <button type="button" class="btn btn-sm btn-jade-soft" data-review-ai-idx="${idx}">${window.HSKIcons?.svg('bot', { size: 14 }) || ''} AI Chấm &amp; Sửa lỗi diễn đạt</button>
                    </div>
                    <div class="ai-tutor-slot hidden" id="ai-review-slot-${idx}"></div>`
                  : ''
              }
            </article>
          `;
        })
        .join('');
    }
  }

  // --------------------------------------------------------------------------
  // Panel 4B: HSKK Speaking Exam Room (Sơ cấp / Trung cấp / Cao cấp)
  // --------------------------------------------------------------------------
  function renderHskkSceneSvg(sceneId) {
    const scenes = {
      library_study: `<svg viewBox="0 0 360 170" class="hskk-scene-svg" role="img" aria-label="Hai bạn học sinh đang đọc sách và thảo luận tại thư viện">
        <rect width="360" height="170" rx="10" fill="#eef6ff"/>
        <rect x="20" y="18" width="76" height="98" rx="4" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/>
        <line x1="28" y1="42" x2="88" y2="42" stroke="#64748b" stroke-width="2"/>
        <line x1="28" y1="70" x2="88" y2="70" stroke="#64748b" stroke-width="2"/>
        <rect x="34" y="25" width="10" height="15" fill="#dc2626"/><rect x="48" y="25" width="10" height="15" fill="#0d9488"/><rect x="62" y="25" width="12" height="15" fill="#f59e0b"/>
        <rect x="36" y="50" width="12" height="18" fill="#3b82f6"/><rect x="52" y="50" width="12" height="18" fill="#10b981"/>
        <rect x="115" y="106" width="215" height="14" rx="4" fill="#92400e"/>
        <rect x="132" y="120" width="10" height="36" fill="#78350f"/><rect x="304" y="120" width="10" height="36" fill="#78350f"/>
        <circle cx="170" cy="64" r="16" fill="#fed7aa"/><path d="M148 106 C148 84 192 84 192 106 Z" fill="#2563eb"/>
        <circle cx="275" cy="64" r="16" fill="#fed7aa"/><path d="M253 106 C253 84 297 84 297 106 Z" fill="#0d9488"/>
        <rect x="172" y="92" width="38" height="14" rx="2" fill="#ffffff" stroke="#475569" stroke-width="1.5"/>
        <rect x="234" y="90" width="34" height="16" rx="2" fill="#fef3c7" stroke="#475569" stroke-width="1.5"/>
        <text x="180" y="156" text-anchor="middle" font-size="12" fill="#334155" font-weight="600">图书馆 · Thư viện (看书 / 讨论)</text>
      </svg>`,
      family_birthday: `<svg viewBox="0 0 360 170" class="hskk-scene-svg" role="img" aria-label="Gia đình quây quần bên bánh sinh nhật">
        <rect width="360" height="170" rx="10" fill="#fff7ed"/>
        <rect x="90" y="106" width="180" height="14" rx="4" fill="#b45309"/>
        <rect x="154" y="80" width="52" height="26" rx="6" fill="#fbcfe8" stroke="#db2777" stroke-width="2"/>
        <line x1="170" y1="66" x2="170" y2="80" stroke="#ef4444" stroke-width="3"/><circle cx="170" cy="62" r="4" fill="#f59e0b"/>
        <line x1="190" y1="66" x2="190" y2="80" stroke="#3b82f6" stroke-width="3"/><circle cx="190" cy="62" r="4" fill="#f59e0b"/>
        <circle cx="96" cy="64" r="16" fill="#fed7aa"/><path d="M74 106 C74 84 118 84 118 106 Z" fill="#0f766e"/>
        <circle cx="264" cy="64" r="16" fill="#fed7aa"/><path d="M242 106 C242 84 286 84 286 106 Z" fill="#e11d48"/>
        <circle cx="180" cy="40" r="14" fill="#fed7aa"/><path d="M162 72 C162 56 198 56 198 72 Z" fill="#2563eb"/>
        <text x="180" y="152" text-anchor="middle" font-size="12" fill="#7c2d12" font-weight="600">生日聚会 · Tiệc sinh nhật gia đình</text>
      </svg>`,
      park_jogging: `<svg viewBox="0 0 360 170" class="hskk-scene-svg" role="img" aria-label="Hai người chạy bộ buổi sáng trong công viên">
        <rect width="360" height="170" rx="10" fill="#ecfdf5"/>
        <circle cx="308" cy="34" r="18" fill="#fbbf24"/>
        <path d="M0 124 Q180 105 360 124 L360 170 L0 170 Z" fill="#86efac"/>
        <rect x="44" y="56" width="12" height="60" fill="#78350f"/><circle cx="50" cy="46" r="26" fill="#16a34a"/>
        <rect x="220" y="64" width="10" height="52" fill="#78350f"/><circle cx="225" cy="52" r="22" fill="#22c55e"/>
        <circle cx="132" cy="70" r="13" fill="#fed7aa"/><line x1="132" y1="83" x2="124" y2="110" stroke="#2563eb" stroke-width="6" stroke-linecap="round"/>
        <line x1="124" y1="110" x2="112" y2="132" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/><line x1="124" y1="110" x2="142" y2="130" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/>
        <circle cx="176" cy="74" r="12" fill="#fed7aa"/><line x1="176" y1="86" x2="168" y2="112" stroke="#dc2626" stroke-width="6" stroke-linecap="round"/>
        <line x1="168" y1="112" x2="156" y2="132" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/><line x1="168" y1="112" x2="186" y2="130" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/>
        <text x="180" y="156" text-anchor="middle" font-size="12" fill="#065f46" font-weight="600">公园晨跑 · Chạy bộ buổi sáng</text>
      </svg>`,
      clothes_shop: `<svg viewBox="0 0 360 170" class="hskk-scene-svg" role="img" aria-label="Cửa hàng quần áo với khách hàng và nhân viên tư vấn">
        <rect width="360" height="170" rx="10" fill="#fdf4ff"/>
        <line x1="36" y1="38" x2="178" y2="38" stroke="#475569" stroke-width="4"/>
        <rect x="48" y="42" width="28" height="42" rx="4" fill="#ef4444"/>
        <rect x="88" y="42" width="28" height="42" rx="4" fill="#3b82f6"/>
        <rect x="128" y="42" width="28" height="42" rx="4" fill="#10b981"/>
        <circle cx="212" cy="64" r="15" fill="#fed7aa"/><path d="M192 126 L198 84 L226 84 L232 126 Z" fill="#9333ea"/>
        <circle cx="286" cy="64" r="15" fill="#fed7aa"/><path d="M266 126 L272 84 L300 84 L306 126 Z" fill="#0f766e"/>
        <text x="180" y="154" text-anchor="middle" font-size="12" fill="#581c87" font-weight="600">服装店 · Cửa hàng quần áo</text>
      </svg>`,
    };
    return scenes[sceneId] || '';
  }

  function pickSupportedAudioMimeType() {
    if (typeof MediaRecorder === 'undefined' || typeof MediaRecorder.isTypeSupported !== 'function') {
      return '';
    }
    const candidates = [
      'audio/mp4',
      'audio/aac',
      'audio/webm;codecs=opus',
      'audio/webm',
      'audio/ogg;codecs=opus',
    ];
    for (const mime of candidates) {
      try {
        if (MediaRecorder.isTypeSupported(mime)) return mime;
      } catch (_) {}
    }
    return '';
  }

  let hskkPendingStopResolve = null;

  function stopHskkRecording() {
    if (hskkSpeechRec) {
      try {
        hskkSpeechRec.onresult = null;
        hskkSpeechRec.onerror = null;
        hskkSpeechRec.onend = null;
        hskkSpeechRec.abort?.();
      } catch (_) {}
      hskkSpeechRec = null;
    }
    const activeRecorder = hskkMediaRecorder;
    hskkMediaRecorder = null;
    const stopPromise = new Promise((resolve) => {
      if (activeRecorder && activeRecorder.state && activeRecorder.state !== 'inactive') {
        let settled = false;
        const finish = () => {
          if (settled) return;
          settled = true;
          hskkPendingStopResolve = null;
          resolve();
        };
        hskkPendingStopResolve = finish;
        setTimeout(finish, 650);
        try {
          activeRecorder.stop();
        } catch (_) {
          finish();
        }
      } else {
        resolve();
      }
    });
    if (hskkMediaStream) {
      try {
        hskkMediaStream.getTracks().forEach((tr) => tr.stop());
      } catch (_) {}
      hskkMediaStream = null;
    }
    hskkRecordingQid = null;
    return stopPromise;
  }

  function cleanupHskkRecordings(examObj) {
    if (!examObj?.responses) return;
    Object.values(examObj.responses).forEach((r) => {
      if (r?.audioUrl) {
        try {
          URL.revokeObjectURL(r.audioUrl);
        } catch (_) {}
      }
    });
  }

  function switchMockExamMode(mode) {
    mockRoomMode = mode === 'hskk' ? 'hskk' : 'hsk';
    const isHskk = mockRoomMode === 'hskk';
    const btnHsk = $('btn-mock-mode-hsk');
    const btnHskk = $('btn-mock-mode-hskk');
    if (btnHsk) {
      btnHsk.classList.toggle('active', !isHskk);
      btnHsk.setAttribute('aria-selected', isHskk ? 'false' : 'true');
    }
    if (btnHskk) {
      btnHskk.classList.toggle('active', isHskk);
      btnHskk.setAttribute('aria-selected', isHskk ? 'true' : 'false');
    }
    $('hsk-mock-room')?.classList.toggle('hidden', isHskk);
    $('hskk-room')?.classList.toggle('hidden', !isHskk);
    if (isHskk) {
      renderHskkLobby();
    } else {
      stopHskkRecording();
      renderMockLobbyMeta();
    }
  }

  function showHskkView(viewName) {
    const views = {
      lobby: $('hskk-lobby'),
      active: $('hskk-active'),
      results: $('hskk-results'),
    };
    Object.entries(views).forEach(([k, el]) => {
      if (!el) return;
      el.classList.toggle('hidden', k !== viewName);
    });
    if (viewName === 'lobby') renderHskkLobby();
  }

  function renderHskkLobby() {
    const Hskk = globalThis.HSKK_DATA;
    if (!Hskk) return;
    const tier = Hskk.TIERS?.[activeHskkTier] || Hskk.TIERS.so;

    const bar = $('hskk-tier-bar');
    if (bar) {
      bar.querySelectorAll('[data-hskk-tier]').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.hskkTier === tier.id);
      });
    }

    const specEl = $('hskk-spec-box');
    if (specEl) {
      specEl.innerHTML = `
        <div class="mock-spec-top">
          <div>
            <strong>${escapeHtml(tier.title)}</strong>
            <span class="pill-badge">${escapeHtml(tier.targetHsk)}</span>
            <span class="pill-badge">${tier.durationMinutes} phút (chuẩn bị ${tier.prepMinutes} phút)</span>
            <span class="pill-badge">Đạt ${tier.passScore}/${tier.totalScore}đ</span>
          </div>
        </div>
        <p class="muted-meta" style="margin:0.4rem 0;">${escapeHtml(tier.description)}</p>
        <div class="mock-spec-skills">
          ${(tier.partsSummary || []).map((p) => `<span class="lesson-chip is-done">${escapeHtml(p)}</span>`).join('')}
        </div>
      `;
    }

    const sel = $('hskk-exam-select');
    if (sel) {
      const exams = tier.exams || [];
      sel.innerHTML = exams
        .map((ex, i) => `<option value="${i}">${escapeHtml(ex.title)}</option>`)
        .join('');
    }

    const histEl = $('hskk-score-history');
    if (histEl) {
      const rows = [];
      ['hskk-so', 'hskk-trung', 'hskk-cao'].forEach((k) => {
        const arr = state.mockScores?.[k];
        if (!Array.isArray(arr)) return;
        arr.forEach((s) => rows.push({ key: k, ...s }));
      });
      rows.sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
      if (!rows.length) {
        histEl.innerHTML = '<div class="muted-meta">Chưa có lịch sử thi HSKK. Hãy chọn cấp độ và bắt đầu bài thi nói đầu tiên!</div>';
      } else {
        const lblMap = { 'hskk-so': 'Sơ', 'hskk-trung': 'Trung', 'hskk-cao': 'Cao' };
        const recent = rows.slice(0, 8);
        histEl.innerHTML = `
          <div class="score-history-bars">
            ${recent
              .slice()
              .reverse()
              .map((r) => {
                const pct = Math.min(100, Math.round(Number(r.score) || 0));
                return `<div class="sh-col" title="${escapeHtml(r.key)} · ${pct}/100">
                  <div class="sh-bar" style="height:${Math.max(8, pct)}%"></div>
                  <span class="sh-val">${pct}đ</span>
                  <span class="sh-lbl">${lblMap[r.key] || r.key}</span>
                </div>`;
              })
              .join('')}
          </div>`;
      }
    }
  }

  function startHskkExam(examIdxOverride = null) {
    const Hskk = globalThis.HSKK_DATA;
    if (!Hskk) return;
    const tier = Hskk.TIERS?.[activeHskkTier] || Hskk.TIERS.so;
    const idx = examIdxOverride !== null ? Number(examIdxOverride) : Number($('hskk-exam-select')?.value) || 0;
    const exam = tier.exams?.[idx] || tier.exams?.[0];
    if (!exam) return;

    if (activeHskkExam?.timerId) clearInterval(activeHskkExam.timerId);
    stopHskkRecording();
    cleanupHskkRecordings(activeHskkExam);

    const timingMode = $('hskk-timing-select')?.value || 'official';
    const untimed = timingMode === 'untimed';
    const totalSec = untimed ? 0 : (Number(exam.durationMinutes || tier.durationMinutes) || 20) * 60;
    const responses = {};
    (exam.parts || []).forEach((part) => {
      (part.questions || []).forEach((q) => {
        responses[q.id] = { transcript: '', audioUrl: '' };
      });
    });

    activeHskkExam = {
      tier,
      examIdx: idx,
      exam,
      untimed,
      remainingSeconds: totalSec,
      elapsedSeconds: 0,
      responses,
      timerId: null,
    };

    renderHskkQuestions();
    updateHskkHeader();
    showHskkView('active');

    activeHskkExam.timerId = setInterval(() => {
      if (!activeHskkExam) return;
      if (activeHskkExam.untimed) {
        activeHskkExam.elapsedSeconds += 1;
        updateHskkTimerDisplay();
        return;
      }
      activeHskkExam.remainingSeconds = Math.max(0, activeHskkExam.remainingSeconds - 1);
      updateHskkTimerDisplay();
      if (activeHskkExam.remainingSeconds === 0) {
        showToast('Hết giờ HSKK! Hệ thống tự động nộp bài nói.', 'info');
        submitHskkExam();
      }
    }, 1000);
  }

  function updateHskkTimerDisplay() {
    const el = $('hskk-timer');
    if (!el || !activeHskkExam) return;
    if (activeHskkExam.untimed) {
      const e = activeHskkExam.elapsedSeconds || 0;
      el.textContent = `Tự do · ${String(Math.floor(e / 60)).padStart(2, '0')}:${String(e % 60).padStart(2, '0')}`;
      el.classList.remove('timer-warning');
      return;
    }
    const sec = activeHskkExam.remainingSeconds;
    el.textContent = `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;
    el.classList.toggle('timer-warning', sec <= 120);
  }

  function updateHskkHeader() {
    updateHskkTimerDisplay();
    const el = $('hskk-progress-text');
    if (!el || !activeHskkExam) return;
    const allIds = [];
    (activeHskkExam.exam.parts || []).forEach((p) => {
      (p.questions || []).forEach((q) => allIds.push(q.id));
    });
    const done = allIds.filter((id) => {
      const r = activeHskkExam.responses[id];
      return Boolean(r && (String(r.transcript || '').trim() || r.audioUrl));
    }).length;
    el.textContent = `Đã nói ${done} / ${allIds.length} câu`;
  }

  function renderHskkQuestions() {
    const container = $('hskk-questions-container');
    if (!container || !activeHskkExam) return;
    const { exam, responses } = activeHskkExam;

    container.innerHTML = (exam.parts || [])
      .map((part) => {
        const qsHtml = (part.questions || [])
          .map((q, qIdx) => {
            const resp = responses[q.id] || { transcript: '', audioUrl: '' };
            const isRec = hskkRecordingQid === q.id;
            const hasAudioPrompt = part.taskType === 'repeat' || part.taskType === 'listen_answer' || part.taskType === 'retell';
            const audioScript = q.audioText || q.targetHanzi || '';

            const promptBoxHtml = (() => {
              if (part.taskType === 'repeat') {
                return `
                  <div class="exam-audio-bar">
                    <button type="button" class="btn btn-primary btn-sm" data-hskk-speak="${escapeHtml(audioScript)}" data-rate="1">Nghe câu mẫu (1.0x)</button>
                    <button type="button" class="btn btn-outline btn-sm" data-hskk-speak="${escapeHtml(audioScript)}" data-rate="0.75">Nghe chậm (0.75x)</button>
                  </div>
                  <details class="hskk-script-toggle">
                    <summary>Xem chữ Hán &amp; Pinyin gợi ý</summary>
                    <p class="hanzi" lang="zh-Hans">${escapeHtml(q.targetHanzi || '')}</p>
                    <p class="muted-meta pinyin-toggleable">${escapeHtml(q.pinyin || '')} · ${escapeHtml(q.meaning || '')}</p>
                  </details>`;
              }
              if (part.taskType === 'listen_answer' || part.taskType === 'retell') {
                return `
                  <div class="exam-audio-bar">
                    <button type="button" class="btn btn-primary btn-sm" data-hskk-speak="${escapeHtml(audioScript)}" data-rate="1">${part.taskType === 'retell' ? 'Nghe đoạn văn mẫu' : 'Nghe câu hỏi (1.0x)'}</button>
                    <button type="button" class="btn btn-outline btn-sm" data-hskk-speak="${escapeHtml(audioScript)}" data-rate="0.8">Nghe chậm</button>
                  </div>
                  <details class="hskk-script-toggle">
                    <summary>Xem nội dung đề nghe (gợi ý luyện tập)</summary>
                    <p class="hanzi" lang="zh-Hans">${escapeHtml(audioScript)}</p>
                    <p class="muted-meta">${escapeHtml(q.meaning || '')}</p>
                  </details>`;
              }
              if (part.taskType === 'picture_talk') {
                return `
                  <div class="hskk-scene-box">
                    ${renderHskkSceneSvg(q.sceneId)}
                    <p class="muted-meta">${escapeHtml(q.sceneCaption || '')}</p>
                    ${Array.isArray(q.outline) ? `<ul class="hskk-outline-list">${q.outline.map((o) => `<li>${escapeHtml(o)}</li>`).join('')}</ul>` : ''}
                    ${Array.isArray(q.keywords) ? `<div class="keyword-list">${q.keywords.map((kw) => `<span class="keyword-badge">${escapeHtml(kw)}</span>`).join('')}</div>` : ''}
                  </div>`;
              }
              if (part.taskType === 'read_aloud') {
                return `
                  <div class="question-passage hanzi" lang="zh-Hans">${escapeHtml(q.targetHanzi || '')}</div>
                  ${q.pinyin ? `<p class="muted-meta pinyin-toggleable">${escapeHtml(q.pinyin)}</p>` : ''}
                  <div class="exam-audio-bar">
                    <button type="button" class="btn btn-outline btn-xs" data-hskk-speak="${escapeHtml(q.targetHanzi || '')}" data-rate="0.9">Nghe đọc mẫu tham khảo</button>
                  </div>`;
              }
              // open_question
              return `
                <div class="question-passage hanzi" lang="zh-Hans">${escapeHtml(q.promptHanzi || '')}</div>
                ${q.promptPinyin ? `<p class="muted-meta pinyin-toggleable">${escapeHtml(q.promptPinyin)}</p>` : ''}
                ${q.meaning ? `<p class="muted-meta meaning-toggleable">${escapeHtml(q.meaning)}</p>` : ''}
                ${Array.isArray(q.outline) ? `<ul class="hskk-outline-list">${q.outline.map((o) => `<li>${escapeHtml(o)}</li>`).join('')}</ul>` : ''}`;
            })();

            return `
              <div class="exam-question-card hskk-q-card" data-hskk-qid="${escapeHtml(q.id)}">
                <div class="question-meta-row">
                  <span class="pill-badge">Câu ${qIdx + 1}</span>
                  <span class="pill-badge">${hasAudioPrompt ? 'Nghe & Nói' : 'Đọc / Trả lời'}</span>
                </div>
                ${promptBoxHtml}
                <div class="hskk-record-bar">
                  <button type="button" class="btn ${isRec ? 'btn-primary is-recording' : 'btn-primary'} btn-sm" data-hskk-mic="${escapeHtml(q.id)}">
                    ${isRec ? 'Đang ghi âm... Bấm để dừng' : 'Ghi âm câu trả lời (zh-CN)'}
                  </button>
                  ${resp.audioUrl ? `<audio controls preload="metadata" src="${escapeHtml(resp.audioUrl)}" class="hskk-self-audio"></audio>` : ''}
                </div>
                <div class="form-field" style="margin-top:0.55rem;">
                  <label for="hskk-txt-${escapeHtml(q.id)}" class="muted-meta">Nội dung nhận diện / tự gõ câu trả lời tiếng Trung:</label>
                  <textarea
                    id="hskk-txt-${escapeHtml(q.id)}"
                    class="exam-essay-textarea"
                    rows="2"
                    data-hskk-text="${escapeHtml(q.id)}"
                    placeholder="Bấm Ghi âm để tự điền tiếng Trung hoặc gõ câu trả lời..."
                  >${escapeHtml(resp.transcript || '')}</textarea>
                </div>
              </div>
            `;
          })
          .join('');

        return `
          <div class="hskk-part-block">
            <div class="hskk-part-header">
              <h4>${escapeHtml(part.title)}</h4>
              <p class="muted-meta">${escapeHtml(part.instruction)}</p>
            </div>
            ${qsHtml}
          </div>
        `;
      })
      .join('');
  }

  async function startOrStopHskkMic(qId) {
    if (!activeHskkExam) return;
    if (hskkRecordingQid === qId) {
      await stopHskkRecording();
      renderHskkQuestions();
      return;
    }
    await stopHskkRecording();
    stopSpeaking();

    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    const canRec = Boolean(
      typeof navigator !== 'undefined' &&
        navigator.mediaDevices &&
        typeof navigator.mediaDevices.getUserMedia === 'function' &&
        typeof MediaRecorder !== 'undefined'
    );
    if (!SpeechRec && !canRec) {
      showToast('Trình duyệt không hỗ trợ Micro. Bạn có thể gõ câu trả lời tiếng Trung vào ô bên dưới để chấm điểm.', 'warning');
      return;
    }

    hskkRecordingQid = qId;
    renderHskkQuestions();

    if (canRec) {
      navigator.mediaDevices
        .getUserMedia({ audio: true })
        .then((stream) => {
          if (hskkRecordingQid !== qId || !activeHskkExam) {
            stream.getTracks().forEach((tr) => tr.stop());
            return;
          }
          hskkMediaStream = stream;
          hskkAudioChunks = [];
          const chosenMime = pickSupportedAudioMimeType();
          const recAudio = chosenMime
            ? new MediaRecorder(stream, { mimeType: chosenMime })
            : new MediaRecorder(stream);
          hskkMediaRecorder = recAudio;
          recAudio.ondataavailable = (ev) => {
            if (ev.data && ev.data.size > 0) hskkAudioChunks.push(ev.data);
          };
          recAudio.onstop = () => {
            if (hskkAudioChunks.length && activeHskkExam?.responses?.[qId]) {
              const prevUrl = activeHskkExam.responses[qId].audioUrl;
              if (prevUrl) {
                try {
                  URL.revokeObjectURL(prevUrl);
                } catch (_) {}
              }
              const blob = new Blob(hskkAudioChunks, {
                type: recAudio.mimeType || chosenMime || 'audio/mp4',
              });
              activeHskkExam.responses[qId].audioUrl = URL.createObjectURL(blob);
              renderHskkQuestions();
              updateHskkHeader();
            }
            hskkAudioChunks = [];
            if (typeof hskkPendingStopResolve === 'function') {
              hskkPendingStopResolve();
            }
          };
          recAudio.start();
        })
        .catch(() => {
          if (!SpeechRec && hskkRecordingQid === qId) {
            hskkRecordingQid = null;
            renderHskkQuestions();
            showToast('Không thể truy cập Micro. Hãy cấp quyền Micro cho trình duyệt hoặc nhập chữ bên dưới.', 'error');
          }
        });
    }

    if (SpeechRec) {
      try {
        const rec = new SpeechRec();
        rec.lang = 'zh-CN';
        rec.interimResults = true;
        rec.continuous = true;
        hskkSpeechRec = rec;
        let finalizedText = (activeHskkExam.responses[qId]?.transcript || '').trim();
        rec.onresult = (event) => {
          let finalChunk = '';
          let interimChunk = '';
          for (let i = event.resultIndex || 0; i < event.results.length; i += 1) {
            const resItem = event.results[i];
            const piece = resItem[0]?.transcript || '';
            if (resItem.isFinal) finalChunk += piece;
            else interimChunk += piece;
          }
          if (finalChunk) {
            finalizedText = `${finalizedText} ${finalChunk}`.trim();
          }
          const combined = `${finalizedText} ${interimChunk}`.trim();
          if (activeHskkExam?.responses?.[qId]) {
            activeHskkExam.responses[qId].transcript = combined;
            const ta = $(`hskk-txt-${qId}`);
            if (ta) ta.value = combined;
            updateHskkHeader();
          }
        };
        rec.onerror = (ev) => {
          if (ev?.error === 'not-allowed' || ev?.error === 'service-not-allowed') {
            stopHskkRecording();
            showToast('Micro chưa được cấp quyền. Hãy bật quyền Micro hoặc gõ câu trả lời trực tiếp.', 'error');
            renderHskkQuestions();
          }
        };
        rec.onend = () => {
          if (hskkRecordingQid === qId && !hskkMediaRecorder) {
            hskkSpeechRec = null;
            hskkRecordingQid = null;
            renderHskkQuestions();
          }
        };
        rec.start();
      } catch (_) {
        if (!canRec) {
          stopHskkRecording();
          renderHskkQuestions();
        }
      }
    }
  }

  async function submitHskkExam() {
    if (!activeHskkExam) return;
    if (activeHskkExam.timerId) clearInterval(activeHskkExam.timerId);
    stopSpeaking();
    await stopHskkRecording();

    const examSnap = activeHskkExam;
    if (!examSnap) return;
    activeHskkExam = null;

    const Hskk = globalThis.HSKK_DATA;
    const simFn = globalThis.HSKCurriculum?.evaluateSpeakingSimilarity;
    const evalOut = Hskk.evaluateHskkExam(examSnap.exam, examSnap.responses, simFn);

    const scoreKey = examSnap.tier.scoreKey || `hskk-${examSnap.tier.id}`;
    if (!Array.isArray(state.mockScores[scoreKey])) state.mockScores[scoreKey] = [];
    state.mockScores[scoreKey].push({
      date: new Date().toISOString(),
      score: evalOut.totalScore,
      total: 100,
      skill: examSnap.tier.id,
    });
    recordStudyMetric({ quizzes: 1, minutes: 5 });
    saveState();
    renderDashboard();
    PlatformUI?.renderAll();

    renderHskkResults(examSnap, evalOut);
    showHskkView('results');
    showToast(
      `Đã chấm bài ${examSnap.tier.title}: ${evalOut.totalScore}/100 điểm (${evalOut.passed ? 'ĐẠT' : 'Chưa đạt'})`,
      evalOut.passed ? 'success' : 'info'
    );
  }

  function cancelHskkExam() {
    if (activeHskkExam?.timerId) clearInterval(activeHskkExam.timerId);
    stopHskkRecording();
    cleanupHskkRecordings(activeHskkExam);
    activeHskkExam = null;
    stopSpeaking();
    showHskkView('lobby');
  }

  function renderHskkResults(examSnap, evalOut) {
    if (window.__lastHskkExamSnap && window.__lastHskkExamSnap !== examSnap) {
      cleanupHskkRecordings(window.__lastHskkExamSnap);
    }
    window.__lastHskkExamSnap = examSnap;
    window.__lastHskkEval = evalOut;

    const sumEl = $('hskk-result-summary');
    if (sumEl) {
      const partChips = (evalOut.partScores || [])
        .map((ps) => `<span class="pill-badge">${escapeHtml(ps.title)}: ${ps.score}/${ps.maxScore}đ</span>`)
        .join(' ');
      sumEl.innerHTML = `
        <div class="result-score-card">
          <div class="result-score-big">${evalOut.totalScore} / 100 điểm</div>
          <div class="result-score-meta">${escapeHtml(examSnap.tier.title)} • ${evalOut.passed ? 'ĐẠT CHUẨN (>= 60đ)' : 'CHƯA ĐẠT (Cần >= 60đ)'}</div>
          <div class="hskk-part-scores" style="margin-top:0.6rem;">${partChips}</div>
        </div>
      `;
    }

    const revEl = $('hskk-result-review');
    if (revEl) {
      revEl.innerHTML = (evalOut.itemReviews || [])
        .map((item, idx) => {
          const isOk = item.pct >= 60;
          const breakdownHtml =
            Array.isArray(item.charBreakdown) && item.charBreakdown.length
              ? `<div class="unit-speak-breakdown" style="margin-top:0.5rem;">
                  ${item.charBreakdown
                    .map(
                      (c) => `
                    <button type="button" class="unit-speak-char ${c.ok ? 'is-ok' : 'is-weak'}" data-hskk-speak="${escapeHtml(c.char)}" data-rate="0.75">
                      <span class="hanzi">${escapeHtml(c.char)}</span>
                      ${c.pinyin ? `<span class="unit-speak-char-py">${escapeHtml(c.pinyin)}</span>` : ''}
                    </button>`
                    )
                    .join('')}
                </div>`
              : '';
          return `
            <article class="review-card ${isOk ? 'is-correct' : 'is-wrong'}">
              <div class="review-head">
                <span>Câu ${idx + 1} · ${escapeHtml(item.partTitle)}</span>
                <span class="review-badge ${isOk ? 'badge-ok' : 'badge-err'}">${item.earned}/${item.maxPoints}đ (${item.pct}%)</span>
              </div>
              <p class="review-prompt"><strong>Đề bài:</strong> <span class="hanzi" lang="zh-Hans">${escapeHtml(item.promptText)}</span></p>
              ${item.audioUrl ? `<div style="margin:0.45rem 0;"><audio controls preload="metadata" src="${escapeHtml(item.audioUrl)}" class="hskk-self-audio"></audio></div>` : ''}
              <div class="review-answers">
                <div><strong>Bài nói của bạn:</strong> ${escapeHtml(item.userText || (item.hasRecording ? '(Đã ghi âm giọng nói)' : '(Chưa trả lời)'))}</div>
                <div><strong>Đáp án / Bài mẫu chuẩn:</strong> <span class="hanzi" lang="zh-Hans">${escapeHtml(item.sampleAnswer)}</span></div>
              </div>
              ${breakdownHtml}
              <div class="review-explanation">${escapeHtml(item.feedback)}</div>
              <div class="review-ai-actions" style="margin-top:0.5rem;">
                <button type="button" class="btn btn-xs btn-outline" data-hskk-speak="${escapeHtml(item.sampleAnswer)}" data-rate="0.9">Nghe bài mẫu</button>
                <button type="button" class="btn btn-xs btn-jade-soft" data-hskk-ai-idx="${idx}">AI chấm khẩu ngữ chi tiết</button>
              </div>
              <div class="ai-tutor-slot hidden" id="hskk-ai-slot-${idx}"></div>
            </article>
          `;
        })
        .join('');
    }
  }

  function renderMistakesNotebook() {
    const filterEl = $('mistake-category-filters');
    const catLabels = {
      all: 'Tất cả',
      vocab: 'Từ vựng',
      grammar: 'Ngữ pháp',
      listening: 'Nghe',
      reading: 'Đọc',
      writing: 'Viết',
      confusable: 'Từ dễ nhầm',
    };
    if (filterEl) {
      filterEl.innerHTML = Object.entries(catLabels)
        .map(([cat, lbl]) => {
          const cnt =
            cat === 'all'
              ? state.mistakes.length
              : state.mistakes.filter((m) => Core.classifyMistake(m) === cat).length;
          return `<button type="button" class="topic-chip ${activeMistakeFilter === cat ? 'active' : ''}" data-mistake-cat="${cat}">${lbl} (${cnt})</button>`;
        })
        .join('');
    }

    const listEl = $('mistakes-list');
    if (!listEl) return;
    if (!state.mistakes.length) {
      listEl.innerHTML = `<div class="empty-state">${window.HSKIcons?.svg('award', { size: 14 }) || ''} Sổ lỗi sai đang trống! Hãy duy trì phong độ nhé.</div>`;
      return;
    }

    const entries = state.mistakes
      .map((m, idx) => ({ m, idx, cat: Core.classifyMistake(m) }))
      .filter((entry) => activeMistakeFilter === 'all' || entry.cat === activeMistakeFilter);

    if (!entries.length) {
      listEl.innerHTML = `<div class="empty-state">Không có lỗi sai nào trong nhóm "${escapeHtml(catLabels[activeMistakeFilter] || activeMistakeFilter)}".</div>`;
      return;
    }

    listEl.innerHTML = entries
      .map(({ m, idx, cat }) => {
        let retryHtml = '';
        if (m.subType === 'word_order' && Array.isArray(m.words)) {
          retryHtml = `
            <div class="mistake-retry-box">
              <input type="text" class="form-input" id="retry-input-${idx}" placeholder="Nhập lại câu đúng từ các từ: ${escapeHtml(m.words.join(' / '))}" />
              <button type="button" class="btn btn-primary btn-sm" data-mistake-check="${idx}">Kiểm tra</button>
            </div>
          `;
        } else if (m.subType === 'keyword_essay') {
          retryHtml = `
            <div class="mistake-retry-box">
              <textarea class="mistake-retry-textarea" rows="2" id="retry-input-${idx}" placeholder="Viết lại câu chứa từ khóa: ${escapeHtml((m.keywords || []).join(', '))}"></textarea>
              <button type="button" class="btn btn-primary btn-sm" data-mistake-check="${idx}">Kiểm tra từ khóa</button>
            </div>
          `;
        } else if (Array.isArray(m.options)) {
          retryHtml = `
            <div class="options-list" data-mistake-idx="${idx}">
              ${m.options
                .map(
                  (opt, oIdx) =>
                    `<button type="button" class="option-pill" data-mistake-opt="${idx}:${oIdx}">${String.fromCharCode(65 + oIdx)}. ${escapeHtml(opt)}</button>`
                )
                .join('')}
            </div>
          `;
        }

        return `
          <article class="mistake-card" data-mistake-id="${escapeHtml(m.id)}">
            <div class="question-meta-row">
              <span class="pill-badge">HSK ${escapeHtml(m.level)} • ${skillBadgeLabel(m.skill, m.subType)} • ${escapeHtml(catLabels[cat] || cat)}</span>
              <button type="button" class="btn btn-outline btn-xs" data-mistake-remove="${escapeHtml(m.id)}">${window.HSKIcons?.svg('check-circle', { size: 14 }) || ''} Đã khắc phục (Xóa)</button>
            </div>
            ${m.audioText ? `<div class="mistake-audio">${escapeHtml(m.audioText)} <button type="button" class="btn-icon" data-speak="${escapeHtml(m.audioText)}"></button></div>` : ''}
            ${m.passage ? `<div class="question-passage">${escapeHtml(m.passage)}</div>` : ''}
            <p class="question-prompt">${escapeHtml(m.prompt)}</p>
            <div class="muted-meta">Lần trước bạn trả lời: <em>${escapeHtml(m.userAnswer || '')}</em></div>
            ${retryHtml}
            <div class="mistake-retry-feedback" id="mistake-feedback-${idx}"></div>
            <div class="mistake-actions-row">
              <button type="button" class="btn btn-sm btn-jade-soft" data-mistake-ai="${idx}">${window.HSKIcons?.svg('bot', { size: 14 }) || ''} AI Giải thích chi tiết</button>
            </div>
            <div class="ai-tutor-slot hidden" id="ai-mistake-slot-${idx}"></div>
          </article>
        `;
      })
      .join('');
  }

  // --------------------------------------------------------------------------
  // Panel 5: Graded News Reader (Đọc thực tế)
  // --------------------------------------------------------------------------
  function renderNewsPanel() {
    const data = getLevelData(state.activeLevel);
    const topicFilter = $('news-topic-select')?.value || 'all';
    const articles = data.news.filter((n) => {
      if (topicFilter === 'all') return true;
      const cat = String(n.category || '').toLowerCase();
      return cat.includes(topicFilter.toLowerCase());
    });

    const displayList = articles.length ? articles : data.news;
    if (!displayList.some((a) => a.id === selectedNewsId)) {
      selectedNewsId = displayList[0]?.id || null;
    }

    const sidebar = $('news-list-sidebar');
    if (sidebar) {
      if (!displayList.length) {
        sidebar.innerHTML = `<div class="empty-state">Chưa có bản tin nào cho HSK ${state.activeLevel}.</div>`;
      } else {
        sidebar.innerHTML = displayList
          .map(
            (n) => `
            <button type="button" class="news-sidebar-item ${n.id === selectedNewsId ? 'active' : ''}" data-news-id="${escapeHtml(n.id)}">
              <div class="news-item-cat">${escapeHtml(n.category || 'Tin tức')}</div>
              <div class="news-item-title">${escapeHtml(n.title)}</div>
              <div class="news-item-meaning meaning-toggleable">${escapeHtml(n.titleMeaning || '')}</div>
            </button>
          `
          )
          .join('');
      }
    }

    const reader = $('news-reader-content');
    if (!reader) return;
    const article = displayList.find((n) => n.id === selectedNewsId);
    if (!article) {
      reader.innerHTML = `<div class="empty-state">Chọn một bản tin ở danh sách bên trái hoặc dùng AI tạo bản tin mới.</div>`;
      return;
    }

    const lookupDict = new Map();
    [...(article.keyVocab || []), ...data.vocab].forEach((v) => {
      if (v && v.hanzi && !lookupDict.has(v.hanzi)) lookupDict.set(v.hanzi, v);
    });
    const highlightText = (text, explicitSegs = null) => {
      if (Array.isArray(explicitSegs) && explicitSegs.length && explicitSegs.join('') === String(text || '')) {
        return explicitSegs
          .map((seg) =>
            /[\u4e00-\u9fff]/.test(seg) && lookupDict.has(seg)
              ? `<span class="hanzi-lookup-token lookup-word is-known" role="button" tabindex="0" data-lookup-hanzi="${escapeHtml(seg)}" lang="zh-Hans">${escapeHtml(seg)}</span>`
              : renderTappableHanziHtml(seg, article.keyVocab)
          )
          .join('');
      }
      return renderTappableHanziHtml(text, article.keyVocab);
    };

    const paragraphsHtml = (article.paragraphs || [])
      .map(
        (p, pIdx) => `
        <div class="news-paragraph">
          <div class="news-para-top">
            <p class="news-paragraph-hanzi">${highlightText(p.hanzi, p.segments)}</p>
            <button type="button" class="btn-icon" data-speak-news-para="${pIdx}" title="Đọc đoạn này"></button>
          </div>
          <p class="news-paragraph-pinyin pinyin-toggleable">${escapeHtml(p.pinyin)}</p>
          <p class="news-paragraph-meaning meaning-toggleable">${escapeHtml(p.meaning)}</p>
        </div>
      `
      )
      .join('');

    const keyVocabHtml = (article.keyVocab || [])
      .map(
        (kv, kvIdx) => `
        <div class="news-vocab-chip">
          <span class="hanzi">${escapeHtml(kv.hanzi)}</span>
          <span class="pinyin-toggleable">${escapeHtml(kv.pinyin)}</span>
          <span class="meaning-toggleable">— ${escapeHtml(kv.meaning)}</span>
          <button type="button" class="btn-icon" data-speak="${escapeHtml(kv.hanzi)}" title="Nghe"></button>
          <button type="button" class="btn btn-jade-soft btn-xs" data-save-kv="${kvIdx}">+ Lưu vào Flashcard</button>
        </div>
      `
      )
      .join('');

    const quizHtml = (article.questions || [])
      .map(
        (q, qIdx) => `
        <div class="news-quiz-item" data-news-q-idx="${qIdx}">
          <p class="question-prompt">${qIdx + 1}. ${escapeHtml(q.prompt)}</p>
          <div class="options-list">
            ${(q.options || [])
              .map(
                (opt, oIdx) =>
                  `<button type="button" class="option-pill news-quiz-opt-btn" data-news-quiz="${qIdx}:${oIdx}">${String.fromCharCode(65 + oIdx)}. ${escapeHtml(opt)}</button>`
              )
              .join('')}
          </div>
          <div class="news-quiz-feedback hidden" id="news-quiz-fb-${qIdx}"></div>
        </div>
      `
      )
      .join('');

    reader.innerHTML = `
      <header class="news-article-header">
        <div class="news-badges">
          <span class="pill-badge">${escapeHtml(article.category || 'Đọc hiểu')}</span>
          <span class="pill-badge">${escapeHtml(article.source || `HSK ${state.activeLevel}`)}</span>
          <button type="button" class="btn btn-ghost btn-xs btn-report-flag" data-report-item="news:${escapeHtml(article.id)}:${state.activeLevel}" data-report-title="${escapeHtml(article.title)}">Báo lỗi</button>
        </div>
        <h2 class="news-article-title">${escapeHtml(article.title)}</h2>
        <div class="news-paragraph-pinyin pinyin-toggleable">${escapeHtml(article.titlePinyin || '')}</div>
        <div class="news-paragraph-meaning meaning-toggleable">${escapeHtml(article.titleMeaning || '')}</div>
      </header>
      <section class="news-paragraphs">${paragraphsHtml}</section>
      <div id="news-lookup-popover" class="news-lookup-popover hidden" role="dialog" aria-label="Tra nghĩa nhanh"></div>
      <section class="news-key-vocab-section">
        <h3 class="section-heading">Từ vựng trọng tâm</h3>
        <div class="news-vocab-chips">${keyVocabHtml}</div>
      </section>
      <section class="news-quiz-box">
        <h3 class="section-heading">Câu hỏi đọc hiểu nhanh</h3>
        ${quizHtml}
      </section>
      <section class="news-summary-box">
        <h3 class="section-heading">${window.HSKIcons?.svg('edit', { size: 14 }) || ''} Tự tóm tắt ý chính (1–2 câu)</h3>
        <div class="muted-meta"><span id="news-read-timer">${window.HSKIcons?.svg('compass', { size: 14 }) || ''} 00:00</span> · Thời gian đọc được ghi nhận khi bạn lưu tóm tắt.</div>
        <textarea id="news-summary-input" class="essay-textarea" rows="3" placeholder="Tóm tắt nội dung bài đọc bằng tiếng Trung hoặc tiếng Việt...">${escapeHtml(state.readingHistory?.[article.id]?.summary || '')}</textarea>
        <button type="button" id="btn-news-save-summary" class="btn btn-primary btn-sm">${window.HSKIcons?.svg('save', { size: 14 }) || ''} Lưu tóm tắt &amp; ghi nhận bài đọc</button>
      </section>
    `;
    startNewsReadTimer(article.id);
  }

  let newsReadTimerId = null;
  let newsReadStartedAt = 0;
  let newsReadArticleId = null;

  function startNewsReadTimer(articleId) {
    if (newsReadTimerId) clearInterval(newsReadTimerId);
    newsReadArticleId = articleId;
    newsReadStartedAt = Date.now();
    newsReadTimerId = setInterval(() => {
      const el = $('news-read-timer');
      if (!el || activeTab !== 'news') return;
      const sec = Math.floor((Date.now() - newsReadStartedAt) / 1000);
      el.textContent = `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;
    }, 1000);
  }

  function saveNewsVocabToFlashcard(kvIndex) {
    const data = getLevelData(state.activeLevel);
    const article = data.news.find((n) => n.id === selectedNewsId);
    const kv = article?.keyVocab?.[kvIndex];
    if (!kv) return;

    const existing = data.vocab.find((v) => v.hanzi === kv.hanzi);
    if (existing) {
      // Ensure it's due for immediate review
      state.srs[existing.id] = {
        ...(state.srs[existing.id] || {}),
        level: 'vague',
        intervalDays: 0,
        nextReview: Date.now(),
        lapses: state.srs[existing.id]?.lapses || 0,
        lastRated: Date.now(),
      };
      saveState();
      renderDashboard();
      renderFlashcardView();
      showToast(`"${kv.hanzi}" đã có trong bộ từ và được đưa vào hàng chờ ôn tập!`, 'info');
      return;
    }

    const bucket = ensureCustomBucket(state.activeLevel);
    const firstPara = article.paragraphs?.[0] || {};
    const newVocab = {
      id: generateId(`hsk${state.activeLevel}_v`),
      hanzi: kv.hanzi,
      pinyin: kv.pinyin || '',
      pos: 'Từ mới (Đọc hiểu)',
      meaning: kv.meaning || '',
      example: firstPara.hanzi || kv.hanzi,
      examplePinyin: firstPara.pinyin || kv.pinyin || '',
      exampleMeaning: firstPara.meaning || kv.meaning || '',
      radicalTip: 'Từ vựng trích từ bài đọc thực tế.',
      topic: article.category || 'Đọc hiểu',
    };
    bucket.vocab.push(newVocab);
    saveState();
    renderDashboard();
    renderFlashcardView();
    showToast(`Đã lưu "${kv.hanzi}" vào Flashcard HSK ${state.activeLevel}!`, 'success');
  }

  // --------------------------------------------------------------------------
  // Panel 6: 1-on-1 AI Reflex Conversation
  // --------------------------------------------------------------------------
  function getChatSession(level = state.activeLevel) {
    const key = String(level);
    if (!state.chatSessions[key] || typeof state.chatSessions[key] !== 'object') {
      const defScenario = CHAT_SCENARIOS[0];
      state.chatSessions[key] = {
        scenarioId: defScenario.id,
        customTopic: '',
        topicTitle: defScenario.title,
        roleAi: defScenario.roleAi,
        roleUser: defScenario.roleUser,
        messages: [],
        reflexLimit: 30,
        autoSpeak: true,
        responseTimes: [],
        summary: null,
        isDemo: false,
      };
    }
    const sess = state.chatSessions[key];
    if (!Array.isArray(sess.messages)) sess.messages = [];
    if (!Array.isArray(sess.responseTimes)) sess.responseTimes = [];
    if (typeof sess.reflexLimit !== 'number') sess.reflexLimit = 30;
    if (typeof sess.autoSpeak !== 'boolean') sess.autoSpeak = true;
    return sess;
  }

  function formatMsgTime(ts) {
    if (!ts) return '';
    const d = new Date(ts);
    if (Number.isNaN(d.getTime())) return '';
    return d.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
  }

  function stopChatReflexTimer() {
    if (chatReflexTimerId) {
      clearInterval(chatReflexTimerId);
      chatReflexTimerId = null;
    }
    chatTurnStartedAt = null;
  }

  function updateChatTimerDisplay() {
    const timerEl = $('chat-reflex-timer');
    if (!timerEl) return;
    const session = getChatSession(state.activeLevel);
    if (activeTab !== 'chat' || !chatReflexTimerId || session.reflexLimit <= 0) {
      timerEl.classList.add('hidden');
      timerEl.classList.remove('is-urgent', 'is-timeout');
      return;
    }
    timerEl.classList.remove('hidden');
    if (chatReflexRemaining > 0) {
      timerEl.textContent = `${chatReflexRemaining}s`;
      timerEl.classList.toggle('is-urgent', chatReflexRemaining <= 5);
      timerEl.classList.remove('is-timeout');
    } else {
      timerEl.textContent = 'Hết giờ phản xạ — thử trả lời ngay!';
      timerEl.classList.remove('is-urgent');
      timerEl.classList.add('is-timeout');
    }
  }

  function startChatReflexTimer() {
    stopChatReflexTimer();
    const session = getChatSession(state.activeLevel);
    chatTurnStartedAt = Date.now();
    if (session.reflexLimit <= 0 || session.messages.length === 0) {
      updateChatTimerDisplay();
      return;
    }
    chatReflexRemaining = session.reflexLimit;
    updateChatTimerDisplay();
    chatReflexTimerId = setInterval(() => {
      if (chatReflexRemaining > 0) {
        chatReflexRemaining -= 1;
        updateChatTimerDisplay();
      } else {
        clearInterval(chatReflexTimerId);
        chatReflexTimerId = null;
        updateChatTimerDisplay();
      }
    }, 1000);
  }

  function stopChatMic() {
    if (chatRecognition && chatIsRecording) {
      try {
        chatRecognition.stop();
      } catch (_) {}
    }
    chatIsRecording = false;
    const micBtn = $('btn-chat-mic');
    if (micBtn) {
      micBtn.classList.remove('is-recording');
      micBtn.textContent = 'Nói';
    }
  }

  function toggleChatMic() {
    if (chatIsRecording) {
      stopChatMic();
      if ($('chat-mic-status')) $('chat-mic-status').textContent = 'Đã dừng ghi âm.';
      return;
    }

    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      showToast('Trình duyệt của bạn chưa hỗ trợ nhận diện giọng nói (Web Speech Recognition). Hãy gõ câu trả lời vào ô chat.', 'warning');
      return;
    }

    try {
      stopSpeaking();
      const rec = new SpeechRec();
      rec.lang = 'zh-CN';
      rec.interimResults = true;
      rec.continuous = false;
      chatRecognition = rec;
      chatIsRecording = true;

      const micBtn = $('btn-chat-mic');
      if (micBtn) {
        micBtn.classList.add('is-recording');
        micBtn.textContent = 'Đang nghe...';
      }
      if ($('chat-mic-status')) {
        $('chat-mic-status').textContent = 'Đang lắng nghe tiếng Trung (zh-CN)... Hãy nói rõ câu của bạn.';
      }

      const baseText = ($('chat-input')?.value || '').trim();
      rec.onresult = (event) => {
        let transcript = '';
        for (let i = 0; i < event.results.length; i += 1) {
          transcript += event.results[i][0]?.transcript || '';
        }
        if ($('chat-input')) {
          $('chat-input').value = baseText ? `${baseText} ${transcript}`.trim() : transcript.trim();
        }
      };

      rec.onerror = (event) => {
        const errCode = event?.error || 'unknown';
        stopChatMic();
        if (errCode === 'not-allowed' || errCode === 'service-not-allowed') {
          showToast('Trình duyệt chưa được cấp quyền Micro. Vui lòng cho phép quyền Micro hoặc gõ văn bản.', 'error');
        } else if (errCode !== 'aborted') {
          showToast(`Không nhận diện được giọng nói (${errCode}). Bạn có thể thử lại hoặc gõ trực tiếp.`, 'warning');
        }
        if ($('chat-mic-status')) $('chat-mic-status').textContent = '';
      };

      rec.onend = () => {
        stopChatMic();
        if ($('chat-mic-status')) {
          const val = ($('chat-input')?.value || '').trim();
          $('chat-mic-status').textContent = val ? 'Đã nhận giọng nói — nhấn Enter hoặc Gửi để trả lời.' : '';
        }
      };

      rec.start();
    } catch (err) {
      stopChatMic();
      showToast('Không thể khởi động Micro trên trình duyệt này.', 'error');
    }
  }

  function renderChatSummary(session) {
    const box = $('chat-summary-box');
    if (!box) return;
    if (!session.summary) {
      box.classList.add('hidden');
      box.innerHTML = '';
      return;
    }

    const s = session.summary;
    const phrasesHtml = Array.isArray(s.keyPhrases) && s.keyPhrases.length
      ? `
        <div class="chat-summary-phrases">
          <strong>Mẫu câu nên ghi nhớ:</strong>
          ${s.keyPhrases
            .map(
              (kp, idx) => `
              <div class="chat-phrase-row">
                <div>
                  <span class="hanzi" lang="zh-Hans">${escapeHtml(kp.hanzi)}</span>
                  <span class="pinyin-toggleable"> · ${escapeHtml(kp.pinyin || '')}</span>
                  <span class="meaning-toggleable"> — ${escapeHtml(kp.meaning || '')}</span>
                </div>
                <div class="toolbar-group">
                  <button type="button" class="btn btn-outline btn-xs" data-chat-speak="${escapeHtml(kp.hanzi)}">${window.HSKIcons?.svg('volume', { size: 14 }) || ''} </button>
                  <button type="button" class="btn btn-jade-soft btn-xs" data-chat-save-phrase="${idx}">+ Lưu Flashcard</button>
                </div>
              </div>`
            )
            .join('')}
        </div>`
      : '';

    const avgSec = Number(s.avgReflexSec);
    const userTurns = Number(s.userTurns) || 0;
    const overallScore =
      s.overallScore !== undefined && s.overallScore !== null
        ? escapeHtml(String(s.overallScore))
        : '';
    const fluencyVal =
      s.fluency !== undefined && s.fluency !== null ? escapeHtml(String(s.fluency)) : '';
    const vocabVal =
      s.vocab !== undefined && s.vocab !== null ? escapeHtml(String(s.vocab)) : '';
    const grammarVal =
      s.grammar !== undefined && s.grammar !== null ? escapeHtml(String(s.grammar)) : '';

    box.classList.remove('hidden');
    box.innerHTML = `
      <div class="chat-summary-top">
        <div>
          <strong>Tổng kết phiên phản xạ (${escapeHtml(session.topicTitle || 'Hội thoại')})</strong>
          <div class="muted-meta">Phản xạ trung bình: ${Number.isFinite(avgSec) && avgSec > 0 ? `${escapeHtml(String(avgSec))}s / lượt` : 'Chưa đo'} · ${userTurns} lượt trả lời</div>
        </div>
        <div class="chat-summary-score">${overallScore ? `${overallScore}/100` : 'Thống kê'}</div>
      </div>
      ${
        fluencyVal
          ? `<div class="chat-summary-metrics">
              <div class="chat-summary-metric">${window.HSKIcons?.svg('zap', { size: 14 }) || ''} Độ trôi chảy: <strong>${fluencyVal}/10</strong></div>
              <div class="chat-summary-metric">${window.HSKIcons?.svg('book-open', { size: 14 }) || ''} Từ vựng: <strong>${vocabVal}/10</strong></div>
              <div class="chat-summary-metric">${window.HSKIcons?.svg('ruler', { size: 14 }) || ''} Ngữ pháp: <strong>${grammarVal}/10</strong></div>
            </div>`
          : ''
      }
      ${s.strengths ? `<div><strong>Điểm mạnh:</strong> ${escapeHtml(s.strengths)}</div>` : ''}
      ${s.improvements ? `<div><strong>Cần cải thiện:</strong> ${escapeHtml(s.improvements)}</div>` : ''}
      ${phrasesHtml}
    `;
  }

  function mapLeveledSpeakingScenario(sc) {
    if (!sc) return null;
    const starterHz = sc.starterHz || '你好！我们开始练习吧。';
    const starterPy = sc.starterPy || 'Nǐ hǎo! Wǒmen kāishǐ liànxí ba.';
    const starterMn = sc.starterMn || 'Xin chào! Chúng ta cùng bắt đầu luyện tập nhé.';
    const sampleReplyHz = sc.sampleReplyHz || '好的，我明白了。';
    const sampleReplyPy = sc.sampleReplyPy || 'Hǎo de, wǒ míngbai le.';
    return {
      id: sc.id,
      emoji: `HSK ${sc.level}`,
      title: sc.title,
      roleAi: 'Speaking Partner',
      roleUser: 'Học viên',
      demoOpener: {
        hanzi: starterHz,
        pinyin: starterPy,
        meaning: starterMn,
        suggestions: [
          {
            hanzi: sampleReplyHz,
            pinyin: sampleReplyPy,
            meaning: 'Câu trả lời mẫu theo đúng tình huống',
          },
        ],
      },
      demoReplies: [
        {
          hanzi: '说得很好！请再多说一句，练习完整表达。',
          pinyin: 'Shuō de hěn hǎo! Qǐng zài duō shuō yí jù, liànxí wánzhěng biǎodá.',
          meaning: 'Bạn nói rất tốt! Hãy nói thêm một câu nữa để luyện diễn đạt trọn vẹn nhé.',
          suggestions: [
            {
              hanzi: sampleReplyHz,
              pinyin: sampleReplyPy,
              meaning: 'Mẫu tham khảo chuẩn HSK',
            },
          ],
        },
        {
          hanzi: '不错！这个话题你掌握得很自然了，我们继续吧。',
          pinyin: 'Búcuò! Zhège huàtí nǐ zhǎngwò de hěn zìrán le, wǒmen jìxù ba.',
          meaning: 'Khá lắm! Bạn đã nắm chủ đề này rất tự nhiên rồi, tiếp tục nhé.',
          suggestions: [],
        },
      ],
    };
  }

  function getCombinedChatScenarios(level = state.activeLevel) {
    const leveled = Array.isArray(AiSvc?.SPEAKING_SCENARIOS)
      ? AiSvc.SPEAKING_SCENARIOS.filter((s) => Number(s.level) === Number(level)).map(mapLeveledSpeakingScenario)
      : [];
    return [...leveled, ...CHAT_SCENARIOS];
  }

  function findChatScenarioById(scenarioId, level = state.activeLevel) {
    const combined = getCombinedChatScenarios(level);
    const direct = combined.find((s) => s.id === scenarioId);
    if (direct) return direct;
    const anyLeveled = Array.isArray(AiSvc?.SPEAKING_SCENARIOS)
      ? AiSvc.SPEAKING_SCENARIOS.find((s) => s.id === scenarioId)
      : null;
    if (anyLeveled) return mapLeveledSpeakingScenario(anyLeveled);
    return combined[0] || CHAT_SCENARIOS[0];
  }

  function renderChatPanel() {
    const session = getChatSession(state.activeLevel);

    // Scenario sidebar buttons (24 leveled scenarios R5.2)
    const scenEl = $('chat-scenario-list');
    if (scenEl) {
      const combinedScenarios = getCombinedChatScenarios(state.activeLevel);
      const selectedValid = combinedScenarios.some((s) => s.id === chatSelectedScenarioId);
      const activeId = selectedValid
        ? chatSelectedScenarioId
        : session.messages.length
          ? session.scenarioId
          : combinedScenarios[0]?.id || CHAT_SCENARIOS[0].id;
      scenEl.innerHTML = combinedScenarios
        .map(
          (sc) => `
        <button
          type="button"
          class="chat-scenario-btn ${sc.id === activeId && !(session.messages.length && session.customTopic) ? 'active' : ''}"
          data-chat-scenario="${escapeHtml(sc.id)}"
        >
          <span class="chat-scenario-title">${escapeHtml(sc.emoji)} ${escapeHtml(sc.title)}</span>
          <span class="chat-scenario-roles">AI: ${escapeHtml(sc.roleAi)} · Bạn: ${escapeHtml(sc.roleUser)}</span>
        </button>`
        )
        .join('');
    }

    if ($('chat-reflex-select')) {
      $('chat-reflex-select').value = String(session.reflexLimit);
    }
    if ($('chat-auto-speak')) {
      $('chat-auto-speak').checked = Boolean(session.autoSpeak);
    }
    if ($('chat-speed-toggle')) {
      $('chat-speed-toggle').textContent = `Tốc độ: ${chatSpeed === 0.75 ? '0.75x' : '1.0x'}`;
    }
    if ($('chat-level-pill')) {
      $('chat-level-pill').textContent = `HSK ${state.activeLevel}`;
    }
    if ($('chat-active-topic')) {
      $('chat-active-topic').textContent = session.messages.length
        ? session.topicTitle
        : 'Chọn chủ đề để bắt đầu';
    }
    if ($('chat-role-subtitle')) {
      $('chat-role-subtitle').textContent = session.messages.length
        ? `Vai AI: ${session.roleAi} · Vai của bạn: ${session.roleUser} (Trình độ HSK ${state.activeLevel})`
        : 'Chọn kịch bản bên trái hoặc nhập chủ đề tự do, rồi bấm "Bắt đầu hội thoại mới".';
    }

    updateChatTimerDisplay();

    const msgBox = $('chat-messages');
    if (msgBox) {
      if (!session.messages.length && !chatLoading) {
        msgBox.innerHTML = `
          <div class="empty-state">
            <p><strong>Sẵn sàng luyện phản xạ 1-1 ở trình độ HSK ${state.activeLevel}!</strong></p>
            <p class="muted-meta">Chọn một chủ đề bên trái (hoặc tự nhập tình huống), chỉnh đồng hồ phản xạ và bấm <strong>${window.HSKIcons?.svg('play', { size: 14 }) || ''} Bắt đầu hội thoại mới</strong>.</p>
          </div>
        `;
      } else {
        const bannerHtml = session.isDemo
          ? `<div class="chat-demo-banner">${window.HSKIcons?.svg('zap', { size: 14 }) || ''} Đang chạy ở <strong>chế độ Demo Offline</strong>. Nhập <strong>Gemini API Key</strong> ở góc trên để AI đối đáp tự do mọi chủ đề và sửa lỗi chi tiết từng câu!</div>`
          : '';

        const msgsHtml = session.messages
          .map((m) => {
            if (m.role === 'ai') {
              return `
                <div class="chat-msg is-ai">
                  <div class="chat-bubble">
                    <div class="chat-msg-sender">${escapeHtml(session.roleAi || 'Gia sư AI')}</div>
                    <div class="chat-hanzi" lang="zh-Hans">${renderTappableHanziHtml(m.hanzi)}</div>
                    ${m.pinyin ? `<div class="chat-pinyin pinyin-toggleable">${escapeHtml(m.pinyin)}</div>` : ''}
                    ${m.meaning ? `<div class="chat-meaning meaning-toggleable">${escapeHtml(m.meaning)}</div>` : ''}
                    <div class="chat-meta-row">
                      <button type="button" class="btn btn-outline btn-xs" data-chat-speak="${escapeHtml(m.hanzi)}">${window.HSKIcons?.svg('volume', { size: 14 }) || ''} Nghe</button>
                      <span>${formatMsgTime(m.ts)}</span>
                    </div>
                  </div>
                </div>
              `;
            }

            const fb = m.feedback;
            const fbHtml = fb
              ? `
                <div class="chat-feedback-card ${fb.isNatural ? 'is-good' : ''}">
                  <div class="chat-feedback-head">
                    <span>${window.HSKIcons?.svg('sparkles', { size: 14 }) || ''} Góp ý phản xạ</span>
                    ${fb.score !== undefined ? `<span class="pill-badge">${fb.score}/10</span>` : ''}
                  </div>
                  ${
                    fb.correction
                      ? `<div class="chat-feedback-correction">
                          <span lang="zh-Hans">${escapeHtml(fb.correction)}</span>
                          <button type="button" class="btn btn-outline btn-xs" data-chat-speak="${escapeHtml(fb.correction)}">${window.HSKIcons?.svg('volume', { size: 14 }) || ''} </button>
                        </div>`
                      : ''
                  }
                  ${
                    fb.correctionPinyin
                      ? `<div class="chat-pinyin pinyin-toggleable">${escapeHtml(fb.correctionPinyin)}</div>`
                      : ''
                  }
                  ${fb.explanation ? `<div>${escapeHtml(fb.explanation)}</div>` : ''}
                </div>
              `
              : '';

            return `
              <div class="chat-msg is-user">
                <div class="chat-bubble">
                  <div class="chat-msg-sender">Bạn (${escapeHtml(session.roleUser || 'Học viên')})</div>
                  <div class="chat-hanzi" lang="zh-Hans">${renderTappableHanziHtml(m.text)}</div>
                  <div class="chat-meta-row">
                    ${m.responseSec ? `<span class="chat-reflex-badge">${m.responseSec}s</span>` : ''}
                    <span>${formatMsgTime(m.ts)}</span>
                  </div>
                </div>
                ${fbHtml}
              </div>
            `;
          })
          .join('');

        const typingHtml = chatLoading
          ? `<div class="chat-msg is-ai"><div class="chat-bubble"><div class="ai-typing-dots" aria-label="AI đang suy nghĩ"><span></span><span></span><span></span></div> <span class="muted-meta" style="margin-left:0.4rem;">AI đang phản hồi...</span></div></div>`
          : '';

        msgBox.innerHTML = `${bannerHtml}${msgsHtml}${typingHtml}`;
        msgBox.scrollTop = msgBox.scrollHeight;
      }
    }

    // Suggestions bar for latest AI message
    const sugBar = $('chat-suggestions-bar');
    const sugList = $('chat-suggestions-list');
    const lastAiMsg = [...session.messages].reverse().find((m) => m.role === 'ai');
    const suggestions = lastAiMsg?.suggestions || [];
    if (sugBar && sugList) {
      if (suggestions.length && !chatLoading) {
        sugBar.classList.remove('hidden');
        sugList.classList.toggle('hidden', !chatHintsOpen);
        if ($('btn-chat-toggle-hints')) {
          $('btn-chat-toggle-hints').textContent = chatHintsOpen
            ? 'Ẩn gợi ý trả lời'
            : 'Xem gợi ý trả lời';
        }
        sugList.innerHTML = suggestions
          .map(
            (s, idx) => `
            <button type="button" class="chat-hint-chip" data-chat-hint-idx="${idx}">
              <span class="chat-hint-hanzi" lang="zh-Hans">${escapeHtml(s.hanzi)}</span>
              ${s.pinyin ? `<span class="chat-hint-sub pinyin-toggleable">${escapeHtml(s.pinyin)}</span>` : ''}
              ${s.meaning ? `<span class="chat-hint-sub meaning-toggleable">${escapeHtml(s.meaning)}</span>` : ''}
            </button>`
          )
          .join('');
      } else {
        sugBar.classList.add('hidden');
        sugList.innerHTML = '';
      }
    }

    renderChatSummary(session);

    if ($('btn-chat-send')) $('btn-chat-send').disabled = chatLoading;
    if ($('btn-chat-start')) $('btn-chat-start').disabled = chatLoading;
  }

  function buildLocalChatOpener(scenario, customTopic) {
    if (customTopic) {
      return {
        hanzi: `你好！我们来聊聊“${customTopic}”吧。你最近怎么样？`,
        pinyin: 'Nǐ hǎo! Wǒmen lái liáoliao zhège huàtí ba. Nǐ zuìjìn zěnmeyàng?',
        meaning: `Xin chào! Chúng ta cùng trò chuyện về "${customTopic}" nhé. Dạo này bạn thế nào?`,
        suggestions: [
          {
            hanzi: '我最近很好，谢谢！我很想聊这个话题。',
            pinyin: 'Wǒ zuìjìn hěn hǎo, xièxie! Wǒ hěn xiǎng liáo zhège huàtí.',
            meaning: 'Dạo này mình rất khỏe, cảm ơn! Mình rất muốn nói về chủ đề này.',
          },
        ],
      };
    }
    return scenario.demoOpener;
  }

  async function startChatSession() {
    if (chatLoading) return;
    stopChatMic();
    stopChatReflexTimer();
    stopSpeaking();

    const lvl = state.activeLevel;
    const customTopic = ($('chat-custom-topic')?.value || '').trim();
    const scenario = findChatScenarioById(chatSelectedScenarioId, lvl);
    const reflexLimit = Number($('chat-reflex-select')?.value ?? 30);
    const autoSpeak = Boolean($('chat-auto-speak')?.checked);

    const session = getChatSession(lvl);
    session.scenarioId = scenario.id;
    session.customTopic = customTopic;
    session.topicTitle = customTopic ? `Chủ đề: ${customTopic}` : `${scenario.emoji} ${scenario.title}`;
    session.roleAi = customTopic ? 'Bạn đồng hành bản xứ' : scenario.roleAi;
    session.roleUser = customTopic ? 'Người học tiếng Trung' : scenario.roleUser;
    session.messages = [];
    session.responseTimes = [];
    session.summary = null;
    session.reflexLimit = Number.isFinite(reflexLimit) ? reflexLimit : 30;
    session.autoSpeak = autoSpeak;
    session.isDemo = !hasAiCredentials();
    chatHintsOpen = false;

    if (!hasAiCredentials()) {
      const opener = buildLocalChatOpener(scenario, customTopic);

      session.messages.push({
        role: 'ai',
        hanzi: opener.hanzi,
        pinyin: opener.pinyin,
        meaning: opener.meaning,
        suggestions: opener.suggestions || [],
        ts: Date.now(),
      });
      saveState();
      renderChatPanel();
      if (session.autoSpeak) speakChinese(opener.hanzi, chatSpeed);
      startChatReflexTimer();
      showToast('Đã bắt đầu hội thoại Demo Offline (thêm Gemini Key để dùng AI tự do).', 'info');
      return;
    }

    const btn = $('btn-chat-start');
    chatLoading = true;
    setButtonLoading(btn, true, '⏳ Đang mở hội thoại...');
    renderChatPanel();

    try {
      const prompt = `Bạn đang đóng vai "${session.roleAi}" trong một buổi luyện phản xạ giao tiếp tiếng Trung 1-1 với học viên Việt Nam (${session.roleUser}) đang học trình độ HSK ${lvl}.
Chủ đề: "${session.topicTitle}".
Hãy mở đầu cuộc hội thoại tự nhiên bằng 1–2 câu tiếng Trung Giản thể ngắn gọn, dùng từ vựng & ngữ pháp phù hợp với HSK 1–${lvl}.
Trả về JSON đúng cấu trúc sau:
{
  "replyHanzi": "Câu mở đầu bằng tiếng Trung Giản thể",
  "replyPinyin": "Pinyin đầy đủ có dấu thanh",
  "replyMeaning": "Dịch nghĩa tiếng Việt tự nhiên",
  "suggestions": [
    { "hanzi": "Gợi ý 1 để học viên đáp lại", "pinyin": "Pinyin", "meaning": "Nghĩa tiếng Việt" },
    { "hanzi": "Gợi ý 2 để học viên đáp lại", "pinyin": "Pinyin", "meaning": "Nghĩa tiếng Việt" }
  ]
}`;

      const res = await callGeminiJSON({ prompt, useGrounding: false });
      const hanzi = String(res.replyHanzi || '').trim();
      if (!hanzi) throw new Error('AI không tạo được câu mở đầu hợp lệ.');

      session.isDemo = false;
      session.messages.push({
        role: 'ai',
        hanzi,
        pinyin: String(res.replyPinyin || '').trim(),
        meaning: String(res.replyMeaning || '').trim(),
        suggestions: Array.isArray(res.suggestions) ? res.suggestions.slice(0, 3) : [],
        ts: Date.now(),
      });
      saveState();
      if (session.autoSpeak) speakChinese(hanzi, chatSpeed);
      startChatReflexTimer();
      showToast('Hội thoại 1-1 với AI đã sẵn sàng!', 'success');
    } catch (err) {
      if (session.messages.length === 0) {
        const opener = buildLocalChatOpener(scenario, customTopic);
        session.isDemo = true;
        session.messages.push({
          role: 'ai',
          hanzi: opener.hanzi,
          pinyin: opener.pinyin,
          meaning: opener.meaning,
          suggestions: opener.suggestions || [],
          ts: Date.now(),
        });
        saveState();
        if (session.autoSpeak) speakChinese(opener.hanzi, chatSpeed);
        startChatReflexTimer();
        showToast(`${err.message} — Đã tự động chuyển sang hội thoại Demo Offline để bạn luyện tiếp.`, 'warning');
      } else {
        showToast(err.message, 'error');
      }
    } finally {
      chatLoading = false;
      setButtonLoading(btn, false);
      renderChatPanel();
    }
  }

  async function sendChatMessage() {
    if (chatLoading) return;
    const inputEl = $('chat-input');
    const text = (inputEl?.value || '').trim();
    if (!text) {
      showToast('Hãy nhập hoặc nói câu trả lời trước khi gửi.', 'warning');
      return;
    }

    const session = getChatSession(state.activeLevel);
    if (!session.messages.length) {
      await startChatSession();
      if (!getChatSession(state.activeLevel).messages.length) return;
    }

    stopChatMic();
    const responseSec = chatTurnStartedAt
      ? Number(((Date.now() - chatTurnStartedAt) / 1000).toFixed(1))
      : null;
    stopChatReflexTimer();
    if (responseSec && responseSec > 0 && responseSec < 300) {
      session.responseTimes.push(responseSec);
    }

    const userMsg = {
      role: 'user',
      text,
      responseSec,
      feedback: null,
      ts: Date.now(),
    };
    session.messages.push(userMsg);
    if (inputEl) inputEl.value = '';
    if ($('chat-mic-status')) $('chat-mic-status').textContent = '';
    chatHintsOpen = false;

    recordStudyAction();
    saveState();

    // Offline Demo mode fallback
    if (!hasAiCredentials() || session.isDemo) {
      const scenario = findChatScenarioById(session.scenarioId, state.activeLevel);
      const userTurnCount = session.messages.filter((m) => m.role === 'user').length;
      const replies = scenario.demoReplies || [];
      const picked = replies[(userTurnCount - 1) % Math.max(1, replies.length)] || {
        hanzi: '很好！我们可以继续练习这个话题。',
        pinyin: 'Hěn hǎo! Wǒmen kěyǐ jìxù liànxí zhège huàtí.',
        meaning: 'Rất tốt! Chúng ta có thể tiếp tục luyện chủ đề này.',
        suggestions: [],
      };
      const hasHanzi = /[\u4e00-\u9fff]/.test(text);
      userMsg.feedback = {
        score: hasHanzi ? 8 : 6,
        isNatural: hasHanzi,
        correction: hasHanzi ? text : picked.suggestions?.[0]?.hanzi || '',
        correctionPinyin: hasHanzi ? '' : picked.suggestions?.[0]?.pinyin || '',
        explanation: hasHanzi
          ? 'Phản xạ tốt ở chế độ Demo Offline! Thêm Gemini API Key để nhận phân tích ngữ pháp & đối đáp tự do.'
          : 'Bạn vừa nhập không dấu/Pinyin hoặc tiếng Việt — xem mẫu chữ Hán gợi ý bên trên để luyện phản xạ chuẩn hơn.',
      };
      session.messages.push({
        role: 'ai',
        hanzi: picked.hanzi,
        pinyin: picked.pinyin,
        meaning: picked.meaning,
        suggestions: picked.suggestions || [],
        ts: Date.now(),
      });
      saveState();
      renderChatPanel();
      if (session.autoSpeak) speakChinese(picked.hanzi, chatSpeed);
      startChatReflexTimer();
      return;
    }

    chatLoading = true;
    renderChatPanel();

    try {
      const lvl = state.activeLevel;
      const historyLines = session.messages
        .slice(-10)
        .map((m) => (m.role === 'ai' ? `AI (${session.roleAi}): ${m.hanzi}` : `Học viên: ${m.text}`))
        .join('\n');

      const companionBlock = AiSvc?.buildAiCompanionPrompt
        ? AiSvc.buildAiCompanionPrompt({
            role: activeAiRole,
            userMessage: text,
            level: lvl,
            analytics: Core.computeSkillAnalytics(state, globalThis.HSK_DEFAULT_DATA || {}),
            mistakes: state.mistakes || [],
            gapDays: Core.computeRecoveryPlan ? Core.computeRecoveryPlan(state, getLevelData(lvl)).gapDays : 0,
          })
        : '';

      const prompt = `${companionBlock ? `${companionBlock}\n\n` : ''}Ngữ cảnh hội thoại "${session.roleAi}" — Chủ đề: "${session.topicTitle}" (HSK ${lvl}).
Lịch sử hội thoại gần nhất:
${historyLines}

Nhiệm vụ với câu trả lời mới nhất của học viên ("${text}"):
1. Chấm & góp ý ngắn gọn đúng với vai trò đang chọn (${activeAiRole}): nếu học viên gõ Pinyin hoặc tiếng Việt (lúc bị bí), hãy chỉ ra cách nói bằng chữ Hán tự nhiên trong "correction"; nếu viết đúng & tự nhiên rồi thì đánh dấu isNatural: true và khen ngắn gọn.
2. Đáp lại tự nhiên 1–2 câu bằng tiếng Trung Giản thể trong phạm vi HSK 1–${lvl} (hoặc giải thích sâu bằng tiếng Việt trong replyMeaning nếu học viên đang hỏi ngữ pháp/tư vấn).
3. Đưa ra 2 gợi ý ngắn để học viên tiếp tục ở lượt sau.

Trả về JSON đúng cấu trúc:
{
  "feedback": {
    "score": 8,
    "isNatural": true,
    "correction": "Câu tiếng Trung chuẩn/tự nhiên hơn",
    "correctionPinyin": "Pinyin câu sửa",
    "explanation": "Giải thích ngắn gọn bằng tiếng Việt"
  },
  "replyHanzi": "Câu đáp lại bằng tiếng Trung Giản thể",
  "replyPinyin": "Pinyin đầy đủ",
  "replyMeaning": "Giải thích / Dịch nghĩa tiếng Việt",
  "suggestions": [
    { "hanzi": "...", "pinyin": "...", "meaning": "..." },
    { "hanzi": "...", "pinyin": "...", "meaning": "..." }
  ]
}`;

      const res = await callGeminiJSON({
        prompt,
        useGrounding: false,
        feature: 'ai_speaking',
        cacheKey: '',
      });
      const fb = res.feedback && typeof res.feedback === 'object' ? res.feedback : null;
      if (fb) {
        userMsg.feedback = {
          score: Number(fb.score) || 8,
          isNatural: Boolean(fb.isNatural),
          correction: String(fb.correction || '').trim(),
          correctionPinyin: String(fb.correctionPinyin || '').trim(),
          explanation: String(fb.explanation || '').trim(),
        };
      }
      const replyHanzi = String(res.replyHanzi || '').trim();
      if (!replyHanzi) throw new Error('AI không trả về câu hội thoại tiếp theo.');

      session.messages.push({
        role: 'ai',
        hanzi: replyHanzi,
        pinyin: String(res.replyPinyin || '').trim(),
        meaning: String(res.replyMeaning || '').trim(),
        suggestions: Array.isArray(res.suggestions) ? res.suggestions.slice(0, 3) : [],
        ts: Date.now(),
      });
      saveState();
      if (session.autoSpeak) speakChinese(replyHanzi, chatSpeed);
      startChatReflexTimer();
    } catch (err) {
      if (AiSvc?.buildRuleBasedSpeakingFallback) {
        const fbSpeak = AiSvc.buildRuleBasedSpeakingFallback({ level: state.activeLevel, userMessage: text });
        session.messages.push({
          role: 'ai',
          hanzi: fbSpeak.replyHz,
          pinyin: fbSpeak.replyPy,
          meaning: fbSpeak.replyMn,
          suggestions: [],
          ts: Date.now(),
        });
        saveState();
        if (session.autoSpeak) speakChinese(fbSpeak.replyHz, chatSpeed);
        showToast('Đã chuyển sang mẫu Shadowing miễn phí (Offline / Hết hạn mức).', 'info');
      } else {
        showToast(err.message, 'error');
      }
    } finally {
      chatLoading = false;
      renderChatPanel();
    }
  }

  async function summarizeChatSession() {
    const session = getChatSession(state.activeLevel);
    const userMsgs = session.messages.filter((m) => m.role === 'user');
    if (userMsgs.length < 2) {
      showToast('Hãy đối thoại ít nhất 2 lượt rồi mới chấm điểm tổng kết nhé!', 'warning');
      return;
    }

    const avgReflexSec = session.responseTimes.length
      ? Number(
          (
            session.responseTimes.reduce((a, b) => a + b, 0) / session.responseTimes.length
          ).toFixed(1)
        )
      : null;

    if (!hasAiCredentials() || session.isDemo) {
      session.summary = {
        userTurns: userMsgs.length,
        avgReflexSec,
        strengths: `Bạn đã hoàn thành ${userMsgs.length} lượt phản xạ trong chủ đề "${session.topicTitle}".`,
        improvements: 'Thêm Gemini API Key để AI chấm điểm chi tiết Độ trôi chảy, Từ vựng, Ngữ pháp và trích xuất mẫu câu cá nhân hóa.',
        keyPhrases: [],
      };
      saveState();
      renderChatPanel();
      return;
    }

    const btn = $('btn-chat-summary');
    setButtonLoading(btn, true, '⏳ Đang tổng kết...');
    try {
      const transcript = session.messages
        .map((m) => (m.role === 'ai' ? `AI: ${m.hanzi}` : `Học viên: ${m.text}`))
        .join('\n');

      const prompt = `Đánh giá buổi luyện giao tiếp tiếng Trung 1-1 ở trình độ HSK ${state.activeLevel}, chủ đề "${session.topicTitle}".
Toàn bộ hội thoại:
${transcript}

Trả về JSON đúng cấu trúc:
{
  "overallScore": 85,
  "fluency": 8,
  "vocab": 8,
  "grammar": 9,
  "strengths": "Nhận xét điểm mạnh bằng tiếng Việt",
  "improvements": "Điểm cần cải thiện cụ thể bằng tiếng Việt",
  "keyPhrases": [
    { "hanzi": "Mẫu câu/từ đắt giá 1", "pinyin": "Pinyin", "meaning": "Nghĩa tiếng Việt" },
    { "hanzi": "Mẫu câu/từ đắt giá 2", "pinyin": "Pinyin", "meaning": "Nghĩa tiếng Việt" }
  ]
}`;

      const res = await callGeminiJSON({ prompt, useGrounding: false, feature: 'chat_summary' });
      session.summary = {
        overallScore: Number(res.overallScore) || 80,
        fluency: Number(res.fluency) || 8,
        vocab: Number(res.vocab) || 8,
        grammar: Number(res.grammar) || 8,
        strengths: String(res.strengths || '').trim(),
        improvements: String(res.improvements || '').trim(),
        keyPhrases: Array.isArray(res.keyPhrases) ? res.keyPhrases.slice(0, 4) : [],
        userTurns: userMsgs.length,
        avgReflexSec,
      };
      recordStudyAction();
      saveState();
      renderChatPanel();
      showToast('Đã chấm điểm và tổng kết buổi giao tiếp!', 'success');
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setButtonLoading(btn, false);
    }
  }

  function clearChatSession() {
    stopChatMic();
    stopChatReflexTimer();
    stopSpeaking();
    const session = getChatSession(state.activeLevel);
    session.messages = [];
    session.responseTimes = [];
    session.summary = null;
    session.isDemo = false;
    chatHintsOpen = false;
    if ($('chat-input')) $('chat-input').value = '';
    if ($('chat-mic-status')) $('chat-mic-status').textContent = '';
    saveState();
    renderChatPanel();
    showToast('Đã xóa lịch sử hội thoại hiện tại.', 'info');
  }

  function saveChatPhraseToFlashcard(idx) {
    const session = getChatSession(state.activeLevel);
    const kp = session.summary?.keyPhrases?.[idx];
    if (!kp || !kp.hanzi) return;

    const data = getLevelData(state.activeLevel);
    const existing = data.vocab.find((v) => v.hanzi === kp.hanzi);
    if (existing) {
      state.srs[existing.id] = {
        ...(state.srs[existing.id] || {}),
        level: 'vague',
        intervalDays: 0,
        nextReview: Date.now(),
        lapses: state.srs[existing.id]?.lapses || 0,
        lastRated: Date.now(),
      };
      saveState();
      renderDashboard();
      renderFlashcardView();
      showToast(`"${kp.hanzi}" đã được đưa vào hàng chờ ôn tập!`, 'info');
      return;
    }

    const bucket = ensureCustomBucket(state.activeLevel);
    bucket.vocab.push({
      id: generateId(`hsk${state.activeLevel}_v`),
      hanzi: kp.hanzi,
      pinyin: kp.pinyin || '',
      pos: 'Mẫu câu giao tiếp',
      meaning: kp.meaning || '',
      example: kp.hanzi,
      examplePinyin: kp.pinyin || '',
      exampleMeaning: kp.meaning || '',
      radicalTip: `Trích từ buổi giao tiếp: ${session.topicTitle}.`,
      topic: 'Giao tiếp',
    });
    saveState();
    renderDashboard();
    renderFlashcardView();
    showToast(`Đã lưu "${kp.hanzi}" vào Flashcard HSK ${state.activeLevel}!`, 'success');
  }

  // --------------------------------------------------------------------------
  // Gemini API Live Content Engine
  // --------------------------------------------------------------------------
  function getGeminiEndpoint(model) {
    return `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      model
    )}:generateContent`;
  }

  function parseGeminiErrorMessage(status, rawText) {
    let apiMsg = '';
    try {
      const errObj = JSON.parse(rawText);
      apiMsg = String(errObj?.error?.message || '').trim();
    } catch (_) {}

    if (status === 400) {
      if (/user location is not supported/i.test(apiMsg)) {
        return 'Vùng máy chủ gọi Gemini API chưa được Google hỗ trợ (HTTP 400). Nếu bạn đang bật VPN (Hồng Kông/Trung Quốc), hãy tắt VPN hoặc thử lại sau.';
      }
      return apiMsg
        ? `Yêu cầu Gemini API không hợp lệ (HTTP 400): ${apiMsg}`
        : 'Yêu cầu Gemini API không hợp lệ (HTTP 400).';
    }
    if (status === 401 || status === 403) {
      return apiMsg
        ? `Không có quyền truy cập Gemini / Proxy (HTTP ${status}): ${apiMsg}`
        : `API Key không hợp lệ hoặc không có quyền truy cập (HTTP ${status}). Vui lòng kiểm tra lại.`;
    }
    if (status === 404) return 'Không tìm thấy model hoặc đường dẫn Gemini đã chọn (HTTP 404).';
    if (status === 413) return 'Nội dung gửi lên vượt quá giới hạn kích thước cho phép (HTTP 413).';
    if (status === 429) return 'Đã vượt giới hạn lượt gọi Gemini API (HTTP 429). Vui lòng thử lại sau.';
    if (apiMsg) return `Lỗi Gemini API (${status}): ${apiMsg}`;
    return `Lỗi kết nối Gemini API (HTTP ${status}).`;
  }

  function extractGeminiText(respJson) {
    const parts = respJson?.candidates?.[0]?.content?.parts;
    if (!Array.isArray(parts)) return '';
    return parts.map((p) => (typeof p.text === 'string' ? p.text : '')).join('');
  }

  function stripMarkdownFences(text) {
    let clean = String(text || '').trim();
    clean = clean.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();
    return clean;
  }

  async function postGemini(
    payload,
    overrideKey,
    overrideModel,
    overrideProxy,
    feature = 'general',
    cacheKey = '',
    cacheScope = ''
  ) {
    const key = (overrideKey !== undefined ? overrideKey : apiConfig.apiKey || '').trim();
    const proxyUrl = getEffectiveProxyUrl(overrideProxy);
    const model = overrideModel || apiConfig.model || DEFAULT_GEMINI_MODEL;

    if (!key && !proxyUrl) {
      throw new Error('Bạn chưa nhập Proxy URL hoặc Gemini API Key. Hãy mở "Gemini AI" ở góc trên để cấu hình.');
    }

    const useDirectKey = Boolean(key);
    if (!useDirectKey && !isAuthenticated()) {
      throw new Error(
        'Tính năng AI cần đăng nhập tài khoản miễn phí (20 lượt/ngày). Các mục học từ vựng, SRS, ngữ pháp, viết nét & thi thử vẫn dùng tự do.'
      );
    }
    const headers = { 'Content-Type': 'application/json' };
    if (!useDirectKey) {
      headers['X-AI-Feature'] = String(feature || 'general');
      if (cacheKey) headers['X-AI-Cache-Key'] = String(cacheKey).slice(0, 120);
      if (cacheScope) headers['X-AI-Cache-Scope'] = String(cacheScope);
      if (isAdmin() && adminSession && adminSession.token) {
        headers.Authorization = `Bearer ${adminSession.token}`;
        if (adminScopeActive) headers['X-Admin-Scope'] = '1';
      } else if (isUserLoggedIn() && userSession && userSession.token) {
        headers.Authorization = `Bearer ${userSession.token}`;
      }
    }
    if (useDirectKey) {
      headers['x-goog-api-key'] = key;
    }

    const candidates = [model, ...FALLBACK_GEMINI_MODELS.filter((m) => m !== model)];
    let lastRes = null;
    let lastRaw = '';

    for (let i = 0; i < candidates.length; i += 1) {
      const m = candidates[i];
      const endpoint = useDirectKey
        ? getGeminiEndpoint(m)
        : `${proxyUrl}/v1beta/models/${encodeURIComponent(m)}:generateContent`;

      const res = await fetch(endpoint, {
        method: 'POST',
        headers,
        body: JSON.stringify(payload),
      });
      const rawText = await res.text();
      lastRes = res;
      lastRaw = rawText;

      const cacheHdr = res.headers.get('X-AI-Cache');
      const cacheBadge = $('ai-cache-indicator');
      if (cacheBadge) {
        cacheBadge.classList.toggle('hidden', cacheHdr !== 'HIT');
      }

      const hdrRemaining = res.headers.get('X-AI-Quota-Remaining');
      const hdrLimit = res.headers.get('X-AI-Quota-Limit');
      if (hdrRemaining !== null && hdrLimit !== null && !isAdmin()) {
        updateAiQuotaBadge({
          unlimited: false,
          remaining: Number(hdrRemaining),
          limit: Number(hdrLimit),
          hidden: false,
        });
      }

      const quotaExceeded =
        res.status === 429 &&
        (res.headers.get('X-AI-Quota-Exceeded') === '1' || /quotaExceeded|hạn mức AI/i.test(rawText));
      if (quotaExceeded) {
        return { ok: false, status: 429, rawText };
      }

      if (res.ok || (res.status !== 503 && res.status !== 429 && res.status !== 404)) {
        return { ok: res.ok, status: res.status, rawText };
      }
    }

    return { ok: Boolean(lastRes?.ok), status: lastRes?.status || 503, rawText: lastRaw };
  }

  async function callGeminiJSON({
    prompt,
    useGrounding = apiConfig.useGrounding,
    overrideKey,
    overrideModel,
    overrideProxy,
    feature = 'general',
    cacheKey = '',
    cacheScope = '',
  }) {
    const basePayload = {
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        responseMimeType: 'application/json',
        temperature: 0.7,
      },
    };

    let attemptPayload = useGrounding
      ? { ...basePayload, tools: [{ google_search: {} }] }
      : basePayload;

    let res = await postGemini(attemptPayload, overrideKey, overrideModel, overrideProxy, feature, cacheKey, cacheScope);

    // Automatic fallback retry WITHOUT tools if Grounding + JSON causes 429/403/400/404/unsupported
    if (
      !res.ok &&
      useGrounding &&
      (res.status === 429 ||
        res.status === 403 ||
        res.status === 400 ||
        res.status === 404 ||
        /tool|grounding|google_search|unsupported|quota/i.test(res.rawText))
    ) {
      res = await postGemini(basePayload, overrideKey, overrideModel, overrideProxy, feature, cacheKey, cacheScope);
    }

    if (!res.ok) {
      throw new Error(parseGeminiErrorMessage(res.status, res.rawText));
    }

    let respJson;
    try {
      respJson = JSON.parse(res.rawText);
    } catch (_) {
      throw new Error('Phản hồi từ Gemini không phải JSON hợp lệ.');
    }

    const rawAiText = extractGeminiText(respJson);
    if (!rawAiText.trim()) {
      throw new Error('Gemini không trả về nội dung (có thể bị bộ lọc an toàn chặn).');
    }

    if (AiSvc && typeof AiSvc.extractJsonFromText === 'function') {
      return AiSvc.extractJsonFromText(rawAiText);
    }

    const text = stripMarkdownFences(rawAiText);
    try {
      return JSON.parse(text);
    } catch (_) {
      const objMatch = text.match(/\{[\s\S]*\}/);
      const arrMatch = text.match(/\[[\s\S]*\]/);
      const candidate = objMatch ? objMatch[0] : arrMatch ? arrMatch[0] : null;
      if (candidate) {
        return JSON.parse(candidate);
      }
      throw new Error('Không thể phân tích dữ liệu JSON từ Gemini trả về.');
    }
  }

  async function callGeminiText(prompt, opts = {}) {
    const payload = {
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.65,
      },
    };
    const res = await postGemini(
      payload,
      opts.overrideKey,
      opts.overrideModel,
      opts.overrideProxy,
      opts.feature || 'general',
      opts.cacheKey || '',
      opts.cacheScope || ''
    );
    if (!res.ok) {
      throw new Error(parseGeminiErrorMessage(res.status, res.rawText));
    }
    const respJson = JSON.parse(res.rawText);
    const text = extractGeminiText(respJson).trim();
    if (!text) throw new Error('Gemini không trả về văn bản.');
    return text;
  }

  // --------------------------------------------------------------------------
  // AI Live Features (Update HSK Live, AI Mock, AI News, AI Tutor)
  // --------------------------------------------------------------------------
  async function handleUpdateHskLive() {
    if (!isAdmin()) {
      showToast('Chỉ Admin mới có quyền cập nhật dữ liệu hệ thống.', 'warning');
      return;
    }
    const btn = $('btn-update-hsk-live');
    const lvl = state.activeLevel;
    const data = getLevelData(lvl);
    const existingHanzi = data.vocab.slice(-200).map((v) => v.hanzi).join(', ');
    const existingPrompts = data.mockQuestions.slice(0, 12).map((q) => q.prompt).join(' | ');

    const prompt = `Bạn là chuyên gia biên soạn giáo trình HSK 3.0 (tiếng Trung giản thể chuẩn, Pinyin có dấu thanh chuẩn, giải thích tiếng Việt tự nhiên).
Hãy tạo tài liệu học tập MỚI tinh cho cấp độ HSK ${lvl} (${data.band}), KHÔNG trùng lặp với các từ/câu đã có sau:
- Từ đã có: ${existingHanzi}
- Câu hỏi đã có: ${existingPrompts}

Trả về JSON đúng cấu trúc sau:
{
  "vocab": [
    {
      "hanzi": "string",
      "pinyin": "string",
      "pos": "string (Danh từ/Động từ/Tính từ...)",
      "meaning": "string (tiếng Việt)",
      "example": "string (câu tiếng Trung)",
      "examplePinyin": "string",
      "exampleMeaning": "string (tiếng Việt)",
      "radicalTip": "string (phân tích bộ thủ / chiết tự tiếng Việt)",
      "topic": "string (chọn trong: Đời sống, Công việc, Kỹ thuật, Xã hội, Văn hóa, Học tập)"
    }
  ],
  "grammar": [
    {
      "title": "string",
      "pattern": "string",
      "explanation": "string (tiếng Việt)",
      "examples": [{ "hanzi": "string", "pinyin": "string", "meaning": "string" }]
    }
  ],
  "mockQuestions": [
    {
      "skill": "reading",
      "subType": "fill_blank",
      "passage": "",
      "prompt": "string",
      "promptPinyin": "string",
      "options": ["A", "B", "C", "D"],
      "answerIndex": 0,
      "explanation": "string (tiếng Việt)"
    },
    {
      "skill": "writing",
      "subType": "word_order",
      "prompt": "Sắp xếp thành câu hoàn chỉnh",
      "words": ["từ1", "từ2", "từ3"],
      "correctAnswer": "từ1từ2từ3",
      "answerPinyin": "string",
      "explanation": "string (tiếng Việt)"
    }
  ],
  "news": [
    {
      "title": "string (tiếng Trung)",
      "titlePinyin": "string",
      "titleMeaning": "string (tiếng Việt)",
      "category": "string",
      "source": "HSK Live AI",
      "paragraphs": [
        { "hanzi": "string", "pinyin": "string", "meaning": "string" },
        { "hanzi": "string", "pinyin": "string", "meaning": "string" }
      ],
      "keyVocab": [
        { "hanzi": "string", "pinyin": "string", "meaning": "string" }
      ],
      "questions": [
        { "prompt": "string (tiếng Trung hoặc Việt)", "options": ["A", "B", "C", "D"], "answerIndex": 0, "explanation": "string" }
      ]
    }
  ]
}
Yêu cầu: 10 từ vựng mới ở "vocab", 1 điểm ngữ pháp mới ở "grammar", 2 câu hỏi ở "mockQuestions", 1 bản tin thời sự/đời sống phù hợp HSK ${lvl} ở "news".`;

    setButtonLoading(btn, true, '⏳ Đang cập nhật từ Gemini...');
    try {
      adminScopeActive = true;
      let result;
      try {
        result = await callGeminiJSON({ prompt, useGrounding: apiConfig.useGrounding });
      } finally {
        adminScopeActive = false;
      }
      const bucket = ensureCustomBucket(lvl);
      const existingVocabSet = new Set(data.vocab.map((v) => v.hanzi));
      const existingGramSet = new Set(data.grammar.map((g) => g.title));
      const existingQSet = new Set(data.mockQuestions.map((q) => q.prompt));
      const existingNewsSet = new Set(data.news.map((n) => n.title));

      let addedCount = 0;

      if (Array.isArray(result.vocab)) {
        result.vocab.forEach((v) => {
          if (v && v.hanzi && v.meaning && !existingVocabSet.has(v.hanzi)) {
            existingVocabSet.add(v.hanzi);
            bucket.vocab.push({
              id: generateId(`ai_v${lvl}`),
              hanzi: String(v.hanzi),
              pinyin: String(v.pinyin || ''),
              pos: String(v.pos || 'Từ vựng'),
              meaning: String(v.meaning),
              example: String(v.example || v.hanzi),
              examplePinyin: String(v.examplePinyin || v.pinyin || ''),
              exampleMeaning: String(v.exampleMeaning || v.meaning),
              radicalTip: String(v.radicalTip || 'Chữ Hán mở rộng từ AI.'),
              topic: String(v.topic || 'Đời sống'),
            });
            addedCount++;
          }
        });
      }

      if (Array.isArray(result.grammar)) {
        result.grammar.forEach((g) => {
          if (g && g.title && g.pattern && !existingGramSet.has(g.title)) {
            existingGramSet.add(g.title);
            bucket.grammar.push({
              id: generateId(`ai_g${lvl}`),
              title: String(g.title),
              pattern: String(g.pattern),
              explanation: String(g.explanation || ''),
              examples: Array.isArray(g.examples) ? g.examples : [],
            });
            addedCount++;
          }
        });
      }

      if (Array.isArray(result.mockQuestions)) {
        result.mockQuestions.forEach((q) => {
          if (q && q.prompt && !existingQSet.has(q.prompt)) {
            existingQSet.add(q.prompt);
            bucket.mockQuestions.push({
              ...q,
              id: generateId(`ai_q${lvl}`),
              skill: q.skill || 'reading',
              subType: q.subType || 'fill_blank',
            });
            addedCount++;
          }
        });
      }

      if (Array.isArray(result.news)) {
        result.news.forEach((n) => {
          if (n && n.title && Array.isArray(n.paragraphs) && !existingNewsSet.has(n.title)) {
            existingNewsSet.add(n.title);
            bucket.news.push({
              ...n,
              id: generateId(`ai_n${lvl}`),
            });
            addedCount++;
          }
        });
      }

      bucket.updatedAt = new Date().toISOString();
      saveState();
      renderAll();
      showToast(`Đã cập nhật thêm ${addedCount} mục tài liệu HSK ${lvl} mới từ Gemini!`, 'success');
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setButtonLoading(btn, false);
    }
  }

  async function handleAiGenMock() {
    const btn = $('btn-ai-gen-mock');
    const lvl = state.activeLevel;
    const skill = $('mock-skill-select')?.value || 'all';
    const data = getLevelData(lvl);
    const existingPrompts = data.mockQuestions.slice(0, 10).map((q) => q.prompt).join(' | ');

    const prompt = `Tạo một bộ 4 câu hỏi thi thử HSK ${lvl} mới (kỹ năng ưu tiên: ${skill === 'all' ? 'đủ Nghe, Đọc, Viết' : skill}), không trùng với: ${existingPrompts}.
Trả về JSON dạng:
{
  "mockQuestions": [
    {
      "skill": "listening",
      "subType": "listening_mcq",
      "audioText": "câu thoại tiếng Trung",
      "audioPinyin": "pinyin",
      "prompt": "câu hỏi",
      "options": ["A", "B", "C", "D"],
      "answerIndex": 0,
      "explanation": "giải thích tiếng Việt"
    },
    {
      "skill": "reading",
      "subType": "fill_blank",
      "passage": "",
      "prompt": "câu có chỗ trống （  ）",
      "promptPinyin": "pinyin",
      "options": ["A", "B", "C", "D"],
      "answerIndex": 1,
      "explanation": "giải thích tiếng Việt"
    },
    {
      "skill": "writing",
      "subType": "word_order",
      "prompt": "Sắp xếp các từ sau thành câu đúng",
      "words": ["từ1", "từ2", "từ3"],
      "correctAnswer": "từ1từ2từ3",
      "answerPinyin": "pinyin",
      "explanation": "giải thích tiếng Việt"
    },
    {
      "skill": "writing",
      "subType": "keyword_essay",
      "prompt": "Viết một đoạn ngắn sử dụng các từ khóa sau",
      "keywords": ["từ1", "từ2"],
      "sampleAnswer": "câu mẫu tiếng Trung",
      "explanation": "giải thích tiếng Việt"
    }
  ]
}`;

    setButtonLoading(btn, true, '⏳ Đang tạo đề AI...');
    try {
      const res = await callGeminiJSON({ prompt, useGrounding: false, feature: 'ai_mock_gen' });
      const items = Array.isArray(res.mockQuestions) ? res.mockQuestions : Array.isArray(res) ? res : [];
      if (!items.length) throw new Error('Gemini không trả về câu hỏi hợp lệ.');
      const bucket = ensureCustomBucket(lvl);
      const existingSet = new Set(data.mockQuestions.map((q) => q.prompt));
      let added = 0;
      items.forEach((q) => {
        if (q && q.prompt && !existingSet.has(q.prompt)) {
          existingSet.add(q.prompt);
          bucket.mockQuestions.push({ ...q, id: generateId(`ai_mock${lvl}`) });
          added++;
        }
      });
      bucket.updatedAt = new Date().toISOString();
      saveState();
      renderDashboard();
      showToast(`Đã tạo và thêm ${added} câu hỏi thi thử HSK ${lvl} mới! Bấm "Bắt đầu thi" để làm ngay.`, 'success');
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setButtonLoading(btn, false);
    }
  }

  async function handleAiGenNews() {
    const btn = $('btn-ai-gen-news');
    const lvl = state.activeLevel;
    const topic = $('news-topic-select')?.value || 'all';
    const topicLabel = topic === 'all' ? 'Đời sống, Công nghệ hoặc Văn hóa' : topic;

    const prompt = `Viết 1 bản tin / bài đọc ngắn thực tế bằng tiếng Trung giản thể ở trình độ HSK ${lvl}, chủ đề: ${topicLabel}.
Trả về JSON:
{
  "title": "tiêu đề tiếng Trung",
  "titlePinyin": "pinyin",
  "titleMeaning": "nghĩa tiếng Việt",
  "category": "${topic === 'all' ? 'Xã hội' : topic}",
  "source": "Bản tin HSK AI",
  "paragraphs": [
    { "hanzi": "đoạn 1", "pinyin": "pinyin 1", "meaning": "nghĩa 1" },
    { "hanzi": "đoạn 2", "pinyin": "pinyin 2", "meaning": "nghĩa 2" }
  ],
  "keyVocab": [
    { "hanzi": "từ 1", "pinyin": "pinyin", "meaning": "nghĩa" },
    { "hanzi": "từ 2", "pinyin": "pinyin", "meaning": "nghĩa" }
  ],
  "questions": [
    { "prompt": "câu hỏi đọc hiểu", "options": ["A", "B", "C", "D"], "answerIndex": 0, "explanation": "giải thích tiếng Việt" },
    { "prompt": "câu hỏi 2", "options": ["A", "B", "C", "D"], "answerIndex": 1, "explanation": "giải thích tiếng Việt" }
  ]
}`;

    setButtonLoading(btn, true, '⏳ Đang tạo bản tin...');
    try {
      const article = await callGeminiJSON({ prompt, useGrounding: apiConfig.useGrounding, feature: 'ai_news' });
      if (!article || !article.title || !Array.isArray(article.paragraphs)) {
        throw new Error('Bản tin trả về thiếu nội dung.');
      }
      const bucket = ensureCustomBucket(lvl);
      const newArticle = {
        ...article,
        id: generateId(`ai_news${lvl}`),
      };
      bucket.news.unshift(newArticle);
      bucket.updatedAt = new Date().toISOString();
      saveState();
      selectedNewsId = newArticle.id;
      renderDashboard();
      renderNewsPanel();
      showToast(`Đã tạo bản tin mới "${newArticle.title}"!`, 'success');
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setButtonLoading(btn, false);
    }
  }

  async function askAiTutorForItem({ itemType, item, slot, btn, feature, cacheId, cacheScope = 'global' }) {
    if (!item || !slot) return;
    const lvl = state.activeLevel || 1;
    const showReply = (reply, isOffline = false) => {
      slot.classList.remove('hidden');
      slot.innerHTML = `<div class="ai-tutor-box" aria-live="polite"><strong>${isOffline ? 'Gia sư Rule-based (Offline / Miễn phí)' : 'AI Gia sư tại chỗ'}:</strong><div class="ai-tutor-text">${escapeHtml(reply).replace(/\n/g, '<br>')}</div></div>`;
    };
    if (btn) setButtonLoading(btn, true, '⏳ Đang hỏi Gia sư...');
    slot.classList.remove('hidden');
    slot.innerHTML = '<div class="ai-tutor-box"><div class="ai-typing-dots" aria-label="Đang suy nghĩ"><span></span><span></span><span></span></div></div>';
    try {
      if ((typeof navigator !== 'undefined' && navigator.onLine === false) || (!hasAiCredentials() || !isAuthenticated())) {
        throw new Error('OFFLINE_OR_GUEST');
      }
      const prompt = AiSvc?.buildAiTutorPrompt
        ? AiSvc.buildAiTutorPrompt({ itemType, level: lvl, item })
        : `Giải thích ngắn gọn mục HSK ${lvl} (${itemType}): ${item.hanzi || item.title || item.prompt} (${item.meaning || ''})`;
      const resolvedScope = cacheScope === 'user' ? 'user' : 'global';
      const userHint = userSession?.user?.username || userSession?.user?.id || 'user';
      const cacheKey = AiSvc?.computeAiCacheKey && feature
        ? AiSvc.computeAiCacheKey(feature, lvl, String(cacheId || item.id || item.hanzi || 'item'), resolvedScope, userHint)
        : '';
      const reply = await callGeminiText(prompt, {
        feature: feature || 'ai_tutor_vocab',
        cacheKey,
        cacheScope: cacheKey ? resolvedScope : '',
      });
      showReply(reply, false);
    } catch (_) {
      const fb = AiSvc?.buildRuleBasedTutorFallback
        ? AiSvc.buildRuleBasedTutorFallback({ itemType, item })
        : `${item.hanzi || item.title}: ${item.meaning || item.explanation || ''}`;
      showReply(fb, true);
    } finally {
      if (btn) setButtonLoading(btn, false);
    }
  }

  async function handleAiGrammarExplain(grammarId, btn) {
    const data = getLevelData(state.activeLevel);
    const g = data.grammar.find((item) => item.id === grammarId);
    const slot = $(`ai-grammar-slot-${grammarId}`);
    if (!g || !slot) return;
    await askAiTutorForItem({
      itemType: 'grammar',
      item: g,
      slot,
      btn,
      feature: 'ai_tutor_grammar',
      cacheId: g.id,
    });
  }

  async function handleAiReviewExplain(reviewIdx, btn) {
    const item = window.__lastReviewItems?.[reviewIdx];
    const slot = $(`ai-review-slot-${reviewIdx}`);
    if (!item || !slot) return;

    const { q, evalRes } = item;
    await askAiTutorForItem({
      itemType: 'mock',
      item: {
        id: q.id,
        hanzi: q.prompt,
        meaning: evalRes.correctDisplay,
        usage: `Bài làm của bạn: ${evalRes.userDisplay}. Giải thích gốc: ${q.explanation || ''}`,
        explanation: q.explanation || '',
      },
      slot,
      btn,
      feature: 'ai_tutor_mock',
      cacheId: `${q.id}:${String(evalRes.userDisplay || '').slice(0, 40)}`,
      cacheScope: 'user',
    });
  }

  async function handleAiMistakeExplain(mistakeIdx, btn) {
    const m = state.mistakes[mistakeIdx];
    const slot = $(`ai-mistake-slot-${mistakeIdx}`);
    if (!m || !slot) return;

    await askAiTutorForItem({
      itemType: 'mock',
      item: {
        id: m.id,
        hanzi: m.prompt,
        meaning: m.correctAnswer || (m.options && m.options[m.answerIndex]) || m.sampleAnswer || '',
        explanation: m.explanation || m.passage || '',
      },
      slot,
      btn,
      feature: 'ai_tutor_mock',
      cacheId: m.id,
      cacheScope: 'user',
    });
  }

  // --------------------------------------------------------------------------
  // API Modal Handlers
  // --------------------------------------------------------------------------
  function openApiModal() {
    if (!isAdmin()) {
      showToast('Chỉ Admin mới có quyền cấu hình Gemini API.', 'warning');
      return;
    }
    const modal = $('modal-api');
    if (!modal) return;
    if ($('input-proxy-url')) {
      $('input-proxy-url').value = apiConfig.proxyUrl || DEFAULT_PROXY_URL || '';
    }
    if ($('select-gemini-model')) $('select-gemini-model').value = apiConfig.model || DEFAULT_GEMINI_MODEL;
    if ($('checkbox-use-grounding')) {
      $('checkbox-use-grounding').checked = Boolean(apiConfig.useGrounding);
    }
    if ($('api-test-status')) {
      const effectiveProxy = getEffectiveProxyUrl();
      $('api-test-status').textContent = effectiveProxy
        ? `Đang kết nối an toàn qua Cloudflare Proxy (${apiConfig.model}). API Key được bảo vệ trên server.`
        : 'Chưa cấu hình Proxy URL.';
      $('api-test-status').className = 'api-test-status';
    }
    modal.classList.remove('hidden');
  }

  function closeApiModal() {
    const modal = $('modal-api');
    if (modal) modal.classList.add('hidden');
  }

  async function testApiConnection() {
    const proxyUrl = ($('input-proxy-url')?.value || '').trim().replace(/\/+$/, '');
    const model = $('select-gemini-model')?.value || DEFAULT_GEMINI_MODEL;
    const useGrounding = Boolean($('checkbox-use-grounding')?.checked);
    const statusEl = $('api-test-status');
    const btn = $('btn-test-api');

    if (!proxyUrl && !DEFAULT_PROXY_URL) {
      if (statusEl) {
        statusEl.textContent = 'Vui lòng nhập Cloudflare Worker Proxy URL trước khi kiểm tra.';
        statusEl.className = 'api-test-status error';
      }
      return;
    }

    setButtonLoading(btn, true, '⏳ Đang kiểm tra...');
    if (statusEl) {
      statusEl.textContent = 'Đang kết nối qua Cloudflare Worker Proxy...';
      statusEl.className = 'api-test-status';
    }

    try {
      const res = await callGeminiJSON({
        prompt: 'Trả về JSON đúng dạng {"ok": true, "greeting": "你好"}',
        useGrounding,
        overrideKey: '',
        overrideModel: model,
        overrideProxy: proxyUrl || DEFAULT_PROXY_URL || '',
      });
      if (statusEl) {
        statusEl.textContent = `Kết nối thành công (${model} · qua Proxy)! Phản hồi: ${res.greeting || 'OK'}`;
        statusEl.className = 'api-test-status success';
      }
      showToast('Kết nối Gemini AI thành công!', 'success');
    } catch (err) {
      if (statusEl) {
        statusEl.textContent = `${err.message}`;
        statusEl.className = 'api-test-status error';
      }
    } finally {
      setButtonLoading(btn, false);
    }
  }

  // --------------------------------------------------------------------------
  // Render All & Event Binding
  // --------------------------------------------------------------------------
  function renderAll() {
    renderHeaderControls();
    renderDashboard();
    renderFlashcardView();
    renderGrammarPanel();
    renderNewsPanel();
    renderMistakesNotebook();
    renderMockLobbyMeta();
    renderMockScoreHistory();
    renderHskkLobby();
    renderChatPanel();
    if (activeTab === 'writing') ensureWritingLoaded();
    PlatformUI?.renderAll();
  }

  function bindEvents() {
    // Header toggles
    $('btn-toggle-pinyin')?.addEventListener('click', () => {
      state.hidePinyin = !state.hidePinyin;
      saveState();
      renderHeaderControls();
    });

    $('btn-toggle-meaning')?.addEventListener('click', () => {
      state.hideMeaning = !state.hideMeaning;
      saveState();
      renderHeaderControls();
    });

    $('btn-export-json')?.addEventListener('click', exportLearningData);
    $('btn-admin-export-json')?.addEventListener('click', exportLearningData);
    const triggerImport = () => {
      if (!isAdmin()) {
        showToast('Chỉ Admin mới có quyền nhập dữ liệu JSON.', 'warning');
        return;
      }
      $('input-import-json')?.click();
    };
    $('btn-import-json')?.addEventListener('click', triggerImport);
    $('btn-admin-import-json')?.addEventListener('click', triggerImport);
    $('input-import-json')?.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (file) importLearningData(file);
      e.target.value = '';
    });

    $('btn-admin-users')?.addEventListener('click', openAdminUsersModal);
    $('btn-close-admin-users-modal')?.addEventListener('click', closeAdminUsersModal);
    $('modal-admin-users')?.addEventListener('click', (e) => {
      if (e.target === $('modal-admin-users')) closeAdminUsersModal();
    });
    $('btn-admin-users-refresh')?.addEventListener('click', fetchAdminUsers);
    $('input-admin-users-search')?.addEventListener('input', renderAdminUsersList);
    $('admin-users-list')?.addEventListener('click', (e) => {
      const openReset = e.target.closest('[data-open-reset]');
      if (openReset) {
        const uid = openReset.dataset.openReset;
        adminUsersActivePanel =
          adminUsersActivePanel?.type === 'reset' && adminUsersActivePanel.userId === uid
            ? null
            : { type: 'reset', userId: uid };
        renderAdminUsersList();
        return;
      }

      const openDelete = e.target.closest('[data-open-delete]');
      if (openDelete) {
        const uid = openDelete.dataset.openDelete;
        adminUsersActivePanel =
          adminUsersActivePanel?.type === 'delete' && adminUsersActivePanel.userId === uid
            ? null
            : { type: 'delete', userId: uid };
        renderAdminUsersList();
        return;
      }

      const cancelBtn = e.target.closest('[data-cancel-inline]');
      if (cancelBtn) {
        adminUsersActivePanel = null;
        renderAdminUsersList();
        return;
      }

      const submitReset = e.target.closest('[data-submit-reset]');
      if (submitReset) {
        const uid = submitReset.dataset.submitReset;
        const input = $(`input-admin-reset-${uid}`);
        handleAdminResetUserPassword(uid, input?.value || '', submitReset);
        return;
      }

      const confirmDel = e.target.closest('[data-confirm-delete]');
      if (confirmDel) {
        const uid = confirmDel.dataset.confirmDelete;
        const uname = confirmDel.dataset.deleteUsername || '';
        handleAdminDeleteUser(uid, uname, confirmDel);
      }
    });
    $('admin-users-list')?.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter') return;
      const input = e.target.closest('[data-reset-input]');
      if (!input) return;
      e.preventDefault();
      const uid = input.dataset.resetInput;
      const btn = input.closest('.admin-user-inline-form')?.querySelector('[data-submit-reset]');
      handleAdminResetUserPassword(uid, input.value || '', btn);
    });

    $('btn-open-api-modal')?.addEventListener('click', openApiModal);
    $('btn-admin-open-api')?.addEventListener('click', openApiModal);
    $('btn-admin-logout')?.addEventListener('click', logoutAdmin);

    $('btn-user-auth')?.addEventListener('click', () => openUserAuthModal());
    $('btn-close-user-auth-modal')?.addEventListener('click', closeUserAuthModal);
    $('modal-user-auth')?.addEventListener('click', (e) => {
      if (e.target === $('modal-user-auth')) closeUserAuthModal();
    });
    $('tab-auth-login')?.addEventListener('click', () => switchAuthTab('login'));
    $('tab-auth-register')?.addEventListener('click', () => switchAuthTab('register'));
    $('btn-toggle-login-pass')?.addEventListener('click', () => {
      const input = $('input-login-password');
      const toggle = $('btn-toggle-login-pass');
      if (!input) return;
      const show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      if (toggle) toggle.textContent = show ? 'Ẩn' : 'Hiện';
    });
    $('btn-toggle-reg-pass')?.addEventListener('click', () => {
      const input = $('input-reg-password');
      const toggle = $('btn-toggle-reg-pass');
      if (!input) return;
      const show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      if (toggle) toggle.textContent = show ? 'Ẩn' : 'Hiện';
    });
    $('btn-user-login-submit')?.addEventListener('click', handleUserLogin);
    $('btn-guest-trial')?.addEventListener('click', enterGuestTrialMode);
    $('btn-guest-open-placement')?.addEventListener('click', () => {
      if (PlatformUI?.openPlacementModal) {
        PlatformUI.openPlacementModal();
      } else {
        $('btn-open-placement')?.click();
      }
    });
    $('btn-guest-open-auth')?.addEventListener('click', () => exitGuestTrialToAuth('register'));
    $('input-login-password')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        handleUserLogin();
      }
    });
    $('btn-user-register-submit')?.addEventListener('click', handleUserRegister);
    $('input-reg-confirm')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        handleUserRegister();
      }
    });
    $('btn-sync-progress-now')?.addEventListener('click', () => pushCloudProgress(false));
    $('btn-user-export-json')?.addEventListener('click', exportPersonalData);
    $('btn-user-import-json')?.addEventListener('click', () => $('input-user-import-json')?.click());
    $('input-user-import-json')?.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (file) importPersonalData(file);
      e.target.value = '';
    });
    $('btn-toggle-change-pass')?.addEventListener('click', () => {
      $('panel-change-password')?.classList.toggle('hidden');
    });
    $('btn-change-pass-submit')?.addEventListener('click', handleChangePassword);
    $('btn-toggle-delete-account')?.addEventListener('click', () => {
      $('panel-delete-account')?.classList.toggle('hidden');
    });
    $('btn-delete-account-submit')?.addEventListener('click', handleDeleteOwnAccount);
    function updateThemeToggleButton(theme) {
      const btn = $('btn-toggle-theme');
      if (!btn) return;
      const isDark = theme === 'dark';
      const iconHtml =
        globalThis.HSKIcons?.svg?.(isDark ? 'sun' : 'moon', 15) ||
        (isDark
          ? '<svg class="ui-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>'
          : '<svg class="ui-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>');
      btn.innerHTML = iconHtml;
      btn.setAttribute('title', isDark ? 'Chuyển sang giao diện Sáng' : 'Chuyển sang giao diện Tối');
      btn.setAttribute('aria-label', isDark ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối');
    }

    $('btn-toggle-theme')?.addEventListener('click', () => {
      const isDark = document.documentElement.dataset.theme === 'dark';
      const next = isDark ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      const themeMeta = document.querySelector('meta[name="theme-color"]');
      if (themeMeta) {
        themeMeta.setAttribute('content', next === 'dark' ? '#0b1120' : '#dc2626');
      }
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch (_) {}
      updateThemeToggleButton(next);
      if (hwChars.length && hwChars[hwCharIndex] && $('hanzi-writer-target')) {
        loadWritingChar(hwChars[hwCharIndex]);
      }
    });
    $('ai-role-selector')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-ai-role]');
      if (!btn) return;
      activeAiRole = btn.dataset.aiRole || 'partner';
      $('ai-role-selector')
        ?.querySelectorAll('[data-ai-role]')
        .forEach((b) => {
          const active = b.dataset.aiRole === activeAiRole;
          b.classList.toggle('btn-primary', active);
          b.classList.toggle('btn-outline', !active);
        });
      const roleDesc = AiSvc?.AI_COMPANION_ROLES?.[activeAiRole]?.description;
      if (roleDesc && $('chat-role-subtitle')) {
        $('chat-role-subtitle').textContent = roleDesc;
      }
    });
    $('btn-user-logout')?.addEventListener('click', handleUserLogout);

    $('btn-role-auth')?.addEventListener('click', () => {
      if (isAdmin()) {
        logoutAdmin();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      closeDisplaySettingsModal();
      closeContentReportModal();
      closeUserAuthModal();
      closeApiModal();
      closeAdminUsersModal();
      PlatformUI?.closePlacementModal?.();
      PlatformUI?.closeUnitModal?.();
      PlatformUI?.closeNotificationsModal?.();
      PlatformUI?.closeAdminConsoleModal?.();
    });

    // R1.1 / R1.2 / R1.3 + R2a Offline Media & Content Report Modal Events
    $('btn-a11y-settings')?.addEventListener('click', openDisplaySettingsModal);
    $('btn-close-display-modal')?.addEventListener('click', closeDisplaySettingsModal);
    $('modal-display-settings')?.addEventListener('click', (e) => {
      if (e.target === $('modal-display-settings')) closeDisplaySettingsModal();
    });
    $('btn-download-pinyin-pack')?.addEventListener('click', handleDownloadPinyinOffline);
    $('btn-clear-media-cache')?.addEventListener('click', handleClearMediaOfflineCache);
    $('btn-close-cr-modal')?.addEventListener('click', closeContentReportModal);
    $('btn-cr-cancel')?.addEventListener('click', closeContentReportModal);
    $('modal-content-report')?.addEventListener('click', (e) => {
      if (e.target === $('modal-content-report')) closeContentReportModal();
    });
    $('btn-cr-submit')?.addEventListener('click', submitContentReport);
    document.addEventListener('click', (e) => {
      const reportBtn = e.target.closest('[data-report-item]');
      if (!reportBtn) return;
      const parts = String(reportBtn.dataset.reportItem || '').split(':');
      if (parts.length < 2) return;
      openContentReportModal({
        itemType: parts[0],
        itemId: parts[1],
        level: Number(parts[2]) || state.activeLevel,
        title: reportBtn.dataset.reportTitle || parts[1],
      });
    });
    $('display-font-scale-group')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-font-scale]');
      if (!btn) return;
      updateA11ySettings({ fontScale: btn.dataset.fontScale });
    });
    $('toggle-simple-mode')?.addEventListener('change', (e) => {
      updateA11ySettings({ simpleMode: Boolean(e.target.checked) });
    });
    $('toggle-tone-colors')?.addEventListener('change', (e) => {
      updateA11ySettings({ toneColors: Boolean(e.target.checked) });
    });
    $('select-age-group')?.addEventListener('change', (e) => {
      updateA11ySettings({ ageGroup: e.target.value });
    });
    $('btn-open-auth-overlay')?.addEventListener('click', () => exitGuestTrialToAuth('login'));
    $('btn-reopen-onboarding')?.addEventListener('click', () => {
      closeUserAuthModal();
      showOnboarding(true);
    });

    // Onboarding 3-Step Flow (1 -> 2 -> 3 preserving chosen path)
    $('btn-ob-open-login')?.addEventListener('click', () => exitGuestTrialToAuth('login'));
    $('btn-ob-skip')?.addEventListener('click', () => finishOnboarding({ startTarget: 'dashboard' }));
    $('onboarding-screen')?.addEventListener('click', (e) => {
      const ageBtn = e.target.closest('[data-ob-age]');
      if (ageBtn) {
        const age = ageBtn.dataset.obAge || 'beginner';
        const patch = { ageGroup: age };
        if (age === 'beginner') {
          patch.simpleMode = true;
          patch.fontScale = 'normal';
        } else if (age === 'student') {
          patch.simpleMode = true;
          patch.fontScale = 'large';
        } else if (age === 'senior_work') {
          patch.simpleMode = true;
          patch.fontScale = 'xlarge';
        } else if (age === 'exam') {
          patch.simpleMode = false;
          patch.fontScale = 'normal';
        }
        updateA11ySettings(patch, false);
        return;
      }
      const startBtn = e.target.closest('[data-ob-start]');
      if (startBtn) {
        onboardingChoice = {
          startTarget: startBtn.dataset.obStart || 'learn',
          level: state.activeLevel || 1,
        };
        document.querySelectorAll('#ob-step-2 [data-ob-start], #ob-step-2 [data-ob-level]').forEach((b) => {
          b.classList.remove('is-selected');
        });
        startBtn.classList.add('is-selected');
        goOnboardingStep(3);
        return;
      }
      const lvlBtn = e.target.closest('[data-ob-level]');
      if (lvlBtn) {
        const chosenLvl = Number(lvlBtn.dataset.obLevel) || 1;
        onboardingChoice = { startTarget: 'learn', level: chosenLvl };
        document.querySelectorAll('#ob-step-2 [data-ob-start], #ob-step-2 [data-ob-level]').forEach((b) => {
          b.classList.remove('is-selected');
        });
        lvlBtn.classList.add('is-selected');
        goOnboardingStep(3);
        return;
      }
      const fontBtn = e.target.closest('#ob-step-3 [data-font-scale]');
      if (fontBtn) {
        updateA11ySettings({ fontScale: fontBtn.dataset.fontScale }, false);
      }
    });
    $('ob-simple-mode-checkbox')?.addEventListener('change', (e) => {
      updateA11ySettings({ simpleMode: Boolean(e.target.checked) }, false);
    });
    $('btn-ob-next-1')?.addEventListener('click', () => goOnboardingStep(2));
    $('btn-ob-back-2')?.addEventListener('click', () => goOnboardingStep(1));
    $('btn-ob-to-step3')?.addEventListener('click', () => goOnboardingStep(3));
    $('btn-ob-back-3')?.addEventListener('click', () => goOnboardingStep(2));
    $('btn-ob-finish')?.addEventListener('click', () =>
      finishOnboarding(onboardingChoice || { startTarget: 'learn', level: state.activeLevel || 1 })
    );

    window.addEventListener('offline', () => {
      updateOfflineBanner();
    });
    window.addEventListener('online', () => {
      updateOfflineBanner();
      if (isUserLoggedIn()) {
        DataLoader?.flushPendingSync?.(() => syncCloudProgressSafely())?.then(() => updateOfflineBanner());
      }
    });

    $('btn-close-api-modal')?.addEventListener('click', closeApiModal);
    $('modal-api')?.addEventListener('click', (e) => {
      if (e.target === $('modal-api')) closeApiModal();
    });

    $('btn-test-api')?.addEventListener('click', testApiConnection);
    $('btn-save-api')?.addEventListener('click', () => {
      apiConfig.proxyUrl = ($('input-proxy-url')?.value || '').trim().replace(/\/+$/, '');
      apiConfig.apiKey = '';
      apiConfig.model = $('select-gemini-model')?.value || DEFAULT_GEMINI_MODEL;
      apiConfig.useGrounding = Boolean($('checkbox-use-grounding')?.checked);
      saveApiConfig();
      renderHeaderControls();
      closeApiModal();
      showToast('Đã lưu cấu hình Gemini AI.', 'success');
    });

    $('btn-clear-api')?.addEventListener('click', () => {
      apiConfig = { apiKey: '', proxyUrl: '', model: DEFAULT_GEMINI_MODEL, useGrounding: false };
      localStorage.removeItem(API_CONFIG_KEY);
      if ($('input-proxy-url')) $('input-proxy-url').value = DEFAULT_PROXY_URL || '';
      if ($('api-test-status')) {
        $('api-test-status').textContent = 'Đã đặt lại cấu hình Proxy mặc định.';
        $('api-test-status').className = 'api-test-status';
      }
      renderHeaderControls();
      showToast('Đã đặt lại cấu hình Proxy mặc định.', 'info');
    });

    // Level Switcher (Header Select + Dashboard Pills)
    async function switchActiveLevel(lvl) {
      const target = Number(lvl);
      if (![1, 2, 3, 4, 5, 6].includes(target)) return;
      if (target === state.activeLevel && globalThis.HSK_DEFAULT_DATA?.[target]) return;
      state.activeLevel = target;
      state.activeTopic = 'all';
      fcIndex = 0;
      fcSessionRelearnIds = [];
      hwWord = null;
      selectedNewsId = null;
      if (activeExam) cancelMockExam();
      stopChatMic();
      stopChatReflexTimer();
      stopSpeaking();
      saveState();
      await DataLoader?.ensureLevelPack?.(target).catch(() => null);
      renderAll();
    }

    $('header-level-select')?.addEventListener('change', (e) => {
      switchActiveLevel(Number(e.target.value));
    });

    $('level-switcher')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-level]');
      if (!btn) return;
      switchActiveLevel(Number(btn.dataset.level));
    });

    bindLevelSwitcherRef = switchActiveLevel;

    // Topic Filter Bar
    $('topic-filter-bar')?.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-topic]');
      if (!chip) return;
      state.activeTopic = chip.dataset.topic || 'all';
      fcIndex = 0;
      fcSessionRelearnIds = [];
      saveState();
      renderDashboard();
      renderFlashcardView();
      if (activeTab === 'writing') renderWritingWordList();
    });

    $('btn-update-hsk-live')?.addEventListener('click', handleUpdateHskLive);

    // Main Tabs & Skills Subnav
    $('main-tabs')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-tab]');
      if (!btn) return;
      switchTab(btn.dataset.tab);
    });
    $('skills-subnav')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-skill-tab]');
      if (!btn) return;
      switchTab(btn.dataset.skillTab);
    });

    // Flashcards
    $('fc-practice-tabs')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-fc-view]');
      if (!btn) return;
      switchFlashcardPracticeView(btn.dataset.fcView);
    });
    $('fc-py-batch-size')?.addEventListener('change', (e) => {
      fcPyBatchSize = Number(e.target.value) || 10;
      buildPinyinDrillBatch(false);
      renderPinyinDrillView(false);
    });
    $('fc-py-strict-tone')?.addEventListener('change', (e) => {
      fcPyStrictTone = Boolean(e.target.checked);
      renderPinyinDrillView(false);
    });
    $('btn-fc-py-shuffle')?.addEventListener('click', () => {
      buildPinyinDrillBatch(true);
      renderPinyinDrillView(false);
      showToast('Đã đổi bộ từ luyện gõ Pinyin mới!', 'info');
    });
    $('btn-fc-py-reset')?.addEventListener('click', () => {
      fcPyState = {};
      fcPySrsSaved = false;
      renderPinyinDrillView(false);
    });
    $('btn-fc-py-mark-srs')?.addEventListener('click', () => {
      const correctVocabs = fcPyBatch.filter((v) => fcPyState[v.id]?.status === 'correct');
      if (!correctVocabs.length) {
        showToast('Hãy gõ đúng ít nhất 1 từ trước khi lưu vào SRS.', 'info');
        return;
      }
      const now = Date.now();
      let updated = 0;
      correctVocabs.forEach((v) => {
        if (state.srs[v.id]?.level !== 'mastered') {
          state.srs[v.id] = Core.computeSrsRating(state.srs[v.id], 'mastered', now, 'reading');
          updated += 1;
        }
      });
      fcPySrsSaved = true;
      recordStudyMetric({ cards: updated, minutes: 0 });
      saveState();
      renderDashboard();
      renderFlashcardView(false);
      renderPinyinDrillView(false);
      PlatformUI?.renderAll();
      showToast(`Đã lưu ${correctVocabs.length} từ gõ đúng vào lịch SRS!`, 'success');
    });
    $('fc-py-summary')?.addEventListener('click', (e) => {
      if (e.target.closest('#btn-fc-py-summary-next')) {
        buildPinyinDrillBatch(true);
        renderPinyinDrillView(false);
      }
    });
    $('fc-py-rows')?.addEventListener('input', (e) => {
      const inp = e.target.closest('[data-py-input]');
      if (!inp) return;
      checkPinyinRowInput(inp.dataset.pyInput, inp.value, false);
    });
    $('fc-py-rows')?.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter') return;
      const inp = e.target.closest('[data-py-input]');
      if (!inp) return;
      e.preventDefault();
      checkPinyinRowInput(inp.dataset.pyInput, inp.value, true);
    });
    $('fc-py-rows')?.addEventListener('click', (e) => {
      const speakBtn = e.target.closest('[data-py-speak]');
      if (speakBtn) {
        speakChinese(speakBtn.dataset.pySpeak, fcSpeed);
        return;
      }
      const hintBtn = e.target.closest('[data-py-hint]');
      if (hintBtn) {
        const id = hintBtn.dataset.pyHint;
        if (!fcPyState[id]) fcPyState[id] = { status: 'pending', typed: '', hintShown: false };
        fcPyState[id].hintShown = true;
        renderPinyinDrillView(false);
        return;
      }
      const revealBtn = e.target.closest('[data-py-reveal]');
      if (revealBtn) {
        const id = revealBtn.dataset.pyReveal;
        const prevTyped = fcPyState[id]?.typed || '';
        fcPyState[id] = { status: 'revealed', typed: prevTyped, hintShown: false };
        renderPinyinDrillView(false);
        return;
      }
      const writeBtn = e.target.closest('[data-py-write]');
      if (writeBtn) {
        const v = fcPyBatch.find((item) => item.id === writeBtn.dataset.pyWrite);
        if (v) {
          switchTab('writing');
          loadWritingWord(v.hanzi, v);
        }
      }
    });

    $('btn-add-custom-vocab')?.addEventListener('click', addCustomVocab);
    $('fc-mode-select')?.addEventListener('change', () => {
      fcIndex = 0;
      fcSessionRelearnIds = [];
      renderFlashcardView();
    });
    $('fc-facet-select')?.addEventListener('change', () => {
      renderFlashcardView(false);
    });
    $('fc-search')?.addEventListener('input', () => {
      fcIndex = 0;
      renderFlashcardView();
    });
    $('fc-speed-toggle')?.addEventListener('click', () => {
      fcSpeed = fcSpeed === 1.0 ? 0.75 : 1.0;
      $('fc-speed-toggle').textContent = `Tốc độ: ${fcSpeed === 0.75 ? '0.75x' : '1.0x'}`;
    });

    $('flashcard-card')?.addEventListener('click', (e) => {
      if (e.target.closest('button')) return;
      $('flashcard-card').classList.toggle('is-flipped');
    });

    $('btn-fc-speak-word')?.addEventListener('click', (e) => {
      e.stopPropagation();
      const cur = fcDeck[fcIndex];
      if (cur) speakChinese(cur.hanzi, fcSpeed);
    });
    $('btn-fc-speak-example')?.addEventListener('click', (e) => {
      e.stopPropagation();
      const cur = fcDeck[fcIndex];
      if (cur) speakChinese(cur.example || cur.hanzi, fcSpeed);
    });
    $('fc-back-examples-extra')?.addEventListener('click', (e) => {
      const speakBtn = e.target.closest('[data-speak]');
      if (!speakBtn) return;
      e.stopPropagation();
      speakChinese(speakBtn.dataset.speak, fcSpeed);
    });
    $('btn-fc-jump-write')?.addEventListener('click', (e) => {
      e.stopPropagation();
      const cur = fcDeck[fcIndex];
      if (!cur) return;
      switchTab('writing');
      loadWritingWord(cur.hanzi, cur);
    });
    $('btn-fc-ask-tutor')?.addEventListener('click', (e) => {
      e.stopPropagation();
      const cur = fcDeck[fcIndex];
      const slot = $('fc-ai-tutor-slot');
      if (!cur || !slot) return;
      askAiTutorForItem({
        itemType: 'vocab',
        item: cur,
        slot,
        btn: e.currentTarget,
        feature: 'ai_tutor_vocab',
        cacheId: cur.id,
      });
    });

    $('btn-srs-forgot')?.addEventListener('click', () => rateCurrentCard('forgot'));
    $('btn-srs-vague')?.addEventListener('click', () => rateCurrentCard('vague'));
    $('btn-srs-mastered')?.addEventListener('click', () => rateCurrentCard('mastered'));

    $('btn-fc-prev')?.addEventListener('click', () => {
      if (!fcDeck.length) return;
      fcIndex = (fcIndex - 1 + fcDeck.length) % fcDeck.length;
      renderFlashcardView(false);
    });
    $('btn-fc-next')?.addEventListener('click', () => {
      if (!fcDeck.length) return;
      fcIndex = (fcIndex + 1) % fcDeck.length;
      renderFlashcardView(false);
    });
    $('btn-fc-shuffle')?.addEventListener('click', () => {
      if (fcDeck.length <= 1) return;
      for (let i = fcDeck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [fcDeck[i], fcDeck[j]] = [fcDeck[j], fcDeck[i]];
      }
      fcIndex = 0;
      renderFlashcardView(false);
      showToast('Đã xáo trộn thứ tự thẻ!', 'info');
    });

    $('vocab-list-grid')?.addEventListener('click', (e) => {
      const speakBtn = e.target.closest('[data-speak]');
      if (speakBtn) {
        e.stopPropagation();
        speakChinese(speakBtn.dataset.speak, fcSpeed);
        return;
      }
      const card = e.target.closest('[data-vocab-id]');
      if (!card) return;
      const vocabId = card.dataset.vocabId;
      let idx = fcDeck.findIndex((v) => v.id === vocabId);
      if (idx === -1) {
        if ($('fc-mode-select')) $('fc-mode-select').value = 'all';
        buildFlashcardDeck();
        idx = fcDeck.findIndex((v) => v.id === vocabId);
      }
      if (idx >= 0) {
        fcIndex = idx;
        renderFlashcardView();
        $('flashcard-card')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });

    // Writing Panel
    $('btn-load-custom-hanzi')?.addEventListener('click', () => {
      const val = ($('input-custom-hanzi')?.value || '').trim();
      loadWritingWord(val, null);
    });
    $('input-custom-hanzi')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        loadWritingWord(($('input-custom-hanzi')?.value || '').trim(), null);
      }
    });
    $('hw-word-select-list')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-hanzi]');
      if (!btn) return;
      const data = getLevelData(state.activeLevel);
      const vocabObj = data.vocab.find((v) => v.id === btn.dataset.vocabId) || null;
      loadWritingWord(btn.dataset.hanzi, vocabObj);
    });
    $('hw-char-pills')?.addEventListener('click', (e) => {
      const pill = e.target.closest('[data-char-idx]');
      if (!pill) return;
      const idx = Number(pill.dataset.charIdx);
      if (!Number.isNaN(idx) && hwChars[idx]) {
        hwCharIndex = idx;
        renderCharPills();
        loadWritingChar(hwChars[idx]);
      }
    });

    $('btn-hw-animate')?.addEventListener('click', () => {
      if (hwInstance) hwInstance.animateCharacter();
      else showToast('Chưa tải được Hanzi Writer.', 'error');
    });
    $('btn-hw-loop')?.addEventListener('click', () => {
      if (hwInstance) hwInstance.loopCharacterAnimation();
      else showToast('Chưa tải được Hanzi Writer.', 'error');
    });
    $('btn-hw-quiz')?.addEventListener('click', () => startHwQuiz(false));
    $('btn-hw-memory-quiz')?.addEventListener('click', () => startHwQuiz(true));
    $('btn-hw-outline')?.addEventListener('click', () => {
      hwOutlineVisible = !hwOutlineVisible;
      if (hwInstance) {
        if (hwOutlineVisible) hwInstance.showOutline();
        else hwInstance.hideOutline();
      }
      $('btn-hw-outline').textContent = hwOutlineVisible ? 'Ẩn nét mờ' : 'Hiện nét mờ';
    });
    $('btn-hw-speak')?.addEventListener('click', () => {
      const text = hwWord?.hanzi || hwChars[hwCharIndex] || '';
      if (text) speakChinese(text, fcSpeed);
    });

    // Grammar & Confusables
    $('panel-grammar')?.addEventListener('click', (e) => {
      const speakBtn = e.target.closest('[data-speak]');
      if (speakBtn) {
        speakChinese(speakBtn.dataset.speak, fcSpeed);
        return;
      }
      const toggleBtn = e.target.closest('[data-grammar-toggle]');
      if (toggleBtn) {
        const gId = toggleBtn.dataset.grammarToggle;
        if (state.masteredGrammar[gId]) {
          delete state.masteredGrammar[gId];
        } else {
          state.masteredGrammar[gId] = true;
          recordStudyAction();
        }
        saveState();
        renderDashboard();
        renderGrammarPanel();
        return;
      }
      const aiBtn = e.target.closest('[data-grammar-ai]');
      if (aiBtn) {
        handleAiGrammarExplain(aiBtn.dataset.grammarAi, aiBtn);
        return;
      }
      const drillBtn = e.target.closest('[data-grammar-drill]');
      if (drillBtn) {
        const [gId, oStr] = drillBtn.dataset.grammarDrill.split(':');
        const picked = Number(oStr);
        const data = getLevelData(state.activeLevel);
        const g = data.grammar.find((item) => item.id === gId);
        const fb = $(`grammar-drill-fb-${gId}`);
        if (!g?.drill || !fb) return;
        const container = drillBtn.closest('.grammar-drill');
        container?.querySelectorAll('.option-pill').forEach((b) => {
          b.classList.remove('selected', 'is-correct', 'is-wrong');
        });
        const ok = picked === Number(g.drill.answerIndex);
        drillBtn.classList.add('selected', ok ? 'is-correct' : 'is-wrong');
        window.HSKIcons?.triggerAnswerFeedback?.(drillBtn, ok, '+10 XP');
        fb.textContent = ok
          ? `Chính xác! ${g.drill.explanation || ''}`
          : `Chưa đúng. ${g.drill.explanation || ''}`;
        fb.className = `mistake-retry-feedback ${ok ? 'is-ok' : 'is-err'}`;
        if (ok) {
          recordStudyMetric({ quizzes: 1, minutes: 1 });
          saveState();
          PlatformUI?.renderAll();
        }
      }
    });

    // Mock Test & Mistakes & HSKK
    $('mock-type-tabs')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-mock-mode]');
      if (!btn) return;
      switchMockExamMode(btn.dataset.mockMode);
    });
    $('mock-level-bar')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-mock-level]');
      if (!btn) return;
      const lvl = Number(btn.dataset.mockLevel);
      if (lvl && bindLevelSwitcherRef) {
        bindLevelSwitcherRef(lvl);
      }
    });
    $('mock-hsk30-spec')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-jump-hskk]');
      if (!btn) return;
      activeHskkTier = btn.dataset.jumpHskk || 'so';
      switchMockExamMode('hskk');
    });
    $('btn-mock-fetch-url')?.addEventListener('click', fetchMockExamFromUrl);
    $('btn-mock-import-json')?.addEventListener('click', () => {
      const txt = ($('mock-import-json')?.value || '').trim();
      if (!txt) {
        showToast('Hãy dán nội dung JSON đề thi trước khi thêm.', 'warning');
        return;
      }
      handleImportMockObject(txt);
    });
    $('mock-import-file')?.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => handleImportMockObject(String(reader.result || ''));
      reader.readAsText(file, 'utf8');
      e.target.value = '';
    });
    $('btn-mock-download-template')?.addEventListener('click', () => {
      const tpl = globalThis.HSKK_DATA?.SAMPLE_IMPORT_TEMPLATE;
      if (!tpl) return;
      const blob = new Blob([JSON.stringify(tpl, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'hsk30-mock-template.json';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
    $('mock-imported-list')?.addEventListener('click', (e) => {
      const pickBtn = e.target.closest('[data-pick-imported]');
      if (pickBtn) {
        if ($('mock-exam-select')) $('mock-exam-select').value = `imported:${pickBtn.dataset.pickImported}`;
        showToast('Đã chọn đề vừa nhập! Bấm "Bắt đầu làm bài" để thi.', 'info');
        return;
      }
      const delBtn = e.target.closest('[data-del-imported]');
      if (delBtn) {
        const id = delBtn.dataset.delImported;
        const map = loadImportedExamsMap();
        const key = String(state.activeLevel);
        map[key] = (map[key] || []).filter((ex) => ex.id !== id);
        saveImportedExamsMap(map);
        renderMockLobbyMeta();
        showToast('Đã xóa đề thi đã nhập.', 'info');
      }
    });

    // HSKK Events
    $('hskk-tier-bar')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-hskk-tier]');
      if (!btn) return;
      activeHskkTier = btn.dataset.hskkTier || 'so';
      renderHskkLobby();
    });
    $('btn-start-hskk')?.addEventListener('click', () => startHskkExam());
    $('btn-cancel-hskk')?.addEventListener('click', cancelHskkExam);
    $('btn-submit-hskk')?.addEventListener('click', submitHskkExam);
    $('btn-hskk-back-lobby')?.addEventListener('click', () => {
      cleanupHskkRecordings(window.__lastHskkExamSnap);
      showHskkView('lobby');
    });
    $('btn-hskk-retry')?.addEventListener('click', () => {
      const prev = window.__lastHskkExamSnap;
      if (prev) {
        activeHskkTier = prev.tier.id;
        const examIdx = prev.examIdx;
        cleanupHskkRecordings(prev);
        startHskkExam(examIdx);
      } else {
        showHskkView('lobby');
      }
    });
    $('hskk-questions-container')?.addEventListener('click', (e) => {
      const speakBtn = e.target.closest('[data-hskk-speak]');
      if (speakBtn) {
        speakChinese(speakBtn.dataset.hskkSpeak, Number(speakBtn.dataset.rate) || 1.0);
        return;
      }
      const micBtn = e.target.closest('[data-hskk-mic]');
      if (micBtn) {
        startOrStopHskkMic(micBtn.dataset.hskkMic);
      }
    });
    $('hskk-questions-container')?.addEventListener('input', (e) => {
      const ta = e.target.closest('[data-hskk-text]');
      if (!ta || !activeHskkExam) return;
      const qId = ta.dataset.hskkText;
      if (!activeHskkExam.responses[qId]) activeHskkExam.responses[qId] = { transcript: '', audioUrl: '' };
      activeHskkExam.responses[qId].transcript = ta.value;
      updateHskkHeader();
    });
    $('hskk-result-review')?.addEventListener('click', async (e) => {
      const speakBtn = e.target.closest('[data-hskk-speak]');
      if (speakBtn) {
        speakChinese(speakBtn.dataset.hskkSpeak, Number(speakBtn.dataset.rate) || 1.0);
        return;
      }
      const aiBtn = e.target.closest('[data-hskk-ai-idx]');
      if (!aiBtn) return;
      const idx = Number(aiBtn.dataset.hskkAiIdx);
      const item = window.__lastHskkEval?.itemReviews?.[idx];
      const tierTitle = window.__lastHskkExamSnap?.tier?.title || 'HSKK';
      const slot = $(`hskk-ai-slot-${idx}`);
      if (!item || !slot) return;
      if (!hasAiCredentials()) {
        showToast('Hãy đăng nhập hoặc cấu hình Gemini AI để dùng nhận xét chi tiết.', 'info');
        return;
      }
      setButtonLoading(aiBtn, true, 'Đang chấm...');
      slot.classList.remove('hidden');
      slot.textContent = 'AI đang phân tích bài nói của bạn...';
      try {
        const prompt = `Bạn là giám khảo ${tierTitle}. Hãy nhận xét câu trả lời khẩu ngữ sau của thí sinh:
- Đề bài / Câu mẫu: ${item.promptText}
- Bài nói thí sinh: ${item.userText || '(Thí sinh đã ghi âm nhưng không có bản chép chữ)'}
- Câu mẫu tham khảo: ${item.sampleAnswer}
Hãy trả về JSON: {"score100": 80, "strength": "Điểm tốt bằng tiếng Việt", "fix": "Lỗi ngữ pháp/từ vựng cần sửa và gợi ý nói hay hơn", "betterAnswer": "1 câu tiếng Trung mẫu nâng cấp tự nhiên"}.`;
        const res = await callGeminiJSON({ prompt, useGrounding: false, feature: 'ai_speaking' });
        slot.innerHTML = `
          <div class="ai-tutor-card">
            <div class="ai-tutor-head"><strong>Nhận xét giám khảo ${escapeHtml(tierTitle)} (${Number(res?.score100) || item.pct}/100)</strong></div>
            <p class="ai-tutor-line"><strong>Điểm tốt:</strong> ${escapeHtml(res?.strength || '')}</p>
            <p class="ai-tutor-line"><strong>Cần cải thiện:</strong> ${escapeHtml(res?.fix || '')}</p>
            ${res?.betterAnswer ? `<p class="ai-tutor-line"><strong>Mẫu nói tự nhiên hơn:</strong> <span class="hanzi" lang="zh-Hans">${escapeHtml(res.betterAnswer)}</span></p>` : ''}
          </div>`;
      } catch (err) {
        slot.textContent = `Không thể gọi AI lúc này (${err.message}).`;
      } finally {
        setButtonLoading(aiBtn, false);
      }
    });

    $('btn-start-mock')?.addEventListener('click', startMockExam);
    $('btn-ai-gen-mock')?.addEventListener('click', handleAiGenMock);
    $('btn-open-mistakes')?.addEventListener('click', () => {
      renderMistakesNotebook();
      showMockView('mistakes');
    });
    $('mistake-category-filters')?.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-mistake-cat]');
      if (!chip) return;
      activeMistakeFilter = chip.dataset.mistakeCat || 'all';
      renderMistakesNotebook();
    });
    $('btn-mistakes-back')?.addEventListener('click', () => showMockView('lobby'));
    $('btn-back-lobby')?.addEventListener('click', () => showMockView('lobby'));
    $('btn-submit-exam')?.addEventListener('click', submitMockExam);
    $('btn-cancel-exam')?.addEventListener('click', cancelMockExam);
    $('exam-question-nav')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-jump-qid]');
      if (!btn) return;
      const target = $('exam-questions-container')?.querySelector(
        `.exam-question-card[data-qid="${CSS.escape ? CSS.escape(btn.dataset.jumpQid) : btn.dataset.jumpQid}"]`
      );
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });

    $('exam-questions-container')?.addEventListener('click', (e) => {
      if (!activeExam) return;

      const listenBtn = e.target.closest('[data-speak]');
      if (listenBtn) {
        const rate = Number(listenBtn.dataset.rate) || 1.0;
        speakChinese(listenBtn.dataset.speak, rate);
        return;
      }

      const optBtn = e.target.closest('[data-opt-idx]');
      if (optBtn) {
        const qId = optBtn.dataset.qid;
        const oIdx = Number(optBtn.dataset.optIdx);
        activeExam.answers[qId] = oIdx;
        const card = optBtn.closest('.exam-question-card');
        card?.querySelectorAll('.option-pill').forEach((b) => {
          b.classList.toggle('selected', Number(b.dataset.optIdx) === oIdx);
        });
        updateExamHeader();
        saveActiveExamDraft();
        return;
      }

      const bankChip = e.target.closest('[data-word-idx]');
      if (bankChip) {
        const qId = bankChip.dataset.qid;
        const wIdx = Number(bankChip.dataset.wordIdx);
        if (!Array.isArray(activeExam.answers[qId])) activeExam.answers[qId] = [];
        if (!activeExam.answers[qId].includes(wIdx)) {
          activeExam.answers[qId].push(wIdx);
          refreshWordOrderCard(qId);
          updateExamHeader();
          saveActiveExamDraft();
        }
        return;
      }

      const trayChip = e.target.closest('[data-tray-pos]');
      if (trayChip) {
        const qId = trayChip.dataset.qid;
        const pos = Number(trayChip.dataset.trayPos);
        if (Array.isArray(activeExam.answers[qId])) {
          activeExam.answers[qId].splice(pos, 1);
          refreshWordOrderCard(qId);
          updateExamHeader();
          saveActiveExamDraft();
        }
        return;
      }

      const resetBtn = e.target.closest('[data-reset-qid]');
      if (resetBtn) {
        const qId = resetBtn.dataset.resetQid;
        activeExam.answers[qId] = [];
        refreshWordOrderCard(qId);
        updateExamHeader();
        saveActiveExamDraft();
      }
    });

    window.addEventListener('beforeunload', () => {
      if (activeExam) saveActiveExamDraft();
    });

    $('exam-questions-container')?.addEventListener('input', (e) => {
      const ta = e.target.closest('[data-essay-qid]');
      if (!ta || !activeExam) return;
      const qId = ta.dataset.essayQid;
      activeExam.answers[qId] = ta.value;
      saveActiveExamDraft();
      const q = activeExam.questions.find((item) => item.id === qId);
      const kwRow = $(`kw-row-${qId}`);
      if (q && kwRow && Array.isArray(q.keywords)) {
        kwRow.innerHTML = q.keywords
          .map((kw) => {
            const hit = ta.value.includes(kw);
            return `<span class="keyword-badge ${hit ? 'matched' : ''}">${hit ? '✓ ' : ''}${escapeHtml(kw)}</span>`;
          })
          .join('');
      }
      updateExamHeader();
    });

    $('result-review-list')?.addEventListener('click', (e) => {
      const speakBtn = e.target.closest('[data-speak]');
      if (speakBtn) {
        speakChinese(speakBtn.dataset.speak, 1.0);
        return;
      }
      const aiBtn = e.target.closest('[data-review-ai-idx]');
      if (aiBtn) {
        handleAiReviewExplain(Number(aiBtn.dataset.reviewAiIdx), aiBtn);
      }
    });

    $('mistakes-list')?.addEventListener('click', (e) => {
      const speakBtn = e.target.closest('[data-speak]');
      if (speakBtn) {
        speakChinese(speakBtn.dataset.speak, 1.0);
        return;
      }

      const removeBtn = e.target.closest('[data-mistake-remove]');
      if (removeBtn) {
        const mId = removeBtn.dataset.mistakeRemove;
        state.mistakes = state.mistakes.filter((m) => m.id !== mId);
        if (!state.deletedMistakeIds || typeof state.deletedMistakeIds !== 'object') {
          state.deletedMistakeIds = {};
        }
        state.deletedMistakeIds[mId] = Date.now();
        saveState();
        renderDashboard();
        renderMistakesNotebook();
        showToast('Đã xóa câu hỏi khỏi Sổ lỗi sai!', 'success');
        return;
      }

      const optBtn = e.target.closest('[data-mistake-opt]');
      if (optBtn) {
        const [mIdxStr, oIdxStr] = optBtn.dataset.mistakeOpt.split(':');
        const mIdx = Number(mIdxStr);
        const oIdx = Number(oIdxStr);
        const m = state.mistakes[mIdx];
        const fb = $(`mistake-feedback-${mIdx}`);
        if (!m || !fb) return;
        const ok = oIdx === Number(m.answerIndex);
        window.HSKIcons?.triggerAnswerFeedback?.(optBtn, ok, '+10 XP');
        fb.textContent = ok
          ? `Chính xác! ${m.explanation || ''}`
          : `Chưa đúng, hãy thử chọn đáp án khác nhé.`;
        fb.className = `mistake-retry-feedback ${ok ? 'is-ok' : 'is-err'}`;
        if (ok) recordStudyAction();
        return;
      }

      const checkBtn = e.target.closest('[data-mistake-check]');
      if (checkBtn) {
        const mIdx = Number(checkBtn.dataset.mistakeCheck);
        const m = state.mistakes[mIdx];
        const input = $(`retry-input-${mIdx}`);
        const fb = $(`mistake-feedback-${mIdx}`);
        if (!m || !input || !fb) return;
        const val = input.value.trim();
        if (m.subType === 'word_order') {
          const ok =
            normalizeChineseSentence(val).replace(/[。！？.!?]+$/g, '') ===
            normalizeChineseSentence(m.correctAnswer).replace(/[。！？.!?]+$/g, '');
          fb.textContent = ok
            ? `Chính xác! ${m.correctAnswer}`
            : `Chưa khớp. Đáp án mẫu: ${m.correctAnswer}`;
          fb.className = `mistake-retry-feedback ${ok ? 'is-ok' : 'is-err'}`;
          if (ok) recordStudyAction();
        } else {
          const keywords = Array.isArray(m.keywords) ? m.keywords : [];
          const missing = keywords.filter((kw) => !val.includes(kw));
          const ok = val.length >= 4 && missing.length === 0;
          fb.textContent = ok
            ? `Đã dùng đủ các từ khóa! Câu mẫu tham khảo: ${m.sampleAnswer || ''}`
            : `Còn thiếu từ khóa: ${missing.join(', ')}`;
          fb.className = `mistake-retry-feedback ${ok ? 'is-ok' : 'is-err'}`;
          if (ok) recordStudyAction();
        }
        return;
      }

      const aiBtn = e.target.closest('[data-mistake-ai]');
      if (aiBtn) {
        handleAiMistakeExplain(Number(aiBtn.dataset.mistakeAi), aiBtn);
      }
    });

    // Graded News Reader
    $('news-topic-select')?.addEventListener('change', renderNewsPanel);
    $('btn-ai-gen-news')?.addEventListener('click', handleAiGenNews);
    $('news-speed-toggle')?.addEventListener('click', () => {
      newsSpeed = newsSpeed === 1.0 ? 0.75 : 1.0;
      $('news-speed-toggle').textContent = `Tốc độ: ${newsSpeed === 0.75 ? '0.75x' : '1.0x'}`;
    });
    $('btn-news-speak')?.addEventListener('click', () => {
      const data = getLevelData(state.activeLevel);
      const article = data.news.find((n) => n.id === selectedNewsId);
      if (!article) return;
      const fullText = [
        article.title,
        ...(article.paragraphs || []).map((p) => p.hanzi),
      ].join('。 ');
      speakChinese(fullText, newsSpeed);
    });
    $('btn-news-stop')?.addEventListener('click', stopSpeaking);

    $('news-list-sidebar')?.addEventListener('click', (e) => {
      const item = e.target.closest('[data-news-id]');
      if (!item) return;
      selectedNewsId = item.dataset.newsId;
      stopSpeaking();
      renderNewsPanel();
    });

    let lastLookupTriggerEl = null;
    $('news-reader-content')?.addEventListener('click', (e) => {
      const lookupWordEl = e.target.closest('[data-lookup-word]');
      if (lookupWordEl) {
        lastLookupTriggerEl = lookupWordEl;
        const word = lookupWordEl.dataset.lookupWord;
        const data = getLevelData(state.activeLevel);
        const article = data.news.find((n) => n.id === selectedNewsId);
        const kv = (article?.keyVocab || []).find((k) => k.hanzi === word);
        const vMatch = data.vocab.find((v) => v.hanzi === word);
        const entry = kv || vMatch || { hanzi: word, pinyin: '', meaning: 'Từ vựng trong bài' };
        const pop = $('news-lookup-popover');
        if (pop) {
          pop.classList.remove('hidden');
          pop.innerHTML = `
            <div class="lookup-pop-head">
              <div>
                <strong class="hanzi" lang="zh-Hans">${escapeHtml(entry.hanzi)}</strong>
                ${entry.pinyin ? ` <span class="muted-meta">${escapeHtml(entry.pinyin)}</span>` : ''}
              </div>
              <button type="button" class="btn-icon" data-lookup-close="1" aria-label="Đóng">✕</button>
            </div>
            <div class="lookup-pop-meaning">${escapeHtml(entry.meaning || '')}</div>
            <div class="toolbar-group">
              <button type="button" class="btn btn-outline btn-xs" data-speak="${escapeHtml(entry.hanzi)}">${window.HSKIcons?.svg('volume', { size: 14 }) || ''} Nghe</button>
              <button type="button" class="btn btn-jade-soft btn-xs" data-lookup-save="${escapeHtml(entry.hanzi)}">+ Lưu vào SRS</button>
              <button type="button" class="btn btn-outline btn-xs" data-lookup-ai="${escapeHtml(entry.hanzi)}">${window.HSKIcons?.svg('sparkles', { size: 14 }) || ''} Hỏi Gia sư</button>
            </div>
            <div id="lookup-ai-tutor-slot" class="ai-tutor-slot hidden" aria-live="polite" style="margin-top:0.5rem;"></div>`;
        }
        return;
      }
      const lookupAiBtn = e.target.closest('[data-lookup-ai]');
      if (lookupAiBtn) {
        const word = lookupAiBtn.dataset.lookupAi;
        const data = getLevelData(state.activeLevel);
        const vMatch = data.vocab.find((v) => v.hanzi === word) || { id: word, hanzi: word, meaning: 'Từ vựng bài đọc' };
        const slot = $('lookup-ai-tutor-slot');
        if (slot) {
          askAiTutorForItem({
            itemType: 'vocab',
            item: vMatch,
            slot,
            btn: lookupAiBtn,
            feature: 'ai_tutor_vocab',
            cacheId: vMatch.id || word,
          });
        }
        return;
      }
      if (e.target.closest('[data-lookup-close]')) {
        $('news-lookup-popover')?.classList.add('hidden');
        if (lastLookupTriggerEl && typeof lastLookupTriggerEl.focus === 'function') {
          lastLookupTriggerEl.focus();
          lastLookupTriggerEl = null;
        }
        return;
      }
      const lookupSaveBtn = e.target.closest('[data-lookup-save]');
      if (lookupSaveBtn) {
        const word = lookupSaveBtn.dataset.lookupSave;
        const data = getLevelData(state.activeLevel);
        const article = data.news.find((n) => n.id === selectedNewsId);
        const kvIdx = (article?.keyVocab || []).findIndex((k) => k.hanzi === word);
        if (kvIdx >= 0) {
          saveNewsVocabToFlashcard(kvIdx);
        } else {
          const existing = data.vocab.find((v) => v.hanzi === word);
          if (existing) {
            state.srs[existing.id] = {
              ...(state.srs[existing.id] || {}),
              level: 'vague',
              intervalDays: 0,
              nextReview: Date.now(),
              lastRated: Date.now(),
            };
            saveState();
            renderDashboard();
            renderFlashcardView();
            showToast(`Đã đưa "${word}" vào hàng chờ ôn SRS!`, 'success');
          }
        }
        return;
      }
      if (e.target.closest('#btn-news-save-summary')) {
        const data = getLevelData(state.activeLevel);
        const article = data.news.find((n) => n.id === selectedNewsId);
        if (!article) return;
        const summary = ($('news-summary-input')?.value || '').trim();
        const readSec = newsReadStartedAt ? Math.max(5, Math.round((Date.now() - newsReadStartedAt) / 1000)) : 30;
        if (!state.readingHistory || typeof state.readingHistory !== 'object') state.readingHistory = {};
        state.readingHistory[article.id] = {
          summary,
          readSec,
          completedAt: Date.now(),
        };
        recordStudyMetric({ reading: 1, minutes: Math.max(1, Math.round(readSec / 60)) });
        saveState();
        bgSyncUserApi('/user/sessions', 'POST', {
          skill: 'reading',
          level: state.activeLevel,
          durationSec: readSec,
          itemsCount: 1,
          accuracy: 1,
        });
        PlatformUI?.renderAll();
        showToast('Đã lưu tóm tắt và ghi nhận hoàn thành bài đọc!', 'success');
        return;
      }
      const speakBtn = e.target.closest('[data-speak]');
      if (speakBtn) {
        speakChinese(speakBtn.dataset.speak, newsSpeed);
        return;
      }
      const paraBtn = e.target.closest('[data-speak-news-para]');
      if (paraBtn) {
        const pIdx = Number(paraBtn.dataset.speakNewsPara);
        const data = getLevelData(state.activeLevel);
        const article = data.news.find((n) => n.id === selectedNewsId);
        const para = article?.paragraphs?.[pIdx];
        if (para) speakChinese(para.hanzi, newsSpeed);
        return;
      }
      const saveKvBtn = e.target.closest('[data-save-kv]');
      if (saveKvBtn) {
        saveNewsVocabToFlashcard(Number(saveKvBtn.dataset.saveKv));
        return;
      }
      const quizOpt = e.target.closest('[data-news-quiz]');
      if (quizOpt) {
        const [qIdxStr, oIdxStr] = quizOpt.dataset.newsQuiz.split(':');
        const qIdx = Number(qIdxStr);
        const oIdx = Number(oIdxStr);
        const data = getLevelData(state.activeLevel);
        const article = data.news.find((n) => n.id === selectedNewsId);
        const q = article?.questions?.[qIdx];
        if (!q) return;

        const container = quizOpt.closest('.news-quiz-item');
        container?.querySelectorAll('.news-quiz-opt-btn').forEach((b) => {
          b.classList.remove('selected', 'is-correct', 'is-wrong');
        });
        const isCorrect = oIdx === Number(q.answerIndex);
        quizOpt.classList.add('selected', isCorrect ? 'is-correct' : 'is-wrong');
        window.HSKIcons?.triggerAnswerFeedback?.(quizOpt, isCorrect, '+10 XP');

        const fb = $(`news-quiz-fb-${qIdx}`);
        if (fb) {
          fb.classList.remove('hidden', 'is-ok', 'is-err');
          fb.classList.add(isCorrect ? 'is-ok' : 'is-err');
          fb.textContent = isCorrect
            ? `Chính xác! ${q.explanation || ''}`
            : `Chưa đúng. ${q.explanation || ''}`;
        }
        if (isCorrect) recordStudyAction();
      }
    });

    // 1-on-1 AI Reflex Conversation
    $('chat-scenario-list')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-chat-scenario]');
      if (!btn) return;
      chatSelectedScenarioId = btn.dataset.chatScenario;
      if ($('chat-custom-topic')) $('chat-custom-topic').value = '';
      renderChatPanel();
    });

    $('chat-reflex-select')?.addEventListener('change', (e) => {
      const session = getChatSession(state.activeLevel);
      session.reflexLimit = Number(e.target.value) || 0;
      saveState();
      if (session.messages.length && activeTab === 'chat') {
        startChatReflexTimer();
      } else {
        updateChatTimerDisplay();
      }
    });

    $('chat-auto-speak')?.addEventListener('change', (e) => {
      const session = getChatSession(state.activeLevel);
      session.autoSpeak = Boolean(e.target.checked);
      saveState();
    });

    $('chat-speed-toggle')?.addEventListener('click', () => {
      chatSpeed = chatSpeed === 1.0 ? 0.75 : 1.0;
      $('chat-speed-toggle').textContent = `Tốc độ: ${chatSpeed === 0.75 ? '0.75x' : '1.0x'}`;
    });

    $('btn-chat-start')?.addEventListener('click', startChatSession);
    $('btn-chat-send')?.addEventListener('click', sendChatMessage);
    $('chat-input')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendChatMessage();
      }
    });

    $('btn-chat-mic')?.addEventListener('click', toggleChatMic);
    $('btn-chat-summary')?.addEventListener('click', summarizeChatSession);
    $('btn-chat-clear')?.addEventListener('click', clearChatSession);

    $('btn-chat-toggle-hints')?.addEventListener('click', () => {
      chatHintsOpen = !chatHintsOpen;
      renderChatPanel();
    });

    $('chat-suggestions-list')?.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-chat-hint-idx]');
      if (!chip) return;
      const idx = Number(chip.dataset.chatHintIdx);
      const session = getChatSession(state.activeLevel);
      const lastAi = [...session.messages].reverse().find((m) => m.role === 'ai');
      const hint = lastAi?.suggestions?.[idx];
      if (!hint) return;
      if ($('chat-input')) {
        $('chat-input').value = hint.hanzi;
        $('chat-input').focus();
      }
    });

    $('chat-messages')?.addEventListener('click', (e) => {
      const speakBtn = e.target.closest('[data-chat-speak]');
      if (speakBtn) {
        speakChinese(speakBtn.dataset.chatSpeak, chatSpeed);
      }
    });

    $('chat-summary-box')?.addEventListener('click', (e) => {
      const speakBtn = e.target.closest('[data-chat-speak]');
      if (speakBtn) {
        speakChinese(speakBtn.dataset.chatSpeak, chatSpeed);
        return;
      }
      const saveBtn = e.target.closest('[data-chat-save-phrase]');
      if (saveBtn) {
        saveChatPhraseToFlashcard(Number(saveBtn.dataset.chatSavePhrase));
      }
    });

    // Global Tap-to-Lookup Popover + Radical Same-Family Quick Open
    document.addEventListener('click', (e) => {
      const tokenEl = e.target.closest('.hanzi-lookup-token, [data-lookup-hanzi]');
      if (tokenEl && !e.target.closest('#hanzi-lookup-popover')) {
        const word = tokenEl.dataset.lookupHanzi || tokenEl.textContent?.trim();
        let customEntry = null;
        if (activeTab === 'news') {
          const data = getLevelData(state.activeLevel);
          const article = data.news.find((n) => n.id === selectedNewsId);
          customEntry = (article?.keyVocab || []).find((k) => k.hanzi === word) || null;
        }
        openHanziLookupPopover(word, tokenEl, customEntry);
        return;
      }

      const sameRadBtn = e.target.closest('.same-radical-pill[data-same-radical-word]');
      if (sameRadBtn) {
        const targetWord = sameRadBtn.dataset.sameRadicalWord;
        const vocabPool = lookupDictIndex?.allVocab?.length
          ? lookupDictIndex.allVocab
          : getLevelData(state.activeLevel).vocab || [];
        const matched = vocabPool.find((v) => v.hanzi === targetWord) || null;
        if (sameRadBtn.closest('#panel-writing')) {
          loadWritingWord(targetWord, matched);
        } else {
          openHanziLookupPopover(targetWord, sameRadBtn, matched);
        }
        return;
      }

      const pop = $('hanzi-lookup-popover');
      if (!pop || pop.classList.contains('hidden')) return;

      if (e.target.closest('[data-pop-close]')) {
        closeHanziLookupPopover();
        return;
      }

      const addSrsBtn = e.target.closest('[data-pop-add-srs]');
      if (addSrsBtn) {
        const targetHanzi = addSrsBtn.dataset.popAddSrs;
        const info = HanziLookup ? HanziLookup.lookupWord(targetHanzi, lookupDictIndex) : null;
        const entry = info?.entry || { id: `lookup:${targetHanzi}`, hanzi: targetHanzi, pinyin: '', meaning: '' };
        const srsId = entry.id || `lookup:${targetHanzi}`;
        if (!entry.id) {
          addQuickVocab({ hanzi: targetHanzi, pinyin: entry.pinyin || '', meaning: entry.meaning || 'Từ đã tra nhanh' });
        }
        state.srs[srsId] = state.srs[srsId] || {
          level: 'vague',
          intervalDays: 1,
          nextReview: Date.now(),
          lapses: 0,
          lastRated: Date.now(),
          easeFactor: 2.5,
          reviewsCount: 1,
          lastFacet: 'meaning',
        };
        saveState();
        renderDashboard();
        addSrsBtn.textContent = '✓ Đã có trong SRS';
        addSrsBtn.disabled = true;
        addSrsBtn.classList.remove('btn-jade-soft');
        addSrsBtn.classList.add('btn-outline');
        showToast(`Đã thêm "${targetHanzi}" vào hàng đợi ôn SRS!`, 'success');
        return;
      }

      const writeBtn = e.target.closest('[data-pop-write]');
      if (writeBtn) {
        const targetHanzi = writeBtn.dataset.popWrite;
        const info = HanziLookup ? HanziLookup.lookupWord(targetHanzi, lookupDictIndex) : null;
        closeHanziLookupPopover();
        switchTab('writing');
        loadWritingWord(targetHanzi, info?.entry || null);
        return;
      }

      if (!e.target.closest('#hanzi-lookup-popover')) {
        closeHanziLookupPopover();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeHanziLookupPopover();
        return;
      }
      if ((e.key === 'Enter' || e.key === ' ') && e.target.matches?.('.hanzi-lookup-token, [data-lookup-hanzi]')) {
        e.preventDefault();
        const word = e.target.dataset.lookupHanzi || e.target.textContent?.trim();
        openHanziLookupPopover(word, e.target);
      }
    });
  }

  // --------------------------------------------------------------------------
  // PWA Service Worker & Smart Mobile Install Assistant
  // --------------------------------------------------------------------------
  const INSTALL_DISMISSED_KEY = 'hsk_install_banner_dismissed_v1';
  let deferredInstallPrompt = null;

  function registerPwaServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    if (window.location.protocol !== 'https:' && window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') {
      return;
    }
    const doRegister = () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    };
    if (document.readyState === 'complete') {
      doRegister();
    } else {
      window.addEventListener('load', doRegister, { once: true });
    }
  }

  function detectMobilePlatform() {
    const ua = navigator.userAgent || '';
    const isIpadDesktopUa = navigator.maxTouchPoints > 1 && /Macintosh/i.test(ua);
    const isIos = /iPhone|iPad|iPod/i.test(ua) || isIpadDesktopUa;
    const isAndroid = /Android/i.test(ua);
    const isMobile = isIos || isAndroid || /Mobile/i.test(ua);
    const isInAppBrowser = /(Zalo|FBAN|FBAV|Messenger|Instagram|Line|MicroMessenger|BytedanceWebview|musical_ly|TikTok)/i.test(ua);
    const isChromeIos = isIos && /CriOS/i.test(ua);
    const isStandalone =
      (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
      window.navigator.standalone === true;

    return { isMobile, isIos, isAndroid, isInAppBrowser, isChromeIos, isStandalone };
  }

  function updateMobileInstallBanner() {
    const banner = $('mobile-install-banner');
    const titleEl = $('mobile-install-title');
    const descEl = $('mobile-install-desc');
    const installBtn = $('btn-mobile-install-action');
    const copyBtn = $('btn-mobile-copy-link');
    if (!banner || !titleEl || !descEl) return;

    const info = detectMobilePlatform();
    let dismissed = false;
    try {
      dismissed = localStorage.getItem(INSTALL_DISMISSED_KEY) === '1';
    } catch (_) {}

    if (info.isStandalone || dismissed || !info.isMobile) {
      banner.classList.add('hidden');
      return;
    }

    if (installBtn) installBtn.classList.add('hidden');
    if (copyBtn) copyBtn.classList.add('hidden');

    if (info.isInAppBrowser) {
      titleEl.textContent = 'Mở bằng trình duyệt để lưu thành App';
      if (info.isIos) {
        descEl.textContent = 'Đang mở trong ứng dụng chat: bấm nút ⋯ → Mở bằng Safari, rồi bấm Chia sẻ ↑ → Thêm vào Màn hình chính.';
      } else {
        descEl.textContent = 'Đang mở trong ứng dụng chat: bấm nút ⋮ ở góc trên → Mở bằng Chrome để cài thành App.';
      }
      if (copyBtn) copyBtn.classList.remove('hidden');
      banner.classList.remove('hidden');
      return;
    }

    if (deferredInstallPrompt) {
      titleEl.textContent = 'Cài HSK Hub thành App trên máy';
      descEl.textContent = 'Bấm nút bên cạnh để thêm biểu tượng App ra màn hình chính và học mượt hơn.';
      if (installBtn) installBtn.classList.remove('hidden');
      banner.classList.remove('hidden');
      return;
    }

    if (info.isIos) {
      titleEl.textContent = 'Lưu HSK Hub thành App trên iPhone';
      descEl.textContent = info.isChromeIos
        ? 'Bấm nút Chia sẻ ↑ ở góc trên bên phải thanh địa chỉ → chọn Thêm vào Màn hình chính.'
        : 'Bấm nút Chia sẻ ↑ ở thanh dưới Safari → chọn Thêm vào Màn hình chính.';
      banner.classList.remove('hidden');
      return;
    }

    if (info.isAndroid) {
      titleEl.textContent = 'Lưu HSK Hub ra màn hình chính';
      descEl.textContent = 'Bấm menu ⋮ ở góc trên Chrome → chọn Thêm vào màn hình chính (hoặc Cài đặt ứng dụng).';
      banner.classList.remove('hidden');
      return;
    }

    banner.classList.add('hidden');
  }

  function initInstallAssistant() {
    registerPwaServiceWorker();

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      updateMobileInstallBanner();
    });

    window.addEventListener('appinstalled', () => {
      deferredInstallPrompt = null;
      const banner = $('mobile-install-banner');
      if (banner) banner.classList.add('hidden');
      showToast('Đã cài HSK Hub lên màn hình chính!', 'success');
    });

    $('btn-mobile-install-action')?.addEventListener('click', async () => {
      if (!deferredInstallPrompt) return;
      deferredInstallPrompt.prompt();
      try {
        const choice = await deferredInstallPrompt.userChoice;
        if (choice && choice.outcome === 'accepted') {
          $('mobile-install-banner')?.classList.add('hidden');
        }
      } catch (_) {}
      deferredInstallPrompt = null;
      updateMobileInstallBanner();
    });

    $('btn-mobile-copy-link')?.addEventListener('click', async () => {
      const url = window.location.href;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(url);
        } else {
          const tmp = document.createElement('input');
          tmp.value = url;
          document.body.appendChild(tmp);
          tmp.select();
          document.execCommand('copy');
          tmp.remove();
        }
        showToast('Đã chép link! Hãy dán vào Safari hoặc Chrome.', 'success');
      } catch (_) {
        showToast('Không tự chép được, hãy bấm nút ⋯ rồi chọn Mở bằng trình duyệt.', 'info');
      }
    });

    $('btn-mobile-install-close')?.addEventListener('click', () => {
      try {
        localStorage.setItem(INSTALL_DISMISSED_KEY, '1');
      } catch (_) {}
      $('mobile-install-banner')?.classList.add('hidden');
    });

    updateMobileInstallBanner();
  }

  // --------------------------------------------------------------------------
  // R6.2 Shared Focus Trap & Keyboard Accessibility for 100% Modals + Popovers
  // --------------------------------------------------------------------------
  function trapFocus(modalEl, triggerEl = null) {
    if (!modalEl || modalEl.dataset.focusTrapBound === '1') return;
    modalEl.dataset.focusTrapBound = '1';
    if (!modalEl.hasAttribute('role')) modalEl.setAttribute('role', 'dialog');
    if (!modalEl.hasAttribute('aria-modal')) modalEl.setAttribute('aria-modal', 'true');
    if (triggerEl) modalEl._lastTriggerEl = triggerEl;

    modalEl.addEventListener('keydown', (e) => {
      if (modalEl.classList.contains('hidden')) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        const closeBtn = modalEl.querySelector('.modal-header .btn-icon, [id^="btn-close-"]');
        if (closeBtn) closeBtn.click();
        else modalEl.classList.add('hidden');
        if (modalEl._lastTriggerEl && typeof modalEl._lastTriggerEl.focus === 'function') {
          modalEl._lastTriggerEl.focus();
          modalEl._lastTriggerEl = null;
        }
        return;
      }
      if (e.key !== 'Tab') return;
      const focusable = Array.from(
        modalEl.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')
      ).filter((el) => el.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });
  }

  function setupModalFocusTrap() {
    document.querySelectorAll('.modal-overlay').forEach((m) => trapFocus(m));
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      const pop = $('news-lookup-popover');
      if (pop && !pop.classList.contains('hidden')) {
        pop.classList.add('hidden');
        return;
      }
      const openModals = Array.from(document.querySelectorAll('.modal-overlay:not(.hidden)'));
      const topModal = openModals[openModals.length - 1];
      if (topModal) {
        const closeBtn = topModal.querySelector('.modal-header .btn-icon, [id^="btn-close-"]');
        if (closeBtn) closeBtn.click();
        else topModal.classList.add('hidden');
      }
    });
  }

  // --------------------------------------------------------------------------
  // Bootstrap (Async Lazy Data Loader + R1 Accessibility & Onboarding)
  // --------------------------------------------------------------------------
  let bindLevelSwitcherRef = null;

  async function init() {
    try {
      const savedTheme = localStorage.getItem(THEME_KEY);
      if (savedTheme === 'dark' || savedTheme === 'light') {
        document.documentElement.dataset.theme = savedTheme;
        const themeMeta = document.querySelector('meta[name="theme-color"]');
        if (themeMeta) {
          themeMeta.setAttribute('content', savedTheme === 'dark' ? '#0b1120' : '#dc2626');
        }
        if ($('btn-toggle-theme')) {
          const isDark = savedTheme === 'dark';
          $('btn-toggle-theme').innerHTML =
            globalThis.HSKIcons?.svg?.(isDark ? 'sun' : 'moon', 15) ||
            (isDark
              ? '<svg class="ui-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>'
              : '<svg class="ui-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>');
          $('btn-toggle-theme').setAttribute('title', isDark ? 'Chuyển sang giao diện Sáng' : 'Chuyển sang giao diện Tối');
          $('btn-toggle-theme').setAttribute('aria-label', isDark ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối');
        }
      }
    } catch (_) {}

    await hydrateUserStorageFromIdb();
    // Apply Accessibility & Gate immediately before async fetch to prevent FOUC
    applyAccessibilityUI(false);
    if (adminSession && adminSession.token && Number(adminSession.expiresAt) > Date.now()) {
      currentRole = 'admin';
    }
    applyRoleUI();
    applyAuthGate();

    await DataLoader?.loadMeta?.().catch(() => null);
    if (DataLoader?.hasLegacySrsKeys?.(state?.srs)) {
      await DataLoader.ensureLegacyVocabMap().catch(() => null);
      state = loadState();
    }
    await DataLoader?.ensureLevelPack?.(state.activeLevel || 1).catch(() => null);

    applyRoleUI();
    applyAuthUI();
    applyAccessibilityUI(Boolean(state.profile?.onboardingCompleted || isUserLoggedIn()));
    bindEvents();
    PlatformUI?.init({
      getState: () => state,
      saveState: (skip) => saveState(skip),
      getLevelData: (lvl) => getLevelData(lvl),
      setLevel: (lvl) => (bindLevelSwitcherRef ? bindLevelSwitcherRef(lvl) : Promise.resolve()),
      renderAll: () => renderAll(),
      renderDashboard: () => renderDashboard(),
      switchTab: (tab) => switchTab(tab),
      openWritingWord: (hanzi, vocab) => {
        switchTab('writing');
        loadWritingWord(hanzi, vocab || null);
      },
      speakChinese: (txt, rate, opts) => speakChinese(txt, rate, opts),
      playStaticAudio: (url, opts) => speechController.playStaticAudio(url, opts),
      speakSandhiContrast: (spec, opts) => speechController.speakSandhiContrast(spec, opts),
      stopSpeaking: () => stopSpeaking(),
      downloadPinyinOfflinePack: () => handleDownloadPinyinOffline(),
      clearMediaOfflineCaches: () => handleClearMediaOfflineCache(),
      openContentReportModal: (info) => openContentReportModal(info),
      callGeminiJSON: (opts) => callGeminiJSON(opts),
      callGeminiText: (prompt, opts) => callGeminiText(prompt, opts),
      showToast: (msg, type) => showToast(msg, type),
      getEffectiveProxyUrl: () => getEffectiveProxyUrl(),
      getAuthToken: () => userSession?.token || '',
      isAdmin: () => isAdmin(),
      getAdminToken: () => adminSession?.token || '',
      escapeHtml: (s) => escapeHtml(s),
      formatTonePinyin: (py) => renderTonePinyinHtml(py),
      recordStudyMetric: (delta) => recordStudyMetric(delta),
      recordMistake: (entry) => recordMistakeEntry(entry),
      reloadCms: () => loadPublishedCmsContent(),
      reloadKnowledge: () => loadPublishedKnowledgeContent(),
      addQuickVocab: (entry) => addQuickVocab(entry),
    });
    setupModalFocusTrap();
    renderAll();
    switchTab('dashboard');
    showMockView('lobby');
    updateOfflineBanner();
    fetch('data/hsk-audio-manifest.json', { cache: 'no-cache' })
      .then((r) => (r.ok ? r.json() : fetch('data/hsk1-audio-manifest.json', { cache: 'no-cache' }).then((r1) => (r1.ok ? r1.json() : null))))
      .then((m) => {
        if (m?.entries && typeof speechController.setStudioAudioMap === 'function') {
          speechController.setStudioAudioMap(m.entries, 'assets/audio');
        }
      })
      .catch(() => {});
    loadPublishedCmsContent();
    loadPublishedKnowledgeContent();
    verifyStoredAdminSession();
    verifyStoredUserSession();
    initInstallAssistant();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
