const HSK_DEFAULT_DATA = {
  1: {
    level: 1,
    title: "HSK 1",
    band: "Sơ cấp (HSK 3.0)",
    examMinutes: 35,
    targetVocab: 500,
    topics: [
      "Đời sống",
      "Gia đình",
      "Số đếm & Thời gian",
      "Ẩm thực",
      "Học tập"
    ],
    vocab: [
      {
        id: "hsk1-v01",
        hanzi: "我",
        pinyin: "wǒ",
        pos: "Đại từ",
        meaning: "Tôi, mình, ta",
        example: "我是越南学生。",
        examplePinyin: "Wǒ shì Yuènán xuésheng.",
        exampleMeaning: "Tôi là học sinh Việt Nam.",
        radicalTip: "Chữ 我 gồm bộ Thủ (扌 - tay) bên trái kết hợp bộ Qua (戈 - vũ khí) bên phải, gợi hình ảnh người cầm giáo tự vệ -> bản thân mình.",
        topic: "Đời sống"
      },
      {
        id: "hsk1-v02",
        hanzi: "朋友",
        pinyin: "péngyou",
        pos: "Danh từ",
        meaning: "Bạn bè, người bạn",
        example: "他是我的好朋友。",
        examplePinyin: "Tā shì wǒ de hǎo péngyou.",
        exampleMeaning: "Anh ấy là bạn tốt của tôi.",
        radicalTip: "朋 ghép từ hai chữ 月 (nguyệt/nhục) đứng song song như hai người bạn kề vai; 友 gồm nét phẩy (𠂇) và bộ Hựu (又 - tay phải), biểu thị hai bàn tay nắm lấy nhau.",
        topic: "Đời sống"
      },
      {
        id: "hsk1-v03",
        hanzi: "高兴",
        pinyin: "gāoxìng",
        pos: "Tính từ",
        meaning: "Vui vẻ, phấn khởi",
        example: "认识你我很高兴。",
        examplePinyin: "Rènshi nǐ wǒ hěn gāoxìng.",
        exampleMeaning: "Rất vui được làm quen với bạn.",
        radicalTip: "高 (bộ Cao - lầu cao) diễn tả tinh thần phấn chấn lên cao; 兴 (bộ Bát 八 ở dưới) gợi hình ảnh nhiều người cùng nâng vật lên vui mừng.",
        topic: "Đời sống"
      },
      {
        id: "hsk1-v04",
        hanzi: "手机",
        pinyin: "shǒujī",
        pos: "Danh từ",
        meaning: "Điện thoại di động",
        example: "我每天用手机学汉语。",
        examplePinyin: "Wǒ měitiān yòng shǒujī xué Hànyǔ.",
        exampleMeaning: "Mỗi ngày tôi dùng điện thoại học tiếng Trung.",
        radicalTip: "手 (bộ Thủ - bàn tay); 机 gồm bộ Mộc (木 - gỗ/cơ cấu) và chữ 几 (cái bàn nhỏ), chỉ máy móc cầm vừa trong lòng bàn tay.",
        topic: "Đời sống"
      },
      {
        id: "hsk1-v05",
        hanzi: "喜欢",
        pinyin: "xǐhuan",
        pos: "Động từ",
        meaning: "Thích, yêu thích",
        example: "我很喜欢听音乐。",
        examplePinyin: "Wǒ hěn xǐhuan tīng yīnyuè.",
        exampleMeaning: "Tôi rất thích nghe nhạc.",
        radicalTip: "喜 có bộ Khẩu (口 - miệng) và bộ Sĩ/Cổ (trống vui), chỉ tiếng cười nói; 欢 có bộ Hựu (又) và bộ Khiếm (欠 - há miệng cười/hát).",
        topic: "Đời sống"
      },
      {
        id: "hsk1-v06",
        hanzi: "爸爸",
        pinyin: "bàba",
        pos: "Danh từ",
        meaning: "Bố, cha",
        example: "我爸爸在医院工作。",
        examplePinyin: "Wǒ bàba zài yīyuàn gōngzuò.",
        exampleMeaning: "Bố tôi làm việc ở bệnh viện.",
        radicalTip: "爸 gồm bộ Phụ (父 - người cha, trên) mang nghĩa cha và chữ 巴 (ba, dưới) biểu âm.",
        topic: "Gia đình"
      },
      {
        id: "hsk1-v07",
        hanzi: "妈妈",
        pinyin: "māma",
        pos: "Danh từ",
        meaning: "Mẹ, má",
        example: "妈妈做的菜很好吃。",
        examplePinyin: "Māma zuò de cài hěn hǎochī.",
        exampleMeaning: "Món ăn mẹ nấu rất ngon.",
        radicalTip: "妈 gồm bộ Nữ (女 - phụ nữ) bên trái biểu nghĩa mẹ và chữ 马 (mǎ - con ngựa) bên phải biểu âm.",
        topic: "Gia đình"
      },
      {
        id: "hsk1-v08",
        hanzi: "家",
        pinyin: "jiā",
        pos: "Danh từ",
        meaning: "Nhà, gia đình",
        example: "我家有四口人。",
        examplePinyin: "Wǒ jiā yǒu sì kǒu rén.",
        exampleMeaning: "Nhà tôi có bốn người.",
        radicalTip: "家 gồm bộ Miên (宀 - mái nhà) ở trên che chở cho bộ Thỉ (豕 - con lợn) ở dưới; người xưa nuôi lợn dưới mái nhà tạo thành gia đình.",
        topic: "Gia đình"
      },
      {
        id: "hsk1-v09",
        hanzi: "哥哥",
        pinyin: "gēge",
        pos: "Danh từ",
        meaning: "Anh trai",
        example: "我哥哥比我高。",
        examplePinyin: "Wǒ gēge bǐ wǒ gāo.",
        exampleMeaning: "Anh trai tôi cao hơn tôi.",
        radicalTip: "哥 là hai chữ 可 (khả) xếp chồng lên nhau, nghĩa gốc là ca hát, sau mượn dùng để chỉ anh trai.",
        topic: "Gia đình"
      },
      {
        id: "hsk1-v10",
        hanzi: "今天",
        pinyin: "jīntiān",
        pos: "Danh từ",
        meaning: "Hôm nay",
        example: "今天天气很好。",
        examplePinyin: "Jīntiān tiānqì hěn hǎo.",
        exampleMeaning: "Hôm nay thời tiết rất đẹp.",
        radicalTip: "今 (chữ Nhân 人 ở trên mái che thời điểm hiện tại); 天 gồm nét Nhất (一) trên chữ Đại (大 - người đứng dưới bầu trời).",
        topic: "Số đếm & Thời gian"
      },
      {
        id: "hsk1-v11",
        hanzi: "明天",
        pinyin: "míngtiān",
        pos: "Danh từ",
        meaning: "Ngày mai",
        example: "明天上午九点我有课。",
        examplePinyin: "Míngtiān shàngwǔ jiǔ diǎn wǒ yǒu kè.",
        exampleMeaning: "Sáng mai lúc chín giờ tôi có tiết học.",
        radicalTip: "明 ghép bộ Nhật (日 - mặt trời) và bộ Nguyệt (月 - mặt trăng) -> sáng rõ, qua đêm nay sang ngày mới sáng rực là ngày mai.",
        topic: "Số đếm & Thời gian"
      },
      {
        id: "hsk1-v12",
        hanzi: "现在",
        pinyin: "xiànzài",
        pos: "Danh từ",
        meaning: "Bây giờ, hiện tại",
        example: "现在几点了？",
        examplePinyin: "Xiànzài jǐ diǎn le?",
        exampleMeaning: "Bây giờ là mấy giờ rồi?",
        radicalTip: "现 gồm bộ Ngọc (王 - viên ngọc) và chữ 见 (kiến - nhìn thấy), hiện ra trước mắt; 在 có bộ Thổ (土 - đất), tồn tại ở hiện tại.",
        topic: "Số đếm & Thời gian"
      },
      {
        id: "hsk1-v13",
        hanzi: "星期",
        pinyin: "xīngqī",
        pos: "Danh từ",
        meaning: "Tuần, thứ (trong tuần)",
        example: "星期六我们去公园。",
        examplePinyin: "Xīngqīliù wǒmen qù gōngyuán.",
        exampleMeaning: "Thứ Bảy chúng tôi đi công viên.",
        radicalTip: "星 có bộ Nhật (日) trên chữ 生 (sinh - tinh tú sáng); 期 có bộ Nguyệt (月 - chu kỳ trăng) bên phải và chữ 其 biểu âm.",
        topic: "Số đếm & Thời gian"
      },
      {
        id: "hsk1-v14",
        hanzi: "两",
        pinyin: "liǎng",
        pos: "Số từ",
        meaning: "Hai (dùng trước lượng từ)",
        example: "我买两个苹果。",
        examplePinyin: "Wǒ mǎi liǎng gè píngguǒ.",
        exampleMeaning: "Tôi mua hai quả táo.",
        radicalTip: "两 hình dáng đối xứng gồm khung ngoài và hai chữ Nhân (人) bên trong, biểu thị một cặp, hai đơn vị.",
        topic: "Số đếm & Thời gian"
      },
      {
        id: "hsk1-v15",
        hanzi: "吃",
        pinyin: "chī",
        pos: "Động từ",
        meaning: "Ăn",
        example: "你想吃什么？",
        examplePinyin: "Nǐ xiǎng chī shénme?",
        exampleMeaning: "Bạn muốn ăn gì?",
        radicalTip: "吃 có bộ Khẩu (口 - cái miệng) bên trái kết hợp chữ 乞 (khất) bên phải -> đưa thức ăn vào miệng.",
        topic: "Ẩm thực"
      },
      {
        id: "hsk1-v16",
        hanzi: "喝",
        pinyin: "hē",
        pos: "Động từ",
        meaning: "Uống",
        example: "请喝一杯茶。",
        examplePinyin: "Qǐng hē yì bēi chá.",
        exampleMeaning: "Mời uống một tách trà.",
        radicalTip: "喝 có bộ Khẩu (口 - miệng) bên trái; bên phải là bộ Nhật (日) và 匃, gợi miệng mở ra uống nước.",
        topic: "Ẩm thực"
      },
      {
        id: "hsk1-v17",
        hanzi: "米饭",
        pinyin: "mǐfàn",
        pos: "Danh từ",
        meaning: "Cơm (gạo nấu chín)",
        example: "中午我吃米饭和鱼。",
        examplePinyin: "Zhōngwǔ wǒ chī mǐfàn hé yú.",
        exampleMeaning: "Buổi trưa tôi ăn cơm và cá.",
        radicalTip: "米 (bộ Mễ) tượng hình hạt gạo trên bông lúa; 饭 gồm bộ Thực (饣 - thức ăn) bên trái và chữ 反 bên phải.",
        topic: "Ẩm thực"
      },
      {
        id: "hsk1-v18",
        hanzi: "水",
        pinyin: "shuǐ",
        pos: "Danh từ",
        meaning: "Nước",
        example: "多喝水对身体好。",
        examplePinyin: "Duō hē shuǐ duì shēntǐ hǎo.",
        exampleMeaning: "Uống nhiều nước tốt cho sức khỏe.",
        radicalTip: "水 là chữ tượng hình (bộ Thủy) mô phỏng dòng suối chảy ở giữa với những gợn sóng hai bên.",
        topic: "Ẩm thực"
      },
      {
        id: "hsk1-v19",
        hanzi: "水果",
        pinyin: "shuǐguǒ",
        pos: "Danh từ",
        meaning: "Hoa quả, trái cây",
        example: "桌子上有很多水果。",
        examplePinyin: "Zhuōzi shàng yǒu hěn duō shuǐguǒ.",
        exampleMeaning: "Trên bàn có rất nhiều hoa quả.",
        radicalTip: "水 (nước); 果 gồm bộ Điền/quả (田) nằm trên bộ Mộc (木 - cây) -> quả mọng nước mọc trên cây.",
        topic: "Ẩm thực"
      },
      {
        id: "hsk1-v20",
        hanzi: "学习",
        pinyin: "xuéxí",
        pos: "Động từ",
        meaning: "Học, học tập",
        example: "我们在图书馆学习。",
        examplePinyin: "Wǒmen zài túshūguǎn xuéxí.",
        exampleMeaning: "Chúng tôi học bài ở thư viện.",
        radicalTip: "学 có bộ Tử (子 - đứa trẻ) dưới mái nhà (冖) tiếp thu tri thức; 习 mô phỏng đôi cánh chim non tập bay đi bay lại (ôn luyện).",
        topic: "Học tập"
      },
      {
        id: "hsk1-v21",
        hanzi: "老师",
        pinyin: "lǎoshī",
        pos: "Danh từ",
        meaning: "Giáo viên, thầy/cô giáo",
        example: "王老师教我们汉语。",
        examplePinyin: "Wáng lǎoshī jiāo wǒmen Hànyǔ.",
        exampleMeaning: "Thầy/cô Vương dạy chúng tôi tiếng Trung.",
        radicalTip: "老 (bộ Lão - người lớn tuổi nhiều kinh nghiệm); 师 gồm nét đứng và bộ Cân (巾 - khăn đội đầu của người chỉ huy/thầy).",
        topic: "Học tập"
      },
      {
        id: "hsk1-v22",
        hanzi: "写",
        pinyin: "xiě",
        pos: "Động từ",
        meaning: "Viết",
        example: "请写你的名字。",
        examplePinyin: "Qǐng xiě nǐ de míngzi.",
        exampleMeaning: "Vui lòng viết tên của bạn.",
        radicalTip: "写 gồm bộ Mịch (冖 - mái che/tờ giấy) ở trên và chữ 与 (dữ - trao truyền) ở dưới -> đặt bút viết xuống giấy.",
        topic: "Học tập"
      },
      {
        id: "hsk1-v23",
        hanzi: "看书",
        pinyin: "kànshū",
        pos: "Động từ",
        meaning: "Đọc sách",
        example: "晚上我喜欢看书。",
        examplePinyin: "Wǎnshang wǒ xǐhuan kànshū.",
        exampleMeaning: "Buổi tối tôi thích đọc sách.",
        radicalTip: "看 ghép bộ Thủ (手 - tay) che trên bộ Mục (目 - mắt) -> đưa tay che nắng để nhìn rõ; 书 tượng hình cuốn sách và cây bút.",
        topic: "Học tập"
      },
      {
        id: "hsk1-v24",
        hanzi: "听",
        pinyin: "tīng",
        pos: "Động từ",
        meaning: "Nghe",
        example: "请听我说。",
        examplePinyin: "Qǐng tīng wǒ shuō.",
        exampleMeaning: "Xin hãy nghe tôi nói.",
        radicalTip: "听 gồm bộ Khẩu (口) bên trái và chữ 斤 (cái rìu) bên phải -> lắng nghe lời nói từ miệng người khác.",
        topic: "Học tập"
      }
    ],
    grammar: [
      {
        id: "hsk1-g01",
        title: "Câu chữ 是 (shì) — Định nghĩa, giới thiệu",
        pattern: "Chủ ngữ + 是 + Danh từ / Cụm danh từ",
        explanation: "Dùng để giới thiệu tên, nghề nghiệp, quốc tịch hoặc xác định danh tính. Phủ định dùng 不是 (bú shì).",
        examples: [
          { hanzi: "我是大学生。", pinyin: "Wǒ shì dàxuéshēng.", meaning: "Tôi là sinh viên đại học." },
          { hanzi: "他不是老师，他是医生。", pinyin: "Tā bú shì lǎoshī, tā shì yīshēng.", meaning: "Anh ấy không phải giáo viên, anh ấy là bác sĩ." }
        ]
      },
      {
        id: "hsk1-g02",
        title: "Câu vị ngữ tính từ với 很 (hěn)",
        pattern: "Chủ ngữ + 很 + Tính từ",
        explanation: "Trong tiếng Trung, tính từ làm vị ngữ thường đi kèm phó từ chỉ mức độ như 很 (rất) để câu tự nhiên, không mang nghĩa so sánh. Phủ định dùng 不 + Tính từ.",
        examples: [
          { hanzi: "今天很热。", pinyin: "Jīntiān hěn rè.", meaning: "Hôm nay nóng." },
          { hanzi: "这个苹果不大。", pinyin: "Zhège píngguǒ bú dà.", meaning: "Quả táo này không to." }
        ]
      },
      {
        id: "hsk1-g03",
        title: "Câu hỏi nghi vấn với 吗 (ma)",
        pattern: "Câu trần thuật + 吗？",
        explanation: "Thêm trợ từ nghi vấn 吗 vào cuối câu trần thuật để biến thành câu hỏi Có/Không mà không cần đảo trật tự từ.",
        examples: [
          { hanzi: "你是中国人吗？", pinyin: "Nǐ shì Zhōngguórén ma?", meaning: "Bạn là người Trung Quốc phải không?" },
          { hanzi: "你喝茶吗？", pinyin: "Nǐ hē chá ma?", meaning: "Bạn có uống trà không?" }
        ]
      },
      {
        id: "hsk1-g04",
        title: "Biểu đạt sở hữu và định ngữ với 的 (de)",
        pattern: "Định ngữ + 的 + Trung tâm ngữ",
        explanation: "Trợ từ kết cấu 的 nối chủ sở hữu hoặc tính chất miêu tả với danh từ đứng sau. Với người thân quen (như 我妈妈), có thể lược bỏ 的.",
        examples: [
          { hanzi: "这是我的汉语书。", pinyin: "Zhè shì wǒ de Hànyǔ shū.", meaning: "Đây là sách tiếng Trung của tôi." },
          { hanzi: "红的苹果很好吃。", pinyin: "Hóng de píngguǒ hěn hǎochī.", meaning: "Quả táo đỏ rất ngon." }
        ]
      },
      {
        id: "hsk1-g05",
        title: "Trạng ngữ chỉ địa điểm với 在 (zài)",
        pattern: "Chủ ngữ + 在 + Địa điểm + Động từ (+ Tân ngữ)",
        explanation: "Khi diễn tả hành động xảy ra ở đâu, cụm '在 + Địa điểm' luôn đặt TRƯỚC động từ chính (ngược với tiếng Việt).",
        examples: [
          { hanzi: "我在家吃饭。", pinyin: "Wǒ zài jiā chīfàn.", meaning: "Tôi ăn cơm ở nhà." },
          { hanzi: "他们在学校学汉语。", pinyin: "Tāmen zài xuéxiào xué Hànyǔ.", meaning: "Họ học tiếng Trung ở trường." }
        ]
      },
      {
        id: "hsk1-g06",
        title: "Câu liên động với 去 / 来 (qù / lái)",
        pattern: "Chủ ngữ + 去 / 来 + Địa điểm + Động từ (mục đích)",
        explanation: "Diễn tả đi/đến đâu đó để làm gì. Động từ chỉ phương hướng 去 (đi) hoặc 来 (đến) đứng trước, hành động mục đích đứng sau.",
        examples: [
          { hanzi: "我去商店买水果。", pinyin: "Wǒ qù shāngdiàn mǎi shuǐguǒ.", meaning: "Tôi đi cửa hàng mua hoa quả." },
          { hanzi: "他来我家看书。", pinyin: "Tā lái wǒ jiā kànshū.", meaning: "Anh ấy đến nhà tôi đọc sách." }
        ]
      }
    ],
    confusables: [
      {
        id: "hsk1-c01",
        pair: "二 vs 两",
        summary: "Đều có nghĩa là số 2, nhưng dùng khác nhau khi đếm số thuần túy hay đứng trước lượng từ.",
        left: {
          term: "二 (èr)",
          usage: "Dùng khi đếm số (1, 2, 3...), số thứ tự, ngày tháng, số điện thoại, số phòng hoặc hàng đơn vị/chục.",
          example: "二月、十二块钱 (Èr yuè, shí'èr kuài qián – Tháng 2, 12 tệ)"
        },
        right: {
          term: "两 (liǎng)",
          usage: "Dùng khi đứng ngay trước lượng từ (个, 本, 杯...) hoặc trước các từ chỉ số lượng lớn như 百, 千, 万.",
          example: "两个学生、两杯水 (Liǎng gè xuésheng, liǎng bēi shuǐ – Hai học sinh, hai cốc nước)"
        }
      },
      {
        id: "hsk1-c02",
        pair: "不 vs 没",
        summary: "Đều là phó từ phủ định, nhưng phân biệt theo thời gian, ý muốn chủ quan và động từ 有.",
        left: {
          term: "不 (bù)",
          usage: "Phủ định ở hiện tại, tương lai, thói quen, tính từ hoặc ý muốn chủ quan. Không dùng với 有.",
          example: "我不喝咖啡。今天不冷。(Wǒ bù hē kāfēi. Jīntiān bù lěng. – Tôi không uống cà phê. Hôm nay không lạnh.)"
        },
        right: {
          term: "没 / 没有 (méi / méiyǒu)",
          usage: "Phủ định việc đã xảy ra trong quá khứ hoặc phủ định sự sở hữu (luôn đi với 有).",
          example: "昨天我没去学校。我没有钱。(Zuótiān wǒ méi qù xuéxiào. Wǒ méiyǒu qián. – Hôm qua tôi không đi học. Tôi không có tiền.)"
        }
      },
      {
        id: "hsk1-c03",
        pair: "哪 vs 那",
        summary: "Mặt chữ gần giống nhau (khác bộ Khẩu 口) và phát âm khác thanh điệu, dễ nhầm khi nghe và đọc.",
        left: {
          term: "哪 (nǎ - thanh 3)",
          usage: "Đại từ nghi vấn dùng để hỏi: 'nào, đâu' (có bộ Khẩu 口 ở bên trái biểu thị mở miệng hỏi).",
          example: "你是哪国人？(Nǐ shì nǎ guó rén? – Bạn là người nước nào?)"
        },
        right: {
          term: "那 (nà - thanh 4)",
          usage: "Đại từ chỉ thị dùng để trỏ vật/người ở xa: 'kia, đó' (không có bộ Khẩu).",
          example: "那是我哥哥的书。(Nà shì wǒ gēge de shū. – Kia là sách của anh trai tôi.)"
        }
      }
    ],
    mockQuestions: [
      {
        id: "hsk1-q01",
        skill: "listening",
        subType: "listening_mcq",
        audioText: "明天上午九点，我和朋友去医院看王老师。",
        audioPinyin: "Míngtiān shàngwǔ jiǔ diǎn, wǒ hé péngyou qù yīyuàn kàn Wáng lǎoshī.",
        prompt: "Nghe đoạn âm thanh và chọn thời gian họ đi thăm thầy Vương:",
        options: [
          "9 giờ sáng ngày mai",
          "9 giờ tối hôm nay",
          "10 giờ sáng ngày mai",
          "8 giờ sáng thứ Bảy"
        ],
        answerIndex: 0,
        explanation: "Câu có '明天上午九点' (Míngtiān shàngwǔ jiǔ diǎn) nghĩa là 9 giờ sáng ngày mai."
      },
      {
        id: "hsk1-q02",
        skill: "listening",
        subType: "listening_mcq",
        audioText: "我不喜欢喝咖啡，我喜欢喝热茶。",
        audioPinyin: "Wǒ bù xǐhuan hē kāfēi, wǒ xǐhuan hē rè chá.",
        prompt: "Người nói thích uống đồ uống nào?",
        options: [
          "Cà phê nóng",
          "Nước lạnh",
          "Trà nóng",
          "Sữa bò"
        ],
        answerIndex: 2,
        explanation: "Người nói nói '不喜欢喝咖啡' (không thích cà phê) và '喜欢喝热茶' (thích uống trà nóng)."
      },
      {
        id: "hsk1-q03",
        skill: "listening",
        subType: "listening_mcq",
        audioText: "我家有四口人：爸爸、妈妈、哥哥和我。",
        audioPinyin: "Wǒ jiā yǒu sì kǒu rén: bàba, māma, gēge hé wǒ.",
        prompt: "Gia đình người nói có bao nhiêu người?",
        options: [
          "3 người",
          "4 người",
          "5 người",
          "2 người"
        ],
        answerIndex: 1,
        explanation: "'我家有四口人' cho biết gia đình có 4 người."
      },
      {
        id: "hsk1-q04",
        skill: "reading",
        subType: "fill_blank",
        passage: "",
        prompt: "我今天买了______苹果，都很甜。",
        promptPinyin: "Wǒ jīntiān mǎi le ______ píngguǒ, dōu hěn tián.",
        options: ["二个", "两个", "两", "二"],
        answerIndex: 1,
        explanation: "Trước lượng từ 个 phải dùng 两 (liǎng), không dùng 二. Đáp án đúng là 两个."
      },
      {
        id: "hsk1-q05",
        skill: "reading",
        subType: "fill_blank",
        passage: "",
        prompt: "王老师每天______图书馆看书。",
        promptPinyin: "Wáng lǎoshī měitiān ______ túshūguǎn kànshū.",
        options: ["是", "有", "在", "和"],
        answerIndex: 2,
        explanation: "Cấu trúc '在 + Địa điểm + Động từ' diễn tả hành động diễn ra ở đâu."
      },
      {
        id: "hsk1-q06",
        skill: "reading",
        subType: "sentence_order",
        passage: "",
        prompt: "Chọn câu sắp xếp đúng trật tự ngữ pháp tiếng Trung:",
        promptPinyin: "Xuǎnzé zhèngquè de jùzi:",
        options: [
          "我汉语学习在学校。",
          "我在学校学习汉语。",
          "学习我在学校汉语。",
          "在学校学习汉语我。"
        ],
        answerIndex: 1,
        explanation: "Trật tự chuẩn là Chủ ngữ (我) + 在 + Địa điểm (学校) + Động từ (学习) + Tân ngữ (汉语)."
      },
      {
        id: "hsk1-q07",
        skill: "reading",
        subType: "passage",
        passage: "今天是星期六，天气很好。早上我和妈妈去超市买了水果和米饭。下午我在家听音乐，还用手机和朋友聊天。",
        prompt: "Theo đoạn văn, buổi chiều nhân vật 'tôi' làm gì?",
        promptPinyin: "Xiàwǔ 'wǒ' zài jiā zuò shénme?",
        options: [
          "Đi siêu thị với mẹ",
          "Đi bệnh viện thăm bạn",
          "Nghe nhạc và nhắn tin với bạn ở nhà",
          "Đến trường học viết chữ Hán"
        ],
        answerIndex: 2,
        explanation: "Đoạn văn nêu rõ: '下午我在家听音乐，还用手机和朋友聊天' (Buổi chiều ở nhà nghe nhạc và trò chuyện với bạn qua điện thoại)."
      },
      {
        id: "hsk1-q08",
        skill: "writing",
        subType: "word_order",
        prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh: 'Tôi rất thích uống trà Trung Quốc.'",
        words: ["我", "很喜欢", "喝", "中国茶。"],
        correctAnswer: "我很喜欢喝中国茶。",
        answerPinyin: "Wǒ hěn xǐhuan hē Zhōngguó chá.",
        explanation: "Chủ ngữ (我) + Phó từ + Động từ (很喜欢) + Cụm động từ tân ngữ (喝中国茶)."
      },
      {
        id: "hsk1-q09",
        skill: "writing",
        subType: "word_order",
        prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh: 'Ngày mai bạn đi Bắc Kinh phải không?'",
        words: ["你", "明天", "去", "北京吗？"],
        correctAnswer: "你明天去北京吗？",
        answerPinyin: "Nǐ míngtiān qù Běijīng ma?",
        explanation: "Thời gian (明天) đứng sau chủ ngữ hoặc đầu câu, trước động từ 去."
      },
      {
        id: "hsk1-q10",
        skill: "writing",
        subType: "keyword_essay",
        prompt: "Viết một đoạn ngắn (2–3 câu) giới thiệu bản thân và sở thích học tập bằng tiếng Trung, có sử dụng đủ 3 từ khóa:",
        keywords: ["学习", "喜欢", "朋友"],
        sampleAnswer: "我叫小明，我是学生。我很喜欢学习汉语。周末我常和朋友一起看书。",
        explanation: "Cần viết câu đúng cấu trúc S + V + O, đảm bảo có mặt 3 từ 学习, 喜欢, 朋友."
      }
    ],
    news: [
      {
        id: "hsk1-n01",
        title: "我的一天",
        titlePinyin: "Wǒ de yì tiān",
        titleMeaning: "Một ngày của tôi",
        category: "Đời sống",
        source: "HSK 1 Graded Reader",
        paragraphs: [
          {
            hanzi: "今天是星期一，早上七点我起床喝水，吃面包。",
            pinyin: "Jīntiān shì xīngqīyī, zǎoshang qī diǎn wǒ qǐchuáng hē shuǐ, chī miànbāo.",
            meaning: "Hôm nay là thứ Hai, bảy giờ sáng tôi thức dậy uống nước và ăn bánh mì."
          },
          {
            hanzi: "上午八点我去学校学习汉语。老师很高兴，同学们也很努力。",
            pinyin: "Shàngwǔ bā diǎn wǒ qù xuéxiào xuéxí Hànyǔ. Lǎoshī hěn gāoxìng, tóngxuémen yě hěn nǔlì.",
            meaning: "Tám giờ sáng tôi đến trường học tiếng Trung. Thầy giáo rất vui, các bạn học cũng rất chăm chỉ."
          },
          {
            hanzi: "晚上六点我回家和爸爸妈妈一起吃米饭，然后看书。",
            pinyin: "Wǎnshang liù diǎn wǒ huí jiā hé bàba māma yìqǐ chī mǐfàn, ránhòu kànshū.",
            meaning: "Sáu giờ tối tôi về nhà ăn cơm cùng bố mẹ, sau đó đọc sách."
          }
        ],
        keyVocab: [
          { hanzi: "星期一", pinyin: "xīngqīyī", meaning: "Thứ Hai" },
          { hanzi: "学习", pinyin: "xuéxí", meaning: "Học tập" },
          { hanzi: "一起", pinyin: "yìqǐ", meaning: "Cùng nhau" }
        ],
        questions: [
          {
            prompt: "Nhân vật 'tôi' đi học vào lúc mấy giờ?",
            options: ["7 giờ sáng", "8 giờ sáng", "6 giờ tối", "9 giờ sáng"],
            answerIndex: 1,
            explanation: "Đoạn 2 viết: '上午八点我去学校学习汉语' (8 giờ sáng đi học)."
          },
          {
            prompt: "Buổi tối nhân vật 'tôi' ăn cơm cùng ai?",
            options: ["Bạn bè", "Thầy giáo", "Bố mẹ", "Anh trai"],
            answerIndex: 2,
            explanation: "Đoạn 3 viết: '和爸爸妈妈一起吃米饭' (ăn cơm cùng bố mẹ)."
          }
        ]
      },
      {
        id: "hsk1-n02",
        title: "用手机学汉语",
        titlePinyin: "Yòng shǒujī xué Hànyǔ",
        titleMeaning: "Dùng điện thoại học tiếng Trung",
        category: "Học tập",
        source: "HSK 1 Graded Reader",
        paragraphs: [
          {
            hanzi: "现在很多学生喜欢用手机学习。手机里有很多汉语词典。",
            pinyin: "Xiànzài hěn duō xuésheng xǐhuan yòng shǒujī xuéxí. Shǒujī lǐ yǒu hěn duō Hànyǔ cídiǎn.",
            meaning: "Bây giờ rất nhiều học sinh thích dùng điện thoại để học. Trong điện thoại có rất nhiều từ điển tiếng Trung."
          },
          {
            hanzi: "每天晚上我用手机听汉语歌，也练习写汉字。",
            pinyin: "Měitiān wǎnshang wǒ yòng shǒujī tīng Hànyǔ gē, yě liànxí xiě Hànzì.",
            meaning: "Mỗi tối tôi dùng điện thoại nghe nhạc Hoa, cũng luyện viết chữ Hán."
          }
        ],
        keyVocab: [
          { hanzi: "手机", pinyin: "shǒujī", meaning: "Điện thoại di động" },
          { hanzi: "汉字", pinyin: "Hànzì", meaning: "Chữ Hán" },
          { hanzi: "练习", pinyin: "liànxí", meaning: "Luyện tập" }
        ],
        questions: [
          {
            prompt: "Học sinh dùng điện thoại để làm gì?",
            options: ["Mua hoa quả", "Học tập và tra từ điển tiếng Trung", "Đi bệnh viện", "Nấu cơm"],
            answerIndex: 1,
            explanation: "Đoạn 1 nêu rõ học sinh dùng điện thoại để học và trong máy có nhiều từ điển tiếng Trung."
          },
          {
            prompt: "Mỗi tối nhân vật 'tôi' luyện tập kỹ năng gì trên điện thoại?",
            options: ["Nghe nhạc Hoa và viết chữ Hán", "Gọi điện cho thầy giáo", "Xem bản đồ", "Đặt vé máy bay"],
            answerIndex: 0,
            explanation: "Đoạn 2 viết: '听汉语歌，也练习写汉字'."
          }
        ]
      }
    ]
  },
  2: {
    level: 2,
    title: "HSK 2",
    band: "Sơ cấp (HSK 3.0)",
    examMinutes: 50,
    targetVocab: 1272,
    topics: [
      "Đời sống",
      "Thời gian & Thời tiết",
      "Ẩm thực",
      "Học tập",
      "Giao thông & Du lịch",
      "Sức khỏe"
    ],
    vocab: [
      {
        id: "hsk2-v01",
        hanzi: "觉得",
        pinyin: "juéde",
        pos: "Động từ",
        meaning: "Cảm thấy, cho rằng",
        example: "我觉得今天的考试不太难。",
        examplePinyin: "Wǒ juéde jīntiān de kǎoshì bú tài nán.",
        exampleMeaning: "Tôi cảm thấy bài thi hôm nay không quá khó.",
        radicalTip: "觉 gồm phần trên 学 (học/giác ngộ) và bộ Kiến (见 - nhìn thấy); 得 gồm bộ Sách (彳 - bước đi) và bộ Thốn (寸 - tay cầm) -> cảm nhận được.",
        topic: "Đời sống"
      },
      {
        id: "hsk2-v02",
        hanzi: "帮助",
        pinyin: "bāngzhù",
        pos: "Động từ / Danh từ",
        meaning: "Giúp đỡ; sự giúp đỡ",
        example: "谢谢你帮助我练习口语。",
        examplePinyin: "Xièxie nǐ bāngzhù wǒ liànxí kǒuyǔ.",
        exampleMeaning: "Cảm ơn bạn đã giúp tôi luyện nói.",
        radicalTip: "帮 có bộ Cân (巾 - tấm vải/áo che chở) ở dưới; 助 gồm 且 (tích tụ) và bộ Lực (力 - sức lực) -> góp sức giúp đỡ.",
        topic: "Đời sống"
      },
      {
        id: "hsk2-v03",
        hanzi: "准备",
        pinyin: "zhǔnbèi",
        pos: "Động từ",
        meaning: "Chuẩn bị, dự định",
        example: "我正在准备下个月的HSK考试。",
        examplePinyin: "Wǒ zhèngzài zhǔnbèi xià gè yuè de HSK kǎoshì.",
        exampleMeaning: "Tôi đang chuẩn bị cho kỳ thi HSK tháng sau.",
        radicalTip: "准 gồm bộ Băng (两点水 冫) và chữ 隹 (chim) -> chuẩn xác; 备 gồm bộ Truy (夂) và chữ 田 -> phòng bị đầy đủ.",
        topic: "Học tập"
      },
      {
        id: "hsk2-v04",
        hanzi: "介绍",
        pinyin: "jièshào",
        pos: "Động từ",
        meaning: "Giới thiệu",
        example: "请让我介绍一下我的家乡。",
        examplePinyin: "Qǐng ràng wǒ jièshào yíxià wǒ de jiāxiāng.",
        exampleMeaning: "Xin hãy để tôi giới thiệu một chút về quê hương tôi.",
        radicalTip: "介 (người đứng giữa làm cầu nối); 绍 có bộ Mịch (纟 - sợi tơ) bên trái kết nối hai bên.",
        topic: "Đời sống"
      },
      {
        id: "hsk2-v05",
        hanzi: "问题",
        pinyin: "wèntí",
        pos: "Danh từ",
        meaning: "Câu hỏi, vấn đề",
        example: "如果有问题，请随时问老师。",
        examplePinyin: "Rúguǒ yǒu wèntí, qǐng suíshí wèn lǎoshī.",
        exampleMeaning: "Nếu có thắc mắc, xin hãy hỏi thầy cô bất cứ lúc nào.",
        radicalTip: "问 gồm bộ Môn (门 - cánh cửa) bên ngoài và bộ Khẩu (口 - miệng) bên trong -> đứng trước cửa cất tiếng hỏi; 题 có bộ Hiệt (页 - trang giấy/đầu đề).",
        topic: "Học tập"
      },
      {
        id: "hsk2-v06",
        hanzi: "意思",
        pinyin: "yìsi",
        pos: "Danh từ",
        meaning: "Ý nghĩa, ý tứ; thú vị",
        example: "这个汉字很有意思。",
        examplePinyin: "Zhège Hànzì hěn yǒu yìsi.",
        exampleMeaning: "Chữ Hán này rất thú vị.",
        radicalTip: "意 gồm âm 音 (âm thanh) trên bộ Tâm (心 - trái tim); 思 gồm 田 (não/ruộng) trên Tâm (心) -> suy nghĩ từ trong lòng.",
        topic: "Học tập"
      },
      {
        id: "hsk2-v07",
        hanzi: "已经",
        pinyin: "yǐjīng",
        pos: "Phó từ",
        meaning: "Đã, rồi",
        example: "火车已经开走了。",
        examplePinyin: "Huǒchē yǐjīng kāizǒu le.",
        exampleMeaning: "Tàu hỏa đã chạy rồi.",
        radicalTip: "已 (đã qua/ngừng); 经 có bộ Mịch (纟 - sợi dây xuyên suốt thời gian) bên trái.",
        topic: "Thời gian & Thời tiết"
      },
      {
        id: "hsk2-v08",
        hanzi: "正在",
        pinyin: "zhèngzài",
        pos: "Phó từ",
        meaning: "Đang (diễn ra)",
        example: "外面正在下大雨。",
        examplePinyin: "Wàimiàn zhèngzài xià dàyǔ.",
        exampleMeaning: "Bên ngoài trời đang mưa to.",
        radicalTip: "正 (đúng lúc, chính giữa); 在 (tồn tại ngay tại thời điểm này).",
        topic: "Thời gian & Thời tiết"
      },
      {
        id: "hsk2-v09",
        hanzi: "晴天",
        pinyin: "qíngtiān",
        pos: "Danh từ",
        meaning: "Trời nắng, ngày nắng đẹp",
        example: "周末是晴天，适合去爬山。",
        examplePinyin: "Zhōumò shì qíngtiān, shìhé qù páshān.",
        exampleMeaning: "Cuối tuần trời nắng đẹp, thích hợp đi leo núi.",
        radicalTip: "晴 gồm bộ Nhật (日 - mặt trời) bên trái và chữ 青 (thanh - bầu trời xanh trong) bên phải.",
        topic: "Thời gian & Thời tiết"
      },
      {
        id: "hsk2-v10",
        hanzi: "阴天",
        pinyin: "yīntiān",
        pos: "Danh từ",
        meaning: "Trời râm, trời nhiều mây",
        example: "今天是阴天，有点儿凉。",
        examplePinyin: "Jīntiān shì yīntiān, yǒudiǎnr liáng.",
        exampleMeaning: "Hôm nay trời âm u, hơi se lạnh.",
        radicalTip: "阴 gồm bộ Phụ (阝 - sườn núi khuất sáng) và bộ Nguyệt (月 - mặt trăng) -> phần râm mát, không nắng.",
        topic: "Thời gian & Thời tiết"
      },
      {
        id: "hsk2-v11",
        hanzi: "地铁",
        pinyin: "dìtiě",
        pos: "Danh từ",
        meaning: "Tàu điện ngầm",
        example: "坐地铁去公司很快。",
        examplePinyin: "Zuò dìtiě qù gōngsī hěn kuài.",
        exampleMeaning: "Đi tàu điện ngầm đến công ty rất nhanh.",
        radicalTip: "地 (bộ Thổ 土 - lòng đất); 铁 (bộ Kim 钅 - kim loại/đường ray sắt) -> đường sắt chạy dưới lòng đất.",
        topic: "Giao thông & Du lịch"
      },
      {
        id: "hsk2-v12",
        hanzi: "公共汽车",
        pinyin: "gōnggòng qìchē",
        pos: "Danh từ",
        meaning: "Xe buýt công cộng",
        example: "你可以坐公共汽车还是打车？",
        examplePinyin: "Nǐ kěyǐ zuò gōnggòng qìchē háishi dǎchē?",
        exampleMeaning: "Bạn có thể đi xe buýt hay bắt taxi?",
        radicalTip: "汽 có bộ Thủy (氵 - hơi nước/nhiên liệu lỏng); 车 (bộ Xa - xe cộ).",
        topic: "Giao thông & Du lịch"
      },
      {
        id: "hsk2-v13",
        hanzi: "旅游",
        pinyin: "lǚyóu",
        pos: "Động từ / Danh từ",
        meaning: "Du lịch",
        example: "今年夏天我想去河内旅游。",
        examplePinyin: "Jīnnián xiàtiān wǒ xiǎng qù Hénèi lǚyóu.",
        exampleMeaning: "Mùa hè này tôi muốn đi Hà Nội du lịch.",
        radicalTip: "旅 có bộ Phương (方 - lá cờ dẫn đoàn người đi xa); 游 có bộ Thủy (氵) gợi việc đi lại thong dong trên sông nước.",
        topic: "Giao thông & Du lịch"
      },
      {
        id: "hsk2-v14",
        hanzi: "机场",
        pinyin: "jīchǎng",
        pos: "Danh từ",
        meaning: "Sân bay",
        example: "我们提前两个小时到机场。",
        examplePinyin: "Wǒmen tíqián liǎng gè xiǎoshí dào jīchǎng.",
        exampleMeaning: "Chúng tôi đến sân bay sớm hai tiếng.",
        radicalTip: "机 (máy móc/máy bay 飞机); 场 có bộ Thổ (土 - bãi đất rộng) -> bãi đất dành cho máy bay.",
        topic: "Giao thông & Du lịch"
      },
      {
        id: "hsk2-v15",
        hanzi: "咖啡",
        pinyin: "kāfēi",
        pos: "Danh từ",
        meaning: "Cà phê",
        example: "早上喝一杯咖啡很有精神。",
        examplePinyin: "Zǎoshang hē yì bēi kāfēi hěn yǒu jīngshen.",
        exampleMeaning: "Buổi sáng uống một ly cà phê rất tỉnh táo.",
        radicalTip: "Cả 咖 và 啡 đều mang bộ Khẩu (口 - miệng) bên trái vì là từ phiên âm đồ uống đưa vào miệng.",
        topic: "Ẩm thực"
      },
      {
        id: "hsk2-v16",
        hanzi: "牛奶",
        pinyin: "niúnǎi",
        pos: "Danh từ",
        meaning: "Sữa bò",
        example: "弟弟每天早上都喝牛奶。",
        examplePinyin: "Dìdi měitiān zǎoshang dōu hē niúnǎi.",
        exampleMeaning: "Em trai mỗi sáng đều uống sữa bò.",
        radicalTip: "牛 (bộ Ngưu - con bò/trâu có hai sừng); 奶 có bộ Nữ (女 - người mẹ/vú nuôi) biểu thị sữa.",
        topic: "Ẩm thực"
      },
      {
        id: "hsk2-v17",
        hanzi: "便宜",
        pinyin: "piányi",
        pos: "Tính từ",
        meaning: "Rẻ (giá cả)",
        example: "这家商店的衣服很便宜。",
        examplePinyin: "Zhè jiā shāngdiàn de yīfu hěn piányi.",
        exampleMeaning: "Quần áo ở cửa hàng này rất rẻ.",
        radicalTip: "便 có bộ Nhân đứng (亻); 宜 có bộ Miên (宀 - mái nhà) trên 且 -> giá cả thuận tiện, hợp túi tiền.",
        topic: "Đời sống"
      },
      {
        id: "hsk2-v18",
        hanzi: "运动",
        pinyin: "yùndòng",
        pos: "Động từ / Danh từ",
        meaning: "Vận động, thể thao",
        example: "经常运动对健康有帮助。",
        examplePinyin: "Jīngcháng yùndòng duì jiànkāng yǒu bāngzhù.",
        exampleMeaning: "Thường xuyên vận động có ích cho sức khỏe.",
        radicalTip: "运 có bộ Quai xước (辶 - bước chân di chuyển); 动 có bộ Lực (力 - dùng sức chuyển động).",
        topic: "Sức khỏe"
      },
      {
        id: "hsk2-v19",
        hanzi: "跑步",
        pinyin: "pǎobù",
        pos: "Động từ",
        meaning: "Chạy bộ",
        example: "我每天早上在公园跑步。",
        examplePinyin: "Wǒ měitiān zǎoshang zài gōngyuán pǎobù.",
        exampleMeaning: "Mỗi sáng tôi chạy bộ ở công viên.",
        radicalTip: "跑 có bộ Túc (⻊ - bàn chân) bên trái và 包 biểu âm; 步 (bộ Chỉ 止 - dấu chân bước tiếp nhau).",
        topic: "Sức khỏe"
      },
      {
        id: "hsk2-v20",
        hanzi: "休息",
        pinyin: "xiūxi",
        pos: "Động từ",
        meaning: "Nghỉ ngơi",
        example: "你太累了，快休息一下吧。",
        examplePinyin: "Nǐ tài lèi le, kuài xiūxi yíxià ba.",
        exampleMeaning: "Bạn mệt quá rồi, mau nghỉ ngơi một chút đi.",
        radicalTip: "休 ghép bộ Nhân đứng (亻 - người) tựa vào bộ Mộc (木 - gốc cây) để nghỉ mát; 息 gồm 自 (mũi) trên 心 (tim) -> điều hòa hơi thở.",
        topic: "Sức khỏe"
      },
      {
        id: "hsk2-v21",
        hanzi: "生病",
        pinyin: "shēngbìng",
        pos: "Động từ",
        meaning: "Bị ốm, đổ bệnh",
        example: "天气变冷了，注意别生病。",
        examplePinyin: "Tiānqì biàn lěng le, zhùyì bié shēngbìng.",
        exampleMeaning: "Trời trở lạnh rồi, chú ý đừng để bị ốm.",
        radicalTip: "病 có bộ Nạch (疒 - cái giường của người bệnh) bao bên ngoài chữ 丙 -> nằm giường dưỡng bệnh.",
        topic: "Sức khỏe"
      },
      {
        id: "hsk2-v22",
        hanzi: "希望",
        pinyin: "xīwàng",
        pos: "Động từ / Danh từ",
        meaning: "Hy vọng, mong muốn",
        example: "我希望明年能去中国留学。",
        examplePinyin: "Wǒ xīwàng míngnián néng qù Zhōngguó liúxué.",
        exampleMeaning: "Tôi hy vọng năm sau có thể sang Trung Quốc du học.",
        radicalTip: "望 có bộ Nguyệt (月) và chữ 王 (người đứng ngước nhìn trăng từ xa) -> ngóng trông, hy vọng.",
        topic: "Học tập"
      }
    ],
    grammar: [
      {
        id: "hsk2-g01",
        title: "Câu so sánh hơn với 比 (bǐ)",
        pattern: "A + 比 + B + Tính từ (+ 一点儿 / 得多)",
        explanation: "Dùng để so sánh A hơn B về tính chất nào đó. Lưu ý KHÔNG thêm 很 trước tính từ; muốn nói hơn một chút dùng 一点儿, hơn nhiều dùng 得多.",
        examples: [
          { hanzi: "今天比昨天冷一点儿。", pinyin: "Jīntiān bǐ zuótiān lěng yìdiǎnr.", meaning: "Hôm nay lạnh hơn hôm qua một chút." },
          { hanzi: "坐地铁比坐公共汽车快得多。", pinyin: "Zuò dìtiě bǐ zuò gōnggòng qìchē kuài de duō.", meaning: "Đi tàu điện ngầm nhanh hơn đi xe buýt nhiều." }
        ]
      },
      {
        id: "hsk2-g02",
        title: "Trợ từ động thái 了 (le) — Hoàn thành động tác",
        pattern: "Chủ ngữ + Động từ + 了 + (Số lượng) + Tân ngữ",
        explanation: "Đặt ngay sau động từ để nhấn mạnh hành động đã xảy ra hoặc hoàn thành. Nếu tân ngữ không có định ngữ/số lượng, thường thêm 了 ở cuối câu hoặc thêm phân câu tiếp theo.",
        examples: [
          { hanzi: "我买了两本汉语书。", pinyin: "Wǒ mǎi le liǎng běn Hànyǔ shū.", meaning: "Tôi đã mua hai quyển sách tiếng Trung." },
          { hanzi: "昨天晚上我喝了一杯牛奶。", pinyin: "Zuótiān wǎnshang wǒ hē le yì bēi niúnǎi.", meaning: "Tối hôm qua tôi đã uống một ly sữa." }
        ]
      },
      {
        id: "hsk2-g03",
        title: "Hành động đang diễn ra với 正在 / 在 ... 呢",
        pattern: "Chủ ngữ + (正)在 + Động từ + (Tân ngữ) + (呢)",
        explanation: "Diễn tả hành động đang tiếp diễn tại thời điểm nói hoặc thời điểm được nhắc đến.",
        examples: [
          { hanzi: "老师正在写汉字呢。", pinyin: "Lǎoshī zhèngzài xiě Hànzì ne.", meaning: "Thầy giáo đang viết chữ Hán đấy." },
          { hanzi: "你在做什么呢？", pinyin: "Nǐ zài zuò shénme ne?", meaning: "Bạn đang làm gì thế?" }
        ]
      },
      {
        id: "hsk2-g04",
        title: "Cấu trúc '因为……所以……' (Vì... nên...)",
        pattern: "因为 + Nguyên nhân, 所以 + Kết quả",
        explanation: "Liên từ biểu thị quan hệ nhân quả. Trong tiếng Trung thường dùng cả cặp 因为...所以..., khác tiếng Việt có thể bỏ bớt một vế.",
        examples: [
          { hanzi: "因为下雨，所以我们不去爬山了。", pinyin: "Yīnwèi xiàyǔ, suǒyǐ wǒmen bú qù páshān le.", meaning: "Vì trời mưa nên chúng tôi không đi leo núi nữa." },
          { hanzi: "因为她每天练习，所以汉语很好。", pinyin: "Yīnwèi tā měitiān liànxí, suǒyǐ Hànyǔ hěn hǎo.", meaning: "Vì cô ấy luyện tập mỗi ngày nên tiếng Trung rất tốt." }
        ]
      },
      {
        id: "hsk2-g05",
        title: "Cấu trúc '虽然……但是……' (Tuy... nhưng...)",
        pattern: "虽然 + Vế 1, 但是 + Vế 2",
        explanation: "Biểu thị quan hệ chuyển ngoặt (tương phản). Lưu ý trong tiếng Trung khi đã dùng 虽然 thì vế sau dùng 但是 (không kết hợp với 'nhưng mà' kiểu thừa).",
        examples: [
          { hanzi: "虽然汉字有点儿难，但是很有意思。", pinyin: "Suīrán Hànzì yǒudiǎnr nán, dànshì hěn yǒu yìsi.", meaning: "Tuy chữ Hán hơi khó nhưng rất thú vị." },
          { hanzi: "虽然今天很忙，但是他还是来帮忙了。", pinyin: "Suīrán jīntiān hěn máng, dànshì tā háishi lái bāngmáng le.", meaning: "Tuy hôm nay rất bận nhưng anh ấy vẫn đến giúp." }
        ]
      },
      {
        id: "hsk2-g06",
        title: "Bổ ngữ kết quả cơ bản (完, 好, 懂, 到)",
        pattern: "Động từ + 完 / 好 / 懂 / 到",
        explanation: "Đặt ngay sau động từ để nêu kết quả của hành động: 完 (xong), 好 (tốt/xong xuôi), 懂 (hiểu), 到 (đến/đạt được).",
        examples: [
          { hanzi: "我看完这本书了。", pinyin: "Wǒ kànwán zhè běn shū le.", meaning: "Tôi đã đọc xong quyển sách này rồi." },
          { hanzi: "你听懂老师的话了吗？", pinyin: "Nǐ tīngdǒng lǎoshī de huà le ma?", meaning: "Bạn đã nghe hiểu lời thầy giáo nói chưa?" }
        ]
      }
    ],
    confusables: [
      {
        id: "hsk2-c01",
        pair: "还是 vs 或者",
        summary: "Đều dịch là 'hay / hoặc', nhưng 还是 dùng trong câu hỏi lựa chọn, còn 或者 dùng trong câu trần thuật.",
        left: {
          term: "还是 (háishi)",
          usage: "Dùng trong câu hỏi lựa chọn (A hay B?) hoặc câu gián tiếp mang ý phân vân chưa quyết định.",
          example: "你想喝茶还是喝咖啡？(Nǐ xiǎng hē chá háishi hē kāfēi? – Bạn muốn uống trà hay uống cà phê?)"
        },
        right: {
          term: "或者 (huòzhě)",
          usage: "Dùng trong câu kể / câu đề nghị đưa ra các phương án khả dĩ (A hoặc B đều được).",
          example: "周末我常在家看书或者跑步。(Zhōumò wǒ cháng zài jiā kànshū huòzhě pǎobù. – Cuối tuần tôi thường đọc sách hoặc chạy bộ.)"
        }
      },
      {
        id: "hsk2-c02",
        pair: "一点儿 vs 有点儿",
        summary: "Đều chỉ mức độ ít ('một chút / hơi'), nhưng vị trí đứng so với tính từ và sắc thái nghĩa khác hẳn nhau.",
        left: {
          term: "一点儿 (yìdiǎnr)",
          usage: "Đứng SAU tính từ (trong câu so sánh/cầu khiến) hoặc TRƯỚC danh từ (một ít cái gì). Mang sắc thái trung tính hoặc tích cực.",
          example: "请慢一点儿说。我喝一点儿水。(Qǐng màn yìdiǎnr shuō. Wǒ hē yìdiǎnr shuǐ. – Xin nói chậm một chút. Tôi uống một ít nước.)"
        },
        right: {
          term: "有点儿 (yǒudiǎnr)",
          usage: "Đứng TRƯỚC tính từ hoặc động từ tâm lý, thường biểu thị sự không hài lòng, phàn nàn nhẹ ('hơi bị...').",
          example: "这件衣服有点儿贵，我有点儿累。(Zhè jiàn yīfu yǒudiǎnr guì, wǒ yǒudiǎnr lèi. – Bộ đồ này hơi đắt, tôi hơi mệt.)"
        }
      },
      {
        id: "hsk2-c03",
        pair: "刚 vs 刚才",
        summary: "Đều nghĩa là 'vừa mới', nhưng 刚 là phó từ (đặt trước động từ), còn 刚才 là danh từ chỉ thời gian.",
        left: {
          term: "刚 (gāng)",
          usage: "Phó từ, chỉ đứng sau chủ ngữ và ngay trước động từ; nhấn mạnh thời gian mới xảy ra không lâu theo cảm nhận người nói.",
          example: "我刚到机场。(Wǒ gāng dào jīchǎng. – Tôi vừa mới đến sân bay.)"
        },
        right: {
          term: "刚才 (gāngcái)",
          usage: "Danh từ thời gian, có thể đứng đầu câu trước chủ ngữ hoặc sau giới từ, chỉ khoảng vài phút trước hiện tại.",
          example: "刚才谁打电话了？(Gāngcái shéi dǎ diànhuà le? – Lúc nãy ai gọi điện thế?)"
        }
      },
      {
        id: "hsk2-c04",
        pair: "能 vs 会",
        summary: "Đều dịch là 'có thể / biết', phân biệt giữa năng lực/điều kiện khách quan với kỹ năng học được.",
        left: {
          term: "能 (néng)",
          usage: "Chỉ khả năng thực tế, điều kiện cho phép hoặc sự cho phép ('có thể làm được lúc này').",
          example: "我今天不忙，能去帮你。(Wǒ jīntiān bù máng, néng qù bāng nǐ. – Hôm nay tôi không bận, có thể đến giúp bạn.)"
        },
        right: {
          term: "会 (huì)",
          usage: "Chỉ kỹ năng thông qua học tập mới biết, hoặc dự đoán khả năng xảy ra trong tương lai.",
          example: "我会说一点儿汉语。明天会下雨。(Wǒ huì shuō yìdiǎnr Hànyǔ. Míngtiān huì xiàyǔ. – Tôi biết nói chút tiếng Trung. Mai trời sẽ mưa.)"
        }
      }
    ],
    mockQuestions: [
      {
        id: "hsk2-q01",
        skill: "listening",
        subType: "listening_mcq",
        audioText: "今天外面虽然是阴天，但是风不大，我们可以去公园跑步。",
        audioPinyin: "Jīntiān wàimiàn suīrán shì yīntiān, dànshì fēng bú dà, wǒmen kěyǐ qù gōngyuán pǎobù.",
        prompt: "Thời tiết hôm nay như thế nào?",
        options: [
          "Trời mưa to và gió lớn",
          "Trời râm nhưng gió không lớn",
          "Trời nắng nóng gay gắt",
          "Trời có tuyết rơi"
        ],
        answerIndex: 1,
        explanation: "Câu nghe có '阴天，但是风不大' (trời râm nhưng gió không lớn)."
      },
      {
        id: "hsk2-q02",
        skill: "listening",
        subType: "listening_mcq",
        audioText: "男：请问，去机场坐地铁快还是坐公共汽车快？女：坐地铁比坐公共汽车快得多。",
        audioPinyin: "Nán: Qǐngwèn, qù jīchǎng zuò dìtiě kuài háishi zuò gōnggòng qìchē kuài? Nǚ: Zuò dìtiě bǐ zuò gōnggòng qìchē kuài de duō.",
        prompt: "Đi sân bay bằng phương tiện nào nhanh hơn?",
        options: [
          "Xe buýt công cộng",
          "Tàu điện ngầm",
          "Đi bộ",
          "Hai phương tiện nhanh như nhau"
        ],
        answerIndex: 1,
        explanation: "Người nữ trả lời '坐地铁比坐公共汽车快得多' (đi tàu điện ngầm nhanh hơn nhiều)."
      },
      {
        id: "hsk2-q03",
        skill: "listening",
        subType: "listening_mcq",
        audioText: "我刚下班，现在有点儿累，想先回家休息一下。",
        audioPinyin: "Wǒ gāng xiàbān, xiànzài yǒudiǎnr lèi, xiǎng xiān huí jiā xiūxi yíxià.",
        prompt: "Tại sao người nói muốn về nhà trước?",
        options: [
          "Vì chưa ăn cơm trưa",
          "Vì phải chuẩn bị đi du lịch",
          "Vì vừa tan làm và hơi mệt",
          "Vì bị ốm nặng phải uống thuốc"
        ],
        answerIndex: 2,
        explanation: "Người nói chia sẻ '刚下班，现在有点儿累' (vừa tan làm, bây giờ hơi mệt)."
      },
      {
        id: "hsk2-q04",
        skill: "reading",
        subType: "fill_blank",
        passage: "",
        prompt: "周末你打算去爬山______去博物馆？",
        promptPinyin: "Zhōumò nǐ dǎsuàn qù páshān ______ qù bówùguǎn?",
        options: ["或者", "还是", "但是", "所以"],
        answerIndex: 1,
        explanation: "Đây là câu hỏi lựa chọn (dấu chấm hỏi cuối câu), phải dùng 还是."
      },
      {
        id: "hsk2-q05",
        skill: "reading",
        subType: "fill_blank",
        passage: "",
        prompt: "这双鞋______贵，能便宜一点儿吗？",
        promptPinyin: "Zhè shuāng xié ______ guì, néng piányi yìdiǎnr ma?",
        options: ["一点儿", "有点儿", "比", "更"],
        answerIndex: 1,
        explanation: "Đứng trước tính từ 贵 với sắc thái hơi chê đắt dùng 有点儿."
      },
      {
        id: "hsk2-q06",
        skill: "reading",
        subType: "sentence_order",
        passage: "",
        prompt: "Chọn câu viết đúng ngữ pháp cho ý 'Tôi cao hơn em trai một chút':",
        promptPinyin: "Xuǎnzé zhèngquè de bǐjiào jù:",
        options: [
          "我比弟弟很高一点儿。",
          "我比弟弟高一点儿。",
          "我高比弟弟一点儿。",
          "弟弟比我一点儿高。"
        ],
        answerIndex: 1,
        explanation: "Trong câu chữ 比 không dùng phó từ mức độ 很; 一点儿 đứng sau tính từ 高."
      },
      {
        id: "hsk2-q07",
        skill: "reading",
        subType: "passage",
        passage: "小李每天早上七点起床，喝一杯牛奶后就去公园跑步。虽然工作很忙，但是他一直坚持运动，所以身体非常健康，很少生病。",
        prompt: "Vì sao Tiểu Lý ít khi bị ốm?",
        promptPinyin: "Wèi shénme Xiǎo Lǐ hěn shǎo shēngbìng?",
        options: [
          "Vì anh ấy không phải đi làm",
          "Vì anh ấy kiên trì vận động mỗi ngày",
          "Vì anh ấy chỉ uống cà phê buổi sáng",
          "Vì anh ấy ngủ đến 9 giờ sáng"
        ],
        answerIndex: 1,
        explanation: "Đoạn văn dùng cấu trúc '虽然...但是...所以...': tuy bận nhưng anh ấy kiên trì vận động nên cơ thể rất khỏe mạnh."
      },
      {
        id: "hsk2-q08",
        skill: "writing",
        subType: "word_order",
        prompt: "Sắp xếp các từ thành câu hoàn chỉnh: 'Hôm nay nóng hơn hôm qua nhiều.'",
        words: ["今天", "比", "昨天", "热得多。"],
        correctAnswer: "今天比昨天热得多。",
        answerPinyin: "Jīntiān bǐ zuótiān rè de duō.",
        explanation: "Mẫu so sánh mức độ lớn: A + 比 + B + Tính từ + 得多."
      },
      {
        id: "hsk2-q09",
        skill: "writing",
        subType: "word_order",
        prompt: "Sắp xếp các từ thành câu hoàn chỉnh: 'Bạn muốn uống trà hay uống cà phê?'",
        words: ["你", "想", "喝茶", "还是", "喝咖啡？"],
        correctAnswer: "你想喝茶还是喝咖啡？",
        answerPinyin: "Nǐ xiǎng hē chá háishi hē kāfēi?",
        explanation: "Câu hỏi lựa chọn đặt 还是 ở giữa hai lựa chọn 喝茶 và 喝咖啡."
      },
      {
        id: "hsk2-q10",
        skill: "writing",
        subType: "keyword_essay",
        prompt: "Viết 3–4 câu kể về kế hoạch cuối tuần của bạn, sử dụng đủ 3 từ khóa sau:",
        keywords: ["准备", "天气", "或者"],
        sampleAnswer: "周末我准备和朋友去公园跑步。如果天气很好，我们就多运动一会儿。如果下雨，我们就在家看书或者听音乐。",
        explanation: "Dùng 或者 trong câu trần thuật đưa phương án thay thế và 准备 cho dự định sắp tới."
      }
    ],
    news: [
      {
        id: "hsk2-n01",
        title: "坐地铁上班更方便",
        titlePinyin: "Zuò dìtiě shàngbān gèng fāngbiàn",
        titleMeaning: "Đi làm bằng tàu điện ngầm tiện lợi hơn",
        category: "Giao thông & Đời sống",
        source: "HSK 2 Graded Reader",
        paragraphs: [
          {
            hanzi: "以前，张先生每天坐公共汽车去公司。早上路上车很多，所以他常常觉得有点儿累。",
            pinyin: "Yǐqián, Zhāng xiānsheng měitiān zuò gōnggòng qìchē qù gōngsī. Zǎoshang lùshang chē hěn duō, suǒyǐ tā chángcháng juéde yǒudiǎnr lèi.",
            meaning: "Trước đây, anh Trương mỗi ngày đi xe buýt đến công ty. Buổi sáng trên đường rất đông xe nên anh ấy thường cảm thấy hơi mệt."
          },
          {
            hanzi: "现在家附近开了新的地铁站。坐地铁比坐公共汽车快得多，也不会堵车。他每天还能多休息二十分钟。",
            pinyin: "Xiànzài jiā fùjìn kāi le xīn de dìtiězhàn. Zuò dìtiě bǐ zuò gōnggòng qìchē kuài de duō, yě bú huì dǔchē. Tā měitiān hái néng duō xiūxi èrshí fēnzhōng.",
            meaning: "Bây giờ gần nhà đã mở ga tàu điện ngầm mới. Đi tàu điện ngầm nhanh hơn đi xe buýt nhiều, lại không bị tắc đường. Mỗi ngày anh còn có thể nghỉ ngơi thêm 20 phút."
          }
        ],
        keyVocab: [
          { hanzi: "地铁", pinyin: "dìtiě", meaning: "Tàu điện ngầm" },
          { hanzi: "方便", pinyin: "fāngbiàn", meaning: "Thuận tiện" },
          { hanzi: "休息", pinyin: "xiūxi", meaning: "Nghỉ ngơi" }
        ],
        questions: [
          {
            prompt: "Trước đây anh Trương đi làm bằng gì?",
            options: ["Tàu điện ngầm", "Xe buýt công cộng", "Xe đạp", "Đi bộ"],
            answerIndex: 1,
            explanation: "Đoạn 1 ghi rõ: '以前，张先生每天坐公共汽车去公司'."
          },
          {
            prompt: "Sau khi có ga tàu điện ngầm mới, mỗi ngày anh Trương tiết kiệm được bao lâu để nghỉ ngơi?",
            options: ["10 phút", "15 phút", "20 phút", "30 phút"],
            answerIndex: 2,
            explanation: "Đoạn 2 viết: '每天还能多休息二十分钟'."
          }
        ]
      },
      {
        id: "hsk2-n02",
        title: "保持健康的小习惯",
        titlePinyin: "Bǎochí jiànkāng de xiǎo xíguàn",
        titleMeaning: "Thói quen nhỏ giúp giữ gìn sức khỏe",
        category: "Sức khỏe",
        source: "HSK 2 Graded Reader",
        paragraphs: [
          {
            hanzi: "现在天气变化很快，有时是晴天，有时突然变阴天或者下雨，很多人容易生病。",
            pinyin: "Xiànzài tiānqì biànhuà hěn kuài, yǒushí shì qíngtiān, yǒushí tūrán biàn yīntiān huòzhě xiàyǔ, hěn duō rén róngyì shēngbìng.",
            meaning: "Gần đây thời tiết thay đổi rất nhanh, lúc nắng lúc bất chợt âm u hoặc đổ mưa, nhiều người dễ bị ốm."
          },
          {
            hanzi: "医生建议大家每天多喝水，早点儿休息。有时间的话，去公园跑步或者散步，对身体很有帮助。",
            pinyin: "Yīshēng jiànyì dàjiā měitiān duō hē shuǐ, zǎodiǎnr xiūxi. Yǒu shíjiān de huà, qù gōngyuán pǎobù huòzhě sànbù, duì shēntǐ hěn yǒu bāngzhù.",
            meaning: "Bác sĩ khuyên mọi người mỗi ngày uống nhiều nước và nghỉ ngơi sớm một chút. Nếu có thời gian, đi công viên chạy bộ hoặc tản bộ rất có ích cho cơ thể."
          }
        ],
        keyVocab: [
          { hanzi: "生病", pinyin: "shēngbìng", meaning: "Bị ốm" },
          { hanzi: "跑步", pinyin: "pǎobù", meaning: "Chạy bộ" },
          { hanzi: "帮助", pinyin: "bāngzhù", meaning: "Giúp ích" }
        ],
        questions: [
          {
            prompt: "Vì sao gần đây nhiều người dễ bị ốm?",
            options: [
              "Vì uống nhiều sữa bò",
              "Vì thời tiết thay đổi nhanh",
              "Vì đi du lịch xa",
              "Vì ăn quá nhiều hoa quả"
            ],
            answerIndex: 1,
            explanation: "Đoạn 1 giải thích do '天气变化很快' (thời tiết thay đổi nhanh)."
          },
          {
            prompt: "Bác sĩ khuyên mọi người nên làm gì nếu có thời gian?",
            options: [
              "Uống cà phê mỗi tối",
              "Chạy bộ hoặc tản bộ ở công viên",
              "Làm việc khuya hơn",
              "Ở nhà xem tivi cả ngày"
            ],
            answerIndex: 1,
            explanation: "Đoạn 2 viết: '去公园跑步或者散步，对身体很有帮助'."
          }
        ]
      }
    ]
  },
  3: {
    level: 3,
    title: "HSK 3",
    band: "Trung cấp (HSK 3.0)",
    examMinutes: 85,
    targetVocab: 2245,
    topics: [
      "Đời sống",
      "Học tập",
      "Công việc",
      "Kỹ thuật",
      "Văn hóa",
      "Môi trường"
    ],
    vocab: [
      {
        id: "hsk3-v01",
        hanzi: "决定",
        pinyin: "juédìng",
        pos: "Động từ / Danh từ",
        meaning: "Quyết định; sự quyết định",
        example: "她决定毕业以后回胡志明市工作。",
        examplePinyin: "Tā juédìng bìyè yǐhòu huí Húzhìmíng Shì gōngzuò.",
        exampleMeaning: "Cô ấy quyết định sau khi tốt nghiệp sẽ về TP. Hồ Chí Minh làm việc.",
        radicalTip: "决 gồm bộ Băng (冫) và chữ 夬 (dứt khoát); 定 gồm bộ Miên (宀 - mái nhà) và chữ 疋 (ổn định vững chắc).",
        topic: "Đời sống"
      },
      {
        id: "hsk3-v02",
        hanzi: "选择",
        pinyin: "xuǎnzé",
        pos: "Động từ / Danh từ",
        meaning: "Lựa chọn",
        example: "面对很多机会，你要认真选择。",
        examplePinyin: "Miànduì hěn duō jīhuì, nǐ yào rènzhēn xuǎnzé.",
        exampleMeaning: "Đối mặt với nhiều cơ hội, bạn cần lựa chọn cẩn thận.",
        radicalTip: "选 có bộ Quai xước (辶 - bước đi chọn hướng); 择 có bộ Thủ (扌 - dùng tay chọn lấy).",
        topic: "Đời sống"
      },
      {
        id: "hsk3-v03",
        hanzi: "习惯",
        pinyin: "xíguàn",
        pos: "Danh từ / Động từ",
        meaning: "Thói quen; quen với",
        example: "我已经习惯了这里的生活节奏。",
        examplePinyin: "Wǒ yǐjīng xíguàn le zhèlǐ de shēnghuó jiézòu.",
        exampleMeaning: "Tôi đã quen với nhịp sống ở đây rồi.",
        radicalTip: "习 (luyện tập lặp đi lặp lại); 惯 gồm bộ Tâm đứng (忄 - tâm tính) và chữ 贯 (xuyên suốt lâu dài).",
        topic: "Đời sống"
      },
      {
        id: "hsk3-v04",
        hanzi: "关心",
        pinyin: "guānxīn",
        pos: "Động từ",
        meaning: "Quan tâm, để ý chăm sóc",
        example: "父母总是非常关心孩子的学习。",
        examplePinyin: "Fùmǔ zǒngshì fēicháng guānxīn háizi de xuéxí.",
        exampleMeaning: "Cha mẹ luôn rất quan tâm đến việc học của con cái.",
        radicalTip: "关 (đóng/liên kết); 心 (bộ Tâm - trái tim) -> đặt người khác vào trong tim mình.",
        topic: "Đời sống"
      },
      {
        id: "hsk3-v05",
        hanzi: "解决",
        pinyin: "jiějué",
        pos: "Động từ",
        meaning: "Giải quyết",
        example: "我们一起讨论怎么解决这个问题。",
        examplePinyin: "Wǒmen yìqǐ tǎolùn zěnme jiějué zhège wèntí.",
        exampleMeaning: "Chúng ta cùng thảo luận cách giải quyết vấn đề này.",
        radicalTip: "解 gồm bộ Giác (角 - sừng), bộ Đao (刀 - dao) và bộ Ngưu (牛) -> mổ xẻ tháo gỡ nút thắt; 决 (quyết định dứt điểm).",
        topic: "Công việc"
      },
      {
        id: "hsk3-v06",
        hanzi: "经验",
        pinyin: "jīngyàn",
        pos: "Danh từ",
        meaning: "Kinh nghiệm",
        example: "这位工程师有十年的工作经验。",
        examplePinyin: "Zhè wèi gōngchéngshī yǒu shí nián de gōngzuò jīngyàn.",
        exampleMeaning: "Vị kỹ sư này có mười năm kinh nghiệm làm việc.",
        radicalTip: "经 có bộ Mịch (纟 - trải qua); 验 gồm bộ Mã (马 - ngựa) và 佥 -> kiểm nghiệm thực tế trên đường dài.",
        topic: "Công việc"
      },
      {
        id: "hsk3-v07",
        hanzi: "机会",
        pinyin: "jīhuì",
        pos: "Danh từ",
        meaning: "Cơ hội, dịp",
        example: "这是一次难得的学习机会。",
        examplePinyin: "Zhè shì yí cì nándé de xuéxí jīhuì.",
        exampleMeaning: "Đây là một cơ hội học tập hiếm có.",
        radicalTip: "机 có bộ Mộc (木 - cơ cấu then chốt); 会 gồm bộ Nhân (人) ở trên 云 -> lúc các điều kiện hội tụ lại.",
        topic: "Công việc"
      },
      {
        id: "hsk3-v08",
        hanzi: "认真",
        pinyin: "rènzhēn",
        pos: "Tính từ",
        meaning: "Nghiêm túc, chăm chú",
        example: "她做事一向非常认真。",
        examplePinyin: "Tā zuòshì yíxiàng fēicháng rènzhēn.",
        exampleMeaning: "Cô ấy làm việc trước giờ luôn rất nghiêm túc.",
        radicalTip: "认 gồm bộ Ngôn (讠 - lời nói) và chữ 人; 真 gồm nét 十, bộ Mục (目 - mắt nhìn kỹ) và 八 -> xem xét thật kỹ lưỡng.",
        topic: "Công việc"
      },
      {
        id: "hsk3-v09",
        hanzi: "提高",
        pinyin: "tígāo",
        pos: "Động từ",
        meaning: "Nâng cao, cải thiện",
        example: "多听多说能很快提高汉语水平。",
        examplePinyin: "Duō tīng duō shuō néng hěn kuài tígāo Hànyǔ shuǐpíng.",
        exampleMeaning: "Nghe nhiều nói nhiều có thể nâng cao trình độ tiếng Trung rất nhanh.",
        radicalTip: "提 có bộ Thủ (扌 - tay nhấc lên) và 是; 高 (lên cao) -> đưa trình độ lên tầm cao mới.",
        topic: "Học tập"
      },
      {
        id: "hsk3-v10",
        hanzi: "清楚",
        pinyin: "qīngchu",
        pos: "Tính từ",
        meaning: "Rõ ràng, rành mạch",
        example: "老师把语法讲得很清楚。",
        examplePinyin: "Lǎoshī bǎ yǔfǎ jiǎng de hěn qīngchu.",
        exampleMeaning: "Thầy giáo giảng ngữ pháp rất rõ ràng.",
        radicalTip: "清 có bộ Thủy (氵 - nước trong xanh); 楚 gồm hai chữ 林 (rừng) trên 疋 -> nhìn thấu suốt rành mạch.",
        topic: "Học tập"
      },
      {
        id: "hsk3-v11",
        hanzi: "复习",
        pinyin: "fùxí",
        pos: "Động từ",
        meaning: "Ôn tập",
        example: "考前要好好复习生词和语法。",
        examplePinyin: "Kǎo qián yào hǎohao fùxí shēngcí hé yǔfǎ.",
        exampleMeaning: "Trước khi thi cần ôn tập kỹ từ mới và ngữ pháp.",
        radicalTip: "复 (quay lại lặp lần nữa); 习 (luyện tập) -> xem lại bài nhiều lần để nhớ lâu.",
        topic: "Học tập"
      },
      {
        id: "hsk3-v12",
        hanzi: "参加",
        pinyin: "cānjiā",
        pos: "Động từ",
        meaning: "Tham gia, tham dự",
        example: "我想参加下周的汉语演讲比赛。",
        examplePinyin: "Wǒ xiǎng cānjiā xià zhōu de Hànyǔ yǎnjiǎng bǐsài.",
        exampleMeaning: "Tôi muốn tham gia cuộc thi hùng biện tiếng Trung tuần tới.",
        radicalTip: "参 (góp mặt vào nhóm); 加 gồm bộ Lực (力) và bộ Khẩu (口) -> thêm sức thêm tiếng góp phần.",
        topic: "Học tập"
      },
      {
        id: "hsk3-v13",
        hanzi: "网络",
        pinyin: "wǎngluò",
        pos: "Danh từ",
        meaning: "Mạng lưới, mạng Internet",
        example: "现在人们常用网络查找资料。",
        examplePinyin: "Xiànzài rénmen cháng yòng wǎngluò cházhǎo zīliào.",
        exampleMeaning: "Ngày nay mọi người thường dùng mạng Internet để tra cứu tài liệu.",
        radicalTip: "网 tượng hình tấm lưới đan chéo; 络 có bộ Mịch (纟 - sợi dây đan kết) và 各.",
        topic: "Kỹ thuật"
      },
      {
        id: "hsk3-v14",
        hanzi: "软件",
        pinyin: "ruǎnjiàn",
        pos: "Danh từ",
        meaning: "Phần mềm",
        example: "这个学习软件帮我记住了很多汉字。",
        examplePinyin: "Zhège xuéxí ruǎnjiàn bāng wǒ jìzhù le hěn duō Hànzì.",
        exampleMeaning: "Phần mềm học tập này giúp tôi nhớ được rất nhiều chữ Hán.",
        radicalTip: "软 có bộ Xa (车 - bánh xe bọc đệm mềm); 件 gồm bộ Nhân đứng (亻) và bộ Ngưu (牛 - từng món/linh kiện).",
        topic: "Kỹ thuật"
      },
      {
        id: "hsk3-v15",
        hanzi: "信息",
        pinyin: "xìnxī",
        pos: "Danh từ",
        meaning: "Thông tin, tin tức",
        example: "请核对一下你的个人信息。",
        examplePinyin: "Qǐng héduì yíxià nǐ de gèrén xìnxī.",
        exampleMeaning: "Vui lòng kiểm tra lại thông tin cá nhân của bạn.",
        radicalTip: "信 ghép bộ Nhân đứng (亻) và bộ Ngôn (言 - lời nói đáng tin của con người); 息 (tin tức truyền tới).",
        topic: "Kỹ thuật"
      },
      {
        id: "hsk3-v16",
        hanzi: "科技",
        pinyin: "kējì",
        pos: "Danh từ",
        meaning: "Khoa học kỹ thuật",
        example: "现代科技让生活变得更方便。",
        examplePinyin: "Xiàndài kējì ràng shēnghuó biàn de gèng fāngbiàn.",
        exampleMeaning: "Khoa học kỹ thuật hiện đại giúp cuộc sống trở nên thuận tiện hơn.",
        radicalTip: "科 gồm bộ Hòa (禾 - lúa) và 斗 (đấu đong - phân loại khoa học); 技 có bộ Thủ (扌 - đôi tay khéo léo) và 支.",
        topic: "Kỹ thuật"
      },
      {
        id: "hsk3-v17",
        hanzi: "文化",
        pinyin: "wénhuà",
        pos: "Danh từ",
        meaning: "Văn hóa",
        example: "我对中国的茶文化很感兴趣。",
        examplePinyin: "Wǒ duì Zhōngguó de chá wénhuà hěn gǎn xìngqù.",
        exampleMeaning: "Tôi rất có hứng thú với văn hóa trà của Trung Quốc.",
        radicalTip: "文 (bộ Văn - nét chữ, hoa văn); 化 gồm bộ Nhân đứng (亻) và 匕 -> giáo hóa con người qua tri thức.",
        topic: "Văn hóa"
      },
      {
        id: "hsk3-v18",
        hanzi: "历史",
        pinyin: "lìshǐ",
        pos: "Danh từ",
        meaning: "Lịch sử",
        example: "这座古城有上千年的历史。",
        examplePinyin: "Zhè zuò gǔchéng yǒu shàng qiān nián de lìshǐ.",
        exampleMeaning: "Tòa cổ thành này có lịch sử hàng nghìn năm.",
        radicalTip: "历 có bộ Hán (厂) và 力 (trải qua nhiều công sức); 史 là bàn tay (又) cầm thẻ tre ghi chép sự việc (中).",
        topic: "Văn hóa"
      },
      {
        id: "hsk3-v19",
        hanzi: "传统",
        pinyin: "chuántǒng",
        pos: "Danh từ / Tính từ",
        meaning: "Truyền thống",
        example: "中秋节是重要的传统节日。",
        examplePinyin: "Zhōngqiūjié shì zhòngyào de chuántǒng jiérì.",
        exampleMeaning: "Tết Trung thu là ngày lễ truyền thống quan trọng.",
        radicalTip: "传 gồm bộ Nhân đứng (亻) và 专 (truyền từ người này sang người khác); 统 có bộ Mịch (纟 - sợi dây nối liền các thế hệ).",
        topic: "Văn hóa"
      },
      {
        id: "hsk3-v20",
        hanzi: "环境",
        pinyin: "huánjìng",
        pos: "Danh từ",
        meaning: "Môi trường, hoàn cảnh",
        example: "保护环境是每个人的责任。",
        examplePinyin: "Bǎohù huánjìng shì měi gè rén de zérèn.",
        exampleMeaning: "Bảo vệ môi trường là trách nhiệm của mỗi người.",
        radicalTip: "环 có bộ Ngọc (王 - vòng ngọc khép kín bao quanh); 境 có bộ Thổ (土 - vùng đất, cảnh giới xung quanh).",
        topic: "Môi trường"
      },
      {
        id: "hsk3-v21",
        hanzi: "保护",
        pinyin: "bǎohù",
        pos: "Động từ",
        meaning: "Bảo vệ, giữ gìn",
        example: "我们要保护好自己的眼睛。",
        examplePinyin: "Wǒmen yào bǎohù hǎo zìjǐ de yǎnjing.",
        exampleMeaning: "Chúng ta cần bảo vệ thật tốt đôi mắt của mình.",
        radicalTip: "保 gồm bộ Nhân đứng (亻) và 呆 (người ôm ấp trẻ nhỏ); 护 có bộ Thủ (扌 - đưa tay che chở) và 户 (cánh cửa).",
        topic: "Môi trường"
      },
      {
        id: "hsk3-v22",
        hanzi: "变化",
        pinyin: "biànhuà",
        pos: "Động từ / Danh từ",
        meaning: "Thay đổi, biến đổi; sự thay đổi",
        example: "这几年城市的变化真大。",
        examplePinyin: "Zhè jǐ nián chéngshì de biànhuà zhēn dà.",
        exampleMeaning: "Mấy năm nay sự thay đổi của thành phố thật lớn.",
        radicalTip: "变 gồm phần trên 亦 và bộ Hựu (又 - tay tác động làm đổi khác); 化 (chuyển hóa sang trạng thái mới).",
        topic: "Môi trường"
      }
    ],
    grammar: [
      {
        id: "hsk3-g01",
        title: "Câu chữ 把 (bǎ) — Xử lý đối tượng",
        pattern: "Chủ ngữ + 把 + Tân ngữ + Động từ + Thành phần khác (了 / Bổ ngữ)",
        explanation: "Nhấn mạnh việc chủ thể tác động lên một đối tượng xác định làm đối tượng đó thay đổi vị trí hoặc trạng thái. Sau động từ bắt buộc phải có thành phần bổ sung (了, kết quả, phương hướng...).",
        examples: [
          { hanzi: "请把桌上的书递给我。", pinyin: "Qǐng bǎ zhuō shàng de shū dì gěi wǒ.", meaning: "Làm ơn đưa quyển sách trên bàn cho tôi." },
          { hanzi: "他把房间打扫干净了。", pinyin: "Tā bǎ fángjiān dǎsǎo gānjìng le.", meaning: "Anh ấy đã dọn dẹp phòng sạch sẽ rồi." }
        ]
      },
      {
        id: "hsk3-g02",
        title: "Câu bị động với 被 (bèi)",
        pattern: "Đối tượng chịu tác động + 被 (+ Người thực hiện) + Động từ + Thành phần khác",
        explanation: "Diễn tả chủ ngữ chịu tác động từ bên ngoài (thường dùng với sự việc không mong muốn hoặc nhấn mạnh kết quả bị tác động). Có thể lược bỏ người thực hiện sau 被.",
        examples: [
          { hanzi: "我的手机被弟弟拿走了。", pinyin: "Wǒ de shǒujī bèi dìdi názǒu le.", meaning: "Điện thoại của tôi bị em trai cầm đi mất rồi." },
          { hanzi: "问题已经被解决了。", pinyin: "Wèntí yǐjīng bèi jiějué le.", meaning: "Vấn đề đã được giải quyết rồi." }
        ]
      },
      {
        id: "hsk3-g03",
        title: "Bổ ngữ trạng thái với 得 (de)",
        pattern: "Động từ + 得 + (Phó từ mức độ) + Tính từ",
        explanation: "Đánh giá hoặc miêu tả mức độ, kết quả trạng thái của hành động. Nếu động từ có tân ngữ thì lặp lại động từ trước 得.",
        examples: [
          { hanzi: "他汉字写得非常漂亮。", pinyin: "Tā Hànzì xiě de fēicháng piàoliang.", meaning: "Anh ấy viết chữ Hán rất đẹp." },
          { hanzi: "姐姐说汉语说得很流利。", pinyin: "Jiějie shuō Hànyǔ shuō de hěn liúlì.", meaning: "Chị gái nói tiếng Trung rất lưu loát." }
        ]
      },
      {
        id: "hsk3-g04",
        title: "Hai hành động xảy ra đồng thời: 一边……一边……",
        pattern: "Chủ ngữ + 一边 + Động từ 1 + 一边 + Động từ 2",
        explanation: "Diễn tả cùng một chủ thể thực hiện song song hai hành động cùng lúc.",
        examples: [
          { hanzi: "我喜欢一边喝茶一边看书。", pinyin: "Wǒ xǐhuan yìbiān hē chá yìbiān kànshū.", meaning: "Tôi thích vừa uống trà vừa đọc sách." },
          { hanzi: "她一边听录音一边练习发音。", pinyin: "Tā yìbiān tīng lùyīn yìbiān liànxí fāyīn.", meaning: "Cô ấy vừa nghe ghi âm vừa luyện phát âm." }
        ]
      },
      {
        id: "hsk3-g05",
        title: "Chuỗi hành động liên tiếp: 先……再……然后……",
        pattern: "先 + V1, 再 + V2, 然后 + V3",
        explanation: "Sắp xếp trình tự thời gian các bước thực hiện một công việc hoặc kế hoạch.",
        examples: [
          { hanzi: "我们先复习生词，再做练习，然后休息。", pinyin: "Wǒmen xiān fùxí shēngcí, zài zuò liànxí, ránhòu xiūxi.", meaning: "Chúng ta ôn từ mới trước, rồi làm bài tập, sau đó nghỉ ngơi." },
          { hanzi: "请先看清楚题目再回答。", pinyin: "Qǐng xiān kàn qīngchu tímù zài huídá.", meaning: "Xin hãy đọc kỹ đề bài trước rồi hãy trả lời." }
        ]
      },
      {
        id: "hsk3-g06",
        title: "Bổ ngữ khả năng (Động từ + 得 / 不 + Bổ ngữ)",
        pattern: "Động từ + 得 / 不 + Bổ ngữ kết quả hoặc xu hướng",
        explanation: "Diễn tả có khả năng hay không thể đạt được kết quả của hành động (ví dụ: 听得懂 nghe hiểu được, 看不清楚 nhìn không rõ).",
        examples: [
          { hanzi: "黑板上的字我看不清楚。", pinyin: "Hēibǎn shàng de zì wǒ kàn bù qīngchu.", meaning: "Chữ trên bảng tôi nhìn không rõ." },
          { hanzi: "只要努力，你一定学得好汉语。", pinyin: "Zhǐyào nǔlì, nǐ yídìng xué de hǎo Hànyǔ.", meaning: "Chỉ cần nỗ lực, bạn nhất định học tốt được tiếng Trung." }
        ]
      }
    ],
    confusables: [
      {
        id: "hsk3-c01",
        pair: "才 vs 就",
        summary: "Đều dùng nhấn mạnh thời gian hoặc điều kiện trước động từ, nhưng đối lập về cảm nhận nhanh/chậm.",
        left: {
          term: "才 (cái)",
          usage: "Diễn tả hành động xảy ra muộn, chậm, ít hoặc trải qua nhiều khó khăn mới đạt được (thường không dùng 了 ở cuối câu).",
          example: "他晚上十点才回家。(Tā wǎnshang shí diǎn cái huí jiā. – Tận 10 giờ tối anh ấy mới về nhà.)"
        },
        right: {
          term: "就 (jiù)",
          usage: "Diễn tả hành động xảy ra sớm, nhanh, dễ dàng hoặc sắp diễn ra ngay lập tức.",
          example: "他早上六点就起床了。(Tā zǎoshang liù diǎn jiù qǐchuáng le. – Mới 6 giờ sáng anh ấy đã dậy rồi.)"
        }
      },
      {
        id: "hsk3-c02",
        pair: "帮忙 vs 帮助",
        summary: "Đều mang nghĩa 'giúp đỡ', nhưng khác nhau về loại từ và cách mang tân ngữ.",
        left: {
          term: "帮忙 (bāngmáng)",
          usage: "Động từ ly hợp, KHÔNG được mang trực tiếp tân ngữ phía sau. Muốn chỉ người được giúp phải dùng 帮...的忙.",
          example: "请你帮我一个忙。(Qǐng nǐ bāng wǒ yí gè máng. – Làm ơn giúp tôi một việc.)"
        },
        right: {
          term: "帮助 (bāngzhù)",
          usage: "Động từ (mang trực tiếp tân ngữ) và cũng là danh từ (có thể nói 有帮助).",
          example: "谢谢你帮助我。这对我有很大帮助。(Xièxie nǐ bāngzhù wǒ. Zhè duì wǒ yǒu hěn dà bāngzhù. – Cảm ơn bạn giúp tôi. Điều này giúp ích cho tôi rất nhiều.)"
        }
      },
      {
        id: "hsk3-c03",
        pair: "经过 vs 通过",
        summary: "Đều có thể dịch là 'trải qua / thông qua', phân biệt theo quá trình thời gian-không gian và phương thức/sự phê duyệt.",
        left: {
          term: "经过 (jīngguò)",
          usage: "Nhấn mạnh đi ngang qua một địa điểm, trải qua một quá trình/thời gian, hoặc làm danh từ ('quá trình').",
          example: "经过一年的努力，他的汉语提高了。(Jīngguò yì nián de nǔlì, tā de Hànyǔ tígāo le. – Trải qua một năm nỗ lực, tiếng Trung của anh ấy đã tiến bộ.)"
        },
        right: {
          term: "通过 (tōngguò)",
          usage: "Nhấn mạnh phương tiện/cách thức để đạt mục đích ('nhờ vào/qua...'), hoặc vượt qua kỳ thi/thông qua đề án.",
          example: "我通过这个软件每天复习生词。(Wǒ tōngguò zhège ruǎnjiàn měitiān fùxí shēngcí. – Tôi ôn từ mới mỗi ngày thông qua phần mềm này.)"
        }
      }
    ],
    mockQuestions: [
      {
        id: "hsk3-q01",
        skill: "listening",
        subType: "listening_mcq",
        audioText: "小王通过一年的努力，终于解决了工作中遇到的问题，经验丰富了很多。",
        audioPinyin: "Xiǎo Wáng tōngguò yì nián de nǔlì, zhōngyú jiějué le gōngzuò zhōng yùdào de wèntí, jīngyàn fēngfù le hěn duō.",
        prompt: "Tiểu Vương đạt được điều gì sau một năm nỗ lực?",
        options: [
          "Đã giải quyết vấn đề và tích lũy thêm kinh nghiệm",
          "Đã quyết định nghỉ việc để đi du lịch",
          "Đã chuyển sang học phần mềm mới",
          "Vẫn chưa quen với công việc hiện tại"
        ],
        answerIndex: 0,
        explanation: "Đoạn nghe nêu rõ: '终于解决了工作中遇到的问题，经验丰富了很多'."
      },
      {
        id: "hsk3-q02",
        skill: "listening",
        subType: "listening_mcq",
        audioText: "女：老师，黑板上的字有点儿小，我看不清楚。男：没关系，你坐到前面来吧。",
        audioPinyin: "Nǚ: Lǎoshī, hēibǎn shàng de zì yǒudiǎnr xiǎo, wǒ kàn bù qīngchu. Nán: Méiguānxi, nǐ zuò dào qiánmiàn lái ba.",
        prompt: "Tại sao bạn nữ lại chuyển chỗ ngồi?",
        options: [
          "Vì ngồi phía sau quá ồn",
          "Vì chữ trên bảng nhỏ, bạn ấy nhìn không rõ",
          "Vì bạn ấy muốn ngồi cạnh bạn thân",
          "Vì điều hòa ở phía sau bị hỏng"
        ],
        answerIndex: 1,
        explanation: "Bạn nữ nói '黑板上的字有点儿小，我看不清楚' (chữ hơi nhỏ, nhìn không rõ)."
      },
      {
        id: "hsk3-q03",
        skill: "listening",
        subType: "listening_mcq",
        audioText: "大家记住，下周五之前一定要把报名信息发到我的电子邮箱里。",
        audioPinyin: "Dàjiā jìzhù, xià zhōuwǔ zhīqián yídìng yào bǎ bàomíng xìnxī fā dào wǒ de diànzǐ yóuxiāng lǐ.",
        prompt: "Mọi người phải gửi thông tin đăng ký khi nào?",
        options: [
          "Ngay trong tối hôm nay",
          "Trước thứ Sáu tuần sau",
          "Sau khi thi xong HSK 3",
          "Vào sáng thứ Hai tuần này"
        ],
        answerIndex: 1,
        explanation: "'下周五之前' nghĩa là trước thứ Sáu tuần sau."
      },
      {
        id: "hsk3-q04",
        skill: "reading",
        subType: "fill_blank",
        passage: "",
        prompt: "我______这个学习软件，每天背二十个生词。",
        promptPinyin: "Wǒ ______ zhège xuéxí ruǎnjiàn, měitiān bèi èrshí gè shēngcí.",
        options: ["经过", "通过", "被", "把"],
        answerIndex: 1,
        explanation: "Chỉ phương tiện/công cụ thực hiện hành động ('thông qua phần mềm này') dùng 通过."
      },
      {
        id: "hsk3-q05",
        skill: "reading",
        subType: "fill_blank",
        passage: "",
        prompt: "外面的声音太大了，我听______老师说什么。",
        promptPinyin: "Wàimiàn de shēngyīn tài dà le, wǒ tīng ______ lǎoshī shuō shénme.",
        options: ["不清楚", "得清楚", "太清楚", "最清楚"],
        answerIndex: 0,
        explanation: "Bổ ngữ khả năng dạng phủ định '听不清楚' nghĩa là nghe không rõ."
      },
      {
        id: "hsk3-q06",
        skill: "reading",
        subType: "sentence_order",
        passage: "",
        prompt: "Chọn câu chữ 把 đúng ngữ pháp:",
        promptPinyin: "Xuǎnzé zhèngquè de 'bǎ' zì jù:",
        options: [
          "请你把复习好生词。",
          "请你把生词复习。",
          "请你把生词复习好。",
          "把请你生词复习好。"
        ],
        answerIndex: 2,
        explanation: "Câu chữ 把 đòi hỏi sau động từ phải có thành phần bổ sung (như bổ ngữ kết quả 好): 请你把生词复习好."
      },
      {
        id: "hsk3-q07",
        skill: "reading",
        subType: "passage",
        passage: "近年来，越来越多的人开始关心环境保护。很多年轻人出门时选择坐地铁或者骑自行车，购物时也习惯自带环保袋。大家认为，只要每个人改变一点儿生活习惯，我们的环境就会变得越来越好。",
        prompt: "Theo đoạn văn, các bạn trẻ làm gì để bảo vệ môi trường?",
        promptPinyin: "Niánqīngrén zěnme bǎohù huánjìng?",
        options: [
          "Mua sắm trực tuyến nhiều hơn",
          "Đi tàu điện ngầm/xe đạp và tự mang túi bảo vệ môi trường",
          "Chỉ ở nhà không đi ra ngoài",
          "Mua thêm ô tô cá nhân"
        ],
        answerIndex: 1,
        explanation: "Đoạn văn viết rõ: '选择坐地铁或者骑自行车，购物时也习惯自带环保袋'."
      },
      {
        id: "hsk3-q08",
        skill: "writing",
        subType: "word_order",
        prompt: "Sắp xếp thành câu hoàn chỉnh: 'Cô ấy viết chữ Hán vừa nhanh vừa đẹp.'",
        words: ["她", "汉字", "写得", "又快", "又漂亮。"],
        correctAnswer: "她汉字写得又快又漂亮。",
        answerPinyin: "Tā Hànzì xiě de yòu kuài yòu piàoliang.",
        explanation: "Bổ ngữ trạng thái dùng 得 sau động từ 写, kết hợp cấu trúc 又...又...."
      },
      {
        id: "hsk3-q09",
        skill: "writing",
        subType: "word_order",
        prompt: "Sắp xếp thành câu hoàn chỉnh: 'Xin hãy cất hộ chiếu vào trong túi.'",
        words: ["请", "把", "护照", "放进", "包里。"],
        correctAnswer: "请把护照放进包里。",
        answerPinyin: "Qǐng bǎ hùzhào fàng jìn bāo lǐ.",
        explanation: "Cấu trúc câu chữ 把: 请 + 把 + 护照 + 放进 + 包里."
      },
      {
        id: "hsk3-q10",
        skill: "writing",
        subType: "keyword_essay",
        prompt: "Viết một đoạn văn ngắn (70–90 chữ) chia sẻ phương pháp học tiếng Trung hiệu quả của bạn, sử dụng đủ 4 từ khóa:",
        keywords: ["习惯", "复习", "提高", "坚持"],
        sampleAnswer: "为了提高汉语水平，我每天都坚持练习听力和口语。早上我习惯用手机听一段汉语新闻，晚上把学过的生词认真复习一遍。只要不放弃，汉语一定会越学越好。",
        explanation: "Kết hợp mạch lạc nguyên nhân - phương pháp - kết quả và dùng đủ 4 từ khóa 习惯, 复习, 提高, 坚持."
      }
    ],
    news: [
      {
        id: "hsk3-n01",
        title: "数字技术走进传统文化课堂",
        titlePinyin: "Shùzì jìshù zǒujìn chuántǒng wénhuà kètáng",
        titleMeaning: "Công nghệ số bước vào lớp học văn hóa truyền thống",
        category: "Văn hóa & Kỹ thuật",
        source: "HSK 3 Graded Reader",
        paragraphs: [
          {
            hanzi: "最近，一所大学的汉语课堂引入了新的学习软件，把传统书法和现代网络技术结合起来。",
            pinyin: "Zuìjìn, yì suǒ dàxué de Hànyǔ kètáng yǐnrù le xīn de xuéxí ruǎnjiàn, bǎ chuántǒng shūfǎ hé xiàndài wǎngluò jìshù jiéhé qǐlái.",
            meaning: "Gần đây, lớp học tiếng Trung của một trường đại học đã đưa vào phần mềm học tập mới, kết hợp thư pháp truyền thống với công nghệ mạng hiện đại."
          },
          {
            hanzi: "学生可以在屏幕上练习写汉字，软件会马上指出笔画顺序的错误。大家觉得这种方式既清楚又有趣，学习效率提高了不少。",
            pinyin: "Xuésheng kěyǐ zài píngmù shàng liànxí xiě Hànzì, ruǎnjiàn huì mǎshàng zhǐchū bǐhuà shùnxù de cuòwù. Dàjiā juéde zhè zhǒng fāngshì jì qīngchu yòu yǒuqù, xuéxí xiàolǜ tígāo le bùshǎo.",
            meaning: "Học sinh có thể luyện viết chữ Hán trên màn hình, phần mềm sẽ lập tức chỉ ra lỗi thứ tự nét bút. Mọi người cảm thấy cách này vừa rõ ràng vừa thú vị, hiệu suất học tập tăng lên đáng kể."
          }
        ],
        keyVocab: [
          { hanzi: "传统", pinyin: "chuántǒng", meaning: "Truyền thống" },
          { hanzi: "软件", pinyin: "ruǎnjiàn", meaning: "Phần mềm" },
          { hanzi: "提高", pinyin: "tígāo", meaning: "Nâng cao" }
        ],
        questions: [
          {
            prompt: "Phần mềm mới trong lớp học tiếng Trung giúp sinh viên làm gì?",
            options: [
              "Đặt vé máy bay đi du lịch",
              "Luyện viết chữ Hán và chỉ ra lỗi thứ tự nét bút",
              "Nghe nhạc giải trí sau giờ học",
              "Mua sắm sách giáo khoa trực tuyến"
            ],
            answerIndex: 1,
            explanation: "Đoạn 2 viết: '练习写汉字，软件会马上指出笔画顺序的错误'."
          },
          {
            prompt: "Cảm nhận của sinh viên về phương pháp học kết hợp này là gì?",
            options: [
              "Quá phức tạp và khó dùng",
              "Rõ ràng, thú vị và giúp nâng cao hiệu suất học",
              "Tốn nhiều thời gian hơn viết tay",
              "Chỉ phù hợp với giáo viên"
            ],
            answerIndex: 1,
            explanation: "Đoạn 2 nêu rõ: '既清楚又有趣，学习效率提高了不少'."
          }
        ]
      },
      {
        id: "hsk3-n02",
        title: "城市里的绿色骑行",
        titlePinyin: "Chéngshì lǐ de lǜsè qíxíng",
        titleMeaning: "Đạp xe xanh giữa lòng thành phố",
        category: "Môi trường & Đời sống",
        source: "HSK 3 Graded Reader",
        paragraphs: [
          {
            hanzi: "为了改善城市的空气质量，越来越多的市民决定少开私家车，选择骑共享单车上班或者上学。",
            pinyin: "Wèile gǎishàn chéngshì de kōngqì zhìliàng, yuèláiyuè duō de shìmín juédìng shǎo kāi sījiāchē, xuǎnzé qí gòngxiǎng dānchē shàngbān huòzhě shàngxué.",
            meaning: "Để cải thiện chất lượng không khí của thành phố, ngày càng nhiều người dân quyết định hạn chế lái xe cá nhân và chọn đạp xe chia sẻ để đi làm hoặc đi học."
          },
          {
            hanzi: "这样不仅能保护环境、减少交通堵塞，还能帮助大家每天坚持锻炼身体。很多人已经习惯了这种健康的生活方式。",
            pinyin: "Zhèyàng bùjǐn néng bǎohù huánjìng, jiǎnshǎo jiāotōng dǔsè, hái néng bāngzhù dàjiā měitiān jiānchí duànliàn shēntǐ. Hěn duō rén yǐjīng xíguàn le zhè zhǒng jiànkāng de shēnghuó fāngshì.",
            meaning: "Làm vậy không chỉ bảo vệ môi trường, giảm tắc đường mà còn giúp mọi người kiên trì rèn luyện sức khỏe mỗi ngày. Nhiều người đã quen với lối sống lành mạnh này."
          }
        ],
        keyVocab: [
          { hanzi: "决定", pinyin: "juédìng", meaning: "Quyết định" },
          { hanzi: "保护", pinyin: "bǎohù", meaning: "Bảo vệ" },
          { hanzi: "习惯", pinyin: "xíguàn", meaning: "Quen với, thói quen" }
        ],
        questions: [
          {
            prompt: "Người dân chọn đạp xe chia sẻ nhằm mục đích chính ban đầu là gì?",
            options: [
              "Cải thiện chất lượng không khí thành phố",
              "Chụp ảnh đăng mạng xã hội",
              "Tiết kiệm tiền mua điện thoại",
              "Tránh trời mưa"
            ],
            answerIndex: 0,
            explanation: "Đoạn 1 mở đầu bằng: '为了改善城市的空气质量'."
          },
          {
            prompt: "Lợi ích nào KHÔNG được nhắc đến trong bài?",
            options: [
              "Bảo vệ môi trường",
              "Giảm tắc nghẽn giao thông",
              "Giúp rèn luyện sức khỏe mỗi ngày",
              "Tăng tốc độ đi đường cao tốc"
            ],
            answerIndex: 3,
            explanation: "Bài chỉ nhắc bảo vệ môi trường, giảm tắc đường và rèn luyện sức khỏe."
          }
        ]
      }
    ]
  },
  4: {
    level: 4,
    title: "HSK 4",
    band: "Trung cấp (HSK 3.0)",
    examMinutes: 100,
    targetVocab: 3245,
    topics: [
      "Công việc",
      "Kỹ thuật",
      "Xã hội",
      "Đời sống"
    ],
    vocab: [
      {
        id: "hsk4-v01",
        hanzi: "负责",
        pinyin: "fùzé",
        pos: "Động từ / Tính từ",
        meaning: "Phụ trách; có trách nhiệm",
        example: "她主要负责公司新产品的市场推广。",
        examplePinyin: "Tā zhǔyào fùzé gōngsī xīn chǎnpǐn de shìchǎng tuīguǎng.",
        exampleMeaning: "Cô ấy chủ yếu phụ trách việc quảng bá thị trường cho sản phẩm mới của công ty.",
        radicalTip: "负 gồm bộ Đao (⺈) trên bộ Bối (贝 - tiền bạc/nghĩa vụ); 责 cũng có bộ Bối (贝) ở dưới -> gánh vác nghĩa vụ tài chính và công việc.",
        topic: "Công việc"
      },
      {
        id: "hsk4-v02",
        hanzi: "效率",
        pinyin: "xiàolǜ",
        pos: "Danh từ",
        meaning: "Hiệu suất, hiệu quả",
        example: "合理安排时间能大幅提高工作效率。",
        examplePinyin: "Hélǐ ānpái shíjiān néng dàfú tígāo gōngzuò xiàolǜ.",
        exampleMeaning: "Sắp xếp thời gian hợp lý có thể nâng cao đáng kể hiệu suất làm việc.",
        radicalTip: "效 gồm 交 và bộ Phộc (攵 - gõ/thao tác tạo kết quả); 率 (bộ Huyền 玄 - tỷ lệ đo lường).",
        topic: "Công việc"
      },
      {
        id: "hsk4-v03",
        hanzi: "竞争",
        pinyin: "jìngzhēng",
        pos: "Động từ / Danh từ",
        meaning: "Cạnh tranh; sự cạnh tranh",
        example: "在激烈的市场竞争中，企业必须不断创新。",
        examplePinyin: "Zài jīliè de shìchǎng jìngzhēng zhōng, qǐyè bìxū búduàn chuàngxīn.",
        exampleMeaning: "Trong sự cạnh tranh thị trường khốc liệt, doanh nghiệp bắt buộc phải không ngừng đổi mới.",
        radicalTip: "竞 hình hai người (兄) đứng sóng đôi thi đua; 争 có bộ Trảo (爫 - bàn tay) tranh giành phần thắng.",
        topic: "Công việc"
      },
      {
        id: "hsk4-v04",
        hanzi: "人工智能",
        pinyin: "réngōng zhìnéng",
        pos: "Danh từ",
        meaning: "Trí tuệ nhân tạo (AI)",
        example: "人工智能正在深刻改变医疗和教育行业。",
        examplePinyin: "Réngōng zhìnéng zhèngzài shēnkè gǎibiàn yīliáo hé jiàoyù hángyè.",
        exampleMeaning: "Trí tuệ nhân tạo đang làm thay đổi sâu sắc ngành y tế và giáo dục.",
        radicalTip: "智 gồm 知 (biết) và 日 (sáng suốt); 能 (khả năng xử lý) -> năng lực tư duy mô phỏng con người.",
        topic: "Kỹ thuật"
      },
      {
        id: "hsk4-v05",
        hanzi: "开发",
        pinyin: "kāifā",
        pos: "Động từ",
        meaning: "Phát triển, khai phá (phần mềm, dự án)",
        example: "他们团队开发了一款支持语音识别的应用。",
        examplePinyin: "Tāmen tuánduì kāifā le yì kuǎn zhīchí yǔyīn shíbié de yìngyòng.",
        exampleMeaning: "Nhóm của họ đã phát triển một ứng dụng hỗ trợ nhận diện giọng nói.",
        radicalTip: "开 (mở ra từ hai cánh tay mở khóa); 发 (bắn ra, phát triển mở rộng).",
        topic: "Kỹ thuật"
      },
      {
        id: "hsk4-v06",
        hanzi: "数据",
        pinyin: "shùjù",
        pos: "Danh từ",
        meaning: "Dữ liệu, số liệu",
        example: "分析用户数据有助于优化产品体验。",
        examplePinyin: "Fēnxī yònghù shùjù yǒuzhùyú yōuhuà chǎnpǐn tǐyàn.",
        exampleMeaning: "Phân tích dữ liệu người dùng giúp ích cho việc tối ưu trải nghiệm sản phẩm.",
        radicalTip: "数 có 米, 女 và bộ Phộc (攵 - đếm tính); 据 có bộ Thủ (扌 - nắm giữ chứng cứ, căn cứ).",
        topic: "Kỹ thuật"
      },
      {
        id: "hsk4-v07",
        hanzi: "交流",
        pinyin: "jiāoliú",
        pos: "Động từ / Danh từ",
        meaning: "Giao lưu, trao đổi",
        example: "跨文化交流能开阔我们的视野。",
        examplePinyin: "Kuà wénhuà jiāoliú néng kāikuò wǒmen de shìyě.",
        exampleMeaning: "Giao lưu liên văn hóa có thể mở rộng tầm nhìn của chúng ta.",
        radicalTip: "交 (giao nhau); 流 có bộ Thủy (氵 - dòng nước chảy thông qua lại) -> thông tin/văn hóa trao đổi hai chiều.",
        topic: "Xã hội"
      },
      {
        id: "hsk4-v08",
        hanzi: "责任",
        pinyin: "zérèn",
        pos: "Danh từ",
        meaning: "Trách nhiệm",
        example: "每个公民都应该承担保护社会的责任。",
        examplePinyin: "Měi gè gōngmín dōu yīnggāi chéngdān bǎohù shèhuì de zérèn.",
        exampleMeaning: "Mỗi công dân đều nên gánh vác trách nhiệm bảo vệ xã hội.",
        radicalTip: "责 có bộ Bối (贝); 任 có bộ Nhân đứng (亻) và chữ 壬 (người gánh vác nhiệm vụ).",
        topic: "Xã hội"
      },
      {
        id: "hsk4-v09",
        hanzi: "发展",
        pinyin: "fāzhǎn",
        pos: "Động từ / Danh từ",
        meaning: "Phát triển; sự phát triển",
        example: "数字经济的发展带来了许多新职业。",
        examplePinyin: "Shùzì jīngjì de fāzhǎn dàilái le xǔduō xīn zhíyè.",
        exampleMeaning: "Sự phát triển của kinh tế số đã mang lại nhiều nghề nghiệp mới.",
        radicalTip: "发 (khởi phát); 展 có bộ Thi (尸) và phần trong tượng hình trải rộng mở mang ra.",
        topic: "Xã hội"
      },
      {
        id: "hsk4-v10",
        hanzi: "压力",
        pinyin: "yālì",
        pos: "Danh từ",
        meaning: "Áp lực",
        example: "学会调节工作压力对身心健康很重要。",
        examplePinyin: "Xuéhuì tiáojié gōngzuò yālì duì shēnxīn jiànkāng hěn zhòngyào.",
        exampleMeaning: "Học cách điều tiết áp lực công việc rất quan trọng với sức khỏe thể chất và tinh thần.",
        radicalTip: "压 có bộ Hán (厂 - vách đá) đè lên bộ Thổ (土); 力 (bộ Lực - sức ép).",
        topic: "Đời sống"
      },
      {
        id: "hsk4-v11",
        hanzi: "适应",
        pinyin: "shìyìng",
        pos: "Động từ",
        meaning: "Thích nghi, thích ứng",
        example: "刚到国外时，需要一段时间适应新环境。",
        examplePinyin: "Gāng dào guówài shí, xūyào yí duàn shíjiān shìyìng xīn huánjìng.",
        exampleMeaning: "Khi mới ra nước ngoài, cần một khoảng thời gian để thích nghi với môi trường mới.",
        radicalTip: "适 có bộ Quai xước (辶 - đi tới nơi vừa vặn); 应 có bộ Quảng (广) và 心 -> đáp ứng hài hòa.",
        topic: "Đời sống"
      },
      {
        id: "hsk4-v12",
        hanzi: "丰富",
        pinyin: "fēngfù",
        pos: "Tính từ / Động từ",
        meaning: "Phong phú, dồi dào; làm phong phú",
        example: "阅读不仅能丰富知识，还能让人更冷静。",
        examplePinyin: "Yuèdú bùjǐn néng fēngfù zhīshi, hái néng ràng rén gèng lěngjìng.",
        exampleMeaning: "Đọc sách không chỉ làm phong phú tri thức mà còn giúp con người bình tĩnh hơn.",
        radicalTip: "丰 tượng hình cây cối sum suê đầy đặn; 富 gồm bộ Miên (宀 - mái nhà) và phần chứa đầy ruộng lúa -> sung túc.",
        topic: "Đời sống"
      }
    ],
    grammar: [
      {
        id: "hsk4-g01",
        title: "Cấu trúc '不仅……而且 / 还……' (Không những... mà còn...)",
        pattern: "不仅 + Vế 1, 而且 / 还 + Vế 2",
        explanation: "Biểu thị quan hệ tăng tiến. Nếu hai vế cùng chủ ngữ thì 不仅 đặt SAU chủ ngữ; nếu khác chủ ngữ thì 不仅 đặt ĐẦU câu.",
        examples: [
          { hanzi: "他不仅懂技术，而且很擅长团队沟通。", pinyin: "Tā bùjǐn dǒng jìshù, érqiě hěn shàncháng tuánduì gōutōng.", meaning: "Anh ấy không những am hiểu kỹ thuật mà còn rất giỏi giao tiếp nhóm." },
          { hanzi: "不仅老师喜欢她，同学们也都很尊重她。", pinyin: "Bùjǐn lǎoshī xǐhuan tā, tóngxuémen yě dōu hěn zūnzhòng tā.", meaning: "Không chỉ thầy cô quý mến cô ấy mà các bạn học cũng đều rất tôn trọng cô ấy." }
        ]
      },
      {
        id: "hsk4-g02",
        title: "Cấu trúc '既然……就……' (Đã... thì...)",
        pattern: "既然 + Sự thật/tiền đề đã rõ, 就 + Kết luận/hành động",
        explanation: "Dùng để suy luận hoặc đưa ra lời khuyên dựa trên một sự việc đã xác định hoặc đối phương vừa nói ra.",
        examples: [
          { hanzi: "既然你已经决定了，就勇敢去做吧。", pinyin: "Jìrán nǐ yǐjīng juédìng le, jiù yǒnggǎn qù zuò ba.", meaning: "Đã quyết định rồi thì hãy dũng cảm làm đi." },
          { hanzi: "既然下雨了，我们就改天再去爬山。", pinyin: "Jìrán xiàyǔ le, wǒmen jiù gǎitiān zài qù páshān.", meaning: "Đã mưa rồi thì hôm khác chúng ta đi leo núi vậy." }
        ]
      },
      {
        id: "hsk4-g03",
        title: "Cấu trúc '无论……都……' (Bất kể... đều...)",
        pattern: "无论 + Đại từ nghi vấn / Lựa chọn (还是), 主语 + 都 + Vị ngữ",
        explanation: "Diễn tả kết quả không thay đổi trong mọi điều kiện hoặc hoàn cảnh.",
        examples: [
          { hanzi: "无论遇到什么困难，他都保持乐观。", pinyin: "Wúlùn yùdào shénme kùnnan, tā dōu bǎochí lèguān.", meaning: "Bất kể gặp khó khăn gì, anh ấy đều giữ thái độ lạc quan." },
          { hanzi: "无论晴天还是雨天，我都会坚持跑步。", pinyin: "Wúlùn qíngtiān háishi yǔtiān, wǒ dōu huì jiānchí pǎobù.", meaning: "Bất kể trời nắng hay mưa, tôi đều kiên trì chạy bộ." }
        ]
      },
      {
        id: "hsk4-g04",
        title: "Cấu trúc '随着……' (Cùng với / Theo đà...)",
        pattern: "随着 + Cụm danh từ (biến đổi), Chủ ngữ + Vị ngữ",
        explanation: "Diễn tả một sự biến đổi xảy ra song hành hoặc kéo theo kết quả phía sau.",
        examples: [
          { hanzi: "随着科技的发展，远程办公越来越普及。", pinyin: "Suízhe kējì de fāzhǎn, yuǎnchéng bàngōng yuèláiyuè pǔjí.", meaning: "Cùng với sự phát triển của công nghệ, làm việc từ xa ngày càng phổ biến." },
          { hanzi: "随着年龄的增长，我更珍惜家人。", pinyin: "Suízhe niánlíng de zēngzhǎng, wǒ gèng zhēnxī jiārén.", meaning: "Theo thời gian trưởng thành, tôi càng trân trọng gia đình hơn." }
        ]
      }
    ],
    confusables: [
      {
        id: "hsk4-c01",
        pair: "适合 vs 合适",
        summary: "Đều có nghĩa 'phù hợp', nhưng 适合 là động từ (mang tân ngữ), còn 合适 là tính từ.",
        left: {
          term: "适合 (shìhé - Động từ)",
          usage: "Có thể mang trực tiếp tân ngữ phía sau (适合 + ai/cái gì), thường dùng với 很/比较.",
          example: "这份工作很适合刚毕业的年轻人。(Zhè fèn gōngzuò hěn shìhé gāng bìyè de niánqīngrén. – Công việc này rất hợp với người trẻ mới tốt nghiệp.)"
        },
        right: {
          term: "合适 (héshì - Tính từ)",
          usage: "Không mang tân ngữ phía sau, làm vị ngữ hoặc định ngữ (合适的时间).",
          example: "这双鞋的大小正合适。(Zhè shuāng xié de dàxiǎo zhèng héshì. – Kích cỡ đôi giày này vừa vặn phù hợp.)"
        }
      },
      {
        id: "hsk4-c02",
        pair: "往往 vs 经常",
        summary: "Đều diễn tả tần suất 'thường xuyên', phân biệt giữa quy luật tổng kết (往往) và hành động lặp lại nói chung (经常).",
        left: {
          term: "往往 (wǎngwǎng)",
          usage: "Chỉ kết quả mang tính quy luật dựa trên điều kiện nhất định; chỉ dùng cho hiện tại/quá khứ đã tổng kết, không dùng cho tương lai hay câu cầu khiến.",
          example: "周末商场里人往往特别多。(Zhōumò shāngchǎng lǐ rén wǎngwǎng tèbié duō. – Cuối tuần trong trung tâm thương mại thường rất đông người.)"
        },
        right: {
          term: "经常 (jīngcháng)",
          usage: "Chỉ hành động xảy ra với tần suất cao, có thể dùng cho cả tương lai, câu hỏi và câu khuyên nhủ.",
          example: "以后你要经常给我发消息。(Yǐhòu nǐ yào jīngcháng gěi wǒ fā xiāoxi. – Sau này bạn phải thường xuyên nhắn tin cho tôi nhé.)"
        }
      },
      {
        id: "hsk4-c03",
        pair: "坚持 vs 维持",
        summary: "Đều liên quan đến việc giữ vững, nhưng khác đối tượng và ý chí chủ quan.",
        left: {
          term: "坚持 (jiānchí)",
          usage: "Kiên trì bền bỉ theo đuổi mục tiêu, hành động hoặc quan điểm dù gặp trở ngại.",
          example: "无论工作多忙，他都坚持每天阅读。(Wúlùn gōngzuò duō máng, tā dōu jiānchí měitiān yuèdú. – Dù công việc bận đến đâu, anh ấy vẫn kiên trì đọc sách mỗi ngày.)"
        },
        right: {
          term: "维持 (wéichí)",
          usage: "Duy trì giữ nguyên trạng thái, trật tự, mức sống hoặc mối quan hệ hiện có.",
          example: "为了维持秩序，请大家排队入场。(Wèile wéichí zhìxù, qǐng dàjiā páiduì rùchǎng. – Để duy trì trật tự, xin mọi người xếp hàng vào cổng.)"
        }
      }
    ],
    mockQuestions: [
      {
        id: "hsk4-q01",
        skill: "listening",
        subType: "listening_mcq",
        audioText: "随着人工智能技术的发展，很多重复性的工作正在被自动化软件替代，但人类的创造力依然不可缺少。",
        audioPinyin: "Suízhe réngōng zhìnéng jìshù de fāzhǎn, hěn duō chóngfùxìng de gōngzuò zhèngzài bèi zìdònghuà ruǎnjiàn tìdài, dàn rénlèi de chuàngzàolì yīrán bùkě quēshǎo.",
        prompt: "Đoạn nghe nhấn mạnh điều gì về trí tuệ nhân tạo?",
        options: [
          "AI sẽ thay thế hoàn toàn mọi nghề nghiệp của con người",
          "Phần mềm tự động thay thế việc lặp lại, nhưng sức sáng tạo của con người vẫn không thể thiếu",
          "Công nghệ AI đang phát triển rất chậm",
          "Con người không cần học kỹ năng mới nữa"
        ],
        answerIndex: 1,
        explanation: "Câu có vế chuyển ngoặt '但人类的创造力依然不可缺少' (nhưng sức sáng tạo của con người vẫn không thể thiếu)."
      },
      {
        id: "hsk4-q02",
        skill: "listening",
        subType: "listening_mcq",
        audioText: "刚入职时我不太适应快节奏的工作，后来在同事的帮助下，我学会了列任务清单，效率明显提高了。",
        audioPinyin: "Gāng rùzhí shí wǒ bú tài shìyìng kuài jiézòu de gōngzuò, hòulái zài tóngshì de bāngzhù xià, wǒ xuéhuì le liè rènwu qīngdān, xiàolǜ míngxiǎn tígāo le.",
        prompt: "Nhờ đâu hiệu suất công việc của người nói được cải thiện?",
        options: [
          "Nhờ đổi sang công ty khác nhàn hơn",
          "Nhờ học cách lập danh sách công việc với sự giúp đỡ của đồng nghiệp",
          "Nhờ làm thêm giờ mỗi đêm",
          "Nhờ giảm số lượng dự án"
        ],
        answerIndex: 1,
        explanation: "Người nói chia sẻ '在同事的帮助下，我学会了列任务清单，效率明显提高了'."
      },
      {
        id: "hsk4-q03",
        skill: "reading",
        subType: "fill_blank",
        passage: "",
        prompt: "______大家已经达成一致意见，我们就立刻开始执行这个方案吧。",
        promptPinyin: "______ dàjiā yǐjīng dáchéng yízhì yìjiàn, wǒmen jiù lìkè kāishǐ zhíxíng zhège fāng'àn ba.",
        options: ["虽然", "既然", "无论", "即使"],
        answerIndex: 1,
        explanation: "Cấu trúc '既然...就...' dựa trên tiền đề mọi người đã thống nhất ý kiến để đưa ra quyết định hành động."
      },
      {
        id: "hsk4-q04",
        skill: "reading",
        subType: "passage",
        passage: "一项调查显示，有效的沟通不仅能减少职场误会，还能提升团队整体的创新能力。因此，许多企业在招聘技术人员时，除了考察专业水平外，也越来越重视候选人的沟通与协作态度。",
        prompt: "Theo đoạn văn, các doanh nghiệp hiện nay chú trọng thêm yếu tố nào khi tuyển nhân sự kỹ thuật?",
        promptPinyin: "Qǐyè zhāopìn jìshù rényuán shí hái zhòngshì shénme?",
        options: [
          "Chiều cao và ngoại hình của ứng viên",
          "Khả năng giao tiếp và thái độ hợp tác nhóm",
          "Số lượng bằng lái xe của ứng viên",
          "Sở thích du lịch cá nhân"
        ],
        answerIndex: 1,
        explanation: "Đoạn văn nêu rõ: '除了考察专业水平外，也越来越重视候选人的沟通与协作态度'."
      },
      {
        id: "hsk4-q05",
        skill: "writing",
        subType: "word_order",
        prompt: "Sắp xếp thành câu hoàn chỉnh: 'Cùng với sự phát triển của công nghệ, dữ liệu ngày càng trở nên quan trọng.'",
        words: ["随着", "技术的", "发展，", "数据", "变得", "越来越重要。"],
        correctAnswer: "随着技术的发展，数据变得越来越重要。",
        answerPinyin: "Suízhe jìshù de fāzhǎn, shùjù biàn de yuèláiyuè zhòngyào.",
        explanation: "Mệnh đề trạng ngữ '随着 + Cụm danh từ' đứng đầu câu, theo sau là chủ ngữ 数据 và vị ngữ 变得越来越重要."
      },
      {
        id: "hsk4-q06",
        skill: "writing",
        subType: "keyword_essay",
        prompt: "Viết một đoạn văn ngắn (khoảng 80–100 chữ) bàn về cách cân bằng áp lực và nâng cao hiệu suất công việc/học tập, dùng đủ 4 từ khóa:",
        keywords: ["压力", "效率", "适应", "交流"],
        sampleAnswer: "面对激烈的竞争，年轻人难免会感受到工作压力。要尽快适应环境并提高效率，首先要合理规划时间，其次要多与同事交流经验。只有保持良好心态，才能在压力中不断成长。",
        explanation: "Trình bày nguyên nhân, giải pháp cụ thể và kết luận tự nhiên với đủ 4 từ khóa 压力, 效率, 适应, 交流."
      }
    ],
    news: [
      {
        id: "hsk4-n01",
        title: "人工智能助力青年职业技能提升",
        titlePinyin: "Réngōng zhìnéng zhùlì qīngnián zhíyè jìnéng tíshēng",
        titleMeaning: "Trí tuệ nhân tạo hỗ trợ người trẻ nâng cao kỹ năng nghề nghiệp",
        category: "Kỹ thuật & Công việc",
        source: "HSK 4 Graded Reader",
        paragraphs: [
          {
            hanzi: "近年来，随着人工智能技术的迅速发展，越来越多的年轻人开始利用智能工具来辅助学习与日常工作。",
            pinyin: "Jìnniánlái, suízhe réngōng zhìnéng jìshù de xùnsù fāzhǎn, yuèláiyuè duō de niánqīngrén kāishǐ lìyòng zhìnéng gōngjù lái fǔzhù xuéxí yǔ rìcháng gōngzuò.",
            meaning: "Những năm gần đây, cùng với sự phát triển nhanh chóng của công nghệ AI, ngày càng nhiều người trẻ bắt đầu tận dụng các công cụ thông minh để hỗ trợ học tập và công việc hàng ngày."
          },
          {
            hanzi: "例如，在语言学习中，智能软件可以根据学习者的数据分析出薄弱环节，从而提供更有针对性的练习方案，大幅提升学习效率。",
            pinyin: "Lìrú, zài yǔyán xuéxí zhōng, zhìnéng ruǎnjiàn kěyǐ gēnjù xuéxízhě de shùjù fēnxī chū bóruò huánjié, cóng'ér tígōng gèng yǒu zhēnduìxìng de liànxí fāng'àn, dàfú tíshēng xuéxí xiàolǜ.",
            meaning: "Chẳng hạn, trong học ngoại ngữ, phần mềm thông minh có thể dựa trên dữ liệu người học để phân tích điểm yếu, từ đó đưa ra lộ trình luyện tập sát thực hơn, nâng cao mạnh mẽ hiệu suất học."
          },
          {
            hanzi: "不过专家也提醒，技术只是工具，真正决定个人竞争力的，依然是主动思考、独立解决问题的能力以及团队交流精神。",
            pinyin: "Búguò zhuānjiā yě tíxǐng, jìshù zhǐ shì gōngjù, zhēnzhèng juédìng gèrén jìngzhēnglì de, yīrán shì zhǔdòng sīkǎo, dúlì jiějué wèntí de nénglì yǐjí tuánduì jiāoliú jīngshén.",
            meaning: "Tuy nhiên chuyên gia cũng nhắc nhở rằng công nghệ chỉ là công cụ; yếu tố thực sự quyết định năng lực cạnh tranh cá nhân vẫn là tư duy chủ động, khả năng giải quyết vấn đề độc lập và tinh thần giao tiếp nhóm."
          }
        ],
        keyVocab: [
          { hanzi: "人工智能", pinyin: "réngōng zhìnéng", meaning: "Trí tuệ nhân tạo" },
          { hanzi: "数据", pinyin: "shùjù", meaning: "Dữ liệu" },
          { hanzi: "效率", pinyin: "xiàolǜ", meaning: "Hiệu suất" },
          { hanzi: "竞争", pinyin: "jìngzhēng", meaning: "Cạnh tranh" }
        ],
        questions: [
          {
            prompt: "Phần mềm thông minh giúp người học ngoại ngữ cải thiện hiệu suất bằng cách nào?",
            options: [
              "Làm bài thi thay cho người học",
              "Phân tích dữ liệu để tìm điểm yếu và đưa ra bài tập phù hợp",
              "Xóa bỏ hoàn toàn việc học từ vựng",
              "Chỉ dạy kỹ năng viết thư tay"
            ],
            answerIndex: 1,
            explanation: "Đoạn 2 nêu rõ: phần mềm dựa vào dữ liệu để phân tích phần yếu (薄弱环节) và đề xuất phương án luyện tập sát mục tiêu."
          },
          {
            prompt: "Theo chuyên gia, yếu tố nào mới thực sự quyết định năng lực cạnh tranh cá nhân?",
            options: [
              "Sở hữu thiết bị đắt tiền nhất",
              "Tư duy chủ động, tự giải quyết vấn đề và tinh thần giao tiếp nhóm",
              "Học thuộc lòng mọi phần mềm",
              "Làm việc một mình không cần đồng nghiệp"
            ],
            answerIndex: 1,
            explanation: "Đoạn 3 kết luận: '主动思考、独立解决问题的能力以及团队交流精神'."
          }
        ]
      }
    ]
  },
  5: {
    level: 5,
    title: "HSK 5",
    band: "Cao cấp (HSK 3.0)",
    examMinutes: 120,
    targetVocab: 4316,
    topics: [
      "Công việc",
      "Kỹ thuật",
      "Xã hội",
      "Kinh tế",
      "Văn hóa"
    ],
    vocab: [
      {
        id: "hsk5-v01",
        hanzi: "趋势",
        pinyin: "qūshì",
        pos: "Danh từ",
        meaning: "Xu thế, xu hướng",
        example: "绿色能源是未来全球经济的重要发展趋势。",
        examplePinyin: "Lǜsè néngyuán shì wèilái quánqiú jīngjì de zhòngyào fāzhǎn qūshì.",
        exampleMeaning: "Năng lượng xanh là xu thế phát triển quan trọng của kinh tế toàn cầu trong tương lai.",
        radicalTip: "趋 gồm bộ Tẩu (走 - chạy nhanh về phía) và 刍; 势 gồm 执 và bộ Lực (力 - thế lực, đà đẩy) -> đà chuyển động chung.",
        topic: "Kinh tế"
      },
      {
        id: "hsk5-v02",
        hanzi: "消费",
        pinyin: "xiāofèi",
        pos: "Động từ / Danh từ",
        meaning: "Tiêu dùng, chi tiêu",
        example: "年轻一代的消费观念更加注重品质与体验。",
        examplePinyin: "Niánqīng yídài de xiāofèi guānniàn gèngjiā zhùzhòng pǐnzhì yǔ tǐyàn.",
        exampleMeaning: "Quan niệm tiêu dùng của thế hệ trẻ chú trọng nhiều hơn vào chất lượng và trải nghiệm.",
        radicalTip: "消 có bộ Thủy (氵 - tan chảy, tiêu hao); 费 có bộ Bối (贝 - tiền bạc chi ra).",
        topic: "Kinh tế"
      },
      {
        id: "hsk5-v03",
        hanzi: "投资",
        pinyin: "tóuzī",
        pos: "Động từ / Danh từ",
        meaning: "Đầu tư",
        example: "政府加大了对教育与基础科研的投资力度。",
        examplePinyin: "Zhèngfǔ jiādà le duì jiàoyù yǔ jīchǔ kēyán de tóuzī lìdù.",
        exampleMeaning: "Chính phủ đã tăng cường mức độ đầu tư vào giáo dục và nghiên cứu khoa học cơ bản.",
        radicalTip: "投 có bộ Thủ (扌 - tung/bỏ ra); 资 có bộ Bối (贝 - tiền vốn) ở dưới -> bỏ vốn để sinh lợi.",
        topic: "Kinh tế"
      },
      {
        id: "hsk5-v04",
        hanzi: "转型",
        pinyin: "zhuǎnxíng",
        pos: "Động từ / Danh từ",
        meaning: "Chuyển đổi mô hình, chuyển mình",
        example: "传统制造业正在积极推进数字化转型。",
        examplePinyin: "Chuántǒng zhìzàoyè zhèngzài jījí tuījìn shùzìhuà zhuǎnxíng.",
        exampleMeaning: "Ngành sản xuất truyền thống đang tích cực thúc đẩy chuyển đổi số.",
        radicalTip: "转 có bộ Xa (车 - bánh xe xoay chuyển hướng); 型 có bộ Thổ (土 - khuôn đúc mô hình).",
        topic: "Kỹ thuật"
      },
      {
        id: "hsk5-v05",
        hanzi: "突破",
        pinyin: "tūpò",
        pos: "Động từ / Danh từ",
        meaning: "Đột phá; bước đột phá",
        example: "科研团队在芯片散热技术上取得了重大突破。",
        examplePinyin: "Kēyán tuánduì zài xīnpiàn sànrè jìshù shàng qǔdé le zhòngdà tūpò.",
        exampleMeaning: "Nhóm nghiên cứu khoa học đã đạt được bước đột phá lớn trong công nghệ tản nhiệt chip.",
        radicalTip: "突 gồm bộ Huyệt (穴 - hang) và bộ Khuyển (犬 - chó lao vọt ra); 破 có bộ Thạch (石 - đập vỡ đá cản).",
        topic: "Kỹ thuật"
      },
      {
        id: "hsk5-v06",
        hanzi: "创新",
        pinyin: "chuàngxīn",
        pos: "Động từ / Danh từ",
        meaning: "Đổi mới, sáng tạo",
        example: "持续创新是科技企业保持领先的核心动力。",
        examplePinyin: "Chíxù chuàngxīn shì kējì qǐyè bǎochí lǐngxiān de héxīn dònglì.",
        exampleMeaning: "Đổi mới liên tục là động lực cốt lõi giúp doanh nghiệp công nghệ giữ vững vị thế dẫn đầu.",
        radicalTip: "创 có bộ Đao (刂 - cắt gọt khai mở); 新 có bộ Lập (立), Mộc (木) và Cân (斤 - chặt gỗ mới) -> tạo ra cái mới.",
        topic: "Kỹ thuật"
      },
      {
        id: "hsk5-v07",
        hanzi: "平衡",
        pinyin: "pínghéng",
        pos: "Tính từ / Động từ / Danh từ",
        meaning: "Cân bằng; giữ thăng bằng",
        example: "如何在事业与家庭之间保持平衡是一门艺术。",
        examplePinyin: "Rúhé zài shìyè yǔ jiātíng zhījiān bǎochí pínghéng shì yì mén yìshù.",
        exampleMeaning: "Làm thế nào để giữ cân bằng giữa sự nghiệp và gia đình là một nghệ thuật.",
        radicalTip: "平 (bằng phẳng); 衡 có bộ Hành (行) và bộ Giác/Đại -> thanh đòn cân đo thăng bằng.",
        topic: "Công việc"
      },
      {
        id: "hsk5-v08",
        hanzi: "启发",
        pinyin: "qǐfā",
        pos: "Động từ / Danh từ",
        meaning: "Gợi mở, truyền cảm hứng; sự khai sáng",
        example: "教授的一番话给了我很大的启发。",
        examplePinyin: "Jiàoshòu de yì fān huà gěi le wǒ hěn dà de qǐfā.",
        exampleMeaning: "Lời chia sẻ của giáo sư đã mang lại cho tôi rất nhiều gợi mở.",
        radicalTip: "启 gồm bộ Hộ (户 - cánh cửa) và bộ Khẩu (口 - mở lời khai thông); 发 (phát triển nảy nở ý tưởng).",
        topic: "Công việc"
      },
      {
        id: "hsk5-v09",
        hanzi: "现象",
        pinyin: "xiànxiàng",
        pos: "Danh từ",
        meaning: "Hiện tượng",
        example: "我们需要深入分析这一社会现象背后的原因。",
        examplePinyin: "Wǒmen xūyào shēnrù fēnxī zhè yí shèhuì xiànxiàng bèihòu de yuányīn.",
        exampleMeaning: "Chúng ta cần phân tích sâu nguyên nhân đằng sau hiện tượng xã hội này.",
        radicalTip: "现 (xuất hiện); 象 (hình tượng con voi) -> hình thái biểu hiện ra bên ngoài.",
        topic: "Xã hội"
      },
      {
        id: "hsk5-v10",
        hanzi: "观念",
        pinyin: "guānniàn",
        pos: "Danh từ",
        meaning: "Quan niệm, tư tưởng",
        example: "随着时代变化，人们的环保观念显著增强了。",
        examplePinyin: "Suízhe shídài biànhuà, rénmen de huánbǎo guānniàn xiǎnzhù zēngqiáng le.",
        exampleMeaning: "Cùng với sự thay đổi của thời đại, quan niệm bảo vệ môi trường của mọi người đã tăng cường rõ rệt.",
        radicalTip: "观 có bộ Kiến (见 - cách nhìn nhận); 念 gồm 今 trên bộ Tâm (心 - suy nghĩ giữ trong lòng).",
        topic: "Xã hội"
      },
      {
        id: "hsk5-v11",
        hanzi: "弘扬",
        pinyin: "hóngyáng",
        pos: "Động từ",
        meaning: "Phát huy, lan tỏa rộng rãi (giá trị, văn hóa)",
        example: "我们应当继承并弘扬优秀的传统文化。",
        examplePinyin: "Wǒmen yīngdāng jìchéng bìng hóngyáng yōuxiù de chuántǒng wénhuà.",
        exampleMeaning: "Chúng ta nên kế thừa và phát huy những nét đẹp văn hóa truyền thống.",
        radicalTip: "弘 có bộ Cung (弓 - giương cung rộng lớn); 扬 có bộ Thủ (扌 - giơ cao lên) -> nâng tầm và lan tỏa rộng.",
        topic: "Văn hóa"
      },
      {
        id: "hsk5-v12",
        hanzi: "遗产",
        pinyin: "yíchǎn",
        pos: "Danh từ",
        meaning: "Di sản",
        example: "保护非物质文化遗产需要全社会的共同参与。",
        examplePinyin: "Bǎohù fēiwùzhì wénhuà yíchǎn xūyào quán shèhuì de gòngtóng cānyù.",
        exampleMeaning: "Bảo vệ di sản văn hóa phi vật thể cần sự chung tay của toàn xã hội.",
        radicalTip: "遗 có bộ Quai xước (辶) và 贵 (của quý để lại); 产 (sản vật, tài sản lưu truyền).",
        topic: "Văn hóa"
      }
    ],
    grammar: [
      {
        id: "hsk5-g01",
        title: "Cấu trúc nhấn mạnh ngược kỳ vọng: 居然 / 竟然",
        pattern: "Chủ ngữ + 居然 / 竟然 + Vị ngữ (kết quả bất ngờ)",
        explanation: "Diễn tả sự ngạc nhiên trước một kết quả trái với suy đoán thông thường ('không ngờ lại...', 'thế mà lại...').",
        examples: [
          { hanzi: "这么复杂的算法，他居然半天就优化好了。", pinyin: "Zhème fùzá de suànfǎ, tā jūrán bàntiān jiù yōuhuà hǎo le.", meaning: "Thuật toán phức tạp như vậy mà anh ấy không ngờ chỉ mất nửa ngày đã tối ưu xong." },
          { hanzi: "老街改造后，竟然成了年轻人最喜欢的打卡地。", pinyin: "Lǎojiē gǎizào hòu, jìngrán chéng le niánqīngrén zuì xǐhuan de dǎkǎdì.", meaning: "Khu phố cổ sau khi cải tạo thế mà lại trở thành điểm check-in yêu thích nhất của giới trẻ." }
        ]
      },
      {
        id: "hsk5-g02",
        title: "Cấu trúc điều kiện duy nhất: 除非……否则 / 才……",
        pattern: "除非 + Điều kiện bắt buộc, 否则 + Hậu quả (hoặc 才 + Kết quả)",
        explanation: "Nhấn mạnh điều kiện duy nhất cần đáp ứng ('trừ phi..., nếu không thì...' hoặc 'chỉ khi... mới...').",
        examples: [
          { hanzi: "除非真正掌握核心技术，否则企业很难在竞争中立稳脚跟。", pinyin: "Chúfēi zhēnzhèng zhǎngwò héxīn jìshù, fǒuzé qǐyè hěn nán zài jìngzhēng zhōng lìwěn jiǎogēn.", meaning: "Trừ phi thực sự nắm vững công nghệ lõi, nếu không doanh nghiệp rất khó đứng vững trong cạnh tranh." },
          { hanzi: "除非你亲自体验过，才能理解其中的乐趣。", pinyin: "Chúfēi nǐ qīnzì tǐyàn guo, cái néng lǐjiě qízhōng de lèqù.", meaning: "Chỉ khi bạn tự mình trải nghiệm qua mới hiểu được niềm vui trong đó." }
        ]
      },
      {
        id: "hsk5-g03",
        title: "Cấu trúc '与其……不如……' (Thà... còn hơn...)",
        pattern: "与其 + Phương án A, 不如 + Phương án B",
        explanation: "So sánh hai lựa chọn và khẳng định phương án B hợp lý, đáng chọn hơn phương án A.",
        examples: [
          { hanzi: "与其盲目跟风消费，不如根据实际需求理性规划预算。", pinyin: "Yǔqí mángmù gēnfēng xiāofèi, bùrú gēnjù shíjì xūqiú lǐxìng guīhuà yùsuàn.", meaning: "Thay vì tiêu dùng chạy theo trào lưu một cách mù quáng, thà lập ngân sách hợp lý theo nhu cầu thực tế còn hơn." },
          { hanzi: "与其抱怨环境，不如先改变自己的习惯。", pinyin: "Yǔqí bàoyuàn huánjìng, bùrú xiān gǎibiàn zìjǐ de xíguàn.", meaning: "Thay vì than phiền hoàn cảnh, chi bằng thay đổi thói quen của chính mình trước." }
        ]
      },
      {
        id: "hsk5-g04",
        title: "Cấu trúc trang trọng '鉴于……' (Xét thấy / Căn cứ vào...)",
        pattern: "鉴于 + Nguyên nhân / Tình hình thực tế, + Quyết định / Biện pháp",
        explanation: "Thường dùng trong văn viết, báo cáo, phát biểu chính thức để nêu căn cứ khách quan dẫn tới quyết định ở vế sau.",
        examples: [
          { hanzi: "鉴于目前数据量激增，团队决定升级服务器架构。", pinyin: "Jiànyú mùqián shùjùliàng jīzēng, tuánduì juédìng shēngjí fúwùqì jiàgòu.", meaning: "Xét thấy lượng dữ liệu hiện tăng vọt, nhóm quyết định nâng cấp kiến trúc máy chủ." },
          { hanzi: "鉴于双方意愿一致，合作协议正式签署。", pinyin: "Jiànyú shuāngfāng yìyuàn yízhì, hézuò xiéyì zhèngshì qiānshǔ.", meaning: "Xét thấy thiện chí hai bên thống nhất, thỏa thuận hợp tác chính thức được ký kết." }
        ]
      }
    ],
    confusables: [
      {
        id: "hsk5-c01",
        pair: "改善 vs 改进",
        summary: "Đều mang nghĩa 'cải thiện', phân biệt giữa điều kiện/môi trường/mối quan hệ (改善) và kỹ thuật/phương pháp/chất lượng (改进).",
        left: {
          term: "改善 (gǎishàn)",
          usage: "Cải thiện điều kiện sống, môi trường, sức khỏe, tình hình tài chính hoặc quan hệ giữa người với người.",
          example: "改善生态环境、改善生活质量 (Gǎishàn shēngtàihuánjìng, gǎishàn shēnghuó zhìliàng – Cải thiện môi trường sinh thái, cải thiện chất lượng sống)"
        },
        right: {
          term: "改进 (gǎijìn)",
          usage: "Cải tiến kỹ thuật, quy trình, phương pháp làm việc, thái độ hoặc sản phẩm để tiến bộ hơn.",
          example: "改进工作方法、改进产品性能 (Gǎijìn gōngzuò fāngfǎ, gǎijìn chǎnpǐn xìngnéng – Cải tiến phương pháp làm việc, cải tiến hiệu năng sản phẩm)"
        }
      },
      {
        id: "hsk5-c02",
        pair: "体现 vs 表现",
        summary: "Đều diễn tả sự biểu lộ ra bên ngoài, nhưng 体现 nhấn mạnh phản ánh bản chất/tư tưởng trừu tượng, còn 表现 là hành động/năng lực cụ thể.",
        left: {
          term: "体现 (tǐxiàn)",
          usage: "Phản ánh, thể hiện rõ tư tưởng, tinh thần, giá trị hoặc quy luật thông qua sự vật/hành động cụ thể.",
          example: "这座建筑体现了独特的东方美学。(Zhè zuò jiànzhù tǐxiàn le dútè de Dōngfāng měixué. – Công trình này thể hiện nét mỹ học phương Đông độc đáo.)"
        },
        right: {
          term: "表现 (biǎoxiàn)",
          usage: "Biểu hiện ra ở thái độ, hành vi, thành tích của con người (có thể làm danh từ: 'sự thể hiện').",
          example: "他在项目中的表现非常出色。(Tā zài xiàngmù zhōng de biǎoxiàn fēicháng chūsè. – Sự thể hiện của anh ấy trong dự án rất xuất sắc.)"
        }
      },
      {
        id: "hsk5-c03",
        pair: "居然 vs 竟然",
        summary: "Cả hai đều nghĩa là 'không ngờ lại', khác nhau nhẹ về mức độ trang trọng và sắc thái ngữ khí.",
        left: {
          term: "居然 (jūrán)",
          usage: "Khẩu ngữ lẫn văn viết đều dùng phổ biến, ngữ khí bất ngờ mạnh, đôi khi pha chút thán phục hoặc chê trách nhẹ.",
          example: "他学汉语才半年，居然能读懂中文报纸了。(Tā xué Hànyǔ cái bàn nián, jūrán néng dúdǒng Zhōngwén bàozhǐ le. – Anh ấy học tiếng Trung mới nửa năm mà không ngờ đã đọc hiểu được báo tiếng Trung rồi.)"
        },
        right: {
          term: "竟然 (jìngrán)",
          usage: "Thiên về văn viết hơn một chút, nhấn mạnh sự việc xảy ra ngoài dự liệu hợp lý.",
          example: "这么重要的数据，竟然没有人及时备份。(Zhème zhòngyào de shùjù, jìngrán méiyǒu rén jíshí bèifèn. – Dữ liệu quan trọng thế này mà lại không có ai sao lưu kịp thời.)"
        }
      }
    ],
    mockQuestions: [
      {
        id: "hsk5-q01",
        skill: "listening",
        subType: "listening_mcq",
        audioText: "过去大家总认为数字化转型是大企业的专利，如今越来越多中小型店铺也开始利用在线数据分析客户消费趋势，改善服务质量。",
        audioPinyin: "Guòqù dàjiā zǒng rènwéi shùzìhuà zhuǎnxíng shì dà qǐyè de zhuānlì, rújīn yuèláiyuè duō zhōngxiǎoxíng diànpù yě kāishǐ lìyòng zàixiàn shùjù fēnxī kèhù xiāofèi qūshì, gǎishàn fúwù zhìliàng.",
        prompt: "Sự thay đổi nào được nhắc đến trong đoạn nghe?",
        options: [
          "Chỉ các tập đoàn lớn mới có thể dùng phân tích dữ liệu",
          "Ngày càng nhiều cửa hàng vừa và nhỏ cũng ứng dụng dữ liệu để nắm bắt xu hướng tiêu dùng",
          "Chuyển đổi số làm giảm chất lượng dịch vụ truyền thống",
          "Khách hàng không còn mua sắm tại cửa hàng nhỏ nữa"
        ],
        answerIndex: 1,
        explanation: "Đoạn nghe đối chiếu quá khứ với hiện tại: '如今越来越多中小型店铺也开始利用在线数据分析客户消费趋势'."
      },
      {
        id: "hsk5-q02",
        skill: "listening",
        subType: "listening_mcq",
        audioText: "在团队讨论中，与其急着否定别人的想法，不如先倾听对方的出发点，往往能从中获得意想不到的启发。",
        audioPinyin: "Zài tuánduì tǎolùn zhōng, yǔqí jízhe fǒudìng biérén de xiǎngfǎ, bùrú xiān qīngtīng duìfāng de chūfādiǎn, wǎngwǎng néng cóngzhōng huòdé yìxiǎngbúdào de qǐfā.",
        prompt: "Người nói khuyên chúng ta nên ứng xử thế nào khi thảo luận nhóm?",
        options: [
          "Phản bác ngay lập tức nếu thấy ý kiến khác biệt",
          "Giữ im lặng hoàn toàn suốt buổi họp",
          "Lắng nghe góc nhìn của đối phương trước để nhận được gợi mở mới",
          "Chỉ bảo vệ ý tưởng của cá nhân mình"
        ],
        answerIndex: 2,
        explanation: "Cấu trúc '与其...不如...' nhấn mạnh nên lắng nghe điểm xuất phát của người khác trước (先倾听对方的出发点)."
      },
      {
        id: "hsk5-q03",
        skill: "reading",
        subType: "fill_blank",
        passage: "",
        prompt: "经过工程师团队半年的反复测试与______，这款新能源电池的续航能力终于实现了突破。",
        promptPinyin: "Jīngguò gōngchéngshī tuánduì bàn nián de fǎnfù cèshì yǔ ______, zhè kuǎn xīn néngyuán diànchí de xùháng nénglì zhōngyú shíxiàn le tūpò.",
        options: ["改善", "改进", "维持", "体现"],
        answerIndex: 1,
        explanation: "Đi với kỹ thuật/sản phẩm (thử nghiệm và cải tiến công nghệ pin) dùng 改进."
      },
      {
        id: "hsk5-q04",
        skill: "reading",
        subType: "passage",
        passage: "近年来，非物质文化遗产的保护方式正在悄然转型。许多年轻手艺人借助短视频与数字建模技术，把传统刺绣、木雕的制作细节直观地呈现给大众，既留住了历史记忆，又激发了新的文化消费活力。",
        prompt: "Theo đoạn văn, các nghệ nhân trẻ đã làm gì để bảo tồn di sản văn hóa phi vật thể?",
        promptPinyin: "Niánqīng shǒuyìrén zěnme bǎohù fēiwùzhì wénhuà yíchǎn?",
        options: [
          "Ngừng sản xuất thủ công để chuyển sang làm phần mềm",
          "Kết hợp video ngắn và công nghệ mô hình hóa số để giới thiệu chi tiết nghề truyền thống",
          "Đóng cửa bảo tàng để hạn chế khách tham quan",
          "Thay thế hoàn toàn thêu tay bằng máy công nghiệp"
        ],
        answerIndex: 1,
        explanation: "Đoạn văn nêu rõ: '借助短视频与数字建模技术，把传统刺绣、木雕的制作细节直观地呈现给大众'."
      },
      {
        id: "hsk5-q05",
        skill: "writing",
        subType: "word_order",
        prompt: "Sắp xếp thành câu hoàn chỉnh: 'Thay vì than phiền hoàn cảnh bên ngoài, chi bằng cải tiến phương pháp làm việc của bản thân trước.'",
        words: ["与其", "抱怨", "外部环境，", "不如", "先改进", "自己的工作方法。"],
        correctAnswer: "与其抱怨外部环境，不如先改进自己的工作方法。",
        answerPinyin: "Yǔqí bàoyuàn wàibù huánjìng, bùrú xiān gǎijìn zìjǐ de gōngzuò fāngfǎ.",
        explanation: "Cấu trúc '与其 + A, 不如 + B' đặt đúng vị trí vế so sánh và lựa chọn tối ưu."
      },
      {
        id: "hsk5-q06",
        skill: "writing",
        subType: "keyword_essay",
        prompt: "Viết một đoạn văn nghị luận ngắn (khoảng 100 chữ) về xu hướng kết hợp công nghệ mới với văn hóa truyền thống, sử dụng đủ 4 từ khóa:",
        keywords: ["传统", "创新", "弘扬", "趋势"],
        sampleAnswer: "在数字化浪潮下，将现代科技融入传统文化已成为一种明显趋势。通过数字展览和互动应用进行内容创新，不仅让年轻人更容易理解历史故事，也能更好地弘扬宝贵的民族文化，使其在新时代焕发持久生命力。",
        explanation: "Bài viết cần nêu rõ xu thế, ví dụ cụ thể về đổi mới sáng tạo và ý nghĩa phát huy di sản, chứa đủ 4 từ khóa."
      }
    ],
    news: [
      {
        id: "hsk5-n01",
        title: "数字化转型为传统工艺注入新活力",
        titlePinyin: "Shùzìhuà zhuǎnxíng wèi chuántǒng gōngyì zhùrù xīn huólì",
        titleMeaning: "Chuyển đổi số tiếp thêm sức sống mới cho nghề thủ công truyền thống",
        category: "Văn hóa & Kinh tế",
        source: "HSK 5 Graded Reader",
        paragraphs: [
          {
            hanzi: "长期以来，许多地方传统手工艺面临着传承人老龄化、市场渠道单一等现实挑战。如何让珍贵的文化遗产走进当代人的日常生活，成为文化界与产业界共同思考的课题。",
            pinyin: "Chángqī yǐlái, xǔduō dìfāng chuántǒng shǒugōngyì miànlínzhe chuánchéngrén lǎolínghuà, shìchǎng qúdào dānyī děng xiànshí tiǎozhàn. Rúhé ràng zhēnguì de wénhuà yíchǎn zǒujìn dāngdàirén de rìcháng shēnghuó, chéngwéi wénhuàjiè yǔ chǎnyèjiè gòngtóng sīkǎo de kètí.",
            meaning: "Từ lâu, nhiều nghề thủ công truyền thống địa phương phải đối mặt với thách thức thực tế như nghệ nhân già hóa và kênh thị trường đơn điệu. Làm sao đưa di sản văn hóa quý giá vào đời sống thường nhật của người đương đại trở thành bài toán chung của giới văn hóa và doanh nghiệp."
          },
          {
            hanzi: "近两年，一批年轻设计师顺应数字经济趋势，将高清三维扫描与线上定制平台引入陶瓷、织锦等老字号作坊。消费者不仅能在网上直观欣赏纹样细节，还能参与个性化设计，极大提升了消费体验。",
            pinyin: "Jìn liǎng nián, yì pī niánqīng shèjìshī shùnyìng shùzì jīngjì qūshì, jiāng gāoqīng sānwéi sǎomiáo yǔ xiànshàng dìngzhì píngtái yǐnrù táocí, zhījǐn děng lǎozìhào zuōfang. Xiāofèizhě bùjǐn néng zài wǎngshàng zhíguān xīnshǎng wényàng xìjié, hái néng cānyù gèxìnghuà shèjì, jídà tíshēng le xiāofèi tǐyàn.",
            meaning: "Hai năm gần đây, một lớp nhà thiết kế trẻ nắm bắt xu thế kinh tế số đã đưa công nghệ quét 3D độ nét cao và nền tảng đặt hàng cá nhân hóa trực tuyến vào các xưởng gốm sứ, dệt gấm lâu đời. Người tiêu dùng không chỉ ngắm trực quan từng hoa văn trên mạng mà còn tham gia thiết kế theo sở thích, nâng cao vượt bậc trải nghiệm tiêu dùng."
          },
          {
            hanzi: "实践证明，技术创新与传统匠心并不矛盾；相反，二者相互启发，正在帮助古老技艺实现商业价值与文化传播的双重突破。",
            pinyin: "Shíjiàn zhèngmíng, jìshù chuàngxīn yǔ chuántǒng jiàngxīn bìng bù máodùn; xiāngfǎn, èrzhě xiānghù qǐfā, zhèngzài bāngzhù gǔlǎo jìyì shíxiàn shāngyè jiàzhí yǔ wénhuà chuánbō de shuāngchóng tūpò.",
            meaning: "Thực tiễn chứng minh đổi mới công nghệ và tâm huyết nghệ nhân truyền thống không hề mâu thuẫn; trái lại, hai yếu tố truyền cảm hứng cho nhau, giúp kỹ nghệ cổ xưa đạt bước đột phá kép cả về giá trị thương mại lẫn lan tỏa văn hóa."
          }
        ],
        keyVocab: [
          { hanzi: "遗产", pinyin: "yíchǎn", meaning: "Di sản" },
          { hanzi: "趋势", pinyin: "qūshì", meaning: "Xu thế" },
          { hanzi: "消费", pinyin: "xiāofèi", meaning: "Tiêu dùng" },
          { hanzi: "突破", pinyin: "tūpò", meaning: "Đột phá" }
        ],
        questions: [
          {
            prompt: "Trước đây các nghề thủ công truyền thống gặp phải những khó khăn nào?",
            options: [
              "Quá nhiều người trẻ tranh nhau theo nghề",
              "Nghệ nhân già hóa và kênh tiếp cận thị trường đơn điệu",
              "Thiếu nguyên liệu gỗ và đất sét nghiêm trọng",
              "Không được phép bán hàng trực tuyến"
            ],
            answerIndex: 1,
            explanation: "Đoạn 1 chỉ rõ hai thách thức: '传承人老龄化、市场渠道单一'."
          },
          {
            prompt: "Công nghệ mới đã mang lại thay đổi gì cho trải nghiệm của người tiêu dùng?",
            options: [
              "Chỉ được mua sản phẩm sản xuất hàng loạt giống hệt nhau",
              "Có thể xem chi tiết hoa văn 3D trực tuyến và tham gia thiết kế cá nhân hóa",
              "Phải đến tận xưởng mới đặt hàng được",
              "Giá sản phẩm tăng gấp mười lần"
            ],
            answerIndex: 1,
            explanation: "Đoạn 2 nêu rõ người tiêu dùng có thể ngắm hoa văn trực quan trên mạng và tham gia thiết kế cá nhân hóa."
          }
        ]
      }
    ]
  },
  6: {
    level: 6,
    title: "HSK 6",
    band: "Cao cấp (HSK 3.0)",
    examMinutes: 135,
    targetVocab: 5456,
    topics: [
      "Xã hội",
      "Kỹ thuật",
      "Kinh tế",
      "Văn hóa"
    ],
    vocab: [
      {
        id: "hsk6-v01",
        hanzi: "统筹",
        pinyin: "tǒngchóu",
        pos: "Động từ",
        meaning: "Điều phối tổng thể, hoạch định toàn diện",
        example: "在推进城市更新时，应当统筹经济发展与生态保护。",
        examplePinyin: "Zài tuījìn chéngshì gēngxīn shí, yīngdāng tǒngchóu jīngjì fāzhǎn yǔ shēngtài bǎohù.",
        exampleMeaning: "Khi thúc đẩy chỉnh trang đô thị, cần điều phối tổng thể giữa phát triển kinh tế và bảo vệ sinh thái.",
        radicalTip: "统 (thống nhất xuyên suốt); 筹 có bộ Trúc (竹 - thẻ tre dùng tính toán, lập mưu) trên 寿 -> tính toán sắp xếp toàn cục.",
        topic: "Kinh tế"
      },
      {
        id: "hsk6-v02",
        hanzi: "兼顾",
        pinyin: "jiāngù",
        pos: "Động từ",
        meaning: "Chiếu cố cả hai mặt, dung hòa đồng thời",
        example: "优秀的公共政策往往能兼顾效率与公平。",
        examplePinyin: "Yōuxiù de gōnggòng zhèngcè wǎngwǎng néng jiāngù xiàolǜ yǔ gōngpíng.",
        exampleMeaning: "Chính sách công tốt thường có thể dung hòa cả hiệu quả lẫn sự công bằng.",
        radicalTip: "兼 tượng hình bàn tay (彐) nắm giữ hai bông lúa cùng lúc; 顾 có bộ Hiệt (页 - quay đầu nhìn ngó) -> chăm lo cả hai phía.",
        topic: "Kinh tế"
      },
      {
        id: "hsk6-v03",
        hanzi: "宏观",
        pinyin: "hóngguān",
        pos: "Tính từ",
        meaning: "Vĩ mô, tổng quan trên bình diện lớn",
        example: "我们需要从宏观视角审视全球产业链的重构。",
        examplePinyin: "Wǒmen xūyào cóng hóngguān shìjiǎo shěnshì quánqiú chǎnyèliàn de chónggòu.",
        exampleMeaning: "Chúng ta cần xem xét sự tái cấu trúc chuỗi cung ứng toàn cầu từ góc nhìn vĩ mô.",
        radicalTip: "宏 gồm bộ Miên (宀 - không gian rộng lớn) và 厷; 观 (bộ Kiến 见 - quan sát) -> tầm nhìn bao quát toàn cảnh.",
        topic: "Kinh tế"
      },
      {
        id: "hsk6-v04",
        hanzi: "赋能",
        pinyin: "fùnéng",
        pos: "Động từ",
        meaning: "Trao quyền năng, tiếp sức nâng cao năng lực",
        example: "云计算与大模型正在为中小企业数字化赋能。",
        examplePinyin: "Yún jìsuàn yǔ dà móxíng zhèngzài wèi zhōngxiǎo qǐyè shùzìhuà fùnéng.",
        exampleMeaning: "Điện toán đám mây và mô hình ngôn ngữ lớn đang tiếp sức số hóa cho doanh nghiệp vừa và nhỏ.",
        radicalTip: "赋 có bộ Bối (贝 - ban tặng tài nguyên) và 武; 能 (năng lực) -> trao thêm công cụ và sức mạnh vận hành.",
        topic: "Kỹ thuật"
      },
      {
        id: "hsk6-v05",
        hanzi: "变革",
        pinyin: "biàngé",
        pos: "Động từ / Danh từ",
        meaning: "Cải cách sâu rộng, biến đổi căn bản",
        example: "每一轮技术革命都会引发生产方式的深刻变革。",
        examplePinyin: "Měi yì lún jìshù gémìng dōu huì yǐnfā shēngchǎn fāngshì de shēnkè biàngé.",
        exampleMeaning: "Mỗi làn sóng cách mạng công nghệ đều khơi dậy sự biến đổi sâu sắc trong phương thức sản xuất.",
        radicalTip: "变 (thay đổi); 革 (bộ Cách - tấm da thuộc được xử lý đổi mới hoàn toàn, mang nghĩa cải tổ triệt để).",
        topic: "Kỹ thuật"
      },
      {
        id: "hsk6-v06",
        hanzi: "契机",
        pinyin: "qìjī",
        pos: "Danh từ",
        meaning: "Bước ngoặt, cơ hội then chốt",
        example: "绿色转型为本土科技企业提供了弯道超车的契机。",
        examplePinyin: "Lǜsè zhuǎnxíng wèi běntǔ kējì qǐyè tígōng le wāndào chāochē de qìjī.",
        exampleMeaning: "Chuyển đổi xanh mang lại thời cơ then chốt cho các doanh nghiệp công nghệ nội địa bứt phá.",
        radicalTip: "契 gồm 丰, 刀 (khắc khế ước trên thẻ tre) và 大; 机 (thời cơ) -> điểm giao khớp tạo nên cơ hội chuyển mình.",
        topic: "Kỹ thuật"
      },
      {
        id: "hsk6-v07",
        hanzi: "遏制",
        pinyin: "èzhì",
        pos: "Động từ",
        meaning: "Ngăn chặn, kiềm chế (xu hướng tiêu cực)",
        example: "必须采取有效监管措施，坚决遏制网络虚假信息的蔓延。",
        examplePinyin: "Bìxū cǎiqǔ yǒuxiào jiānguǎn cuòshī, jiānjué èzhì wǎngluò xūjiǎ xìnxī de mànyán.",
        exampleMeaning: "Cần áp dụng biện pháp giám sát hiệu quả để kiên quyết ngăn chặn sự lan tràn của tin giả trên mạng.",
        radicalTip: "遏 có bộ Quai xước (辶) và 曷 (chặn đường không cho tiến thêm); 制 có bộ Đao (刂 - cắt ngang chế ngự).",
        topic: "Xã hội"
      },
      {
        id: "hsk6-v08",
        hanzi: "剖析",
        pinyin: "pōuxī",
        pos: "Động từ",
        meaning: "Mổ xẻ, phân tích thấu đáo",
        example: "这篇评论深入剖析了青年就业心态变化的多重动因。",
        examplePinyin: "Zhè piān pínglùn shēnrù pōuxī le qīngnián jiùyè xīntài biànhuà de duōchóng dòngyīn.",
        exampleMeaning: "Bài bình luận này phân tích sâu sắc nhiều nguyên nhân dẫn tới sự thay đổi tâm lý việc làm của giới trẻ.",
        radicalTip: "剖 có bộ Đao (刂 - mổ tách); 析 gồm bộ Mộc (木) và bộ Cân (斤 - rìu bổ gỗ) -> tách nhỏ vấn đề để nhìn rõ cốt lõi.",
        topic: "Xã hội"
      },
      {
        id: "hsk6-v09",
        hanzi: "凝聚",
        pinyin: "níngjù",
        pos: "Động từ",
        meaning: "Ngưng tụ, gắn kết, quy tụ",
        example: "共同的价值观能够凝聚起强大的社会共识。",
        examplePinyin: "Gòngtóng de jiàzhíguān nénggòu níngjù qǐ qiángdà de shèhuì gòngshí.",
        exampleMeaning: "Hệ giá trị chung có thể gắn kết nên sự đồng thuận xã hội mạnh mẽ.",
        radicalTip: "凝 có bộ Băng (冫 - đông kết lại); 聚 có bộ Nhĩ (耳) và 乑 (nhiều người tụ họp lại với nhau).",
        topic: "Xã hội"
      },
      {
        id: "hsk6-v10",
        hanzi: "蕴含",
        pinyin: "yùnhán",
        pos: "Động từ",
        meaning: "Ẩn chứa, hàm chứa (ý nghĩa sâu xa)",
        example: "简朴的民间谚语往往蕴含着深刻的人生哲理。",
        examplePinyin: "Jiǎnpǔ de mínjiān yànyǔ wǎngwǎng yùnhánzhe shēnkè de rénshēng zhélǐ.",
        exampleMeaning: "Những câu tục ngữ dân gian mộc mạc thường ẩn chứa triết lý nhân sinh sâu sắc.",
        radicalTip: "蕴 có bộ Thảo (艹 - tích tụ bên trong) và 温; 含 gồm 今 trên bộ Khẩu (口 - ngậm giữ bên trong).",
        topic: "Văn hóa"
      },
      {
        id: "hsk6-v11",
        hanzi: "潜移默化",
        pinyin: "qiányí mòhuà",
        pos: "Thành ngữ",
        meaning: "Thấm nhuần một cách âm thầm, mưa dầm thấm lâu",
        example: "家庭阅读氛围对孩子的成长有着潜移默化的影响。",
        examplePinyin: "Jiātíng yuèdú fēnwéi duì háizi de chéngzhǎng yǒuzhe qiányí mòhuà de yǐngxiǎng.",
        exampleMeaning: "Không khí đọc sách trong gia đình có ảnh hưởng âm thầm mà sâu sắc đến sự trưởng thành của trẻ.",
        radicalTip: "潜 (ẩn chìm trong nước 氵); 移 (dịch chuyển); 默 (im lặng 黙); 化 (cảm hóa biến đổi) -> tác động lặng lẽ không ồn ào nhưng bền bỉ.",
        topic: "Văn hóa"
      },
      {
        id: "hsk6-v12",
        hanzi: "斟酌",
        pinyin: "zhēnzhuó",
        pos: "Động từ",
        meaning: "Cân nhắc kỹ lưỡng, chắt lọc từng chữ/ý",
        example: "起草重要合同时，每个条款都必须反复斟酌。",
        examplePinyin: "Qǐcǎo zhòngyào hétong shí, měi gè tiáokuǎn dōu bìxū fǎnfù zhēnzhuó.",
        exampleMeaning: "Khi soạn thảo hợp đồng quan trọng, từng điều khoản đều phải được cân nhắc kỹ lưỡng.",
        radicalTip: "Cả 斟 và 酌 đều có bộ Dậu (酉 - bình rượu) chỉ việc rót rượu vừa chừng mực, sau mở rộng thành cân đo đong đếm cẩn trọng.",
        topic: "Văn hóa"
      }
    ],
    grammar: [
      {
        id: "hsk6-g01",
        title: "Cấu trúc phản vấn/nhấn mạnh: 无非……罢了 / 而已",
        pattern: "Chủ ngữ + 无非（就是）+ Sự việc đơn giản + 罢了 / 而已",
        explanation: "Diễn tả bản chất của sự việc thực ra chỉ có vậy, không quá phức tạp hay to tát ('chẳng qua chỉ là... mà thôi').",
        examples: [
          { hanzi: "他之所以反对，无非是担心新方案风险过高罢了。", pinyin: "Tā zhī suǒyǐ fǎnduì, wúfēi shì dānxīn xīn fāng'àn fēngxiǎn guò gāo bàle.", meaning: "Sở dĩ anh ấy phản đối chẳng qua chỉ là lo ngại phương án mới rủi ro quá cao mà thôi." },
          { hanzi: "所谓成功，无非是在别人放弃时再坚持一步而已。", pinyin: "Suǒwèi chénggōng, wúfēi shì zài biérén fàngqì shí zài jiānchí yí bù éryǐ.", meaning: "Cái gọi là thành công chẳng qua chỉ là kiên trì thêm một bước khi người khác bỏ cuộc mà thôi." }
        ]
      },
      {
        id: "hsk6-g02",
        title: "Cấu trúc '固然……但 / 然而……' (Dĩ nhiên... nhưng...)",
        pattern: "Vế 1 + 固然 + Nhận định thừa nhận, 但 / 然而 + Trọng tâm phản biện",
        explanation: "Thừa nhận một sự thật hiển nhiên ở vế trước để làm nền tảng chuyển sang luận điểm quan trọng hơn ở vế sau (trang trọng hơn 虽然...但是).",
        examples: [
          { hanzi: "技术突破固然令人振奋，然而配套伦理规范同样不容忽视。", pinyin: "Jìshù tūpò gùrán lìng rén zhènfèn, rán'ér pèitào lúnlǐ guīfàn tóngyàng bù róng hūshì.", meaning: "Đột phá công nghệ dĩ nhiên khiến người ta phấn khởi, tuy nhiên quy chuẩn đạo đức đi kèm cũng không thể xem nhẹ." },
          { hanzi: "短期利润固然重要，但企业的长期信誉才是立足之本。", pinyin: "Duǎnqī lìrùn gùrán zhòngyào, dàn qǐyè de chángqī xìnyù cái shì lìzú zhī běn.", meaning: "Lợi nhuận ngắn hạn dĩ nhiên quan trọng, nhưng uy tín dài hạn của doanh nghiệp mới là gốc rễ đứng vững." }
        ]
      },
      {
        id: "hsk6-g03",
        title: "Cấu trúc nguyên nhân-kết quả văn viết: 归根结底 / 究其原因",
        pattern: "Luận điểm / Hiện tượng，归根结底 / 究其原因，在于 + Bản chất cốt lõi",
        explanation: "Dùng trong nghị luận để tổng kết quy về nguyên nhân sâu xa nhất.",
        examples: [
          { hanzi: "城市治理的成效，归根结底在于能否统筹兼顾民生需求。", pinyin: "Chéngshì zhìlǐ de chéngxiào, guīgēn jiédǐ zàiyú néngfǒu tǒngchóu jiāngù mínshēng xūqiú.", meaning: "Hiệu quả quản trị đô thị xét cho cùng nằm ở việc có điều phối hài hòa nhu cầu dân sinh hay không." },
          { hanzi: "该项目之所以滞后，究其原因在于前期调研不够充分。", pinyin: "Gāi xiàngmù zhī suǒyǐ zhìhòu, jiū qí yuányīn zàiyú qiánqī diàoyán búgòu chōngfèn.", meaning: "Dự án này sở dĩ bị chậm tiến độ, truy đến cùng nguyên nhân nằm ở khâu khảo sát ban đầu chưa đủ kỹ." }
        ]
      },
      {
        id: "hsk6-g04",
        title: "Cấu trúc '尚且……何况……' (Huống hồ / Huống chi...)",
        pattern: "A + 尚且 + Kết quả, 何况 + B (mức độ cao/khó hơn)",
        explanation: "So sánh tăng cấp để khẳng định điều ở vế sau đương nhiên hơn nữa.",
        examples: [
          { hanzi: "专业人士尚且需要反复斟酌，何况刚入门的新手呢？", pinyin: "Zhuānyè rénshì shàngqiě xūyào fǎnfù zhēnzhuó, hékuàng gāng rùmén de xīnshǒu ne?", meaning: "Người trong nghề còn phải cân nhắc đi cân nhắc lại, huống hồ là người mới bước chân vào nghề?" },
          { hanzi: "日常小事尚且马虎不得，何况涉及公共安全的重大工程？", pinyin: "Rìcháng xiǎoshì shàngqiě mǎhu bùdé, hékuàng shèjí gōnggòng ānquán de zhòngdà gōngchéng?", meaning: "Việc nhỏ thường ngày còn chẳng thể qua loa, huống chi công trình trọng điểm liên quan an toàn công cộng?" }
        ]
      }
    ],
    confusables: [
      {
        id: "hsk6-c01",
        pair: "斟酌 vs 考虑",
        summary: "Đều mang nghĩa 'suy nghĩ, cân nhắc', nhưng 斟酌 nhấn mạnh việc cân đo chắt lọc tỉ mỉ từng câu chữ/mức độ, còn 考虑 rộng và phổ thông hơn.",
        left: {
          term: "斟酌 (zhēnzhuó)",
          usage: "Cân nhắc kỹ lưỡng từ ngữ, điều khoản, hành động sao cho chuẩn xác và thỏa đáng nhất (sắc thái văn viết cao).",
          example: "这句话的措辞还需再三斟酌。(Zhè jù huà de cuòcí hái xū zàisān zhēnzhuó. – Cách dùng từ của câu này vẫn cần cân nhắc lại nhiều lần.)"
        },
        right: {
          term: "考虑 (kǎolǜ)",
          usage: "Suy nghĩ, tính toán, xem xét các yếu tố để đưa ra quyết định nói chung trong đời sống và công việc.",
          example: "请给我两天时间考虑一下这个提议。(Qǐng gěi wǒ liǎng tiān shíjiān kǎolǜ yíxià zhège tíyì. – Xin cho tôi hai ngày suy nghĩ về đề nghị này.)"
        }
      },
      {
        id: "hsk6-c02",
        pair: "遏制 vs 抑制",
        summary: "Đều có nghĩa 'kiềm chế/ngăn lại', phân biệt giữa ngăn chặn thế lực/xu hướng xấu bên ngoài (遏制) và kìm nén cảm xúc/phản ứng sinh học (抑制).",
        left: {
          term: "遏制 (èzhì)",
          usage: "Chặn đứng, kìm hãm mạnh mẽ các hiện tượng tiêu cực, hành vi sai trái hoặc đà lan rộng trên quy mô xã hội.",
          example: "严厉遏制垄断行为和恶性竞争。(Yánlì èzhì lǒngduàn xíngwéi hé èxìng jìngzhēng. – Kiên quyết ngăn chặn hành vi độc quyền và cạnh tranh ác tính.)"
        },
        right: {
          term: "抑制 (yìzhì)",
          usage: "Kìm nén cảm xúc nội tâm (nỗi buồn, sự hưng phấn) hoặc ức chế quá trình sinh lý, tăng trưởng.",
          example: "他努力抑制住内心的激动，冷静地完成了汇报。(Tā nǔlì yìzhìzhù nèixīn de jīdòng, lěngjìng de wánchéng le huìbào. – Anh ấy cố kìm nén sự xúc động trong lòng, bình tĩnh hoàn thành báo cáo.)"
        }
      },
      {
        id: "hsk6-c03",
        pair: "蕴含 vs 包含",
        summary: "Đều chỉ sự chứa đựng bên trong, nhưng 蕴含 mang tính trừu tượng sâu lắng, còn 包含 chỉ quan hệ bao gồm thành phần rõ ràng.",
        left: {
          term: "蕴含 (yùnhán)",
          usage: "Ẩn chứa bên trong một tác phẩm, văn hóa hay sự vật những ý nghĩa, giá trị tinh thần sâu sắc không lộ ngay bề mặt.",
          example: "传统节庆蕴含着人们对团圆的期盼。(Chuántǒng jiéqìng yùnhánzhe rénmen duì tuányuán de qīpàn. – Lễ hội truyền thống hàm chứa niềm mong mỏi đoàn viên của con người.)"
        },
        right: {
          term: "包含 (bāohán)",
          usage: "Bao gồm, chứa đựng các bộ phận, nội dung hoặc hạng mục cụ thể bên trong một tổng thể.",
          example: "这份方案包含三个阶段的具体预算。(Zhè fèn fāng'àn bāohán sān gè jiēduàn de jùtǐ yùsuàn. – Bản kế hoạch này bao gồm ngân sách cụ thể cho ba giai đoạn.)"
        }
      }
    ],
    mockQuestions: [
      {
        id: "hsk6-q01",
        skill: "listening",
        subType: "listening_mcq",
        audioText: "在宏观经济治理中，短期刺激固然能缓解燃眉之急，但真正决定长期韧性的，还是在于能否统筹技术创新与人才培育。",
        audioPinyin: "Zài hóngguān jīngjì zhìlǐ zhōng, duǎnqī cìjī gùrán néng huǎnjiě ránméi zhī jí, dàn zhēnzhèng juédìng chángqī rènxìng de, háishi zàiyú néngfǒu tǒngchóu jìshù chuàngxīn yǔ réncái péiyù.",
        prompt: "Theo đoạn nghe, yếu tố nào quyết định sức bền dài hạn của nền kinh tế?",
        options: [
          "Chỉ cần tung ra các gói kích thích ngắn hạn liên tục",
          "Khả năng điều phối tổng thể giữa đổi mới công nghệ và bồi dưỡng nhân tài",
          "Hạn chế hoàn toàn sự tham gia của doanh nghiệp tư nhân",
          "Giảm đầu tư vào nghiên cứu cơ bản"
        ],
        answerIndex: 1,
        explanation: "Câu nhấn mạnh sau '但真正决定长期韧性的' là '能否统筹技术创新与人才培育'."
      },
      {
        id: "hsk6-q02",
        skill: "listening",
        subType: "listening_mcq",
        audioText: "优质的家庭教育并不在于生硬的说教，而在于父母以身作则，在日常点滴中对孩子产生潜移默化的引导。",
        audioPinyin: "Yōuzhì de jiātíng jiàoyù bìng bú zàiyú shēngyìng de shuōjiào, ér zàiyú fùmǔ yǐshēn zuòzé, zài rìcháng diǎndī zhōng duì háizi chǎnshēng qiányí mòhuà de yǐndǎo.",
        prompt: "Đoạn nghe đề cao phương thức giáo dục gia đình nào?",
        options: [
          "Áp đặt lý thuyết cứng nhắc mỗi ngày",
          "Cha mẹ làm gương và tác động âm thầm qua sinh hoạt thường ngày",
          "Giao toàn bộ trách nhiệm giáo dục cho nhà trường",
          "Cấm trẻ sử dụng mọi phương tiện giải trí"
        ],
        answerIndex: 1,
        explanation: "Đoạn nghe nêu rõ '在于父母以身作则，在日常点滴中对孩子产生潜移默化的引导'."
      },
      {
        id: "hsk6-q03",
        skill: "reading",
        subType: "fill_blank",
        passage: "",
        prompt: "起草涉外法律文件时，每一个关键术语都必须反复______，以免因语义模糊而引发争议。",
        promptPinyin: "Qǐcǎo shèwài fǎlǜ wénjiàn shí, měi yí gè guānjiàn shùyǔ dōu bìxū fǎnfù ______, yǐmiǎn yīn yǔyì móhu ér yǐnfā zhēngyì.",
        options: ["遏制", "斟酌", "蕴含", "凝聚"],
        answerIndex: 1,
        explanation: "Đi với 术语 (thuật ngữ), 措辞 (câu chữ) để tránh mơ hồ ngữ nghĩa dùng 斟酌 (cân nhắc tỉ mỉ)."
      },
      {
        id: "hsk6-q04",
        skill: "reading",
        subType: "passage",
        passage: "人工智能大模型在为各行各业赋能的同时，也带来了数据隐私与算法偏见等治理难题。专家指出，技术创新固然是推动产业变革的重要契机，但唯有建立兼顾激励创新与风险遏制的规则体系，才能确保技术沿着造福人类社会的可持续轨道前行。",
        prompt: "Quan điểm cốt lõi của chuyên gia trong đoạn văn là gì?",
        promptPinyin: "Zhuānjiā de héxīn guāndiǎn shì shénme?",
        options: [
          "Nên ngừng phát triển mô hình AI lớn để tránh mọi rủi ro",
          "Cần xây dựng hệ thống quy tắc vừa khuyến khích đổi mới vừa kiểm soát rủi ro để công nghệ phát triển bền vững",
          "Quyền riêng tư dữ liệu không ảnh hưởng đến xã hội",
          "Chỉ cần doanh nghiệp tự giác mà không cần quy định quản trị"
        ],
        answerIndex: 1,
        explanation: "Câu cuối nêu rõ thông điệp: '建立兼顾激励创新与风险遏制的规则体系'."
      },
      {
        id: "hsk6-q05",
        skill: "writing",
        subType: "word_order",
        prompt: "Sắp xếp thành câu hoàn chỉnh: 'Công trình cổ xưa này ẩn chứa trí tuệ kiến trúc của người xưa và tinh thần cộng đồng gắn kết.'",
        words: ["这座", "古老建筑", "蕴含着", "古人的", "建筑智慧", "与凝聚力。"],
        correctAnswer: "这座古老建筑蕴含着古人的建筑智慧与凝聚力。",
        answerPinyin: "Zhè zuò gǔlǎo jiànzhù yùnhánzhe gǔrén de jiànzhù zhìhuì yǔ níngjùlì.",
        explanation: "Chủ ngữ 这座古老建筑 + vị ngữ 蕴含着 + cụm tân ngữ song song 建筑智慧与凝聚力."
      },
      {
        id: "hsk6-q06",
        skill: "writing",
        subType: "keyword_essay",
        prompt: "Viết một đoạn văn nghị luận ngắn (120–150 chữ) bàn về mối quan hệ giữa đổi mới công nghệ và quản trị xã hội, sử dụng đủ 4 từ khóa:",
        keywords: ["变革", "赋能", "兼顾", "遏制"],
        sampleAnswer: "当前数字技术正推动产业发生深刻变革，在为实体经济高效赋能的同时，也伴生着信息安全与伦理挑战。面对这一双重局面，宏观治理必须兼顾鼓励研发与规范秩序：一方面为前沿探索留足空间，另一方面通过精准立法遏制算法滥用，方能实现科技向善与社会共赢。",
        explanation: "Bài viết HSK 6 cần lập luận chặt chẽ, văn phong trang trọng và lồng ghép tự nhiên đủ 4 từ khóa 变革, 赋能, 兼顾, 遏制."
      }
    ],
    news: [
      {
        id: "hsk6-n01",
        title: "数字赋能与可持续治理：技术变革时代的新平衡",
        titlePinyin: "Shùzì fùnéng yǔ kěchíxù zhìlǐ: jìshù biàngé shídài de xīn pínghéng",
        titleMeaning: "Tiếp sức số và quản trị bền vững: Điểm cân bằng mới trong kỷ nguyên biến đổi công nghệ",
        category: "Kỹ thuật & Xã hội",
        source: "HSK 6 Graded Reader",
        paragraphs: [
          {
            hanzi: "当前，以生成式人工智能为代表的新一轮科技变革正在重塑全球产业格局。从宏观层面看，数字化不仅为传统制造业与现代服务业深度赋能，也为区域经济转型提供了难得的历史契机。",
            pinyin: "Dāngqián, yǐ shēngchéngshì réngōng zhìnéng wéi dàibiǎo de xīn yì lún kējì biàngé zhèngzài chóngsù quánqiú chǎnyè géjú. Cóng hóngguān céngmiàn kàn, shùzìhuà bùjǐn wèi chuántǒng zhìzàoyè yǔ xiàndài fúwùyè shēndù fùnéng, yě wèi qūyù jīngjì zhuǎnxíng tígōng le nándé de lìshǐ qìjī.",
            meaning: "Hiện nay, làn sóng cải cách công nghệ mới với đại diện là trí tuệ nhân tạo tạo sinh đang định hình lại cục diện ngành nghề toàn cầu. Nhìn từ bình diện vĩ mô, số hóa không chỉ tiếp sức sâu rộng cho ngành sản xuất truyền thống và dịch vụ hiện đại, mà còn mang đến thời cơ lịch sử hiếm có cho chuyển đổi kinh tế khu vực."
          },
          {
            hanzi: "然而，深入剖析技术红利背后的隐患也不难发现，算法垄断、虚假信息传播以及就业结构冲击等问题正逐渐显现。技术进步固然令人瞩目，但若缺乏有效约束，便难以保障公共利益的长期安全。",
            pinyin: "Rán'ér, shēnrù pōuxī jìshù hónglì bèihòu de yǐnhuàn yě bù nán fāxiàn, suànfǎ lǒngduàn, xūjiǎ xìnxī chuánbō yǐjí jiùyè jiégòu chōngjī děng wèntí zhèng zhújiàn xiǎnxiàn. Jìshù jìnbù gùrán lìng rén zhǔmù, dàn ruò quēfá yǒuxiào yuēshù, biàn nányǐ bǎozhàng gōnggòng lìyì de chángqī ānquán.",
            meaning: "Tuy nhiên, khi mổ xẻ sâu những nguy cơ tiềm ẩn phía sau cổ tức công nghệ, không khó nhận thấy các vấn đề như độc quyền thuật toán, lan truyền tin giả và tác động lên cơ cấu việc làm đang dần bộc lộ. Tiến bộ kỹ thuật dĩ nhiên đáng chú ý, nhưng nếu thiếu cơ chế ràng buộc hiệu quả thì khó lòng bảo đảm an toàn dài hạn cho lợi ích công cộng."
          },
          {
            hanzi: "因此，政策制定者在统筹发展规划时，亟需在促进创新与遏制风险之间反复斟酌、精准兼顾，既要激发市场主体活力，又要凝聚社会伦理共识，让科技成果真正蕴含人文关怀与持久温度。",
            pinyin: "Yīncǐ, zhèngcè zhìdìngzhě zài tǒngchóu fāzhǎn guīhuà shí, jíxū zài cùjìn chuàngxīn yǔ èzhì fēngxiǎn zhījiān fǎnfù zhēnzhuó, jīngzhǔn jiāngù, jì yào jīfā shìchǎng zhǔtǐ huólì, yòu yào níngjù shèhuì lúnlǐ gòngshí, ràng kējì chéngguǒ zhēnzhèng yùnhán rénwén guānhuái yǔ chíjiǔ wēndù.",
            meaning: "Do đó, khi điều phối quy hoạch phát triển, các nhà hoạch định chính sách rất cần cân nhắc kỹ lưỡng và dung hòa chuẩn xác giữa thúc đẩy đổi mới với ngăn chặn rủi ro: vừa khơi dậy sức sống của các chủ thể thị trường, vừa gắn kết đồng thuận đạo đức xã hội, để thành quả công nghệ thực sự hàm chứa sự quan tâm nhân văn và hơi ấm bền lâu."
          }
        ],
        keyVocab: [
          { hanzi: "宏观", pinyin: "hóngguān", meaning: "Vĩ mô" },
          { hanzi: "剖析", pinyin: "pōuxī", meaning: "Phân tích sâu" },
          { hanzi: "统筹", pinyin: "tǒngchóu", meaning: "Điều phối tổng thể" },
          { hanzi: "兼顾", pinyin: "jiāngù", meaning: "Dung hòa hai mặt" }
        ],
        questions: [
          {
            prompt: "Ở cấp độ vĩ mô, số hóa và AI tạo sinh mang lại tác động tích cực nào được nêu ở đoạn 1?",
            options: [
              "Xóa bỏ hoàn toàn ngành sản xuất truyền thống",
              "Tiếp sức cho sản xuất, dịch vụ và mở ra cơ hội chuyển đổi kinh tế khu vực",
              "Thay thế toàn bộ các nhà hoạch định chính sách",
              "Làm giảm nhu cầu hợp tác quốc tế"
            ],
            answerIndex: 1,
            explanation: "Đoạn 1 nêu rõ số hóa vừa tiếp sức (深度赋能) cho sản xuất và dịch vụ, vừa tạo thời cơ lịch sử (历史契机) cho chuyển đổi kinh tế."
          },
          {
            prompt: "Theo đoạn 3, nhà hoạch định chính sách cần đạt được sự cân bằng nào?",
            options: [
              "Chỉ tập trung tăng trưởng tốc độ mà bỏ qua đạo đức",
              "Cân nhắc kỹ và dung hòa giữa thúc đẩy đổi mới với ngăn chặn rủi ro",
              "Cấm toàn bộ ứng dụng AI trong doanh nghiệp vừa và nhỏ",
              "Chỉ ưu tiên khu vực nông nghiệp"
            ],
            answerIndex: 1,
            explanation: "Đoạn 3 viết: '在促进创新与遏制风险之间反复斟酌、精准兼顾'."
          }
        ]
      }
    ]
  }
};

const HSK_EXTRA_VOCAB = {
  1: [
    ["你", "nǐ", "Đại từ", "bạn, anh, chị", "你好，很高兴认识你。", "Nǐ hǎo, hěn gāoxìng rènshi nǐ.", "Xin chào, rất vui được quen bạn.", "Bộ Nhân đứng (亻) chỉ người + chữ 尔 (nhĩ: mày/bạn).", "Giao tiếp"],
    ["他", "tā", "Đại từ", "anh ấy, ông ấy", "他是我的中国朋友。", "Tā shì wǒ de Zhōngguó péngyou.", "Anh ấy là bạn người Trung Quốc của tôi.", "Bộ Nhân đứng (亻) chỉ người + 也 (dã).", "Giao tiếp"],
    ["她", "tā", "Đại từ", "cô ấy, bà ấy", "她是我姐姐的老师。", "Tā shì wǒ jiějie de lǎoshī.", "Cô ấy là giáo viên của chị gái tôi.", "Bộ Nữ (女) chỉ phụ nữ + 也.", "Giao tiếp"],
    ["我们", "wǒmen", "Đại từ", "chúng tôi, chúng ta", "我们一起去学校吧。", "Wǒmen yìqǐ qù xuéxiào ba.", "Chúng ta cùng đi đến trường nhé.", "我 (tôi) + 们 (bộ Nhân 亻 + 门: chỉ số nhiều).", "Giao tiếp"],
    ["你们", "nǐmen", "Đại từ", "các bạn", "你们今天有汉语课吗？", "Nǐmen jīntiān yǒu Hànyǔ kè ma?", "Hôm nay các bạn có tiết tiếng Trung không?", "你 (bạn) + 们 (hậu tố số nhiều cho người).", "Giao tiếp"],
    ["他们", "tāmen", "Đại từ", "họ, bọn họ", "他们都在图书馆看书。", "Tāmen dōu zài túshūguǎn kànshū.", "Họ đều đang đọc sách ở thư viện.", "他 (anh ấy) + 们 (số nhiều).", "Giao tiếp"],
    ["这", "zhè", "Đại từ", "này, đây", "这本书很有意思。", "Zhè běn shū hěn yǒu yìsi.", "Quyển sách này rất thú vị.", "Bộ Sước (辶) đi lại + 文 (chữ): chỉ vật gần ngay bước chân.", "Đời sống"],
    ["那", "nà", "Đại từ", "kia, đó", "那个人是谁？", "Nàge rén shì shéi?", "Người kia là ai vậy?", "Bộ Ấp (阝 phải) chỉ vùng đất + phần nét cong chỉ phương xa.", "Đời sống"],
    ["哪", "nǎ", "Đại từ", "nào", "你喜欢哪一杯茶？", "Nǐ xǐhuan nǎ yì bēi chá?", "Bạn thích cốc trà nào?", "Bộ Khẩu (口) hỏi han + 那 (kia) thành từ để hỏi.", "Giao tiếp"],
    ["哪儿", "nǎr", "Đại từ", "ở đâu", "请问，火车站在哪儿？", "Qǐngwèn, huǒchēzhàn zài nǎr?", "Xin hỏi, ga tàu hỏa ở đâu?", "哪 (nào) + 儿 (uốn lưỡi phương Bắc chỉ nơi chốn).", "Giao tiếp"],
    ["谁", "shéi", "Đại từ", "ai", "桌子上的手机是谁的？", "Zhuōzi shàng de shǒujī shì shéi de?", "Chiếc điện thoại trên bàn là của ai?", "Bộ Ngôn (讠) lời nói + 隹 (chim): hỏi danh tính.", "Giao tiếp"],
    ["什么", "shénme", "Đại từ", "cái gì", "你想喝什么水果茶？", "Nǐ xiǎng hē shénme shuǐguǒ chá?", "Bạn muốn uống trà hoa quả gì?", "什 (亻 + 十) + 么 (nét phẩy nét chấm).", "Giao tiếp"],
    ["怎么", "zěnme", "Đại từ", "như thế nào, làm sao", "这个汉字怎么写？", "Zhège Hànzì zěnme xiě?", "Chữ Hán này viết như thế nào?", "乍 (vội) trên 心 (tâm): trong lòng băn khoăn hỏi cách làm.", "Giao tiếp"],
    ["怎么样", "zěnmeyàng", "Đại từ", "thế nào, ra sao", "今天的天气怎么样？", "Jīntiān de tiānqì zěnmeyàng?", "Thời tiết hôm nay thế nào?", "怎么 + 样 (bộ Mộc 木: kiểu dáng).", "Giao tiếp"],
    ["谢谢", "xièxie", "Động từ", "cảm ơn", "谢谢你的热情帮助！", "Xièxie nǐ de rèqíng bāngzhù!", "Cảm ơn sự giúp đỡ nhiệt tình của bạn!", "Bộ Ngôn (讠) + 射 (bắn): dùng lời nói bày tỏ lòng biết ơn.", "Giao tiếp"],
    ["不客气", "bú kèqi", "Cụm từ", "không có gì, đừng khách sáo", "别谢我，不客气！", "Bié xiè wǒ, bú kèqi!", "Đừng cảm ơn tôi, không có gì đâu!", "不 (không) + 客 (bộ Miên 宀: khách) + 气 (khí).", "Giao tiếp"],
    ["对不起", "duìbuqǐ", "Động từ", "xin lỗi", "对不起，我来晚了。", "Duìbuqǐ, wǒ lái wǎn le.", "Xin lỗi, tôi đến muộn rồi.", "对 (đối diện) + 不 + 起 (bộ Tẩu 走: đứng dậy).", "Giao tiếp"],
    ["没关系", "méi guānxi", "Cụm từ", "không sao đâu", "没关系，你快坐吧。", "Méi guānxi, nǐ kuài zuò ba.", "Không sao đâu, bạn mau ngồi đi.", "没 (không có) + 关系 (liên quan).", "Giao tiếp"],
    ["再见", "zàijiàn", "Động từ", "tạm biệt", "老师再见，明天见！", "Lǎoshī zàijiàn, míngtiān jiàn!", "Chào tạm biệt thầy/cô, hẹn gặp ngày mai!", "再 (lại lần nữa) + 见 (gặp mặt).", "Giao tiếp"],
    ["请", "qǐng", "Động từ", "mời, xin vui lòng", "请进，请喝一杯热茶。", "Qǐng jìn, qǐng hē yì bēi rè chá.", "Mời vào, mời uống một cốc trà nóng.", "Bộ Ngôn (讠) + 青 (xanh): lời nói lịch sự, nhã nhặn.", "Giao tiếp"],
    ["喂", "wèi", "Thán từ", "a lô (nghe điện thoại)", "喂，请问是王老师吗？", "Wèi, qǐngwèn shì Wáng lǎoshī ma?", "A lô, xin hỏi có phải thầy Vương không ạ?", "Bộ Khẩu (口) cái miệng + 畏: mở miệng gọi khi nghe máy.", "Giao tiếp"],
    ["叫", "jiào", "Động từ", "tên là, gọi là", "我叫明，今年二十岁。", "Wǒ jiào Míng, jīnnián èrshí suì.", "Tôi tên là Minh, năm nay 20 tuổi.", "Bộ Khẩu (口) + 丩: mở miệng gọi tên.", "Giao tiếp"],
    ["名字", "míngzi", "Danh từ", "tên", "请问你的名字怎么写？", "Qǐngwèn nǐ de míngzi zěnme xiě?", "Xin hỏi tên của bạn viết như thế nào?", "名 (夕 chiều tối + 口 miệng: tối phải gọi tên) + 字 (宀 mái nhà + 子 con).", "Giao tiếp"],
    ["认识", "rènshi", "Động từ", "quen biết, nhận ra", "我认识那位北京医生。", "Wǒ rènshi nà wèi Běijīng yīshēng.", "Tôi quen vị bác sĩ Bắc Kinh kia.", "Cả 认 và 识 đều có bộ Ngôn (讠): dùng lời nói để làm quen.", "Giao tiếp"],
    ["说话", "shuōhuà", "Động từ", "nói chuyện", "上课的时候不要说话。", "Shàngkè de shíhou búyào shuōhuà.", "Trong giờ học đừng nói chuyện.", "说 và 话 đều có bộ Ngôn (讠): cất lời thành câu.", "Giao tiếp"],
    ["说", "shuō", "Động từ", "nói", "我会说一点儿汉语。", "Wǒ huì shuō yìdiǎnr Hànyǔ.", "Tôi biết nói một chút tiếng Trung.", "Bộ Ngôn (讠) + 兑 (đổi): dùng lời truyền đạt ý.", "Giao tiếp"],
    ["读", "dú", "Động từ", "đọc (thành tiếng)", "请跟我一起读这个词。", "Qǐng gēn wǒ yìqǐ dú zhège cí.", "Hãy đọc theo tôi từ này.", "Bộ Ngôn (讠) + 卖 (mại): đọc to chữ nghĩa.", "Học tập"],
    ["看", "kàn", "Động từ", "xem, nhìn", "我喜欢晚上看电影。", "Wǒ xǐhuan wǎnshang kàn diànyǐng.", "Tôi thích xem phim vào buổi tối.", "Phía trên là bàn tay (手 biến thể) che trên mắt (目) để nhìn xa.", "Đời sống"],
    ["看见", "kànjiàn", "Động từ", "nhìn thấy", "我看见他在商店买水。", "Wǒ kànjiàn tā zài shāngdiàn mǎi shuǐ.", "Tôi nhìn thấy anh ấy mua nước ở cửa hàng.", "看 (nhìn) + 见 (thấy kết quả).", "Đời sống"],
    ["知道", "zhīdao", "Động từ", "biết", "我知道明天什么时候考试。", "Wǒ zhīdao míngtiān shénme shíhou kǎoshì.", "Tôi biết ngày mai mấy giờ thi.", "知 (矢 mũi tên + 口 miệng: nói nhanh như tên) + 道 (辶 đi).", "Giao tiếp"],
    ["会", "huì", "Động từ", "biết (qua học tập), sẽ", "她会做中国菜，也会写汉字。", "Tā huì zuò Zhōngguó cài, yě huì xiě Hànzì.", "Cô ấy biết nấu món Trung, cũng biết viết chữ Hán.", "Bộ Nhân (人) che trên chữ 云 (mây): tụ hội khả năng.", "Học tập"],
    ["能", "néng", "Động từ", "có thể", "今天下午你能来我家吗？", "Jīntiān xiàwǔ nǐ néng lái wǒ jiā ma?", "Chiều nay bạn có thể đến nhà tôi không?", "Hình tượng con gấu khỏe mạnh, tượng trưng năng lực.", "Giao tiếp"],
    ["想", "xiǎng", "Động từ", "muốn, nhớ, nghĩ", "我想去北京学汉语。", "Wǒ xiǎng qù Běijīng xué Hànyǔ.", "Tôi muốn đi Bắc Kinh học tiếng Trung.", "相 (nhìn) đặt trên 心 (tâm): trong lòng hướng nghĩ tới.", "Giao tiếp"],
    ["要", "yào", "Động từ", "muốn, cần, phải", "我要一杯热牛奶。", "Wǒ yào yì bēi rè niúnǎi.", "Tôi muốn một cốc sữa nóng.", "西 biến thể trên 女: nắm giữ điều cần thiết.", "Giao tiếp"],
    ["一", "yī", "Số từ", "một", "桌子上有一本书。", "Zhuōzi shàng yǒu yì běn shū.", "Trên bàn có một quyển sách.", "Một nét ngang duy nhất tượng trưng số 1.", "Số đếm & Thời gian"],
    ["二", "èr", "Số từ", "hai", "现在是二月十二号。", "Xiànzài shì èr yuè shí'èr hào.", "Bây giờ là ngày 12 tháng 2.", "Hai nét ngang song song tượng trưng số 2.", "Số đếm & Thời gian"],
    ["三", "sān", "Số từ", "ba", "我家有三个人。", "Wǒ jiā yǒu sān ge rén.", "Nhà tôi có ba người.", "Ba nét ngang tượng trưng thiên - địa - nhân.", "Số đếm & Thời gian"],
    ["四", "sì", "Số từ", "bốn", "四月天气很舒服。", "Sì yuè tiānqì hěn shūfu.", "Thời tiết tháng Tư rất dễ chịu.", "Bộ Vi (囗) bao quanh hai nét cong.", "Số đếm & Thời gian"],
    ["五", "wǔ", "Số từ", "năm (số 5)", "我每天五点起床。", "Wǒ měitiān wǔ diǎn qǐchuáng.", "Mỗi ngày tôi thức dậy lúc 5 giờ.", "Các nét đan chéo tượng trưng ngũ hành.", "Số đếm & Thời gian"],
    ["六", "liù", "Số từ", "sáu", "星期六我们去公园玩。", "Xīngqīliù wǒmen qù gōngyuán wán.", "Thứ Bảy chúng ta đi công viên chơi.", "Bộ Đầu (亠) trên 八 (tám).", "Số đếm & Thời gian"],
    ["七", "qī", "Số từ", "bảy", "他早上七点半去学校。", "Tā zǎoshang qī diǎn bàn qù xuéxiào.", "Anh ấy đi học lúc 7 rưỡi sáng.", "Một nét ngang cắt nét sổ cong móc.", "Số đếm & Thời gian"],
    ["八", "bā", "Số từ", "tám", "商店上午八点开门。", "Shāngdiàn shàngwǔ bā diǎn kāimén.", "Cửa hàng mở cửa lúc 8 giờ sáng.", "Hai nét tách ra hai bên (phân chia).", "Số đếm & Thời gian"],
    ["九", "jiǔ", "Số từ", "chín", "晚上九点我在家看书。", "Wǎnshang jiǔ diǎn wǒ zài jiā kànshū.", "9 giờ tối tôi đọc sách ở nhà.", "Nét phẩy kết hợp nét ngang cong móc.", "Số đếm & Thời gian"],
    ["十", "shí", "Số từ", "mười", "这支笔十块钱。", "Zhè zhī bǐ shí kuài qián.", "Cây bút này mười đồng.", "Hình chữ thập (+) tượng trưng đủ mười phương.", "Số đếm & Thời gian"],
    ["零", "líng", "Số từ", "số không, lẻ", "现在是十点零五分。", "Xiànzài shì shí diǎn líng wǔ fēn.", "Bây giờ là 10 giờ 05 phút.", "Bộ Vũ (雨 mưa) trên 令: hạt mưa rơi lác đác.", "Số đếm & Thời gian"],
    ["几", "jǐ", "Đại từ", "mấy (dưới 10)", "你家有几口人？", "Nǐ jiā yǒu jǐ kǒu rén?", "Nhà bạn có mấy người?", "Hình cái bàn nhỏ cong, dùng hỏi số lượng ít.", "Số đếm & Thời gian"],
    ["多少", "duōshao", "Đại từ", "bao nhiêu", "这件衣服多少钱？", "Zhè jiàn yīfu duōshao qián?", "Bộ quần áo này bao nhiêu tiền?", "多 (nhiều) + 少 (ít) ghép thành hỏi số lượng.", "Số đếm & Thời gian"],
    ["岁", "suì", "Lượng từ", "tuổi", "你女儿今年几岁了？", "Nǐ nǚ'ér jīnnián jǐ suì le?", "Con gái bạn năm nay mấy tuổi rồi?", "Bộ Sơn (山) trên 夕 (đêm): năm tháng trôi qua.", "Số đếm & Thời gian"],
    ["年", "nián", "Danh từ", "năm", "我明年去中国留学。", "Wǒ míngniān qù Zhōngguó liúxué.", "Sang năm tôi đi Trung Quốc du học.", "Gốc tượng trưng người gánh lúa thu hoạch mỗi năm một lần.", "Số đếm & Thời gian"],
    ["月", "yuè", "Danh từ", "tháng, mặt trăng", "八月北京有点儿热。", "Bā yuè Běijīng yǒudiǎnr rè.", "Tháng Tám Bắc Kinh hơi nóng.", "Hình trăng khuyết (bộ Nguyệt 月).", "Số đếm & Thời gian"],
    ["日", "rì", "Danh từ", "ngày, mặt trời", "今天是十月一日。", "Jīntiān shì shí yuè yī rì.", "Hôm nay là ngày 1 tháng 10.", "Hình mặt trời tròn với điểm sáng giữa (bộ Nhật 日).", "Số đếm & Thời gian"],
    ["号", "hào", "Danh từ", "ngày (dùng khi nói), số", "今天几月几号？", "Jīntiān jǐ yuè jǐ hào?", "Hôm nay ngày mấy tháng mấy?", "Bộ Khẩu (口) trên 丂: cất tiếng gọi số hiệu.", "Số đếm & Thời gian"],
    ["点", "diǎn", "Lượng từ", "giờ, chút", "现在下午三点了。", "Xiànzài xiàwǔ sān diǎn le.", "Bây giờ là 3 giờ chiều rồi.", "占 + bốn chấm hỏa (灬) bên dưới: điểm chấm.", "Số đếm & Thời gian"],
    ["分钟", "fēnzhōng", "Danh từ", "phút", "我等了你十分钟。", "Wǒ děng le nǐ shí fēnzhōng.", "Tôi đã đợi bạn mười phút rồi.", "分 (chia nhỏ) + 钟 (bộ Kim 钅: cái chuông/đồng hồ).", "Số đếm & Thời gian"],
    ["半", "bàn", "Số từ", "một nửa, rưỡi", "我们八点半见面吧。", "Wǒmen bā diǎn bàn jiànmiàn ba.", "Chúng ta gặp nhau lúc 8 rưỡi nhé.", "Phân tách chữ 牛 làm đôi.", "Số đếm & Thời gian"],
    ["昨天", "zuótiān", "Danh từ", "hôm qua", "昨天下午下雨了。", "Zuótiān xiàwǔ xiàyǔ le.", "Chiều hôm qua trời đã mưa.", "昨 có bộ Nhật (日) chỉ thời gian + 天 (ngày).", "Số đếm & Thời gian"],
    ["上午", "shàngwǔ", "Danh từ", "buổi sáng (trước trưa)", "上午九点我有汉语课。", "Shàngwǔ jiǔ diǎn wǒ yǒu Hànyǔ kè.", "9 giờ sáng tôi có tiết tiếng Trung.", "上 (trước/trên) + 午 (giờ Ngọ 12h trưa).", "Số đếm & Thời gian"],
    ["中午", "zhōngwǔ", "Danh từ", "buổi trưa", "中午我们在饭店吃米饭。", "Zhōngwǔ wǒmen zài fàndiàn chī mǐfàn.", "Buổi trưa chúng tôi ăn cơm ở quán ăn.", "中 (ở giữa) + 午 (giờ Ngọ): giữa trưa.", "Số đếm & Thời gian"],
    ["下午", "xiàwǔ", "Danh từ", "buổi chiều", "下午我想去买水果。", "Xiàwǔ wǒ xiǎng qù mǎi shuǐguǒ.", "Buổi chiều tôi muốn đi mua hoa quả.", "下 (sau/dưới) + 午 (buổi trưa).", "Số đếm & Thời gian"],
    ["晚上", "wǎnshang", "Danh từ", "buổi tối", "晚上你几点睡觉？", "Wǎnshang nǐ jǐ diǎn shuìjiào?", "Buổi tối mấy giờ bạn đi ngủ?", "晚 có bộ Nhật (日) + 免: lúc mặt trời lặn.", "Số đếm & Thời gian"],
    ["时候", "shíhou", "Danh từ", "lúc, khi, thời gian", "你什么时候回中国？", "Nǐ shénme shíhou huí Zhōngguó?", "Khi nào bạn về Trung Quốc?", "时 (bộ Nhật 日) + 候 (亻): thời điểm.", "Số đếm & Thời gian"],
    ["儿子", "érzi", "Danh từ", "con trai", "他的儿子今年七岁。", "Tā de érzi jīnnián qī suì.", "Con trai anh ấy năm nay 7 tuổi.", "儿 (trẻ nhỏ) + 子 (con).", "Gia đình"],
    ["女儿", "nǚ'ér", "Danh từ", "con gái", "我女儿很喜欢看书。", "Wǒ nǚ'ér hěn xǐhuan kànshū.", "Con gái tôi rất thích đọc sách.", "女 (bộ Nữ: con gái) + 儿 (con).", "Gia đình"],
    ["姐姐", "jiějie", "Danh từ", "chị gái", "我姐姐在医院工作。", "Wǒ jiějie zài yīyuàn gōngzuò.", "Chị gái tôi làm việc ở bệnh viện.", "Bộ Nữ (女) + 且: người nữ lớn hơn.", "Gia đình"],
    ["弟弟", "dìdi", "Danh từ", "em trai", "我弟弟是大学生。", "Wǒ dìdi shì dàxuéshēng.", "Em trai tôi là sinh viên đại học.", "Hình sợi dây quấn theo thứ tự từ trên xuống (em nhỏ).", "Gia đình"],
    ["妹妹", "mèimei", "Danh từ", "em gái", "妹妹非常喜欢小猫。", "Mèimei fēicháng xǐhuan xiǎo māo.", "Em gái cực kỳ thích mèo con.", "Bộ Nữ (女) + 未 (nhỏ/chưa lớn).", "Gia đình"],
    ["先生", "xiānsheng", "Danh từ", "ông, ngài, anh", "王先生，请喝茶！", "Wáng xiānsheng, qǐng hē chá!", "Ông Vương, mời uống trà!", "先 (trước) + 生 (sinh ra): người lớn/tôn kính.", "Gia đình"],
    ["小姐", "xiǎojie", "Danh từ", "cô, tiểu thư", "李小姐在公司工作。", "Lǐ xiǎojie zài gōngsī gōngzuò.", "Cô Lý làm việc ở công ty.", "小 (nhỏ) + 姐 (chị).", "Gia đình"],
    ["人", "rén", "Danh từ", "người", "商店里有很多人。", "Shāngdiàn lǐ yǒu hěn duō rén.", "Trong cửa hàng có rất nhiều người.", "Hai nét tựa vào nhau như hình người bước đi.", "Gia đình"],
    ["学生", "xuésheng", "Danh từ", "học sinh, sinh viên", "我是学习汉语的学生。", "Wǒ shì xuéxí Hànyǔ de xuésheng.", "Tôi là sinh viên học tiếng Trung.", "学 (học) + 生 (người sinh trưởng).", "Học tập"],
    ["同学", "tóngxué", "Danh từ", "bạn học", "他是我的大学同学。", "Tā shì wǒ de dàxué tóngxué.", "Anh ấy là bạn học đại học của tôi.", "同 (cùng) + 学 (học): người cùng học.", "Học tập"],
    ["医生", "yīshēng", "Danh từ", "bác sĩ", "王医生明天去北京。", "Wáng yīshēng míngtiān qù Běijīng.", "Bác sĩ Vương ngày mai đi Bắc Kinh.", "医 (bộ Phương 匚 chứa mũi tên 矢: hộp dụng cụ chữa trị) + 生.", "Đời sống"],
    ["工作", "gōngzuò", "Danh từ / Động từ", "công việc, làm việc", "爸爸每天上午去工作。", "Bàba měitiān shàngwǔ qù gōngzuò.", "Bố đi làm vào mỗi buổi sáng.", "工 (thợ) + 作 (亻 người làm): lao động.", "Đời sống"],
    ["茶", "chá", "Danh từ", "trà", "爷爷喜欢喝热茶。", "Yéye xǐhuan hē rè chá.", "Ông nội thích uống trà nóng.", "Bộ Thảo (艹) trên 人 và 木: lá cây hái bởi con người.", "Ẩm thực"],
    ["菜", "cài", "Danh từ", "món ăn, rau", "妈妈做的中国菜很好吃。", "Māma zuò de Zhōngguó cài hěn hǎochī.", "Món Trung Quốc mẹ nấu rất ngon.", "Bộ Thảo (艹) chỉ thực vật + 采 (hái).", "Ẩm thực"],
    ["苹果", "píngguǒ", "Danh từ", "quả táo", "我想买五个大苹果。", "Wǒ xiǎng mǎi wǔ ge dà píngguǒ.", "Tôi muốn mua năm quả táo lớn.", "Cả 苹 và 果 đều liên quan bộ Thảo (艹) và 木 (cây trái).", "Ẩm thực"],
    ["杯子", "bēizi", "Danh từ", "cái cốc, ly", "桌子上有两个杯子。", "Zhuōzi shàng yǒu liǎng ge bēizi.", "Trên bàn có hai cái cốc.", "杯 có bộ Mộc (木: ngày xưa cốc làm bằng gỗ) + 不.", "Ẩm thực"],
    ["饭店", "fàndiàn", "Danh từ", "nhà hàng, khách sạn", "我们去那家饭店吃饭吧。", "Wǒmen qù nà jiā fàndiàn chīfàn ba.", "Chúng ta đến nhà hàng kia ăn cơm nhé.", "饭 (bộ Thực 饣: cơm) + 店 (bộ Nghiễm 广: quán).", "Ẩm thực"],
    ["好吃", "hǎochī", "Tính từ", "ngon", "这家店的米饭真好吃。", "Zhè jiā diàn de mǐfàn zhēn hǎochī.", "Cơm của quán này thật sự rất ngon.", "好 (tốt) + 吃 (ăn) = ăn thấy ngon.", "Ẩm thực"],
    ["汉语", "Hànyǔ", "Danh từ", "tiếng Hán (tiếng Trung)", "我觉得汉语很有意思。", "Wǒ juéde Hànyǔ hěn yǒu yìsi.", "Tôi cảm thấy tiếng Trung rất thú vị.", "汉 (bộ Thủy 氵) + 语 (bộ Ngôn 讠): ngôn ngữ dân tộc Hán.", "Học tập"],
    ["汉字", "Hànzì", "Danh từ", "chữ Hán", "我每天写二十个汉字。", "Wǒ měitiān xiě èrshí ge Hànzì.", "Mỗi ngày tôi viết 20 chữ Hán.", "汉 + 字 (bộ Miên 宀 che 子: chữ viết).", "Học tập"],
    ["书", "shū", "Danh từ", "sách", "我买了两本新书。", "Wǒ mǎi le liǎng běn xīn shū.", "Tôi đã mua hai quyển sách mới.", "Hình quyển sách xếp chồng có bút chấm.", "Học tập"],
    ["电脑", "diànnǎo", "Danh từ", "máy tính", "我用电脑学习汉语。", "Wǒ yòng diànnǎo xuéxí Hànyǔ.", "Tôi dùng máy tính học tiếng Trung.", "电 (điện) + 脑 (bộ Nguyệt 月 phần cơ thể: bộ não).", "Học tập"],
    ["电视", "diànshì", "Danh từ", "ti vi", "爸爸晚上喜欢看电视。", "Bàba wǎnshang xǐhuan kàn diànshì.", "Buổi tối bố thích xem ti vi.", "电 (điện) + 视 (bộ Kiến 见: nhìn).", "Đời sống"],
    ["电影", "diànyǐng", "Danh từ", "phim điện ảnh", "周末我们去看电影吧。", "Zhōumò wǒmen qù kàn diànyǐng ba.", "Cuối tuần chúng ta đi xem phim nhé.", "电 (điện) + 影 (bộ Sam 彡: hình bóng).", "Đời sống"],
    ["学校", "xuéxiào", "Danh từ", "trường học", "我的学校在北京。", "Wǒ de xuéxiào zài Běijīng.", "Trường học của tôi ở Bắc Kinh.", "学 (học) + 校 (bộ Mộc 木: trường học xưa làm bằng gỗ).", "Học tập"],
    ["医院", "yīyuàn", "Danh từ", "bệnh viện", "医院前面有一个商店。", "Yīyuàn qiánmiàn yǒu yí ge shāngdiàn.", "Phía trước bệnh viện có một cửa hàng.", "医 (y học) + 院 (bộ Phụ 阝: sân viện).", "Đời sống"],
    ["商店", "shāngdiàn", "Danh từ", "cửa hàng", "这个商店的水果很便宜。", "Zhège shāngdiàn de shuǐguǒ hěn piányi.", "Hoa quả ở cửa hàng này rất rẻ.", "商 (thương mại) + 店 (quán).", "Đời sống"],
    ["中国", "Zhōngguó", "Danh từ", "Trung Quốc", "我很想去中国旅游。", "Wǒ hěn xiǎng qù Zhōngguó lǚyóu.", "Tôi rất muốn đi Trung Quốc du lịch.", "中 (giữa) + 国 (bộ Vi 囗 bao quanh ngọc 玉: quốc gia).", "Đời sống"],
    ["北京", "Běijīng", "Danh từ", "Bắc Kinh", "北京的秋天很漂亮。", "Běijīng de qiūtiān hěn piàoliang.", "Mùa thu ở Bắc Kinh rất đẹp.", "北 (phương Bắc) + 京 (kinh đô).", "Đời sống"],
    ["出租车", "chūzūchē", "Danh từ", "xe taxi", "我们坐出租车去学校吧。", "Wǒmen zuò chūzūchē qù xuéxiào ba.", "Chúng ta ngồi taxi đến trường nhé.", "出 (ra) + 租 (thuê) + 车 (xe).", "Đời sống"],
    ["飞机", "fēijī", "Danh từ", "máy bay", "我坐飞机去北京。", "Wǒ zuò fēijī qù Běijīng.", "Tôi đi máy bay tới Bắc Kinh.", "飞 (bay như chim) + 机 (bộ Mộc 木: máy móc).", "Đời sống"],
    ["火车站", "huǒchēzhàn", "Danh từ", "ga tàu hỏa", "火车站离我家不远。", "Huǒchēzhàn lí wǒ jiā bù yuǎn.", "Ga tàu hỏa cách nhà tôi không xa.", "火 (lửa) + 车 (xe) + 站 (bộ Lập 立: trạm đứng).", "Đời sống"],
    ["坐", "zuò", "Động từ", "ngồi, đi (bằng phương tiện)", "请坐，不要客气！", "Qǐng zuò, búyào kèqi!", "Mời ngồi, đừng khách sáo!", "Hai người (人人) ngồi trên đất (土).", "Đời sống"],
    ["开", "kāi", "Động từ", "mở, lái (xe)", "爸爸会开车。", "Bàba huì kāichē.", "Bố biết lái xe.", "Hai tay rút then mở cửa.", "Đời sống"],
    ["来", "lái", "Động từ", "đến, tới", "欢迎你来我家玩！", "Huānyíng nǐ lái wǒ jiā wán!", "Hoan nghênh bạn đến nhà tôi chơi!", "Hình bông lúa mì mang tới.", "Đời sống"],
    ["去", "qù", "Động từ", "đi", "明天我去医院看朋友。", "Míngtiān wǒ qù yīyuàn kàn péngyou.", "Ngày mai tôi đi bệnh viện thăm bạn.", "土 (đất) trên 厶: rời khỏi nơi chốn.", "Đời sống"],
    ["回", "huí", "Động từ", "quay về, trở về", "你几点回家？", "Nǐ jǐ diǎn huí jiā?", "Mấy giờ bạn về nhà?", "Hình vòng xoáy quay tròn về điểm cũ.", "Đời sống"],
    ["住", "zhù", "Động từ", "sống, cư trú", "我住在北京大学附近。", "Wǒ zhù zài Běijīng Dàxué fùjìn.", "Tôi sống ở gần Đại học Bắc Kinh.", "Bộ Nhân đứng (亻) + 主 (chủ): người làm chủ ngôi nhà.", "Đời sống"],
    ["在", "zài", "Động từ / Giới từ", "ở, đang", "我妈妈现在在医院。", "Wǒ māma xiànzài zài yīyuàn.", "Mẹ tôi hiện đang ở bệnh viện.", "土 (đất) + 才 biến thể: đứng trên mặt đất.", "Đời sống"],
    ["有", "yǒu", "Động từ", "có", "我有一个很好的朋友。", "Wǒ yǒu yí ge hěn hǎo de péngyou.", "Tôi có một người bạn rất tốt.", "Bàn tay cầm miếng thịt (月): sở hữu.", "Đời sống"],
    ["是", "shì", "Động từ", "là", "他是我的汉语老师。", "Tā shì wǒ de Hànyǔ lǎoshī.", "Anh ấy là giáo viên tiếng Trung của tôi.", "Bộ Nhật (日) trên 正: ngay thẳng, đúng đắn.", "Giao tiếp"],
    ["做", "zuò", "Động từ", "làm, nấu", "妈妈每天做很多菜。", "Māma měitiān zuò hěn duō cài.", "Mẹ mỗi ngày làm rất nhiều món.", "Bộ Nhân đứng (亻) + 故: người thực hiện việc.", "Đời sống"],
    ["买", "mǎi", "Động từ", "mua", "我想去商店买苹果。", "Wǒ xiǎng qù shāngdiàn mǎi píngguǒ.", "Tôi muốn đến cửa hàng mua táo.", "Mở túi (乛) đựng đầu (头) hàng hóa.", "Đời sống"],
    ["用", "yòng", "Động từ", "dùng, sử dụng", "我用手机听汉语。", "Wǒ yòng shǒujī tīng Hànyǔ.", "Tôi dùng điện thoại nghe tiếng Trung.", "Hình cái thùng đựng dụng cụ sử dụng.", "Đời sống"],
    ["给", "gěi", "Động từ / Giới từ", "cho, đưa cho", "请给我一杯水。", "Qǐng gěi wǒ yì bēi shuǐ.", "Làm ơn cho tôi một cốc nước.", "Bộ Mịch (纟) + 合: kết nối trao tặng.", "Giao tiếp"],
    ["找", "zhǎo", "Động từ", "tìm, trả lại tiền thừa", "我在找我的手机。", "Wǒ zài zhǎo wǒ de shǒujī.", "Tôi đang tìm điện thoại của mình.", "Bộ Tài gẩy (扌) + 戈: dùng tay tìm kiếm.", "Đời sống"],
    ["睡觉", "shuìjiào", "Động từ", "ngủ", "弟弟晚上十点睡觉。", "Dìdi wǎnshang shí diǎn shuìjiào.", "Em trai đi ngủ lúc 10 giờ tối.", "睡 có bộ Mục (目: mắt rũ xuống) + 觉 (cảm nhận).", "Đời sống"],
    ["打电话", "dǎ diànhuà", "Động từ", "gọi điện thoại", "妈妈正在给姐姐打电话。", "Māma zhèngzài gěi jiějie dǎ diànhuà.", "Mẹ đang gọi điện cho chị gái.", "打 (bộ Tài 扌 bấm phím) + 电 (điện) + 话 (lời nói).", "Giao tiếp"],
    ["钱", "qián", "Danh từ", "tiền", "我今天没有带很多钱。", "Wǒ jīntiān méiyǒu dài hěn duō qián.", "Hôm nay tôi không mang theo nhiều tiền.", "Bộ Kim (钅) chỉ kim loại đúc tiền xưa.", "Đời sống"],
    ["块", "kuài", "Lượng từ", "đồng (tiền tệ), miếng", "这杯茶十五块钱。", "Zhè bēi chá shíwǔ kuài qián.", "Cốc trà này 15 đồng.", "Bộ Thổ (土) + 夬: cục đất, đơn vị đồng tiền.", "Đời sống"],
    ["衣服", "yīfu", "Danh từ", "quần áo", "这件衣服非常漂亮。", "Zhè jiàn yīfu fēicháng piàoliang.", "Bộ quần áo này cực kỳ đẹp.", "衣 (bộ Y: áo) + 服 (phục trang).", "Đời sống"],
    ["桌子", "zhuōzi", "Danh từ", "cái bàn", "电脑在桌子上。", "Diànnǎo zài zhuōzi shàng.", "Máy tính ở trên bàn.", "桌 có bộ Mộc (木) ở dưới vì bàn làm bằng gỗ.", "Đời sống"],
    ["椅子", "yǐzi", "Danh từ", "cái ghế", "请坐这把椅子。", "Qǐng zuò zhè bǎ yǐzi.", "Mời ngồi chiếc ghế này.", "椅 có bộ Mộc (木) + 奇 (tựa lưng).", "Đời sống"],
    ["猫", "māo", "Danh từ", "con mèo", "我家里有一只小猫。", "Wǒ jiā lǐ yǒu yì zhī xiǎo māo.", "Trong nhà tôi có một chú mèo nhỏ.", "Bộ Khuyển (犭) chỉ thú + 苗 (miêu: tiếng kêu meo).", "Đời sống"],
    ["狗", "gǒu", "Danh từ", "con chó", "那只小狗很可爱。", "Nà zhī xiǎo gǒu hěn kě'ài.", "Chú chó nhỏ kia rất đáng yêu.", "Bộ Khuyển (犭) + 句.", "Đời sống"],
    ["天气", "tiānqì", "Danh từ", "thời tiết", "今天天气太好了！", "Jīntiān tiānqì tài hǎo le!", "Thời tiết hôm nay đẹp quá!", "天 (trời) + 气 (khí hậu).", "Đời sống"],
    ["下雨", "xiàyǔ", "Động từ", "trời mưa", "下午可能要下雨。", "Xiàwǔ kěnéng yào xiàyǔ.", "Buổi chiều có thể sẽ mưa.", "下 (rơi xuống) + 雨 (bộ Vũ: hạt mưa rơi từ mây).", "Đời sống"],
    ["热", "rè", "Tính từ", "nóng", "今天中午有点儿热。", "Jīntiān zhōngwǔ yǒudiǎnr rè.", "Trưa nay hơi nóng một chút.", "Bốn chấm hỏa (灬) ở dưới tượng trưng sức nóng.", "Đời sống"],
    ["冷", "lěng", "Tính từ", "lạnh", "北京冬天很冷。", "Běijīng dōngtiān hěn lěng.", "Mùa đông Bắc Kinh rất lạnh.", "Bộ Băng (两点水 冫) ở bên trái chỉ băng giá.", "Đời sống"],
    ["大", "dà", "Tính từ", "to, lớn", "这个苹果很大。", "Zhège píngguǒ hěn dà.", "Quả táo này rất to.", "Hình người dang rộng hai tay hai chân ra hết cỡ.", "Đời sống"],
    ["小", "xiǎo", "Tính từ", "nhỏ, bé", "这个杯子太小了。", "Zhège bēizi tài xiǎo le.", "Cái cốc này nhỏ quá rồi.", "Ba nét thu gọn vào giữa tượng trưng vật nhỏ.", "Đời sống"],
    ["多", "duō", "Tính từ", "nhiều", "学校里学生很多。", "Xuéxiào lǐ xuésheng hěn duō.", "Trong trường có rất nhiều học sinh.", "Hai chữ 夕 (tịch) chồng lên nhau biểu thị số lượng lớn.", "Đời sống"],
    ["少", "shǎo", "Tính từ", "ít", "桌子上水很少。", "Zhuōzi shàng shuǐ hěn shǎo.", "Trên bàn có rất ít nước.", "小 (nhỏ) thêm nét phẩy cắt bớt đi.", "Đời sống"],
    ["好", "hǎo", "Tính từ", "tốt, khỏe, ngon", "你今天好吗？", "Nǐ jīntiān hǎo ma?", "Hôm nay bạn có khỏe không?", "Bộ Nữ (女) bên Tử (子): mẹ ôm con là điều tốt lành.", "Giao tiếp"],
    ["漂亮", "piàoliang", "Tính từ", "xinh đẹp", "你穿这件衣服真漂亮！", "Nǐ chuān zhè jiàn yīfu zhēn piàoliang!", "Bạn mặc bộ quần áo này thật đẹp!", "漂 (bộ Thủy 氵: sạch đẹp) + 亮 (sáng).", "Đời sống"],
    ["新", "xīn", "Tính từ", "mới", "我想买一部新手机。", "Wǒ xiǎng mǎi yí bù xīn shǒujī.", "Tôi muốn mua một chiếc điện thoại mới.", "立 + 木 + 斤 (cái rìu chặt gỗ tươi mới).", "Đời sống"],
    ["快", "kuài", "Tính từ", "nhanh", "飞机比火车快。", "Fēijī bǐ huǒchē kuài.", "Máy bay nhanh hơn tàu hỏa.", "Bộ Tâm đứng (忄) + 夬: tâm trạng vui/nhanh nhẹn.", "Đời sống"],
    ["很", "hěn", "Phó từ", "rất", "我今天很高兴。", "Wǒ jīntiān hěn gāoxìng.", "Hôm nay tôi rất vui.", "Bộ Xích (彳) bước đi + 艮.", "Giao tiếp"],
    ["太", "tài", "Phó từ", "quá, lắm", "这本书太好了！", "Zhè běn shū tài hǎo le!", "Quyển sách này hay quá!", "大 (lớn) thêm một chấm bên dưới nhấn mạnh mức độ cao.", "Giao tiếp"],
    ["都", "dōu", "Phó từ", "đều", "我们都是学生。", "Wǒmen dōu shì xuésheng.", "Chúng tôi đều là học sinh.", "者 + 阝 (thành đô tập hợp tất cả).", "Giao tiếp"],
    ["也", "yě", "Phó từ", "cũng", "我也喜欢喝茶。", "Wǒ yě xǐhuan hē chá.", "Tôi cũng thích uống trà.", "Nét ngang gập móc và nét sổ cong móc uyển chuyển.", "Giao tiếp"],
    ["不", "bù", "Phó từ", "không", "今天我不去学校。", "Jīntiān wǒ bú qù xuéxiào.", "Hôm nay tôi không đi học.", "Gốc tượng trưng rễ cây không mọc lên trên.", "Giao tiếp"],
    ["没", "méi", "Phó từ", "không (quá khứ), không có", "我昨天没去商店。", "Wǒ zuótiān méi qù shāngdiàn.", "Hôm qua tôi không đi cửa hàng.", "Bộ Thủy (氵) + 殳: chìm mất không thấy.", "Giao tiếp"],
    ["和", "hé", "Liên từ", "và, cùng", "我和朋友一起看电影。", "Wǒ hé péngyou yìqǐ kàn diànyǐng.", "Tôi và bạn cùng đi xem phim.", "Bộ Hòa (禾 cây lúa) + 口 (miệng): có cơm ăn là hòa thuận.", "Giao tiếp"],
    ["的", "de", "Trợ từ", "của (sở hữu / định ngữ)", "这是老师的电脑。", "Zhè shì lǎoshī de diànnǎo.", "Đây là máy tính của thầy giáo.", "白 (trắng) + 勺 (cái muôi).", "Học tập"],
    ["了", "le", "Trợ từ", "rồi (hoàn thành / biến đổi)", "我买了三个苹果。", "Wǒ mǎi le sān ge píngguǒ.", "Tôi đã mua ba quả táo rồi.", "Hình em bé quấn tã hoàn chỉnh.", "Học tập"],
    ["吗", "ma", "Trợ từ", "không? (câu hỏi)", "你喜欢吃米饭吗？", "Nǐ xǐhuan chī mǐfàn ma?", "Bạn thích ăn cơm không?", "Bộ Khẩu (口) + 马 (ngựa): đặt cuối câu để hỏi.", "Giao tiếp"],
    ["呢", "ne", "Trợ từ", "thì sao? / đang...", "我很好，你呢？", "Wǒ hěn hǎo, nǐ ne?", "Tôi rất khỏe, còn bạn thì sao?", "Bộ Khẩu (口) + 尼: hỏi ngược lại nhẹ nhàng.", "Giao tiếp"],
    ["吧", "ba", "Trợ từ", "nhé, đi, nhỉ", "我们回家吧！", "Wǒmen huí jiā ba!", "Chúng ta về nhà nhé!", "Bộ Khẩu (口) + 巴: đề nghị thân mật.", "Giao tiếp"],
    ["个", "ge", "Lượng từ", "cái, chiếc, người (chung)", "我有一个姐姐。", "Wǒ yǒu yí ge jiějie.", "Tôi có một chị gái.", "Nét mũ 人 trên nét sổ thẳng đứng.", "Học tập"],
    ["本", "běn", "Lượng từ", "quyển, cuốn", "桌子上有三本书。", "Zhuōzi shàng yǒu sān běn shū.", "Trên bàn có ba quyển sách.", "木 (cây) gạch ngang ở gốc chỉ phần gốc rễ/quyển.", "Học tập"],
    ["些", "xiē", "Lượng từ", "một vài, một số", "我想买一些水果。", "Wǒ xiǎng mǎi yìxiē shuǐguǒ.", "Tôi muốn mua một ít hoa quả.", "此 (này) trên 二 (hai).", "Đời sống"],
    ["东西", "dōngxi", "Danh từ", "đồ đạc, thứ", "今天我买了很多东西。", "Jīntiān wǒ mǎi le hěn duō dōngxi.", "Hôm nay tôi đã mua rất nhiều đồ.", "东 (hướng Đông) + 西 (hướng Tây): mọi vật khắp nơi.", "Đời sống"],
    ["里", "lǐ", "Phương vị từ", "bên trong", "手机在包里。", "Shǒujī zài bāo lǐ.", "Điện thoại ở trong túi.", "田 (ruộng) trên 土 (đất): làng xóm bên trong.", "Đời sống"],
    ["上", "shàng", "Phương vị từ", "trên, lên", "书在桌子上。", "Shū zài zhuōzi shàng.", "Sách ở trên bàn.", "Nét đứng hướng lên trên nét ngang.", "Đời sống"],
    ["下", "xià", "Phương vị từ", "dưới, xuống", "小猫在椅子下面。", "Xiǎo māo zài yǐzi xiàmiàn.", "Con mèo nhỏ ở dưới ghế.", "Nét đứng hướng xuống dưới nét ngang.", "Đời sống"],
    ["前面", "qiánmiàn", "Phương vị từ", "phía trước", "学校前面是公园。", "Xuéxiào qiánmiàn shì gōngyuán.", "Phía trước trường học là công viên.", "前 (trước) + 面 (mặt).", "Đời sống"],
    ["后面", "hòumiàn", "Phương vị từ", "phía sau", "医院后面有饭店。", "Yīyuàn hòumiàn yǒu fàndiàn.", "Phía sau bệnh viện có quán ăn.", "后 (sau) + 面 (mặt).", "Đời sống"],
    ["几", "jǐ", "Đại từ", "mấy", "现在几点？", "Xiànzài jǐ diǎn?", "Bây giờ mấy giờ?", "Trùng kiểm tra.", "Số đếm & Thời gian"],
    ["爱", "ài", "Động từ", "yêu, thích", "我爱我的爸爸妈妈。", "Wǒ ài wǒ de bàba māma.", "Tôi yêu bố mẹ của tôi.", "爫 (bàn tay) + 冖 + 友 (bạn): bàn tay che chở người thân.", "Gia đình"],
    ["八", "bā", "Số từ", "tám", "八点见。", "Bā diǎn jiàn.", "8 giờ gặp.", "Trùng kiểm tra.", "Số đếm & Thời gian"],
    ["零", "líng", "Số từ", "không", "二零二六", "Èr líng èr liù", "2026", "Trùng kiểm tra.", "Số đếm & Thời gian"],
    ["白", "bái", "Tính từ", "trắng", "我喜欢白色的杯子。", "Wǒ xǐhuan báisè de bēizi.", "Tôi thích chiếc cốc màu trắng.", "Hình tia sáng mặt trời ló dạng trắng sáng.", "Đời sống"],
    ["百", "bǎi", "Số từ", "trăm", "这件衣服两百块钱。", "Zhè jiàn yīfu liǎngbǎi kuài qián.", "Chiếc áo này hai trăm đồng.", "一 (một) trên 白 (trắng).", "Số đếm & Thời gian"],
    ["帮", "bāng", "Động từ", "giúp đỡ", "请你帮我看一下包。", "Qǐng nǐ bāng wǒ kàn yíxià bāo.", "Làm ơn giúp tôi trông túi một chút.", "邦 + 巾 (khăn).", "Giao tiếp"],
    ["包", "bāo", "Danh từ", "túi xách, cặp", "我的书包里有三本书。", "Wǒ de shūbāo lǐ yǒu sān běn shū.", "Trong cặp sách của tôi có ba quyển sách.", "勹 (ôm bọc bên ngoài).", "Đời sống"],
    ["茶", "chá", "Danh từ", "trà", "喝茶吧。", "Hē chá ba.", "Uống trà đi.", "Trùng kiểm tra.", "Ẩm thực"],
    ["吃", "chī", "Động từ", "ăn", "我们吃米饭。", "Wǒmen chī mǐfàn.", "Chúng ta ăn cơm.", "Trùng kiểm tra.", "Ẩm thực"],
    ["穿", "chuān", "Động từ", "mặc, đi (giày)", "今天冷，多穿点儿衣服。", "Jīntiān lěng, duō chuān diǎnr yīfu.", "Hôm nay lạnh, mặc thêm chút quần áo nhé.", "Bộ Huyệt (穴 hang) + 牙 (răng): xỏ xuyên qua.", "Đời sống"],
    ["从", "cóng", "Giới từ", "từ (nơi/lúc)", "我从越南来中国学习。", "Wǒ cóng Yuènán lái Zhōngguó xuéxí.", "Tôi từ Việt Nam đến Trung Quốc học tập.", "Hai chữ 人 (người) đi nối đuôi theo nhau.", "Đời sống"],
    ["错", "cuò", "Tính từ", "sai", "对不起，我写错了。", "Duìbuqǐ, wǒ xiě cuò le.", "Xin lỗi, tôi viết sai rồi.", "Bộ Kim (钅) + 昔.", "Học tập"],
    ["打", "dǎ", "Động từ", "đánh, bấm, gọi", "我每天早上打太极拳。", "Wǒ měitiān zǎoshang dǎ tàijíquán.", "Mỗi sáng tôi tập Thái cực quyền.", "Bộ Tài gẩy (扌) dùng tay + 丁.", "Đời sống"],
    ["大家", "dàjiā", "Đại từ", "mọi người", "大家好，我是新学生。", "Dàjiā hǎo, wǒ shì xīn xuésheng.", "Chào mọi người, tôi là học sinh mới.", "大 (lớn) + 家 (nhà): cả đại gia đình.", "Giao tiếp"],
    ["到", "dào", "Động từ", "đến, tới nơi", "我到学校了。", "Wǒ dào xuéxiào le.", "Tôi đến trường rồi.", "至 (đến) + 刂 (dao).", "Đời sống"],
    ["等", "děng", "Động từ", "đợi, chờ", "请等我五分钟。", "Qǐng děng wǒ wǔ fēnzhōng.", "Làm ơn đợi tôi năm phút.", "Bộ Trúc (竹) + 寺: thẻ tre xếp thứ tự chờ.", "Giao tiếp"],
    ["对", "duì", "Tính từ", "đúng, đối với", "你说得很对！", "Nǐ shuō de hěn duì!", "Bạn nói rất đúng!", "又 (tay) + 寸 (tấc): đúng chuẩn mực.", "Giao tiếp"],
    ["饿", "è", "Tính từ", "đói", "中午了，我有点儿饿。", "Zhōngwǔ le, wǒ yǒudiǎnr è.", "Trưa rồi, tôi hơi đói một chút.", "Bộ Thực (饣 đồ ăn) + 我 (tôi): tôi thiếu đồ ăn nên đói.", "Ẩm thực"],
    ["喝", "hē", "Động từ", "uống", "喝水。", "Hē shuǐ.", "Uống nước.", "Trùng kiểm tra.", "Ẩm thực"],
    ["鸡蛋", "jīdàn", "Danh từ", "trứng gà", "早上我吃了一个鸡蛋。", "Zǎoshang wǒ chī le yí ge jīdàn.", "Buổi sáng tôi đã ăn một quả trứng gà.", "鸡 (又+鸟 con chim/gà) + 蛋 (trứng).", "Ẩm thực"],
    ["咖啡", "kāfēi", "Danh từ", "cà phê", "越南咖啡非常好喝。", "Yuènán kāfēi fēicháng hǎohē.", "Cà phê Việt Nam uống cực kỳ ngon.", "Cả 咖 và 啡 đều có bộ Khẩu (口): phiên âm thức uống.", "Ẩm thực"],
    ["面条", "miàntiáo", "Danh từ", "mì sợi", "我中午想吃一碗面条。", "Wǒ zhōngwǔ xiǎng chī yì wǎn miàntiáo.", "Buổi trưa tôi muốn ăn một bát mì.", "面 (bột mì) + 条 (sợi dài).", "Ẩm thực"],
    ["牛奶", "niúnǎi", "Danh từ", "sữa bò", "弟弟每天喝一杯牛奶。", "Dìdi měitiān hē yì bēi niúnǎi.", "Em trai mỗi ngày uống một cốc sữa.", "牛 (con bò) + 奶 (bộ Nữ 女: sữa).", "Ẩm thực"],
    ["渴", "kě", "Tính từ", "khát", "我非常渴，想喝冰水。", "Wǒ fēicháng kě, xiǎng hē bīng shuǐ.", "Tôi rất khát, muốn uống nước đá.", "Bộ Thủy (氵 nước) + 曷: thiếu nước nên khát.", "Ẩm thực"],
    ["考试", "kǎoshì", "Danh từ / Động từ", "kỳ thi, thi cử", "下星期我们有汉语考试。", "Xià xīngqī wǒmen yǒu Hànyǔ kǎoshì.", "Tuần sau chúng tôi có kỳ thi tiếng Trung.", "试 có bộ Ngôn (讠): thử nghiệm kiến thức.", "Học tập"],
    ["作业", "zuòyè", "Danh từ", "bài tập về nhà", "你做完今天的作业了吗？", "Nǐ zuòwán jīntiān de zuòyè le ma?", "Bạn đã làm xong bài tập hôm nay chưa?", "作 (làm) + 业 (nghiệp vụ học tập).", "Học tập"],
    ["教室", "jiàoshì", "Danh từ", "phòng học", "学生在教室里听老师讲课。", "Xuésheng zài jiàoshì lǐ tīng lǎoshī jiǎngkè.", "Học sinh nghe thầy giảng bài trong lớp.", "教 (dạy) + 室 (bộ Miên 宀: căn phòng).", "Học tập"],
    ["图书馆", "túshūguǎn", "Danh từ", "thư viện", "下午我去图书馆看书。", "Xiàwǔ wǒ qù túshūguǎn kànshū.", "Buổi chiều tôi đến thư viện đọc sách.", "图 (bản đồ) + 书 (sách) + 馆 (bộ Thực 饣: tòa nhà lớn).", "Học tập"],
    ["词典", "cídiǎn", "Danh từ", "từ điển", "我有一本汉越词典。", "Wǒ yǒu yì běn Hàn-Yuè cídiǎn.", "Tôi có một cuốn từ điển Hán-Việt.", "词 (bộ Ngôn 讠: từ ngữ) + 典 (kinh điển).", "Học tập"],
    ["笔", "bǐ", "Danh từ", "cái bút", "请借我一支笔。", "Qǐng jiè wǒ yì zhī bǐ.", "Làm ơn cho tôi mượn một cây bút.", "Bộ Trúc (竹) trên 毛 (lông): bút lông xưa làm từ tre và lông.", "Học tập"],
    ["本子", "běnzi", "Danh từ", "quyển vở", "我买了一个新本子写汉字。", "Wǒ mǎi le yí ge xīn běnzi xiě Hànzì.", "Tôi đã mua một quyển vở mới để viết chữ Hán.", "本 (gốc/quyển) + 子.", "Học tập"],
    ["问题", "wèntí", "Danh từ", "câu hỏi, vấn đề", "请问，你还有问题吗？", "Qǐngwèn, nǐ hái yǒu wèntí ma?", "Xin hỏi, bạn còn câu hỏi nào không?", "问 (cửa 门 có miệng 口 hỏi) + 题 (đề mục).", "Học tập"],
    ["容易", "róngyì", "Tính từ", "dễ dàng", "今天的汉语作业很容易。", "Jīntiān de Hànyǔ zuòyè hěn róngyì.", "Bài tập tiếng Trung hôm nay rất dễ.", "容 (bộ Miên 宀 bao dung) + 易 (dễ).", "Học tập"],
    ["难", "nán", "Tính từ", "khó", "我觉得写汉字有一点儿难。", "Wǒ juéde xiě Hànzì yǒu yìdiǎnr nán.", "Tôi cảm thấy viết chữ Hán hơi khó một chút.", "又 + 隹: bắt chim khó khăn.", "Học tập"],
    ["公园", "gōngyuán", "Danh từ", "công viên", "星期天公园里有很多人。", "Xīngqītiān gōngyuán lǐ yǒu hěn duō rén.", "Chủ nhật trong công viên có rất nhiều người.", "公 (công cộng) + 园 (bộ Vi 囗 bao quanh 元: khu vườn).", "Đời sống"],
    ["公司", "gōngsī", "Danh từ", "công ty", "哥哥在一家大公司工作。", "Gēge zài yì jiā dà gōngsī gōngzuò.", "Anh trai làm việc tại một công ty lớn.", "公 (chung) + 司 (quản lý).", "Đời sống"],
    ["房间", "fángjiān", "Danh từ", "căn phòng", "我的房间很干净。", "Wǒ de fángjiān hěn gānjìng.", "Căn phòng của tôi rất sạch sẽ.", "房 (bộ Hộ 户: cửa nhà) + 间 (门 + 日: khoảng phòng).", "Đời sống"],
    ["公共汽车", "gōnggòng qìchē", "Danh từ", "xe buýt", "我每天坐公共汽车上学。", "Wǒ měitiān zuò gōnggòng qìchē shàngxué.", "Mỗi ngày tôi đi học bằng xe buýt.", "公共 (công cộng) + 汽 (氵 hơi nước) + 车 (xe).", "Đời sống"],
    ["起床", "qǐchuáng", "Động từ", "thức dậy", "你每天早上几点起床？", "Nǐ měitiān zǎoshang jǐ diǎn qǐchuáng?", "Mỗi sáng mấy giờ bạn thức dậy?", "起 (bộ Tẩu 走: đứng dậy) + 床 (bộ Nghiễm 广 + 木: giường gỗ).", "Đời sống"],
    ["玩", "wán", "Động từ", "chơi, đi chơi", "周末我去朋友家玩。", "Zhōumò wǒ qù péngyou jiā wán.", "Cuối tuần tôi đến nhà bạn chơi.", "Bộ Ngọc (王) + 元: ngắm nghía đồ ngọc giải trí.", "Đời sống"],
    ["卖", "mài", "Động từ", "bán", "这个商店也卖水果。", "Zhège shāngdiàn yě mài shuǐguǒ.", "Cửa hàng này cũng bán hoa quả.", "Chữ 买 (mua) thêm 十 (chữ thập) ở trên thành bán ra.", "Đời sống"],
    ["远", "yuǎn", "Tính từ", "xa", "飞机场离市中心有点儿远。", "Fēijīchǎng lí shìzhōngxīn yǒudiǎnr yuǎn.", "Sân bay cách trung tâm thành phố hơi xa.", "Bộ Sước (辶) đi lại + 元.", "Đời sống"],
    ["近", "jìn", "Tính từ", "gần", "我住的地方离学校很近。", "Wǒ zhù de dìfang lí xuéxiào hěn jìn.", "Nơi tôi sống rất gần trường học.", "Bộ Sước (辶) đi vài bước tới cái rìu (斤) = gần.", "Đời sống"],
    ["忙", "máng", "Tính từ", "bận rộn", "你最近工作忙不忙？", "Nǐ zuìjìn gōngzuò máng bu máng?", "Dạo này công việc của bạn có bận không?", "Bộ Tâm đứng (忄) + 亡 (mất): bận đến quên hết tâm trí.", "Đời sống"],
    ["累", "lèi", "Tính từ", "mệt mỏi", "今天工作太多，我有点儿累。", "Jīntiān gōngzuò tài duō, wǒ yǒudiǎnr lèi.", "Hôm nay việc nhiều quá, tôi hơi mệt.", "田 (ruộng) trên 糸 (sợi tơ): làm ruộng vất vả nên mệt.", "Đời sống"],
    ["慢", "màn", "Tính từ", "chậm", "请你说慢一点儿。", "Qǐng nǐ shuō màn yìdiǎnr.", "Làm ơn hãy nói chậm một chút.", "Bộ Tâm đứng (忄) + 曼: thong thả từ từ.", "Đời sống"],
    ["旧", "jiù", "Tính từ", "cũ", "我把旧书送给朋友了。", "Wǒ bǎ jiù shū sòng gěi péngyou le.", "Tôi đã tặng sách cũ cho bạn rồi.", "Một nét đứng + 日 (ngày cũ đã qua).", "Đời sống"],
    ["坏", "huài", "Tính từ", "hỏng, xấu", "我的旧电脑坏了。", "Wǒ de jiù diànnǎo huài le.", "Máy tính cũ của tôi hỏng rồi.", "Bộ Thổ (土) + 不: đất không dùng được nữa.", "Đời sống"],
    ["还", "hái", "Phó từ", "vẫn, còn", "晚上九点了，他还在学习。", "Wǎnshang jiǔ diǎn le, tā hái zài xuéxí.", "9 giờ tối rồi mà anh ấy vẫn đang học.", "Bộ Sước (辶) + 不.", "Giao tiếp"],
    ["早上", "zǎoshang", "Danh từ", "buổi sáng sớm", "早上喝一杯水对身体很好。", "Zǎoshang hē yì bēi shuǐ duì shēntǐ hěn hǎo.", "Buổi sáng uống một cốc nước rất tốt cho sức khỏe.", "早 (bộ Nhật 日 mọc trên 十: sáng sớm) + 上.", "Số đếm & Thời gian"],
    ["哥", "gē", "Danh từ", "anh (gọi tắt)", "我哥今年三十岁。", "Wǒ gē jīnnián sānshí suì.", "Anh tôi năm nay ba mươi tuổi.", "Hai chữ 可 chồng lên nhau.", "Gia đình"],
    ["弟", "dì", "Danh từ", "em trai (gọi tắt)", "我弟很喜欢打球。", "Wǒ dì hěn xǐhuan dǎqiú.", "Em trai tôi rất thích chơi bóng.", "Hình dây quấn thứ tự.", "Gia đình"],
    ["姐", "jiě", "Danh từ", "chị (gọi tắt)", "李姐在吗？", "Lǐ jiě zài ma?", "Chị Lý có ở đây không?", "Bộ Nữ (女) + 且.", "Gia đình"],
    ["妹", "mèi", "Danh từ", "em gái (gọi tắt)", "我妹在读高中。", "Wǒ mèi zài dú gāozhōng.", "Em gái tôi đang học cấp ba.", "Bộ Nữ (女) + 未.", "Gia đình"],
    ["爷", "yé", "Danh từ", "ông nội", "爷爷每天看报纸。", "Yéye měitiān kàn bàozhǐ.", "Ông nội mỗi ngày đọc báo.", "父 (cha) trên 卩.", "Gia đình"],
    ["奶", "nǎi", "Danh từ", "bà nội, sữa", "奶奶今年七十岁了。", "Nǎinai jīnnián qīshí suì le.", "Bà nội năm nay 70 tuổi rồi.", "Bộ Nữ (女) + 乃.", "Gia đình"],
    ["希望", "xīwàng", "Động từ / Danh từ", "hy vọng", "我希望明年去北京旅游。", "Wǒ xīwàng míngniān qù Běijīng lǚyóu.", "Tôi hy vọng sang năm đi Bắc Kinh du lịch.", "希 + 望 (nhìn lên vầng trăng 月 mong đợi).", "Giao tiếp"],
    ["爱吃", "àichī", "Động từ", "thích ăn", "我特别爱吃越南菜。", "Wǒ tèbié àichī Yuènán cài.", "Tôi đặc biệt thích ăn món Việt Nam.", "爱 (yêu) + 吃 (ăn).", "Ẩm thực"],
    ["车", "chē", "Danh từ", "xe cộ", "学校门口有很多车。", "Xuéxiào ménkǒu yǒu hěn duō chē.", "Cổng trường có rất nhiều xe.", "Hình khung xe có trục bánh ở giữa.", "Đời sống"],
    ["飞机场", "fēijīchǎng", "Danh từ", "sân bay", "我坐出租车去飞机场。", "Wǒ zuò chūzūchē qù fēijīchǎng.", "Tôi đi taxi tới sân bay.", "飞 (bay) + 机 (máy) + 场 (bộ Thổ 土: sân bãi).", "Đời sống"],
    ["课", "kè", "Danh từ", "buổi học, bài học", "今天我有四节汉语课。", "Jīntiān wǒ yǒu sì jié Hànyǔ kè.", "Hôm nay tôi có bốn tiết tiếng Trung.", "Bộ Ngôn (讠) + 果 (quả): bài giảng có kết quả.", "Học tập"],
    ["题", "tí", "Danh từ", "câu hỏi, đề bài", "这道题太难了。", "Zhè dào tí tài nán le.", "Câu này khó quá rồi.", "是 + 页 (trang giấy): đầu đề bài thi.", "Học tập"],
    ["走", "zǒu", "Động từ", "đi bộ, đi", "我们走着去公园吧。", "Wǒmen zǒu zhe qù gōngyuán ba.", "Chúng ta đi bộ tới công viên nhé.", "Hình người bước chạy trên mặt đất (bộ Tẩu 走).", "Đời sống"],
    ["站", "zhàn", "Động từ / Danh từ", "đứng, trạm/bến", "请站起来回答问题。", "Qǐng zhàn qǐlai huídá wèntí.", "Mời đứng dậy trả lời câu hỏi.", "Bộ Lập (立 đứng) + 占.", "Đời sống"],
    ["进", "jìn", "Động từ", "bước vào", "请进，外边很冷。", "Qǐng jìn, wàibian hěn lěng.", "Mời vào, bên ngoài lạnh lắm.", "Bộ Sước (辶) đi vào giếng (井).", "Đời sống"],
    ["出", "chū", "Động từ", "ra, đi ra", "他刚才出去了。", "Tā gāngcái chūqù le.", "Anh ấy vừa mới đi ra ngoài rồi.", "Hai ngọn núi nhô vươn ra ngoài.", "Đời sống"],
    ["起", "qǐ", "Động từ", "dậy, khởi đầu", "对不起，我来晚了！", "Duìbuqǐ, wǒ lái wǎn le!", "Xin lỗi, tôi đến muộn rồi!", "Bộ Tẩu (走) + 己 (bản thân): tự mình đứng dậy.", "Đời sống"],
    ["笑", "xiào", "Động từ", "cười", "大家听了都笑了。", "Dàjiā tīng le dōu xiào le.", "Mọi người nghe xong đều bật cười.", "Bộ Trúc (竹) trên 夭: cành trúc cong đung đưa như nụ cười.", "Giao tiếp"],
    ["哭", "kū", "Động từ", "khóc", "小弟弟饿得哭了。", "Xiǎo dìdi è de kū le.", "Em trai nhỏ đói đến mức bật khóc.", "Hai chữ 口 (mắt/miệng) trên 犬: khóc nức nở.", "Đời sống"],
    ["唱", "chàng", "Động từ", "hát", "她很喜欢唱中文歌。", "Tā hěn xǐhuan chàng Zhōngwén gē.", "Cô ấy rất thích hát nhạc tiếng Trung.", "Bộ Khẩu (口) + 昌: mở miệng hát vang.", "Đời sống"],
    ["歌", "gē", "Danh từ", "bài hát", "这首歌很好听。", "Zhè shǒu gē hěn hǎotīng.", "Bài hát này nghe rất hay.", "哥 (lặp lại âm) + 欠 (há miệng thổi hơi hát).", "Đời sống"],
    ["画", "huà", "Động từ / Danh từ", "vẽ, bức tranh", "妹妹喜欢画小猫。", "Mèimei xǐhuan huà xiǎo māo.", "Em gái thích vẽ mèo con.", "Khung bao quanh 田 (ruộng): nét vẽ phân chia ô.", "Học tập"],
    ["花", "huā", "Danh từ / Động từ", "bông hoa; tiêu (tiền/thời gian)", "公园里的花真漂亮。", "Gōngyuán lǐ de huā zhēn piàoliang.", "Hoa trong công viên thật đẹp.", "Bộ Thảo (艹) chỉ cây cỏ + 化 (biến hóa nở hoa).", "Đời sống"],
    ["草", "cǎo", "Danh từ", "cỏ", "春天的草是绿色的。", "Chūntiān de cǎo shì lǜsè de.", "Cỏ mùa xuân có màu xanh lá.", "Bộ Thảo (艹) + 早 (sớm): cỏ mọc sớm mùa xuân.", "Đời sống"],
    ["树", "shù", "Danh từ", "cây cối", "学校里有很多大树。", "Xuéxiào lǐ yǒu hěn duō dà shù.", "Trong trường có rất nhiều cây lớn.", "Bộ Mộc (木) + 又 + 寸: trồng cây xanh.", "Đời sống"],
    ["风", "fēng", "Danh từ", "gió", "今天风很大，有点儿冷。", "Jīntiān fēng hěn dà, yǒudiǎnr lěng.", "Hôm nay gió rất to, hơi lạnh.", "Khung buồm đón gió thổi.", "Đời sống"],
    ["雪", "xuě", "Danh từ", "tuyết", "北京冬天常常下雪。", "Běijīng dōngtiān chángchang xiàxuě.", "Mùa đông Bắc Kinh thường có tuyết rơi.", "Bộ Vũ (雨 mưa) trên 彐 (tay quét được): mưa đóng băng thành tuyết.", "Đời sống"],
    ["天", "tiān", "Danh từ", "trời, ngày", "今天天晴了。", "Jīntiān tiān qíng le.", "Hôm nay trời tạnh nắng rồi.", "Một nét trên 大 (người): bầu trời ở trên đầu người.", "Số đếm & Thời gian"],
    ["地", "dì", "Danh từ", "đất, mặt đất", "地上有一支笔。", "Dìshang yǒu yì zhī bǐ.", "Trên mặt đất có một cây bút.", "Bộ Thổ (土 đất) + 也.", "Đời sống"],
    ["山", "shān", "Danh từ", "núi", "周末我们去爬山吧。", "Zhōumò wǒmen qù páshān ba.", "Cuối tuần chúng ta đi leo núi nhé.", "Hình ba ngọn núi nhô lên (bộ Sơn 山).", "Đời sống"],
    ["河", "hé", "Danh từ", "dòng sông", "学校旁边有一条小河。", "Xuéxiào pángbiān yǒu yì tiáo xiǎo hé.", "Bên cạnh trường có một con sông nhỏ.", "Bộ Thủy (氵 nước) + 可.", "Đời sống"],
    ["海", "hǎi", "Danh từ", "biển", "夏天很多人去海边玩。", "Xiàtiān hěn duō rén qù hǎibiān wán.", "Mùa hè rất nhiều người ra biển chơi.", "Bộ Thủy (氵 nước) + 每 (mỗi): trăm sông đổ về biển.", "Đời sống"],
    ["路", "lù", "Danh từ", "con đường", "这条路很宽。", "Zhè tiáo lù hěn kuān.", "Con đường này rất rộng.", "Bộ Túc (足 bàn chân) + 各: nơi bàn chân bước đi.", "Đời sống"],
    ["门", "mén", "Danh từ", "cánh cửa", "请把门关上。", "Qǐng bǎ mén guān shàng.", "Làm ơn đóng cửa lại.", "Hình hai cánh cửa đối xứng (bộ Môn 门).", "Đời sống"],
    ["窗", "chuāng", "Danh từ", "cửa sổ", "房间里有两个大窗户。", "Fángjiān lǐ yǒu liǎng ge dà chuānghu.", "Trong phòng có hai cửa sổ lớn.", "Bộ Huyệt (穴) ở trên: ô thông sáng trên tường.", "Đời sống"],
    ["床", "chuáng", "Danh từ", "cái giường", "房间里有一张大床。", "Fángjiān lǐ yǒu yì zhāng dà chuáng.", "Trong phòng có một chiếc giường lớn.", "Bộ Nghiễm (广 mái che) + 木 (gỗ).", "Đời sống"],
    ["灯", "dēng", "Danh từ", "cái đèn", "天黑了，请开灯。", "Tiān hēi le, qǐng kāi dēng.", "Trời tối rồi, làm ơn bật đèn.", "Bộ Hỏa (火 lửa) + 丁: ngọn lửa thắp sáng.", "Đời sống"],
    ["纸", "zhǐ", "Danh từ", "giấy", "请给我一张白纸。", "Qǐng gěi wǒ yì zhāng báizhǐ.", "Làm ơn cho tôi một tờ giấy trắng.", "Bộ Mịch (纟 sợi tơ) + 氏: làm giấy từ sợi vỏ cây.", "Học tập"],
    ["字", "zì", "Danh từ", "chữ viết", "你的汉字写得真好看！", "Nǐ de Hànzì xiě de zhēn hǎokàn!", "Chữ Hán của bạn viết thật đẹp!", "Bộ Miên (宀 mái nhà) + 子 (con): sinh sôi chữ nghĩa.", "Học tập"],
    ["词", "cí", "Danh từ", "từ ngữ", "这个新词是什么意思？", "Zhège xīncí shì shénme yìsi?", "Từ mới này có nghĩa là gì?", "Bộ Ngôn (讠 lời nói) + 司.", "Học tập"],
    ["句", "jù", "Danh từ / Lượng từ", "câu", "这句话我听懂了。", "Zhè jù huà wǒ tīngdǒng le.", "Câu này tôi nghe hiểu rồi.", "勹 (gói lại) + 口 (miệng): lời nói gọn thành một câu.", "Học tập"]
  ],
  2: [
    ["旅游", "lǚyóu", "Động từ", "du lịch", "暑假我们去云南旅游吧。", "Shǔjià wǒmen qù Yúnnán lǚyóu ba.", "Kỳ nghỉ hè chúng ta đi Vân Nam du lịch nhé.", "旅 (lá cờ dẫn đoàn) + 游 (氵 bơi lội dạo chơi).", "Giao thông & Du lịch"],
    ["宾馆", "bīnguǎn", "Danh từ", "khách sạn", "这家宾馆离地铁站很近。", "Zhè jiā bīnguǎn lí dìtiězhàn hěn jìn.", "Khách sạn này rất gần ga tàu điện ngầm.", "宾 (宀 khách quý) + 馆 (饣 tòa nhà tiếp đãi).", "Giao thông & Du lịch"],
    ["火车", "huǒchē", "Danh từ", "tàu hỏa", "坐火车去上海需要五个小时。", "Zuò huǒchē qù Shànghǎi xūyào wǔ ge xiǎoshí.", "Đi tàu hỏa tới Thượng Hải mất năm tiếng.", "火 (lửa) + 车 (xe).", "Giao thông & Du lịch"],
    ["船", "chuán", "Danh từ", "thuyền, tàu thủy", "我们坐船看海上的风景。", "Wǒmen zuò chuán kàn hǎishàng de fēngjǐng.", "Chúng tôi đi thuyền ngắm cảnh trên biển.", "Bộ Chu (舟 con thuyền) + 几 + 口.", "Giao thông & Du lịch"],
    ["票", "piào", "Danh từ", "vé", "我在网上买了两张飞机票。", "Wǒ zài wǎngshàng mǎi le liǎng zhāng fēijīpiào.", "Tôi đã mua hai vé máy bay trên mạng.", "西 + 示: tờ giấy biên nhận làm vé.", "Giao thông & Du lịch"],
    ["地图", "dìtú", "Danh từ", "bản đồ", "打开手机地图看看怎么走。", "Dǎkāi shǒujī dìtú kànkan zěnme zǒu.", "Mở bản đồ điện thoại xem đi thế nào.", "地 (đất) + 图 (bộ Vi 囗 vẽ địa hình).", "Giao thông & Du lịch"],
    ["护照", "hùzhào", "Danh từ", "hộ chiếu", "出国旅游一定要带好护照。", "Chūguó lǚyóu yídìng yào dài hǎo hùzhào.", "Ra nước ngoài du lịch nhất định phải mang kỹ hộ chiếu.", "护 (扌 bảo vệ) + 照 (chiếu sáng xác minh).", "Giao thông & Du lịch"],
    ["行李", "xíngli", "Danh từ", "hành lý", "你的行李重不重？我帮你拿。", "Nǐ de xíngli zhòng bu zhòng? Wǒ bāng nǐ ná.", "Hành lý của bạn có nặng không? Tôi xách giúp bạn.", "行 (đi) + 李 (cây mận: đồ mang theo khi đi đường).", "Giao thông & Du lịch"],
    ["离", "lí", "Giới từ", "cách (khoảng cách)", "公司离我家不太远。", "Gōngsī lí wǒ jiā bú tài yuǎn.", "Công ty cách nhà tôi không quá xa.", "离 chỉ sự tách rời khoảng cách.", "Giao thông & Du lịch"],
    ["往", "wǎng", "Giới từ", "về phía, hướng tới", "往前走两百米就是银行。", "Wǎng qián zǒu liǎngbǎi mǐ jiùshì yínháng.", "Đi thẳng về phía trước 200 mét chính là ngân hàng.", "Bộ Xích (彳) bước chân hướng về phía trước.", "Giao thông & Du lịch"],
    ["贵", "guì", "Tính từ", "đắt, quý", "这双鞋有点儿贵，能便宜一点儿吗？", "Zhè shuāng xié yǒudiǎnr guì, néng piányi yìdiǎnr ma?", "Đôi giày này hơi đắt, có thể rẻ hơn chút không?", "Dưới có bộ Bối (贝: tiền tệ thời cổ).", "Đời sống"],
    ["颜色", "yánsè", "Danh từ", "màu sắc", "你喜欢什么颜色的手机？", "Nǐ xǐhuan shénme yánsè de shǒujī?", "Bạn thích điện thoại màu gì?", "颜 (vẻ mặt) + 色 (sắc màu).", "Đời sống"],
    ["红色", "hóngsè", "Danh từ", "màu đỏ", "中国春节大家都喜欢穿红色。", "Zhōngguó Chūnjié dàjiā dōu xǐhuan chuān hóngsè.", "Tết Trung Quốc mọi người đều thích mặc màu đỏ.", "红 có bộ Mịch (纟 tơ nhuộm đỏ) + 工.", "Đời sống"],
    ["黑色", "hēisè", "Danh từ", "màu đen", "这辆黑色的车是我哥哥的。", "Zhè liàng hēisè de chē shì wǒ gēge de.", "Chiếc xe màu đen này là của anh trai tôi.", "黑 (tượng trưng khói muội đen).", "Đời sống"],
    ["身体", "shēntǐ", "Danh từ", "cơ thể, sức khỏe", "祝你身体健康，工作顺利！", "Zhù nǐ shēntǐ jiànkāng, gōngzuò shùnlì!", "Chúc bạn sức khỏe dồi dào, công việc thuận lợi!", "身 (thân người) + 体 (亻 + 本: thể chất).", "Sức khỏe"],
    ["药", "yào", "Danh từ", "thuốc", "生病了要按时吃药。", "Shēngbìng le yào ànshí chī yào.", "Ốm rồi phải uống thuốc đúng giờ.", "Bộ Thảo (艹) trên 约: thảo mộc làm thuốc.", "Sức khỏe"],
    ["头疼", "tóuténg", "Động từ", "đau đầu", "我昨天没睡好，现在有点儿头疼。", "Wǒ zuótiān méi shuìhǎo, xiànzài yǒudiǎnr tóuténg.", "Hôm qua tôi ngủ không ngon, giờ hơi đau đầu.", "疼 có bộ Nạch (疒) chỉ bệnh tật.", "Sức khỏe"],
    ["发烧", "fāshāo", "Động từ", "bị sốt", "弟弟发烧了，快去医院吧。", "Dìdi fāshāo le, kuài qù yīyuàn ba.", "Em trai bị sốt rồi, mau đi bệnh viện thôi.", "发 (phát ra) + 烧 (火 lửa đốt nóng).", "Sức khỏe"],
    ["游泳", "yóuyǒng", "Động từ", "bơi lội", "夏天我每周游泳两次。", "Xiàtiān wǒ měizhōu yóuyǒng liǎng cì.", "Mùa hè mỗi tuần tôi đi bơi hai lần.", "Cả 游 và 泳 đều có bộ Thủy (氵 nước).", "Sức khỏe"],
    ["踢足球", "tī zúqiú", "Động từ", "đá bóng", "下午同学们在操场踢足球。", "Xiàwǔ tóngxuémen zài cāochǎng tī zúqiú.", "Buổi chiều các bạn học đá bóng ở sân vận động.", "踢 có bộ Túc (足 bàn chân đá) + 足 (chân) + 球 (bóng).", "Sức khỏe"],
    ["打篮球", "dǎ lánqiú", "Động từ", "chơi bóng rổ", "哥哥打篮球打得真棒！", "Gēge dǎ lánqiú dǎ de zhēn bàng!", "Anh trai chơi bóng rổ giỏi thật đấy!", "打 (扌 dùng tay ném) + 篮 (rổ tre) + 球 (bóng).", "Sức khỏe"],
    ["跳舞", "tiàowǔ", "Động từ", "nhảy múa", "妹妹非常喜欢唱歌和跳舞。", "Mèimei fēicháng xǐhuan chànggē hé tiàowǔ.", "Em gái cực kỳ thích hát và nhảy múa.", "跳 có bộ Túc (足 chân nhảy lên) + 舞 (múa).", "Đời sống"],
    ["春天", "chūntiān", "Danh từ", "mùa xuân", "春天的公园开满了很多花。", "Chūntiān de gōngyuán kāimǎn le hěn duō huā.", "Công viên mùa xuân nở đầy hoa.", "春 có bộ Nhật (日) ở dưới: nắng ấm mùa xuân.", "Thời gian & Thời tiết"],
    ["夏天", "xiàtiān", "Danh từ", "mùa hè", "夏天天气热，适合去海边。", "Xiàtiān tiānqì rè, shìhé qù hǎibiān.", "Mùa hè trời nóng, thích hợp đi biển.", "夏 là mùa có nắng gắt.", "Thời gian & Thời tiết"],
    ["秋天", "qiūtiān", "Danh từ", "mùa thu", "秋天是不冷不热的季节。", "Qiūtiān shì bù lěng bú rè de jìjié.", "Mùa thu là mùa không lạnh không nóng.", "秋 gồm 禾 (lúa chín vàng) và 火 (nắng thu).", "Thời gian & Thời tiết"],
    ["冬天", "dōngtiān", "Danh từ", "mùa đông", "冬天北方常常下大雪。", "Dōngtiān běifāng chángchang xià dà xuě.", "Mùa đông miền Bắc thường có tuyết rơi lớn.", "冬 có hai chấm băng (冫) ở dưới chỉ lạnh giá.", "Thời gian & Thời tiết"],
    ["季节", "jìjié", "Danh từ", "mùa (trong năm)", "一年有四个季节。", "Yì nián yǒu sì ge jìjié.", "Một năm có bốn mùa.", "季 (禾 lúa + 子) + 节 (艹 đốt tre phân chia kỳ tiết).", "Thời gian & Thời tiết"],
    ["非常", "fēicháng", "Phó từ", "vô cùng, rất", "今天能见到你，我非常高兴。", "Jīntiān néng jiàndào nǐ, wǒ fēicháng gāoxìng.", "Hôm nay gặp được bạn, tôi vô cùng vui mừng.", "非 (khác) + 常 (bình thường): vượt mức bình thường.", "Đời sống"],
    ["比较", "bǐjiào", "Phó từ", "tương đối, khá", "今天风比较大，穿件外套吧。", "Jīntiān fēng bǐjiào dà, chuān jiàn wàitào ba.", "Hôm nay gió khá lớn, mặc thêm áo khoác nhé.", "比 (so sánh) + 较 (车 so đọ): đem ra đối chiếu.", "Học tập"],
    ["一定", "yídìng", "Phó từ", "nhất định", "明天上午我一定准时到。", "Míngtiān shàngwǔ wǒ yídìng zhǔnshí dào.", "Sáng mai tôi nhất định sẽ đến đúng giờ.", "一 (một) + 定 (bộ Miên 宀: cố định không đổi).", "Đời sống"],
    ["可能", "kěnéng", "Động từ / Phó từ", "có thể, có khả năng", "明天可能会下雨，带把伞吧。", "Míngtiān kěnéng huì xiàyǔ, dài bǎ sǎn ba.", "Ngày mai có thể sẽ mưa, mang theo ô nhé.", "可 (có thể) + 能 (năng lực).", "Đời sống"],
    ["可以", "kěyǐ", "Động từ", "có thể, được phép", "请问，这里可以拍照吗？", "Qǐngwèn, zhèlǐ kěyǐ pāizhào ma?", "Xin hỏi, ở đây có được chụp ảnh không?", "可 + 以: biểu thị cho phép hoặc năng lực.", "Giao tiếp"],
    ["应该", "yīnggāi", "Động từ", "nên, phải", "学习外语应该多听多说。", "Xuéxí wàiyǔ yīnggāi duō tīng duō shuō.", "Học ngoại ngữ nên nghe nhiều nói nhiều.", "该 có bộ Ngôn (讠): điều cần làm.", "Học tập"],
    ["相信", "xiāngxìn", "Động từ", "tin tưởng", "我相信你一定能考好。", "Wǒ xiāngxìn nǐ yídìng néng kǎohǎo.", "Tôi tin tưởng bạn nhất định sẽ thi tốt.", "相 (nhìn) + 信 (亻 + 言: lời người đáng tin).", "Đời sống"],
    ["明白", "míngbai", "Động từ", "hiểu rõ", "老师讲得很清楚，我明白了。", "Lǎoshī jiǎng de hěn qīngchu, wǒ míngbai le.", "Thầy giảng rất rõ ràng, tôi hiểu rồi.", "明 (nhật 日 + nguyệt 月 cùng sáng) + 白 (trắng rõ).", "Học tập"],
    ["懂", "dǒng", "Động từ", "hiểu", "这句话你听懂了吗？", "Zhè jù huà nǐ tīngdǒng le ma?", "Câu này bạn nghe hiểu chưa?", "Bộ Tâm đứng (忄) + 董: thấu hiểu trong lòng.", "Học tập"],
    ["忘", "wàng", "Động từ", "quên", "别忘了带手机和钥匙！", "Bié wàng le dài shǒujī hé yàoshi!", "Đừng quên mang điện thoại và chìa khóa nhé!", "亡 (mất) trên 心 (tâm): mất khỏi trí nhớ trong lòng.", "Đời sống"],
    ["记得", "jìde", "Động từ", "nhớ, còn nhớ", "我还记得他第一次来我家。", "Wǒ hái jìde tā dì yī cì lái wǒ jiā.", "Tôi vẫn còn nhớ lần đầu anh ấy đến nhà tôi.", "记 có bộ Ngôn (讠) + 己 (tự mình ghi nhớ).", "Đời sống"],
    ["回答", "huídá", "Động từ", "trả lời", "请用汉语回答这个问题。", "Qǐng yòng Hànyǔ huídá zhège wèntí.", "Hãy dùng tiếng Trung để trả lời câu hỏi này.", "回 (đáp lại) + 答 (trúc 竹 + 合: trả lời).", "Học tập"],
    ["问", "wèn", "Động từ", "hỏi", "不懂的地方可以问老师。", "Bù dǒng de dìfang kěyǐ wèn lǎoshī.", "Chỗ nào không hiểu có thể hỏi thầy giáo.", "Chữ 门 (cửa) chứa 口 (miệng): ghé cửa hỏi thăm.", "Học tập"],
    ["告诉", "gàosu", "Động từ", "nói cho biết, bảo", "有新消息请马上告诉我。", "Yǒu xīn xiāoxi qǐng mǎshàng gàosu wǒ.", "Có tin mới hãy báo ngay cho tôi nhé.", "诉 có bộ Ngôn (讠) + 斥: giãi bày kể lại.", "Giao tiếp"],
    ["聊天", "liáotiān", "Động từ", "trò chuyện, tán gẫu", "我们一边喝咖啡一边聊天。", "Wǒmen yìbiān hē kāfēi yìbiān liáotiān.", "Chúng tôi vừa uống cà phê vừa trò chuyện.", "聊 có bộ Nhĩ (耳 tai lắng nghe) + 卯.", "Đời sống"],
    ["担心", "dānxīn", "Động từ", "lo lắng", "别担心，医生说问题不大。", "Bié dānxīn, yīshēng shuō wèntí bú dà.", "Đừng lo lắng, bác sĩ bảo vấn đề không lớn.", "担 (gánh vác 扌) + 心 (tâm): nặng lòng lo âu.", "Sức khỏe"],
    ["害怕", "hàipà", "Động từ", "sợ hãi", "小妹妹很害怕黑。", "Xiǎo mèimei hěn hàipà hēi.", "Em gái nhỏ rất sợ bóng tối.", "怕 có bộ Tâm đứng (忄) + 白: sợ đến trắng mặt.", "Đời sống"],
    ["着急", "zháojí", "Tính từ / Động từ", "sốt ruột, vội vàng", "时间还早，你不用着急。", "Shíjiān hái zǎo, nǐ búyòng zháojí.", "Thời gian còn sớm, bạn không cần vội.", "急 có 心 (tâm) ở dưới: lòng nóng như lửa đốt.", "Đời sống"],
    ["满意", "mǎnyì", "Tính từ", "hài lòng", "顾客对这家饭店很满意。", "Gùkè duì zhè jiā fàndiàn hěn mǎnyì.", "Khách hàng rất hài lòng với nhà hàng này.", "满 (氵 đầy) + 意 (心 ý nguyện): thỏa mãn ý muốn.", "Đời sống"],
    ["清楚", "qīngchu", "Tính từ", "rõ ràng", "请把名字写清楚。", "Qǐng bǎ míngzi xiě qīngchu.", "Hãy viết rõ ràng tên của bạn.", "清 (氵 nước trong) + 楚 (木 rõ nét).", "Học tập"],
    ["认真", "rènzhēn", "Tính từ", "nghiêm túc, chăm chỉ", "他学习汉语非常认真。", "Tā xuéxí Hànyǔ fēicháng rènzhēn.", "Anh ấy học tiếng Trung vô cùng chăm chỉ.", "认 (nhận) + 真 (chân thật).", "Học tập"],
    ["聪明", "cōngming", "Tính từ", "thông minh", "这个孩子很聪明，一学就会。", "Zhège háizi hěn cōngming, yì xué jiù huì.", "Đứa trẻ này rất thông minh, học cái biết ngay.", "聪 (bộ Nhĩ 耳 nghe nhạy) + 明 (Nhật + Nguyệt sáng suốt).", "Học tập"],
    ["热情", "rèqíng", "Tính từ", "nhiệt tình", "中国朋友都非常热情。", "Zhōngguó péngyou dōu fēicháng rèqíng.", "Bạn bè Trung Quốc đều rất nhiệt tình.", "热 (nóng) + 情 (忄 tình cảm): tình cảm nồng hậu.", "Đời sống"],
    ["努力", "nǔlì", "Tính từ / Động từ", "nỗ lực, cố gắng", "只要努力，你一定能成功。", "Zhǐyào nǔlì, nǐ yídìng néng chénggōng.", "Chỉ cần nỗ lực, bạn nhất định sẽ thành công.", "力 (sức lực) ở dưới ở cả 努 và 力.", "Học tập"],
    ["简单", "jiǎndān", "Tính từ", "đơn giản", "这道题很简单，我两分钟就做完了。", "Zhè dào tí hěn jiǎndān, wǒ liǎng fēnzhōng jiù zuòwán le.", "Bài này rất đơn giản, tôi làm hai phút là xong.", "简 có bộ Trúc (竹) thẻ tre gọn nhẹ.", "Học tập"],
    ["重要", "zhòngyào", "Tính từ", "quan trọng", "每天复习旧词非常重要。", "Měitiān fùxí jiùcí fēicháng zhòngyào.", "Ôn lại từ cũ mỗi ngày vô cùng quan trọng.", "重 (nặng) + 要 (cần): điều cốt lõi đáng giá.", "Học tập"],
    ["特别", "tèbié", "Tính từ / Phó từ", "đặc biệt", "我特别喜欢吃越南牛肉粉。", "Wǒ tèbié xǐhuan chī Yuènán niúròufěn.", "Tôi đặc biệt thích ăn phở bò Việt Nam.", "特 có bộ Ngưu (牜 con trâu đực nổi trội).", "Đời sống"],
    ["方便", "fāngbiàn", "Tính từ", "tiện lợi, thuận tiện", "坐地铁去机场非常方便。", "Zuò dìtiě qù jīchǎng fēicháng fāngbiàn.", "Đi tàu điện ngầm tới sân bay vô cùng tiện lợi.", "方 (phương hướng) + 便 (亻 người thuận lợi).", "Giao thông & Du lịch"],
    ["干净", "gānjìng", "Tính từ", "sạch sẽ", "这家餐厅又便宜又干净。", "Zhè jiā cāntīng yòu piányi yòu gānjìng.", "Nhà hàng này vừa rẻ vừa sạch sẽ.", "净 có bộ Băng (冫) rửa sạch vết bẩn.", "Đời sống"],
    ["安静", "ānjìng", "Tính từ", "yên tĩnh", "图书馆里很安静，适合看书。", "Túshūguǎn lǐ hěn ānjìng, shìhé kànshū.", "Trong thư viện rất yên tĩnh, thích hợp đọc sách.", "安 (bộ Miên 宀 + 女: bình an) + 静 (yên ắng).", "Học tập"],
    ["附近", "fùjìn", "Danh từ", "vùng lân cận, gần đây", "学校附近有很多咖啡店。", "Xuéxiào fùjìn yǒu hěn duō kāfēidiàn.", "Gần trường học có rất nhiều quán cà phê.", "附 (bộ Phụ 阝) + 近 (辶 gần).", "Giao thông & Du lịch"],
    ["旁边", "pángbiān", "Phương vị từ", "bên cạnh", "银行就在超市旁边。", "Yínháng jiù zài chāoshì pángbiān.", "Ngân hàng ở ngay bên cạnh siêu thị.", "旁 + 边 (辶 bên lề).", "Giao thông & Du lịch"],
    ["中间", "zhōngjiān", "Phương vị từ", "ở giữa", "我坐在爸爸和妈妈中间。", "Wǒ zuò zài bàba hé māma zhōngjiān.", "Tôi ngồi ở giữa bố và mẹ.", "中 (ở giữa) + 间 (khoảng giữa hai cánh cửa).", "Đời sống"],
    ["外面", "wàimiàn", "Phương vị từ", "bên ngoài", "外面太冷了，我们在家吃吧。", "Wàimiàn tài lěng le, wǒmen zài jiā chī ba.", "Bên ngoài lạnh quá, chúng ta ăn ở nhà đi.", "外 (夕 đêm + 卜) + 面 (mặt).", "Đời sống"],
    ["刚才", "gāngcái", "Danh từ", "vừa mới nãy", "刚才谁给你打电话了？", "Gāngcái shéi gěi nǐ dǎ diànhuà le?", "Vừa nãy ai gọi điện cho bạn thế?", "刚 (vừa mới) + 才 (mới).", "Thời gian & Thời tiết"],
    ["以后", "yǐhòu", "Danh từ", "sau này, về sau", "下课以后我们去跑步吧。", "Xiàkè yǐhòu wǒmen qù pǎobù ba.", "Sau khi tan học chúng ta đi chạy bộ nhé.", "以 + 后 (sau).", "Thời gian & Thời tiết"],
    ["以前", "yǐqián", "Danh từ", "trước đây", "来中国以前我没学过汉语。", "Lái Zhōngguó yǐqián wǒ méi xuéguo Hànyǔ.", "Trước khi đến Trung Quốc tôi chưa từng học tiếng Trung.", "以 + 前 (trước).", "Thời gian & Thời tiết"],
    ["每天", "měitiān", "Đại từ", "mỗi ngày", "我每天早上七点吃早饭。", "Wǒ měitiān zǎoshang qī diǎn chī zǎofàn.", "Mỗi sáng 7 giờ tôi ăn sáng.", "每 (mỗi) + 天 (ngày).", "Thời gian & Thời tiết"],
    ["总是", "zǒngshì", "Phó từ", "luôn luôn", "他总是很早来教室。", "Tā zǒngshì hěn zǎo lái jiàoshì.", "Anh ấy luôn luôn đến lớp rất sớm.", "总 (tổng cộng) + 是 (là).", "Thời gian & Thời tiết"],
    ["经常", "jīngcháng", "Phó từ", "thường xuyên", "周末我经常去图书馆。", "Zhōumò wǒ jīngcháng qù túshūguǎn.", "Cuối tuần tôi thường xuyên đi thư viện.", "经 (纟 sợi dọc) + 常 (thường xuyên).", "Thời gian & Thời tiết"],
    ["有时候", "yǒu shíhou", "Phó từ", "có lúc, thỉnh thoảng", "我有时候在家做饭，有时候去饭店吃。", "Wǒ yǒu shíhou zài jiā zuòfàn, yǒu shíhou qù fàndiàn chī.", "Tôi có lúc nấu ở nhà, có lúc ra quán ăn.", "有 (có) + 时候 (lúc).", "Thời gian & Thời tiết"],
    ["马上", "mǎshàng", "Phó từ", "lập tức, ngay", "请稍等，医生马上就来。", "Qǐng shāoděng, yīshēng mǎshàng jiù lái.", "Xin đợi chút, bác sĩ đến ngay đây.", "马 (trên lưng ngựa) + 上: phi ngựa đi ngay.", "Thời gian & Thời tiết"],
    ["突然", "tūrán", "Tính từ / Phó từ", "đột nhiên, bỗng nhiên", "刚才还是晴天，怎么突然下雨了？", "Gāngcái hái shì qíngtiān, zěnme tūrán xiàyǔ le?", "Vừa nãy còn nắng mà sao bỗng nhiên mưa rồi?", "突 (huyệt 穴 + chó 犬 chồm ra bất ngờ).", "Thời gian & Thời tiết"],
    ["终于", "zhōngyú", "Phó từ", "cuối cùng cũng", "学了一年，我终于能看懂中文新闻了。", "Xué le yì nián, wǒ zhōngyú néng kàndǒng Zhōngwén xīnwén le.", "Học một năm, cuối cùng tôi cũng đọc hiểu tin tiếng Trung rồi.", "终 (纟 kết thúc sợi tơ) + 于.", "Thời gian & Thời tiết"],
    ["其实", "qíshí", "Phó từ", "thực ra", "这道菜看起来辣，其实一点儿也不辣。", "Zhè dào cài kàn qǐlai là, qíshí yìdiǎnr yě bú là.", "Món này trông cay vậy chứ thực ra chẳng cay chút nào.", "其 + 实 (bộ Miên 宀: sự thật bên trong).", "Đời sống"],
    ["虽然", "suīrán", "Liên từ", "tuy rằng", "虽然工作很忙，但是我每天都运动。", "Suīrán gōngzuò hěn máng, dànshì wǒ měitiān dōu yùndòng.", "Tuy công việc rất bận nhưng ngày nào tôi cũng tập thể dục.", "Thường đi cặp với 但是 (nhưng).", "Học tập"],
    ["但是", "dànshì", "Liên từ", "nhưng mà", "这件衣服很好看，但是太贵了。", "Zhè jiàn yīfu hěn hǎokàn, dànshì tài guì le.", "Bộ quần áo này rất đẹp nhưng đắt quá.", "但 có bộ Nhân (亻) + 旦.", "Học tập"],
    ["因为", "yīnwèi", "Liên từ", "bởi vì", "因为今天下雨，所以我们不去公园了。", "Yīnwèi jīntiān xiàyǔ, suǒyǐ wǒmen bú qù gōngyuán le.", "Vì hôm nay trời mưa nên chúng tôi không đi công viên nữa.", "因 (囗 bao quanh 大: nguyên nhân) + 为.", "Học tập"],
    ["所以", "suǒyǐ", "Liên từ", "cho nên", "他每天坚持练习，所以汉语进步很快。", "Tā měitiān jiānchí liànxí, suǒyǐ Hànyǔ jìnbù hěn kuài.", "Anh ấy kiên trì luyện mỗi ngày nên tiếng Trung tiến bộ rất nhanh.", "所 + 以: kết quả suy ra.", "Học tập"],
    ["如果", "rúguǒ", "Liên từ", "nếu như", "如果你有时间，明天一起吃晚饭吧。", "Rúguǒ nǐ yǒu shíjiān, míngtiān yìqǐ chī wǎnfàn ba.", "Nếu bạn có thời gian, ngày mai ăn tối cùng nhé.", "如 (như) + 果 (kết quả giả định).", "Học tập"],
    ["还是", "háishi", "Liên từ / Phó từ", "hay là (hỏi) / vẫn", "你想喝咖啡还是喝茶？", "Nǐ xiǎng hē kāfēi háishi hē chá?", "Bạn muốn uống cà phê hay uống trà?", "Dùng trong câu hỏi lựa chọn.", "Ẩm thực"],
    ["或者", "huòzhě", "Liên từ", "hoặc là (trần thuật)", "周末我常看书或者听音乐。", "Zhōumò wǒ cháng kànshū huòzhě tīng yīnyuè.", "Cuối tuần tôi thường đọc sách hoặc nghe nhạc.", "Dùng trong câu kể / khẳng định.", "Đời sống"],
    ["一点儿", "yìdiǎnr", "Số lượng từ", "một chút (thường đứng sau tính từ/động từ)", "请你说慢一点儿。", "Qǐng nǐ shuō màn yìdiǎnr.", "Xin hãy nói chậm một chút.", "一点 + 儿: lượng ít.", "Giao tiếp"],
    ["有点儿", "yǒudiǎnr", "Phó từ", "hơi (đứng trước tính từ, thường mang ý chê/không như ý)", "今天天气有点儿冷。", "Jīntiān tiānqì yǒudiǎnr lěng.", "Thời tiết hôm nay hơi lạnh.", "有 + 点儿.", "Thời gian & Thời tiết"],
    ["比", "bǐ", "Giới từ", "hơn, so với", "今天的温度比昨天高五度。", "Jīntiān de wēndù bǐ zuótiān gāo wǔ dù.", "Nhiệt độ hôm nay cao hơn hôm qua 5 độ.", "Hai người đứng cạnh nhau để so sánh.", "Học tập"],
    ["过", "guo", "Trợ từ / Động từ", "đã từng; qua", "我去过一次北京长城。", "Wǒ qùguo yí cì Běijīng Chángchéng.", "Tôi đã từng đi Trường Thành Bắc Kinh một lần.", "Bộ Sước (辶) bước qua.", "Giao thông & Du lịch"],
    ["着", "zhe", "Trợ từ", "đang (trạng thái tiếp diễn)", "房间里开着空调。", "Fángjiān lǐ kāizhe kōngtiáo.", "Trong phòng đang bật điều hòa.", "Đặt sau động từ chỉ trạng thái duy trì.", "Học tập"],
    ["得", "de", "Trợ từ", "đến mức / (bổ ngữ trình độ)", "他汉字写得非常漂亮。", "Tā Hànzì xiě de fēicháng piàoliang.", "Anh ấy viết chữ Hán cực kỳ đẹp.", "Bộ Xích (彳) + 旦 + 寸.", "Học tập"],
    ["送", "sòng", "Động từ", "tặng, tiễn", "朋友送了我一本汉越词典。", "Péngyou sòng le wǒ yì běn Hàn-Yuè cídiǎn.", "Bạn tặng tôi một cuốn từ điển Hán-Việt.", "Bộ Sước (辶) đi tiễn hoặc đưa quà tới tận nơi.", "Đời sống"],
    ["欢迎", "huānyíng", "Động từ", "hoan nghênh, chào đón", "欢迎大家来越南旅游！", "Huānyíng dàjiā lái Yuènán lǚyóu!", "Chào mừng mọi người đến Việt Nam du lịch!", "欢 (又 + 欠: vui mừng) + 迎 (辶 đón tiếp).", "Giao tiếp"],
    ["送给", "sònggěi", "Động từ", "tặng cho", "这是我送给妈妈的生日礼物。", "Zhè shì wǒ sònggěi māma de shēngrì lǐwù.", "Đây là quà sinh nhật tôi tặng mẹ.", "送 (tặng) + 给 (cho).", "Đời sống"],
    ["礼物", "lǐwù", "Danh từ", "quà tặng", "谢谢你送我的礼物！", "Xièxie nǐ sòng wǒ de lǐwù!", "Cảm ơn món quà bạn tặng tôi!", "礼 (bộ Kỳ 礻: lễ nghi) + 物 (vật phẩm).", "Đời sống"],
    ["生日", "shēngrì", "Danh từ", "sinh nhật", "祝你生日快乐！", "Zhù nǐ shēngrì kuàilè!", "Chúc bạn sinh nhật vui vẻ!", "生 (sinh ra) + 日 (ngày).", "Gia đình"],
    ["快乐", "kuàilè", "Tính từ", "vui vẻ, hạnh phúc", "新年快乐！", "Xīnnián kuàilè!", "Chúc mừng năm mới vui vẻ!", "快 (tâm trạng 忄 sảng khoái) + 乐 (âm nhạc vui).", "Đời sống"],
    ["长", "cháng", "Tính từ", "dài", "这条裙子太长了。", "Zhè tiáo qúnzi tài cháng le.", "Chiếc váy này dài quá rồi.", "Hình mái tóc dài buông xuống.", "Đời sống"],
    ["高", "gāo", "Tính từ", "cao", "他比我高一点儿。", "Tā bǐ wǒ gāo yìdiǎnr.", "Anh ấy cao hơn tôi một chút.", "Hình cái lầu cao chót vót.", "Đời sống"],
    ["白", "bái", "Tính từ", "trắng", "白纸", "báizhǐ", "giấy trắng", "Trùng kiểm tra.", "Đời sống"],
    ["新", "xīn", "Tính từ", "mới", "新手机", "xīn shǒujī", "điện thoại mới", "Trùng kiểm tra.", "Đời sống"],
    ["穿", "chuān", "Động từ", "mặc", "穿衣服", "chuān yīfu", "mặc quần áo", "Trùng kiểm tra.", "Đời sống"],
    ["卖", "mài", "Động từ", "bán", "卖水果", "mài shuǐguǒ", "bán hoa quả", "Trùng kiểm tra.", "Đời sống"],
    ["公斤", "gōngjīn", "Lượng từ", "kilôgam (kg)", "我买了两公斤苹果。", "Wǒ mǎi le liǎng gōngjīn píngguǒ.", "Tôi đã mua hai cân táo.", "公 (quốc tế) + 斤 (cân Trung Quốc = 0.5kg).", "Ẩm thực"],
    ["西瓜", "xīguā", "Danh từ", "dưa hấu", "夏天的西瓜又甜又便宜。", "Xiàtiān de xīguā yòu tián yòu piányi.", "Dưa hấu mùa hè vừa ngọt vừa rẻ.", "西 (phương Tây du nhập) + 瓜 (quả bầu dưa).", "Ẩm thực"],
    ["羊肉", "yángròu", "Danh từ", "thịt cừu", "北方的烤羊肉很好吃。", "Běifāng de kǎo yángròu hěn hǎochī.", "Thịt cừu nướng miền Bắc rất ngon.", "羊 (hình đầu dê/cừu có sừng) + 肉 (thịt).", "Ẩm thực"],
    ["好吃", "hǎochī", "Tính từ", "ngon", "菜很好吃。", "Cài hěn hǎochī.", "Món ăn rất ngon.", "Trùng kiểm tra.", "Ẩm thực"],
    ["手表", "shǒubiǎo", "Danh từ", "đồng hồ đeo tay", "这块手表很漂亮，但是不贵。", "Zhè kuài shǒubiǎo hěn piàoliang, dànshì bú guì.", "Chiếc đồng hồ này rất đẹp nhưng không đắt.", "手 (tay) + 表 (mặt đồng hồ).", "Đời sống"],
    ["眼睛", "yǎnjing", "Danh từ", "đôi mắt", "多看绿色对眼睛有好处。", "Duō kàn lǜsè duì yǎnjing yǒu hǎochù.", "Nhìn nhiều màu xanh tốt cho mắt.", "Cả 眼 và 睛 đều có bộ Mục (目: mắt).", "Sức khỏe"],
    ["鼻子", "bízi", "Danh từ", "cái mũi", "感冒的时候鼻子不舒服。", "Gǎnmào de shíhou bízi bù shūfu.", "Khi bị cảm mũi rất khó chịu.", "鼻 có 自 (tự/gốc tượng hình chiếc mũi) ở trên.", "Sức khỏe"],
    ["早饭", "zǎofàn", "Danh từ", "bữa sáng", "每天再忙也要吃早饭。", "Měitiān zài máng yě yào chī zǎofàn.", "Mỗi ngày bận mấy cũng phải ăn sáng.", "早 (sáng sớm) + 饭 (cơm).", "Ẩm thực"],
    ["晚饭", "wǎnfàn", "Danh từ", "bữa tối", "今晚我和家人一起吃晚饭。", "Jīnwǎn wǒ hé jiārén yìqǐ chī wǎnfàn.", "Tối nay tôi ăn tối cùng gia đình.", "晚 (buổi tối) + 饭 (cơm).", "Ẩm thực"],
    ["考试", "kǎoshì", "Danh từ", "thi cử", "准备考试", "zhǔnbèi kǎoshì", "chuẩn bị thi", "Trùng kiểm tra.", "Học tập"],
    ["教室", "jiàoshì", "Danh từ", "phòng học", "去教室", "qù jiàoshì", "đến lớp", "Trùng kiểm tra.", "Học tập"],
    ["丈夫", "zhàngfu", "Danh từ", "chồng", "她的丈夫是一名工程师。", "Tā de zhàngfu shì yì míng gōngchéngshī.", "Chồng cô ấy là một kỹ sư.", "丈 (người đàn ông trưởng thành) + 夫.", "Đời sống"],
    ["妻子", "qīzi", "Danh từ", "vợ", "他每天下班后都给妻子做饭。", "Tā měitiān xiàbān hòu dōu gěi qīzi zuòfàn.", "Mỗi ngày tan làm anh ấy đều nấu cơm cho vợ.", "妻 + 子 (người phụ nữ trong gia đình).", "Đời sống"],
    ["孩子", "háizi", "Danh từ", "con cái, trẻ em", "周末带孩子去动物园吧。", "Zhōumò dài háizi qù dòngwùyuán ba.", "Cuối tuần đưa trẻ con đi sở thú nhé.", "孩 có bộ Tử (子 đứa trẻ).", "Đời sống"],
    ["公司", "gōngsī", "Danh từ", "công ty", "去公司", "qù gōngsī", "đến công ty", "Trùng kiểm tra.", "Đời sống"],
    ["上班", "shàngbān", "Động từ", "đi làm", "我每天八点半上班。", "Wǒ měitiān bā diǎn bàn shàngbān.", "Mỗi ngày tôi đi làm lúc 8 rưỡi.", "上 (lên/bắt đầu) + 班 (ca làm việc).", "Đời sống"],
    ["下班", "xiàbān", "Động từ", "tan làm", "下班以后我们去吃饭吧。", "Xiàbān yǐhòu wǒmen qù chīfàn ba.", "Sau khi tan làm chúng ta đi ăn cơm nhé.", "下 (xuống/kết thúc) + 班 (ca làm).", "Đời sống"],
    ["服务员", "fúwùyuán", "Danh từ", "nhân viên phục vụ", "服务员，请给我一双筷子。", "Fúwùyuán, qǐng gěi wǒ yì shuāng kuàizi.", "Phục vụ ơi, cho tôi xin một đôi đũa.", "服务 (phục vụ) + 员 (nhân viên).", "Ẩm thực"],
    ["雪", "xuě", "Danh từ", "tuyết", "下雪了", "xiàxuě le", "tuyết rơi rồi", "Trùng kiểm tra.", "Thời gian & Thời tiết"],
    ["阴", "yīn", "Tính từ", "âm u, nhiều mây", "今天阴天，但是不冷。", "Jīntiān yīntiān, dànshì bù lěng.", "Hôm nay trời âm u nhưng không lạnh.", "Bộ Phụ (阝) + 月 (mặt trăng/bóng râm).", "Thời gian & Thời tiết"],
    ["晴", "qíng", "Tính từ", "nắng ráo, quang đãng", "雨停了，天晴了。", "Yǔ tíng le, tiān qíng le.", "Mưa tạnh rồi, trời nắng rồi.", "Bộ Nhật (日 mặt trời) + 青 (xanh trong).", "Thời gian & Thời tiết"],
    ["雪", "xuě", "Danh từ", "tuyết", "冬天", "dōngtiān", "mùa đông", "Trùng kiểm tra.", "Thời gian & Thời tiết"],
    ["慢", "màn", "Tính từ", "chậm", "慢走", "màn zǒu", "đi thong thả", "Trùng kiểm tra.", "Giao thông & Du lịch"],
    ["快", "kuài", "Tính từ", "nhanh", "很快", "hěn kuài", "rất nhanh", "Trùng kiểm tra.", "Giao thông & Du lịch"],
    ["远", "yuǎn", "Tính từ", "xa", "很远", "hěn yuǎn", "rất xa", "Trùng kiểm tra.", "Giao thông & Du lịch"],
    ["近", "jìn", "Tính từ", "gần", "很近", "hěn jìn", "rất gần", "Trùng kiểm tra.", "Giao thông & Du lịch"],
    ["欢迎", "huānyíng", "Động từ", "hoan nghênh", "欢迎光临", "huānyíng guānglín", "hoan nghênh quý khách", "Trùng kiểm tra.", "Giao tiếp"],
    ["件", "jiàn", "Lượng từ", "chiếc (áo), việc", "我买了一件白色衬衫。", "Wǒ mǎi le yí jiàn báisè chènshān.", "Tôi đã mua một chiếc áo sơ mi trắng.", "Bộ Nhân đứng (亻) + 牛 (con vật/đơn vị tách riêng).", "Đời sống"],
    ["张", "zhāng", "Lượng từ", "tờ, tấm, cái (bàn/giường)", "桌子上有一张纸。", "Zhuōzi shàng yǒu yì zhāng zhǐ.", "Trên bàn có một tờ giấy.", "Bộ Cung (弓) + 长: căng mở rộng bề mặt.", "Đời sống"],
    ["次", "cì", "Lượng từ", "lần", "这是我第一次吃北京烤鸭。", "Zhè shì wǒ dì yī cì chī Běijīng kǎoyā.", "Đây là lần đầu tiên tôi ăn vịt quay Bắc Kinh.", "Bộ Băng (冫) + 欠: thứ tự lần lượt.", "Thời gian & Thời tiết"],
    ["千", "qiān", "Số từ", "nghìn", "这台电脑五千块钱。", "Zhè tái diànnǎo wǔqiān kuài qián.", "Chiếc máy tính này năm nghìn đồng.", "十 (mười) thêm nét phẩy trên thành nghìn.", "Thời gian & Thời tiết"],
    ["万", "wàn", "Số từ", "vạn (mười nghìn)", "北京有两千多万人。", "Běijīng yǒu liǎngqiān duō wàn rén.", "Bắc Kinh có hơn hai mươi triệu dân.", "Đơn vị đếm 10.000 trong tiếng Trung.", "Thời gian & Thời tiết"],
    ["小时", "xiǎoshí", "Danh từ", "tiếng đồng hồ", "我每天学习两个小时汉语。", "Wǒ měitiān xuéxí liǎng ge xiǎoshí Hànyǔ.", "Mỗi ngày tôi học tiếng Trung hai tiếng đồng hồ.", "小 (nhỏ) + 时 (giờ).", "Thời gian & Thời tiết"],
    ["时间", "shíjiān", "Danh từ", "thời gian", "周末你有时间一起喝茶吗？", "Zhōumò nǐ yǒu shíjiān yìqǐ hē chá ma?", "Cuối tuần bạn có thời gian uống trà cùng không?", "时 (giờ) + 间 (khoảng).", "Thời gian & Thời tiết"],
    ["手机", "shǒujī", "Danh từ", "điện thoại", "新手机", "xīn shǒujī", "điện thoại mới", "Trùng kiểm tra.", "Đời sống"],
    ["帮助", "bāngzhù", "Động từ", "giúp đỡ", "互相帮助", "hùxiāng bāngzhù", "giúp đỡ lẫn nhau", "Trùng kiểm tra.", "Đời sống"]
  ],
  3: [
    ["计划", "jìhuà", "Danh từ / Động từ", "kế hoạch; lên kế hoạch", "我计划明年去上海工作。", "Wǒ jìhuà míngniān qù Shànghǎi gōngzuò.", "Tôi dự định sang năm đi Thượng Hải làm việc.", "计 có bộ Ngôn (讠 tính toán) + 划 (vạch ra).", "Công việc"],
    ["安排", "ānpái", "Động từ / Danh từ", "sắp xếp, bố trí", "老师给我们安排了新的学习任务。", "Lǎoshī gěi wǒmen ānpái le xīn de xuéxí rènwu.", "Thầy giáo đã sắp xếp nhiệm vụ học mới cho chúng tôi.", "安 (ổn định) + 排 (扌 đẩy xếp hàng).", "Công việc"],
    ["讨论", "tǎolùn", "Động từ", "thảo luận", "大家正在讨论这个项目的新方案。", "Dàjiā zhèngzài tǎolùn zhège xiàngmù de xīn fāng'àn.", "Mọi người đang thảo luận phương án mới của dự án này.", "Cả 讨 và 论 đều có bộ Ngôn (讠): cùng dùng lời bàn bạc.", "Công việc"],
    ["沟通", "gōutōng", "Động từ", "giao tiếp, trao đổi", "工作中团队成员要多沟通。", "Gōngzuò zhōng tuánduì chéngyuán yào duō gōutōng.", "Trong công việc các thành viên nhóm cần giao tiếp nhiều.", "沟 (氵 đào kênh nối) + 通 (辶 thông suốt).", "Công việc"],
    ["合作", "hézuò", "Động từ", "hợp tác", "我们公司希望能和贵公司合作。", "Wǒmen gōngsī xīwàng néng hé guì gōngsī hézuò.", "Công ty chúng tôi hy vọng có thể hợp tác với quý công ty.", "合 (chung) + 作 (làm).", "Công việc"],
    ["能力", "nénglì", "Danh từ", "năng lực, khả năng", "他解决实际问题的能力很强。", "Tā jiějué shíjì wèntí de nénglì hěn qiáng.", "Năng lực giải quyết vấn đề thực tế của anh ấy rất mạnh.", "能 (có thể) + 力 (sức lực).", "Công việc"],
    ["水平", "shuǐpíng", "Danh từ", "trình độ, mức độ", "经过半年的练习，她的中文水平提高了很多。", "Jīngguò bàn nián de liànxí, tā de Zhōngwén shuǐpíng tígāo le hěn duō.", "Qua nửa năm luyện tập, trình độ tiếng Trung của cô ấy nâng cao rất nhiều.", "水 (nước) + 平 (bằng phẳng): mặt nước phẳng làm thước đo.", "Học tập"],
    ["成绩", "chéngjì", "Danh từ", "thành tích, điểm số", "这次期末考试他取得了很好的成绩。", "Zhè cì qīmò kǎoshì tā qǔdé le hěn hǎo de chéngjì.", "Kỳ thi cuối kỳ lần này anh ấy đạt thành tích rất tốt.", "成 (thành công) + 绩 (纟 kết dệt thành quả).", "Học tập"],
    ["进步", "jìnbù", "Động từ / Danh từ", "tiến bộ", "只要天天开口说，口语就会慢慢进步。", "Zhǐyào tiāntiān kāikǒu shuō, kǒuyǔ jiù huì mànman jìnbù.", "Chỉ cần ngày nào cũng mở miệng nói, khẩu ngữ sẽ tiến bộ dần.", "进 (tiến lên 辶) + 步 (bước chân).", "Học tập"],
    ["预习", "yùxí", "Động từ", "chuẩn bị bài trước", "上课以前最好先预习一下生词。", "Shàngkè yǐqián zuìhǎo xiān yùxí yíxià shēngcí.", "Trước giờ học tốt nhất nên xem trước từ mới.", "预 (trước) + 习 (ôn tập).", "Học tập"],
    ["练习", "liànxí", "Động từ / Danh từ", "luyện tập, bài tập", "每天做二十分钟听力练习很有用。", "Měitiān zuò èrshí fēnzhōng tīnglì liànxí hěn yǒuyòng.", "Mỗi ngày luyện nghe 20 phút rất có ích.", "练 (纟 rèn giũa) + 习 (chim non tập bay).", "Học tập"],
    ["字典", "zìdiǎn", "Danh từ", "từ điển chữ Hán", "遇到不认识的汉字可以查字典。", "Yùdào bú rènshi de Hànzì kěyǐ chá zìdiǎn.", "Gặp chữ Hán không biết có thể tra từ điển.", "字 (chữ) + 典 (sách quy chuẩn).", "Học tập"],
    ["笔记本", "bǐjìběn", "Danh từ", "sổ ghi chép / laptop", "我习惯用笔记本电脑记笔记。", "Wǒ xíguàn yòng bǐjìběn diànnǎo jì bǐjì.", "Tôi quen dùng laptop để ghi chép.", "笔 (bút) + 记 (ghi) + 本 (quyển).", "Học tập"],
    ["信用卡", "xìnyòngkǎ", "Danh từ", "thẻ tín dụng", "现在很多年轻人更习惯用手机付钱，很少用信用卡。", "Xiànzài hěn duō niánqīngrén gèng xíguàn yòng shǒujī fùqián, hěn shǎo yòng xìnyòngkǎ.", "Nay nhiều người trẻ quen trả tiền qua điện thoại, ít dùng thẻ tín dụng.", "信 (tín) + 用 (dùng) + 卡 (thẻ).", "Đời sống"],
    ["银行", "yínháng", "Danh từ", "ngân hàng", "请问附近的银行几点关门？", "Qǐngwèn fùjìn de yínháng jǐ diǎn guānmén?", "Xin hỏi ngân hàng gần đây mấy giờ đóng cửa?", "银 có bộ Kim (钅 kim loại/bạc) + 行 (hiệu buôn).", "Đời sống"],
    ["价格", "jiàgé", "Danh từ", "giá cả", "这家网店的商品价格合理，质量也不错。", "Zhè jiā wǎngdiàn de shāngpǐn jiàgé hélǐ, zhìliàng yě búcuò.", "Giá cả hàng hóa của shop online này hợp lý, chất lượng cũng tốt.", "价 có bộ Nhân (亻) + 格 (tiêu chuẩn).", "Đời sống"],
    ["打折", "dǎzhé", "Động từ", "giảm giá", "周末商场里很多衣服都打七折。", "Zhōumò shāngchǎng lǐ hěn duō yīfu dōu dǎ qī zhé.", "Cuối tuần nhiều quần áo trong trung tâm thương mại giảm 30%.", "打 (tính) + 折 (bẻ gập bớt phần trăm).", "Đời sống"],
    ["质量", "zhìliàng", "Danh từ", "chất lượng", "买东西的时候，我更看重质量。", "Mǎi dōngxi de shíhou, wǒ gèng kànzhòng zhìliàng.", "Khi mua đồ, tôi coi trọng chất lượng hơn.", "质 (bản chất) + 量 (đo lường).", "Đời sống"],
    ["品牌", "pǐnpái", "Danh từ", "thương hiệu", "这个国产电子品牌在东南亚很受欢迎。", "Zhège guóchǎn diànzǐ pǐnpái zài Dōngnányà hěn shòu huānyíng.", "Thương hiệu điện tử nội địa này rất được ưa chuộng ở Đông Nam Á.", "品 (sản phẩm) + 牌 (tấm biển hiệu).", "Công việc"],
    ["快递", "kuàidì", "Danh từ", "chuyển phát nhanh", "我在网上买的书今天早上快递到了。", "Wǒ zài wǎngshàng mǎi de shū jīntiān zǎoshang kuàidì dào le.", "Sách tôi mua trên mạng sáng nay chuyển phát nhanh đã giao tới.", "快 (nhanh) + 递 (辶 truyền tay tới nơi).", "Đời sống"],
    ["网站", "wǎngzhàn", "Danh từ", "trang web", "这个学习网站免费提供很多练习题。", "Zhège xuéxí wǎngzhàn miǎnfèi tígōng hěn duō liànxítí.", "Trang web học tập này cung cấp miễn phí nhiều bài tập.", "网 (mạng lưới) + 站 (trạm dừng).", "Kỹ thuật"],
    ["密码", "mìmǎ", "Danh từ", "mật khẩu", "请保护好你的银行卡密码。", "Qǐng bǎohù hǎo nǐ de yínhángkǎ mìmǎ.", "Hãy bảo vệ thật kỹ mật khẩu thẻ ngân hàng của bạn.", "密 (bí mật 宀) + 码 (石 mã số).", "Kỹ thuật"],
    ["账号", "zhànghào", "Danh từ", "tài khoản", "请登录你的学习账号查看进度。", "Qǐng dēnglù nǐ de xuéxí zhànghào chákàn jìndù.", "Vui lòng đăng nhập tài khoản học tập để xem tiến độ.", "账 (bộ Bối 贝 sổ sách tiền) + 号 (số hiệu).", "Kỹ thuật"],
    ["屏幕", "píngmù", "Danh từ", "màn hình", "长时间看电脑屏幕对眼睛不好。", "Cháng shíjiān kàn diànnǎo píngmù duì yǎnjing bù hǎo.", "Nhìn màn hình máy tính thời gian dài không tốt cho mắt.", "屏 (bình phong che) + 幕 (巾 tấm màn).", "Kỹ thuật"],
    ["电池", "diànchí", "Danh từ", "pin, ắc quy", "这款新能源汽车的电池技术非常先进。", "Zhè kuǎn xīn néngyuán qìchē de diànchí jìshù fēicháng xiānjìn.", "Công nghệ pin của mẫu xe năng lượng mới này rất tiên tiến.", "电 (điện) + 池 (氵 hồ chứa năng lượng).", "Kỹ thuật"],
    ["充电", "chōngdiàn", "Động từ", "sạc pin", "我的手机快没电了，需要充一下电。", "Wǒ de shǒujī kuài méidiàn le, xūyào chōng yíxià diàn.", "Điện thoại tôi sắp hết pin rồi, cần sạc một chút.", "充 (nạp đầy) + 电 (điện).", "Kỹ thuật"],
    ["拍照", "pāizhào", "Động từ", "chụp ảnh", "这里的风景真美，快来帮我拍照！", "Zhèlǐ de fēngjǐng zhēn měi, kuài lái bāng wǒ pāizhào!", "Phong cảnh ở đây đẹp quá, mau lại chụp giúp tôi bức ảnh!", "拍 (扌 bấm máy) + 照 (ánh sáng chiếu).", "Đời sống"],
    ["视频", "shìpín", "Danh từ", "video", "我喜欢看介绍中国美食的短视频。", "Wǒ xǐhuan kàn jièshào Zhōngguó měishí de duǎn shìpín.", "Tôi thích xem video ngắn giới thiệu ẩm thực Trung Quốc.", "视 (nhìn) + 频 (tần suất hình ảnh).", "Kỹ thuật"],
    ["音乐", "yīnyuè", "Danh từ", "âm nhạc", "听轻音乐可以帮助我放松心情。", "Tīng qīng yīnyuè kěyǐ bāngzhù wǒ fàngsōng xīnqíng.", "Nghe nhạc nhẹ có thể giúp tôi thư giãn tâm trạng.", "音 (âm thanh) + 乐 (vui vẻ).", "Văn hóa"],
    ["节目", "jiémù", "Danh từ", "chương trình (TV / biểu diễn)", "今年春节晚会的节目很精彩。", "Jīnnián Chūnjié wǎnhuì de jiémù hěn jīngcǎi.", "Chương trình đêm giao thừa năm nay rất đặc sắc.", "节 (mục) + 目 (đầu mục).", "Văn hóa"],
    ["新闻", "xīnwén", "Danh từ", "tin tức, thời sự", "爸爸每天早上都要听国际新闻。", "Bàba měitiān zǎoshang dōu yào tīng guójì xīnwén.", "Mỗi sáng bố đều nghe tin tức quốc tế.", "新 (mới) + 闻 (bộ Nhĩ 耳: điều nghe thấy mới mẻ).", "Văn hóa"],
    ["故事", "gùshi", "Danh từ", "câu chuyện", "爷爷经常给我们讲历史故事。", "Yéye jīngcháng gěi wǒmen jiǎng lìshǐ gùshi.", "Ông nội thường kể cho chúng tôi nghe chuyện lịch sử.", "故 (chuyện cũ) + 事 (sự việc).", "Văn hóa"],
    ["节日", "jiérì", "Danh từ", "ngày lễ, lễ hội", "中秋节是中国和越南都很重要的传统节日。", "Zhōngqiūjié shì Zhōngguó hé Yuènán dōu hěn zhòngyào de chuántǒng jiérì.", "Tết Trung thu là lễ hội truyền thống rất quan trọng ở cả Trung Quốc và Việt Nam.", "节 (tiết lễ) + 日 (ngày).", "Văn hóa"],
    ["春节", "Chūnjié", "Danh từ", "Tết Nguyên Đán", "春节的时候家人都聚在一起吃年夜饭。", "Chūnjié de shíhou jiārén dōu jù zài yìqǐ chī niányèfàn.", "Vào dịp Tết Nguyên Đán cả nhà quây quần ăn cơm tất niên.", "春 (mùa xuân) + 节 (ngày lễ).", "Văn hóa"],
    ["风景", "fēngjǐng", "Danh từ", "phong cảnh", "桂林的山和河构成了美丽的风景。", "Guìlín de shān hé hé gòuchéng le měilì de fēngjǐng.", "Núi và sông ở Quế Lâm tạo nên phong cảnh tuyệt đẹp.", "风 (gió) + 景 (日 cảnh sáng).", "Đời sống"],
    ["城市", "chéngshì", "Danh từ", "thành phố", "胡志明市是一座充满活力的现代化城市。", "Húzhìmíng Shì shì yí zuò chōngmǎn huólì de xiàndàihuà chéngshì.", "TP. Hồ Chí Minh là một thành phố hiện đại tràn đầy sức sống.", "城 (土 tường thành) + 市 (chợ buôn bán).", "Đời sống"],
    ["空气", "kōngqì", "Danh từ", "không khí", "早上去公园散步，空气非常新鲜。", "Zǎoshang qù gōngyuán sànbù, kōngqì fēicháng xīnxiān.", "Buổi sáng ra công viên đi dạo, không khí rất trong lành.", "空 (trống rỗng) + 气 (luồng khí).", "Môi trường"],
    ["污染", "wūrǎn", "Động từ / Danh từ", "ô nhiễm", "少开私家车有助于减少空气污染。", "Shǎo kāi sījiāchē yǒuzhùyú jiǎnshǎo kōngqì wūrǎn.", "Hạn chế đi xe cá nhân giúp giảm ô nhiễm không khí.", "Cả 污 và 染 đều có bộ Thủy (氵): nước bị vấy bẩn.", "Môi trường"],
    ["垃圾", "lājī", "Danh từ", "rác thải", "请大家把垃圾分类后再扔掉。", "Qǐng dàjiā bǎ lājī fēnlèi hòu zài rēngdiào.", "Mọi người hãy phân loại rác trước khi vứt bỏ.", "Cả 垃 và 圾 đều có bộ Thổ (土) chỉ đất bụi rác rưởi.", "Môi trường"],
    ["节约", "jiéyuē", "Động từ", "tiết kiệm", "离开教室时请关灯，节约用电。", "Líkāi jiàoshì shí qǐng guān dēng, jiéyuē yòngdiàn.", "Khi rời phòng học xin hãy tắt đèn, tiết kiệm điện.", "节 (tiết chế) + 约 (纟 thắt gọn lại).", "Môi trường"],
    ["能源", "néngyuán", "Danh từ", "năng lượng", "太阳能和风能都是绿色清洁能源。", "Tàiyángnéng hé fēngnéng dōu shì lǜsè qīngjié néngyuán.", "Năng lượng mặt trời và năng lượng gió đều là năng lượng sạch xanh.", "能 (khả năng) + 源 (氵 nguồn gốc).", "Môi trường"],
    ["健康", "jiànkāng", "Tính từ / Danh từ", "khỏe mạnh, sức khỏe", "饮食平衡和充足睡眠对健康非常重要。", "Yǐnshí pínghéng hé chōngzú shuìmián duì jiànkāng fēicháng zhòngyào.", "Ăn uống cân bằng và ngủ đủ giấc rất quan trọng cho sức khỏe.", "健 (亻 người khỏe mạnh) + 康 (bình an).", "Đời sống"],
    ["锻炼", "duànliàn", "Động từ", "rèn luyện (thể chất)", "爷爷每天早上坚持锻炼身体。", "Yéye měitiān zǎoshang jiānchí duànliàn shēntǐ.", "Ông nội mỗi sáng đều kiên trì rèn luyện thân thể.", "锻 (钅 rèn sắt) + 炼 (火 luyện lửa): rèn luyện bền bỉ.", "Đời sống"],
    ["感冒", "gǎnmào", "Động từ / Danh từ", "cảm lạnh, bị cảm", "天气变化太快，我有点儿感冒了。", "Tiānqì biànhuà tài kuài, wǒ yǒudiǎnr gǎnmào le.", "Thời tiết thay đổi nhanh quá, tôi hơi bị cảm rồi.", "感 (tâm 心 cảm nhiễm) + 冒 (trùm lên).", "Đời sống"],
    ["检查", "jiǎnchá", "Động từ", "kiểm tra", "交作业之前记得再检查一遍。", "Jiāo zuòyè zhīqián jìde zài jiǎnchá yíbiàn.", "Trước khi nộp bài nhớ kiểm tra lại một lượt.", "检 (木 kiểm kê) + 查 (木 tra xét).", "Học tập"],
    ["照顾", "zhàogù", "Động từ", "chăm sóc", "姐姐在医院细心地照顾生病的奶奶。", "Jiějie zài yīyuàn xìxīn de zhàogù shēngbìng de nǎinai.", "Chị gái tận tình chăm sóc bà nội ốm ở bệnh viện.", "照 (soi xét) + 顾 (页 ngoái nhìn quan tâm).", "Đời sống"],
    ["理解", "lǐjiě", "Động từ", "thấu hiểu, hiểu", "多站在对方的角度思考，就能互相理解。", "Duō zhàn zài duìfāng de jiǎodù sīkǎo, jiù néng hùxiāng lǐjiě.", "Đặt mình vào góc nhìn đối phương sẽ dễ thấu hiểu nhau.", "理 (王 vân ngọc mạch lạc) + 解 (tách tháo gỡ).", "Đời sống"],
    ["尊重", "zūnzhòng", "Động từ", "tôn trọng", "我们要尊重不同国家的文化传统。", "Wǒmen yào zūnzhòng bùtóng guójiā de wénhuà chuántǒng.", "Chúng ta cần tôn trọng truyền thống văn hóa của các nước khác nhau.", "尊 (dâng rượu kính trọng) + 重 (trọng vọng).", "Văn hóa"],
    ["信任", "xìnrèn", "Động từ / Danh từ", "tin cậy, tín nhiệm", "诚实守信才能赢得朋友的信任。", "Chéngshí shǒuxìn cáinéng yíngdé péngyou de xìnrèn.", "Thành thật giữ chữ tín mới giành được sự tin cậy của bạn bè.", "信 (người nói giữ lời) + 任 (giao phó).", "Công việc"],
    ["鼓励", "gǔlì", "Động từ", "khích lệ, động viên", "老师的鼓励让我更有信心学下去。", "Lǎoshī de gǔlì ràng wǒ gèng yǒu xìnxīn xué xiàqù.", "Sự động viên của thầy khiến tôi tự tin học tiếp hơn.", "鼓 (đánh trống cổ vũ) + 励 (力 dồn sức).", "Học tập"],
    ["支持", "zhīchí", "Động từ", "ủng hộ, hỗ trợ", "谢谢家人一直支持我的决定。", "Xièxie jiārén yìzhí zhīchí wǒ de juédìng.", "Cảm ơn gia đình luôn ủng hộ quyết định của tôi.", "支 (chống đỡ) + 持 (扌 nâng giữ).", "Công việc"],
    ["道歉", "dàoqiàn", "Động từ", "xin lỗi", "弄坏了别人的东西应该主动道歉。", "Nònghuài le biérén de dōngxi yīnggāi zhǔdòng dàoqiàn.", "Làm hỏng đồ của người khác nên chủ động xin lỗi.", "道 (lời lẽ) + 歉 (欠 thiếu sót cần tạ lỗi).", "Đời sống"],
    ["感谢", "gǎnxiè", "Động từ", "cảm tạ, biết ơn", "非常感谢大家今天来参加活动！", "Fēicháng gǎnxiè dàjiā jīntiān lái cānjiā huódòng!", "Rất cảm ơn mọi người hôm nay đến tham gia hoạt động!", "感 (心 cảm động) + 谢 (讠 lời tạ ơn).", "Đời sống"],
    ["祝贺", "zhùhè", "Động từ", "chúc mừng", "祝贺你顺利通过了HSK三级考试！", "Zhùhè nǐ shùnlì tōngguò le HSK sānjí kǎoshì!", "Chúc mừng bạn đã vượt qua kỳ thi HSK 3 thuận lợi!", "祝 (礻 cầu chúc) + 贺 (加 + 贝 mang quà mừng).", "Đời sống"],
    ["紧张", "jǐnzhāng", "Tính từ", "căng thẳng, hồi hộp", "第一次参加面试，我心里有点儿紧张。", "Dì yī cì cānjiā miànshì, wǒ xīnlǐ yǒudiǎnr jǐnzhāng.", "Lần đầu đi phỏng vấn, trong lòng tôi hơi hồi hộp.", "紧 (糸 siết chặt) + 张 (弓 kéo căng dây cung).", "Công việc"],
    ["放松", "fàngsōng", "Động từ", "thư giãn, thả lỏng", "深呼吸几次，让身体慢慢放松下来。", "Shēnhūxī jǐ cì, ràng shēntǐ mànman fàngsōng xiàlái.", "Hít thở sâu vài lần để cơ thể từ từ thả lỏng.", "放 (thả ra) + 松 (lỏng lẻo).", "Đời sống"],
    ["舒服", "shūfu", "Tính từ", "thoải mái, dễ chịu", "秋天风凉凉的，让人觉得很舒服。", "Qiūtiān fēng liángliáng de, ràng rén juéde hěn shūfu.", "Gió thu mát mẻ khiến người ta thấy rất dễ chịu.", "舒 (thư thái) + 服 (tuân hợp).", "Đời sống"],
    ["顺利", "shùnlì", "Tính từ", "thuận lợi, suôn sẻ", "祝你们这次合作一切顺利！", "Zhù nǐmen zhè cì hézuò yíqiè shùnlì!", "Chúc sự hợp tác lần này của các bạn mọi việc suôn sẻ!", "顺 (川 dòng nước chảy xuôi) + 利 (lợi).", "Công việc"],
    ["成功", "chénggōng", "Động từ / Danh từ", "thành công", "经过多次实验，这个软件终于开发成功了。", "Jīngguò duō cì shíyàn, zhège ruǎnjiàn zhōngyú kāifā chénggōng le.", "Qua nhiều lần thử nghiệm, phần mềm này cuối cùng đã phát triển thành công.", "成 (hoàn thành) + 功 (工 + 力 công sức).", "Công việc"],
    ["失败", "shībài", "Động từ / Danh từ", "thất bại", "失败是成功之母，不要轻易放弃。", "Shībài shì chénggōng zhī mǔ, búyào qīngyì fàngqì.", "Thất bại là mẹ thành công, đừng dễ dàng bỏ cuộc.", "失 (đánh mất) + 败 (贝 + 攵 thua thiệt).", "Học tập"],
    ["坚持", "jiānchí", "Động từ", "kiên trì", "学语言最重要的是每天坚持。", "Xué yǔyán zuì zhòngyào de shì měitiān jiānchí.", "Học ngôn ngữ quan trọng nhất là kiên trì mỗi ngày.", "坚 (土 cứng rắn) + 持 (扌 giữ vững).", "Học tập"],
    ["放弃", "fàngqì", "Động từ", "từ bỏ", "遇到困难时千万不要放弃希望。", "Yùdào kùnnan shí qiānwàn búyào fàngqì xīwàng.", "Khi gặp khó khăn tuyệt đối đừng từ bỏ hy vọng.", "放 (buông) + 弃 (vứt bỏ).", "Học tập"],
    ["自信", "zìxìn", "Tính từ", "tự tin", "口语练多了，说话自然就更自信了。", "Kǒuyǔ liàn duō le, shuōhuà zìrán jiù gèng zìxìn le.", "Luyện nói nhiều rồi, khi nói tự nhiên sẽ tự tin hơn.", "自 (bản thân) + 信 (tin tưởng).", "Học tập"],
    ["耐心", "nàixīn", "Tính từ / Danh từ", "kiên nhẫn", "这位老师对学生非常有耐心。", "Zhè wèi lǎoshī duì xuésheng fēicháng yǒu nàixīn.", "Thầy giáo này vô cùng kiên nhẫn với học sinh.", "耐 (chịu đựng) + 心 (tấm lòng).", "Học tập"],
    ["礼貌", "lǐmào", "Danh từ / Tính từ", "lễ phép, lịch sự", "对长辈说话要有礼貌。", "Duì zhǎngbèi shuōhuà yào yǒu lǐmào.", "Nói chuyện với bậc trưởng bối phải lễ phép.", "礼 (lễ nghi) + 貌 (diện mạo cử chỉ).", "Văn hóa"],
    ["方便面", "fāngbiànmiàn", "Danh từ", "mì ăn liền", "加班太晚时，我偶尔吃一碗方便面。", "Jiābān tài wǎn shí, wǒ ǒu'ěr chī yì wǎn fāngbiànmiàn.", "Khi tăng ca quá muộn, thỉnh thoảng tôi ăn một bát mì gói.", "方便 (tiện lợi) + 面 (mì).", "Đời sống"],
    ["垃圾桶", "lājītǒng", "Danh từ", "thùng rác", "请把用完的纸巾扔进垃圾桶。", "Qǐng bǎ yòngwán de zhǐjīn rēngjìn lājītǒng.", "Hãy vứt khăn giấy đã dùng vào thùng rác.", "垃圾 (rác) + 桶 (木 thùng gỗ).", "Môi trường"],
    ["自行车", "zìxíngchē", "Danh từ", "xe đạp", "骑自行车上班既省钱又环保。", "Qí zìxíngchē shàngbān jì shěngqián yòu huánbǎo.", "Đạp xe đi làm vừa tiết kiệm tiền vừa bảo vệ môi trường.", "自 (tự) + 行 (đi) + 车 (xe).", "Môi trường"],
    ["图书馆", "túshūguǎn", "Danh từ", "thư viện", "图书馆", "túshūguǎn", "thư viện", "Trùng kiểm tra.", "Học tập"],
    ["电子邮件", "diànzǐ yóujiàn", "Danh từ", "email (thư điện tử)", "我已经把报告通过电子邮件发给你了。", "Wǒ yǐjīng bǎ bàogào tōngguò diànzǐ yóujiàn fā gěi nǐ le.", "Tôi đã gửi báo cáo cho bạn qua email rồi.", "电子 (điện tử) + 邮件 (thư tín bưu kiện).", "Công việc"],
    ["数据", "shùjù", "Danh từ", "dữ liệu", "整理数据", "zhěnglǐ shùjù", "sắp xếp dữ liệu", "Trùng kiểm tra.", "Kỹ thuật"],
    ["加班", "jiābān", "Động từ", "tăng ca, làm thêm giờ", "这个星期项目很紧，大家可能要加两天班。", "Zhège xīngqī xiàngmù hěn jǐn, dàjiā kěnéng yào jiā liǎng tiān bān.", "Tuần này dự án rất gấp, mọi người có thể phải tăng ca hai hôm.", "加 (thêm) + 班 (ca làm việc).", "Công việc"],
    ["会议", "huìyì", "Danh từ", "cuộc họp, hội nghị", "今天上午十点在三楼开会。", "Jīntiān shàngwǔ shí diǎn zài sānlóu kāihuì.", "10 giờ sáng nay họp ở tầng ba.", "会 (tụ họp) + 议 (讠 bàn bạc).", "Công việc"],
    ["资料", "zīliào", "Danh từ", "tài liệu, tư liệu", "我已经把复习资料发到群里了。", "Wǒ yǐjīng bǎ fùxí zīliào fā dào qún lǐ le.", "Tôi đã gửi tài liệu ôn tập vào trong nhóm rồi.", "资 (tư bản/tư liệu) + 料 (vật liệu).", "Học tập"],
    ["复习", "fùxí", "Động từ", "ôn tập", "复习资料", "fùxí zīliào", "tài liệu ôn tập", "Trùng kiểm tra.", "Học tập"],
    ["办法", "bànfǎ", "Danh từ", "biện pháp, cách giải quyết", "别急，我们再想想别的办法。", "Bié jí, wǒmen zài xiǎngxiang biéde bànfǎ.", "Đừng vội, chúng ta nghĩ thêm cách khác xem.", "办 (xử lý) + 法 (phương pháp).", "Công việc"],
    ["主要", "zhǔyào", "Tính từ", "chủ yếu, chính", "这篇文章主要讲了环保的重要性。", "Zhè piān wénzhāng zhǔyào jiǎng le huánbǎo de zhòngyàoxìng.", "Bài viết này chủ yếu nói về tầm quan trọng của bảo vệ môi trường.", "主 (chính/chủ) + 要 (trọng yếu).", "Học tập"],
    ["安全", "ānquán", "Tính từ / Danh từ", "an toàn", "晚上骑车出门一定要注意安全。", "Wǎnshang qíchē chūmén yídìng yào zhùyì ānquán.", "Buổi tối đạp xe ra ngoài nhất định phải chú ý an toàn.", "安 (bình yên) + 全 (trọn vẹn).", "Đời sống"],
    ["要求", "yāoqiú", "Động từ / Danh từ", "yêu cầu", "这家公司对英语和汉语水平都有要求。", "Zhè jiā gōngsī duì Yīngyǔ hé Hànyǔ shuǐpíng dōu yǒu yāoqiú.", "Công ty này đều có yêu cầu về trình độ tiếng Anh và tiếng Trung.", "要 (cần) + 求 (tìm kiếm).", "Công việc"],
    ["注意", "zhùyì", "Động từ", "chú ý", "天气冷了，注意多穿点儿衣服。", "Tiānqì lěng le, zhùyì duō chuān diǎnr yīfu.", "Trời lạnh rồi, chú ý mặc thêm áo ấm nhé.", "注 (氵 tập trung) + 意 (tâm ý).", "Đời sống"],
    ["关心", "guānxīn", "Động từ", "quan tâm", "谢谢关心", "xièxie guānxīn", "cảm ơn đã quan tâm", "Trùng kiểm tra.", "Đời sống"],
    ["影响", "yǐngxiǎng", "Động từ / Danh từ", "ảnh hưởng", "手机玩太晚会影响第二天的精神。", "Shǒujī wán tài wǎn huì yǐngxiǎng dì èr tiān de jīngshen.", "Chơi điện thoại quá khuya sẽ ảnh hưởng tinh thần ngày hôm sau.", "影 (bóng) + 响 (âm vang).", "Đời sống"],
    ["变化", "biànhuà", "Danh từ / Động từ", "thay đổi, biến hóa", "这几年我的家乡变化真大。", "Zhè jǐ nián wǒ de jiāxiāng biànhuà zhēn dà.", "Mấy năm nay quê hương tôi thay đổi thật lớn.", "变 (biến đổi) + 化 (chuyển hóa).", "Đời sống"],
    ["环境", "huánjìng", "Danh từ", "môi trường", "保护环境", "bǎohù huánjìng", "bảo vệ môi trường", "Trùng kiểm tra.", "Môi trường"],
    ["比较", "bǐjiào", "Phó từ", "tương đối", "比较合适", "bǐjiào héshì", "tương đối phù hợp", "Trùng kiểm tra.", "Học tập"],
    ["合适", "héshì", "Tính từ", "phù hợp, vừa vặn", "这双鞋大小正合适，很舒服。", "Zhè shuāng xié dàxiǎo zhèng héshì, hěn shūfu.", "Đôi giày này cỡ vừa khít luôn, rất êm.", "合 (khớp) + 适 (vừa ý).", "Đời sống"],
    ["需要", "xūyào", "Động từ / Danh từ", "cần, nhu cầu", "学习一门外语需要长期的耐心。", "Xuéxí yì mén wàiyǔ xūyào chángqī de nàixīn.", "Học một ngoại ngữ cần sự kiên nhẫn lâu dài.", "需 (cần) + 要 (muốn).", "Học tập"],
    ["发现", "fāxiàn", "Động từ", "phát hiện", "我发现每天朗读对发音很有帮助。", "Wǒ fāxiàn měitiān lǎngdú duì fāyīn hěn yǒu bāngzhù.", "Tôi phát hiện đọc to mỗi ngày rất có ích cho phát âm.", "发 (bật ra) + 现 (hiện ra trước mắt).", "Học tập"]
  ],
  4: [
    ["招聘", "zhāopìn", "Động từ", "tuyển dụng", "我们部门正在招聘有经验的软件工程师。", "Wǒmen bùmén zhèngzài zhāopìn yǒu jīngyàn de ruǎnjiàn gōngchéngshī.", "Bộ phận chúng tôi đang tuyển kỹ sư phần mềm có kinh nghiệm.", "招 (扌 vẫy gọi) + 聘 (耳 hỏi mời người tài).", "Công việc"],
    ["面试", "miànshì", "Động từ / Danh từ", "phỏng vấn", "明天上午十点我有一场线上技术面试。", "Míngtiān shàngwǔ shí diǎn wǒ yǒu yì chǎng xiànshàng jìshù miànshì.", "10 giờ sáng mai tôi có một buổi phỏng vấn kỹ thuật trực tuyến.", "面 (đối mặt) + 试 (kiểm tra).", "Công việc"],
    ["简历", "jiǎnlì", "Danh từ", "CV, sơ yếu lý lịch", "投简历之前一定要仔细检查有没有错别字。", "Tóu jiǎnlì zhīqián yídìng yào zǐxì jiǎnchá yǒu méiyǒu cuòbiézì.", "Trước khi nộp CV nhất định phải kiểm tra kỹ xem có lỗi chính tả không.", "简 (tóm tắt gọn) + 历 (lịch sử quá trình).", "Công việc"],
    ["薪水", "xīnshuǐ", "Danh từ", "tiền lương", "除了薪水以外，年轻人也很看重成长空间。", "Chúle xīnshuǐ yǐwài, niánqīngrén yě hěn kànzhòng chéngzhǎng kōngjiān.", "Ngoài lương ra, người trẻ cũng rất coi trọng không gian phát triển.", "薪 (艹 củi/bổng lộc xưa) + 水 (tiền bạc lưu thông).", "Công việc"],
    ["晋升", "jìnshēng", "Động từ", "thăng chức, thăng tiến", "工作表现出色的人更容易获得晋升机会。", "Gōngzuò biǎoxiàn chūsè de rén gèng róngyì huòdé jìnshēng jīhuì.", "Người thể hiện xuất sắc trong công việc dễ có cơ hội thăng tiến hơn.", "晋 (tiến lên) + 升 (nâng bậc).", "Công việc"],
    ["团队", "tuánduì", "Danh từ", "đội ngũ, nhóm", "一个优秀的团队离不开成员之间的信任。", "Yí ge yōuxiù de tuánduì líbukāi chéngyuán zhījiān de xìnrèn.", "Một đội ngũ xuất sắc không thể thiếu sự tin tưởng giữa các thành viên.", "团 (tụ hợp trong vòng tròn 囗) + 队 (đoàn đội).", "Công việc"],
    ["项目", "xiàngmù", "Danh từ", "dự án", "这个项目下个月就要正式上线了。", "Zhège xiàngmù xià ge yuè jiù yào zhèngshì shàngxiàn le.", "Dự án này tháng sau sẽ chính thức ra mắt.", "项 (hạng mục) + 目 (đầu mục).", "Công việc"],
    ["目标", "mùbiāo", "Danh từ", "mục tiêu", "把大目标拆成每天的小任务更容易坚持。", "Bǎ dà mùbiāo chāi chéng měitiān de xiǎo rènwu gèng róngyì jiānchí.", "Chia nhỏ mục tiêu lớn thành nhiệm vụ hằng ngày sẽ dễ kiên trì hơn.", "目 (mắt ngắm) + 标 (cột mốc).", "Công việc"],
    ["任务", "rènwu", "Danh từ", "nhiệm vụ", "我们已经按时完成了本季度的全部任务。", "Wǒmen yǐjīng ànshí wánchéng le běn jìdù de quánbù rènwu.", "Chúng tôi đã hoàn thành đúng hạn toàn bộ nhiệm vụ quý này.", "任 (giao phó) + 务 (công việc).", "Công việc"],
    ["进度", "jìndù", "Danh từ", "tiến độ", "每周例会大家都会汇报各自的工作进度。", "Měizhōu lìhuì dàjiā dōu huì huìbào gèzì de gōngzuò jìndù.", "Họp định kỳ hằng tuần mọi người đều báo cáo tiến độ công việc.", "进 (tiến) + 度 (mức độ).", "Công việc"],
    ["报告", "bàogào", "Danh từ / Động từ", "báo cáo", "请用简洁的图表来展示这份调研报告。", "Qǐng yòng jiǎnjié de túbiǎo lái zhǎnshì zhè fèn diàoyán bàogào.", "Hãy dùng biểu đồ súc tích để trình bày báo cáo khảo sát này.", "报 (báo tin) + 告 (kể rõ).", "Công việc"],
    ["总结", "zǒngjié", "Động từ / Danh từ", "tổng kết", "每次考试后我都总结错题原因。", "Měi cì kǎoshì hòu wǒ dōu zǒngjié cuòtí yuányīn.", "Sau mỗi kỳ thi tôi đều tổng kết nguyên nhân làm sai.", "总 (tổng hợp) + 结 (kết lại).", "Công việc"],
    ["客户", "kèhù", "Danh từ", "khách hàng", "及时回复消息能提高客户的满意度。", "Jíshí huífù xiāoxi néng tígāo kèhù de mǎnyìdù.", "Phản hồi tin nhắn kịp thời giúp nâng cao sự hài lòng của khách hàng.", "客 (khách) + 户 (hộ gia đình/đối tác).", "Công việc"],
    ["市场", "shìchǎng", "Danh từ", "thị trường", "新产品推出前必须先做充分的市场调研。", "Xīn chǎnpǐn tuīchū qián bìxū xiān zuò chōngfèn de shìchǎng diàoyán.", "Trước khi tung sản phẩm mới phải khảo sát thị trường kỹ lưỡng.", "市 (chợ) + 场 (bãi giao dịch).", "Công việc"],
    ["销售", "xiāoshòu", "Động từ / Danh từ", "bán hàng, doanh số", "今年线上销售比去年增长了百分之三十。", "Jīnnián xiànshàng xiāoshòu bǐ qùnián zēngzhǎng le bǎifēnzhī sānshí.", "Năm nay doanh số trực tuyến tăng 30% so với năm ngoái.", "销 (tiêu thụ 钅) + 售 (bán ra).", "Công việc"],
    ["广告", "guǎnggào", "Danh từ", "quảng cáo", "创意十足的短视频广告更容易吸引年轻人。", "Chuàngyì shízú de duǎn shìpín guǎnggào gèng róngyì xīyǐn niánqīngrén.", "Quảng cáo video ngắn giàu sáng tạo dễ thu hút giới trẻ hơn.", "广 (rộng khắp) + 告 (thông báo).", "Công việc"],
    ["优势", "yōushì", "Danh từ", "ưu thế, lợi thế", "会多种语言在国际贸易中是很大的优势。", "Huì duō zhǒng yǔyán zài guójì màoyì zhōng shì hěn dà de yōushì.", "Biết nhiều ngôn ngữ là lợi thế rất lớn trong thương mại quốc tế.", "优 (ưu tú) + 势 (thế mạnh).", "Công việc"],
    ["缺点", "quēdiǎn", "Danh từ", "nhược điểm, khuyết điểm", "每个人都有优点和缺点，关键是不断改进。", "Měi ge rén dōu yǒu yōudiǎn hé quēdiǎn, guānjiàn shì búduàn gǎijìn.", "Ai cũng có ưu và nhược điểm, quan trọng là không ngừng cải thiện.", "缺 (thiếu sót) + 点 (điểm).", "Đời sống"],
    ["算法", "suànfǎ", "Danh từ", "thuật toán", "推荐算法会根据用户习惯展示相关内容。", "Tuījiàn suànfǎ huì gēnjù yònghù xíguàn zhǎnshì xiāngguān nèiróng.", "Thuật toán đề xuất sẽ hiển thị nội dung liên quan theo thói quen người dùng.", "算 (tính toán 竹) + 法 (phép tắc).", "Kỹ thuật"],
    ["系统", "xìtǒng", "Danh từ", "hệ thống", "这套自动化系统大大减少了人工错误。", "Zhè tào zìdònghuà xìtǒng dàdà jiǎnshǎo le réngōng cuòwù.", "Hệ thống tự động hóa này giảm đáng kể sai sót thủ công.", "系 (mối nối) + 统 (thống nhất thành một thể).", "Kỹ thuật"],
    ["平台", "píngtái", "Danh từ", "nền tảng (platform)", "如今很多老师在在线学习平台上分享课程。", "Rújīn hěn duō lǎoshī zài zàixiàn xuéxí píngtái shàng fēnxiǎng kèchéng.", "Ngày nay nhiều giáo viên chia sẻ khóa học trên các nền tảng học trực tuyến.", "平 (mặt phẳng) + 台 (đài cao).", "Kỹ thuật"],
    ["隐私", "yǐnsī", "Danh từ", "quyền riêng tư", "使用公共Wi-Fi时要注意保护个人隐私。", "Shǐyòng gōnggòng Wi-Fi shí yào zhùyì bǎohù gèrén yǐnsī.", "Khi dùng Wi-Fi công cộng phải chú ý bảo vệ quyền riêng tư cá nhân.", "隐 (ẩn kín) + 私 (riêng tư).", "Kỹ thuật"],
    ["科技", "kējì", "Danh từ", "khoa học công nghệ", "现代科技深刻地改变了我们的生活方式。", "Xiàndài kējì shēnkè de gǎibiàn le wǒmen de shēnghuó fāngshì.", "Khoa học công nghệ hiện đại đã thay đổi sâu sắc lối sống của chúng ta.", "科 (khoa học) + 技 (kỹ thuật).", "Kỹ thuật"],
    ["创新", "chuàngxīn", "Động từ / Danh từ", "đổi mới sáng tạo", "企业要想长远发展，就必须坚持技术创新。", "Qǐyè yào xiǎng chángyuǎn fāzhǎn, jiù bìxū jiānchí jìshù chuàngxīn.", "Doanh nghiệp muốn phát triển lâu dài thì phải kiên trì đổi mới công nghệ.", "创 (sáng tạo) + 新 (mới).", "Kỹ thuật"],
    ["专利", "zhuānlì", "Danh từ", "bằng sáng chế", "这家研发中心今年申请了二十多项技术专利。", "Zhè jiā yánfā zhōngxīn jīnnián shēnqǐng le èrshí duō xiàng jìshù zhuānlì.", "Trung tâm R&D này năm nay đã đăng ký hơn 20 bằng sáng chế công nghệ.", "专 (chuyên biệt) + 利 (quyền lợi).", "Kỹ thuật"],
    ["社会", "shèhuì", "Danh từ", "xã hội", "随着社会老龄化，养老服务越来越受到重视。", "Suízhe shèhuì lǎolínghuà, yǎnglǎo fúwù yuèláiyuè shòudào zhòngshì.", "Cùng với sự già hóa xã hội, dịch vụ dưỡng lão ngày càng được coi trọng.", "社 (cộng đồng) + 会 (tụ họp).", "Xã hội"],
    ["经济", "jīngjì", "Danh từ", "kinh tế", "数字经济正在成为推动增长的新引擎。", "Shùzì jīngjì zhèngzài chéngwéi tuīdòng zēngzhǎng de xīn yǐnqíng.", "Kinh tế số đang trở thành động lực mới thúc đẩy tăng trưởng.", "经 (quản lý) + 济 (giúp đời).", "Xã hội"],
    ["法律", "fǎlǜ", "Danh từ", "pháp luật", "每个公民都应该了解基本的法律知识。", "Měi ge gōngmín dōu yīnggāi liǎojiě jīběn de fǎlǜ zhīshi.", "Mỗi công dân đều nên hiểu kiến thức pháp luật cơ bản.", "法 (phép tắc 氵) + 律 (quy luật).", "Xã hội"],
    ["政策", "zhèngcè", "Danh từ", "chính sách", "政府出台了鼓励大学生创业的优惠政策。", "Zhèngfǔ chūtái le gǔlì dàxuéshēng chuàngyè de yōuhuì zhèngcè.", "Chính phủ ban hành chính sách ưu đãi khuyến khích sinh viên khởi nghiệp.", "政 (chính sự) + 策 (kế sách).", "Xã hội"],
    ["教育", "jiàoyù", "Danh từ / Động từ", "giáo dục", "高质量的教育能为国家培养更多人才。", "Gāo zhìliàng de jiàoyù néng wèi guójiā péiyǎng gèng duō réncái.", "Giáo dục chất lượng cao có thể bồi dưỡng nhiều nhân tài hơn cho đất nước.", "教 (dạy) + 育 (nuôi dưỡng).", "Xã hội"],
    ["交通", "jiāotōng", "Danh từ", "giao thông", "城市地铁建成以后，上下班交通顺畅多了。", "Chéngshì dìtiě jiànchéng yǐhòu, shàngxiàbān jiāotōng shùnchàng duō le.", "Sau khi tàu điện ngầm hoàn thành, giao thông đi làm thông suốt hơn hẳn.", "交 (giao nhau) + 通 (thông suốt).", "Xã hội"],
    ["医疗", "yīliáo", "Danh từ", "y tế", "远程医疗让偏远地区的居民也能看上专家。", "Yuǎnchéng yīliáo ràng piānyuǎn dìqū de jūmín yě néng kànshàng zhuānjiā.", "Y tế từ xa giúp cư dân vùng hẻo lánh cũng được bác sĩ chuyên khoa khám.", "医 (y học) + 疗 (疒 điều trị).", "Xã hội"],
    ["福利", "fúlì", "Danh từ", "phúc lợi", "这家公司的员工福利包括带薪休假和体检。", "Zhè jiā gōngsī de yuángōng fúlì bāokuò dàixīn xiūjià hé tǐjiǎn.", "Phúc lợi nhân viên công ty này gồm nghỉ phép có lương và khám sức khỏe.", "福 (phúc lành 礻) + 利 (lợi ích).", "Công việc"],
    ["平衡", "pínghéng", "Danh từ / Động từ", "cân bằng", "如何平衡工作与家庭生活是一门大学问。", "Rúhé pínghéng gōngzuò yǔ jiātíng shēnghuó shì yì mén dà xuéwen.", "Làm sao cân bằng giữa công việc và gia đình là một bài học lớn.", "平 (bằng) + 衡 (cái cân đo).", "Đời sống"],
    ["独立", "dúlì", "Động từ / Tính từ", "độc lập, tự lập", "大学毕业后，她学会了独立思考和解决问题。", "Dàxué bìyè hòu, tā xuéhuì le dúlì sīkǎo hé jiějué wèntí.", "Sau khi tốt nghiệp đại học, cô ấy học được cách tư duy độc lập.", "独 (một mình) + 立 (đứng vững).", "Đời sống"],
    ["成熟", "chéngshú", "Tính từ", "chín chắn, trưởng thành", "经历了那次挑战后，他变得比以前更成熟了。", "Jīnglì le nà cì tiǎozhàn hòu, tā biànde bǐ yǐqián gèng chéngshú le.", "Sau thử thách đó, anh ấy trở nên chín chắn hơn trước.", "成 (thành) + 熟 (chín kỹ).", "Đời sống"],
    ["积累", "jīlěi", "Động từ", "tích lũy", "外语学习需要长期坚持和日常积累。", "Wàiyǔ xuéxí xūyào chángqī jiānchí hé rìcháng jīlěi.", "Học ngoại ngữ cần kiên trì dài lâu và tích lũy hằng ngày.", "积 (lúa chất đống 禾) + 累 (chồng chất).", "Đời sống"],
    ["鼓励", "gǔlì", "Động từ", "khích lệ", "互相鼓励", "hùxiāng gǔlì", "khích lệ lẫn nhau", "Trùng kiểm tra.", "Đời sống"],
    ["耐心", "nàixīn", "Danh từ", "kiên nhẫn", "保持耐心", "bǎochí nàixīn", "giữ kiên nhẫn", "Trùng kiểm tra.", "Đời sống"],
    ["鼓励", "gǔlì", "Động từ", "động viên", "鼓励创新", "gǔlì chuàngxīn", "khuyến khích sáng tạo", "Trùng kiểm tra.", "Công việc"],
    ["分析", "fēnxī", "Động từ", "phân tích", "通过数据分析，我们找到了销量下降的原因。", "Tōngguò shùjù fēnxī, wǒmen zhǎodào le xiāoliàng xiàjiàng de yuányīn.", "Qua phân tích dữ liệu, chúng tôi tìm ra nguyên nhân doanh số giảm.", "分 (tách ra) + 析 (木 + 斤 bổ gỗ phân tách).", "Kỹ thuật"],
    ["维护", "wéihù", "Động từ", "bảo trì, duy trì", "技术人员每月定期维护服务器。", "Jìshù rényuán měiyuè dìngqī wéihù fúwùqì.", "Nhân viên kỹ thuật định kỳ hằng tháng bảo trì máy chủ.", "维 (纟 giữ dây) + 护 (扌 bảo vệ).", "Kỹ thuật"],
    ["效率", "xiàolǜ", "Danh từ", "hiệu suất", "提高效率", "tígāo xiàolǜ", "nâng cao hiệu suất", "Trùng kiểm tra.", "Công việc"],
    ["远程", "yuǎnchéng", "Tính từ", "từ xa", "远程办公为通勤节省了不少时间。", "Yuǎnchéng bàngōng wèi tōngqín jiéshěng le bù shǎo shíjiān.", "Làm việc từ xa tiết kiệm khá nhiều thời gian đi lại.", "远 (xa) + 程 (chặng đường).", "Công việc"],
    ["调查", "diàochá", "Động từ / Danh từ", "điều tra, khảo sát", "调查结果显示大部分受访者支持线上学习。", "Diàochá jiéguǒ xiǎnshì dàbùfen shòufǎngzhě zhīchí xiànshàng xuéxí.", "Kết quả khảo sát cho thấy phần lớn người được hỏi ủng hộ học trực tuyến.", "调 (讠 hỏi thăm) + 查 (kiểm tra).", "Xã hội"],
    ["尊重", "zūnzhòng", "Động từ", "tôn trọng", "尊重别人", "zūnzhòng biérén", "tôn trọng người khác", "Trùng kiểm tra.", "Xã hội"],
    ["污染", "wūrǎn", "Danh từ", "ô nhiễm", "减少污染", "jiǎnshǎo wūrǎn", "giảm ô nhiễm", "Trùng kiểm tra.", "Xã hội"],
    ["环保", "huánbǎo", "Tính từ / Danh từ", "bảo vệ môi trường", "使用环保袋", "shǐyòng huánbǎodài", "dùng túi bảo vệ môi trường", "环 (môi trường) + 保 (bảo vệ).", "Xã hội"],
    ["鼓励", "gǔlì", "Động từ", "khuyến khích", "政策鼓励", "zhèngcè gǔlì", "chính sách khuyến khích", "Trùng kiểm tra.", "Xã hội"],
    ["坚持", "jiānchí", "Động từ", "kiên trì", "坚持到底", "jiānchí dàodǐ", "kiên trì đến cùng", "Trùng kiểm tra.", "Đời sống"],
    ["责任感", "zérèngǎn", "Danh từ", "tinh thần trách nhiệm", "有责任感的员工总是让人放心。", "Yǒu zérèngǎn de yuángōng zǒngshì ràng rén fàngxīn.", "Nhân viên có tinh thần trách nhiệm luôn khiến người khác yên tâm.", "责任 (trách nhiệm) + 感 (cảm giác ý thức).", "Công việc"],
    ["主动", "zhǔdòng", "Tính từ / Phó từ", "chủ động", "遇到问题时要主动和同事沟通。", "Yùdào wèntí shí yào zhǔdòng hé tóngshì gōutōng.", "Khi gặp vấn đề cần chủ động trao đổi với đồng nghiệp.", "主 (làm chủ) + 动 (hành động).", "Công việc"],
    ["自信心", "zìxìnxīn", "Danh từ", "lòng tự tin", "多参加公开演讲可以增强自信心。", "Duō cānjiā gōngkāi yǎnjiǎng kěyǐ zēngqiáng zìxìnxīn.", "Tham gia thuyết trình công khai nhiều giúp tăng lòng tự tin.", "自 (bản thân) + 信 (tin) + 心 (tâm).", "Đời sống"]
  ],
  5: [
    ["战略", "zhànlüè", "Danh từ", "chiến lược", "制定清晰的市场战略是企业发展的关键。", "Zhìdìng qīngxī de shìchǎng zhànlüè shì qǐyè fāzhǎn de guānjiàn.", "Hoạch định chiến lược thị trường rõ ràng là chìa khóa phát triển doanh nghiệp.", "战 (chiến đấu) + 略 (mưu lược).", "Công việc"],
    ["模式", "móshì", "Danh từ", "mô hình, kiểu mẫu", "订阅制商业模式在软件行业非常普遍。", "Dìngyuèzhì shāngyè móshì zài ruǎnjiàn hángyè fēicháng pǔbiàn.", "Mô hình kinh doanh thuê bao rất phổ biến trong ngành phần mềm.", "模 (木 khuôn mẫu) + 式 (quy cách).", "Công việc"],
    ["规模", "guīmó", "Danh từ", "quy mô", "随着订单增加，工厂的生产规模不断扩大。", "Suízhe dìngdān zēngjiā, gōngchǎng de shēngchǎn guīmó búduàn kuòdà.", "Theo đơn hàng tăng lên, quy mô sản xuất của nhà máy không ngừng mở rộng.", "规 (compa chuẩn) + 模 (khuôn mẫu).", "Kinh tế"],
    ["利润", "lìrùn", "Danh từ", "lợi nhuận", "优化供应链能有效提升企业的净利润。", "Yōuhuà gōngyìngliàn néng yǒuxiào tíshēng qǐyè de jìnglìrùn.", "Tối ưu chuỗi cung ứng giúp nâng cao hiệu quả lợi nhuận ròng của doanh nghiệp.", "利 (lợi ích) + 润 (氵 nhuần thấm dồi dào).", "Kinh tế"],
    ["成本", "chéngběn", "Danh từ", "chi phí, giá thành", "降低物流成本有助于增强产品竞争力。", "Jiàngdī wùliú chéngběn yǒuzhùyú zēngqiáng chǎnpǐn jìngzhēnglì.", "Giảm chi phí logistics góp phần tăng sức cạnh tranh sản phẩm.", "成 (hình thành) + 本 (vốn gốc).", "Kinh tế"],
    ["风险", "fēngxiǎn", "Danh từ", "rủi ro", "任何投资都伴随着一定程度的市场风险。", "Rènhé tóuzī dōu bànsuízhe yídìng chéngdù de shìchǎng fēngxiǎn.", "Mọi khoản đầu tư đều đi kèm mức độ rủi ro thị trường nhất định.", "风 (sóng gió) + 险 (阝 hiểm trở).", "Kinh tế"],
    ["融资", "róngzī", "Động từ / Danh từ", "gọi vốn, tài trợ vốn", "这家初创企业最近完成了A轮融资。", "Zhè jiā chūchuàng qǐyè zuìjìn wánchéng le A lún róngzī.", "Startup này gần đây đã hoàn tất vòng gọi vốn Series A.", "融 (hòa thông) + 资 (tiền vốn).", "Kinh tế"],
    ["股票", "gǔpiào", "Danh từ", "cổ phiếu", "投资股票需要具备扎实的财务分析能力。", "Tóuzī gǔpiào xūyào jùbèi zhāshí de cáiwù fēnxī nénglì.", "Đầu tư cổ phiếu đòi hỏi năng lực phân tích tài chính vững chắc.", "股 (cổ phần) + 票 (chứng khoán).", "Kinh tế"],
    ["贸易", "màoyì", "Danh từ", "thương mại", "跨境电商促进了各国之间的自由贸易。", "Kuàjìng diànshāng cùjìn le gèguó zhījiān de zìyóu màoyì.", "Thương mại điện tử xuyên biên giới thúc đẩy tự do thương mại giữa các nước.", "贸 (bộ Bối 贝 buôn bán) + 易 (trao đổi).", "Kinh tế"],
    ["供应链", "gōngyìngliàn", "Danh từ", "chuỗi cung ứng", "稳定的供应链对制造业至关重要。", "Wěndìng de gōngyìngliàn duì zhìzàoyè zhìguān zhòngyào.", "Chuỗi cung ứng ổn định mang tính sống còn với ngành chế tạo.", "供应 (cung ứng) + 链 (钅 dây xích nối kết).", "Kinh tế"],
    ["行业", "hángyè", "Danh từ", "ngành nghề", "人工智能正在重塑整个互联网行业。", "Réngōng zhìnéng zhèngzài chóngsù zhěnggè hùliánwǎng hángyè.", "Trí tuệ nhân tạo đang tái định hình toàn bộ ngành internet.", "行 (hành nghề) + 业 (sự nghiệp).", "Công việc"],
    ["领域", "lǐngyù", "Danh từ", "lĩnh vực", "她在生物医学研究领域取得了突出成果。", "Tā zài shēngwù yīxué yánjiū lǐngyù qǔdé le tūchū chéngguǒ.", "Cô ấy đạt thành tựu nổi bật trong lĩnh vực nghiên cứu y sinh.", "领 (lãnh) + 域 (土 khu vực phạm vi).", "Kỹ thuật"],
    ["权威", "quánwēi", "Danh từ / Tính từ", "uy tín, có thẩm quyền", "发表论文时应优先引用权威期刊的数据。", "Fābiǎo lùnwén shí yīng yōuxiān yǐnyòng quánwēi qīkān de shùjù.", "Khi công bố bài báo nên ưu tiên trích dẫn dữ liệu từ tạp chí uy tín.", "权 (quyền) + 威 (uy).", "Xã hội"],
    ["评估", "pínggū", "Động từ", "đánh giá, thẩm định", "项目上线前必须经过严格的安全评估。", "Xiàngmù shàngxiàn qián bìxū jīngguò yángé de ānquán pínggū.", "Trước khi dự án lên sóng phải trải qua đánh giá an toàn nghiêm ngặt.", "评 (讠 bình xét) + 估 (亻 ước lượng).", "Công việc"],
    ["机制", "jīzhì", "Danh từ", "cơ chế", "建立透明的奖惩机制能激发员工积极性。", "Jiànlì tòumíng de jiǎngchéng jīzhì néng jīfā yuángōng jījíxìng.", "Xây dựng cơ chế thưởng phạt minh bạch giúp khơi dậy sự tích cực của nhân viên.", "机 (cơ cấu) + 制 (chế độ).", "Xã hội"],
    ["体系", "tǐxì", "Danh từ", "hệ thống, thể chế", "完善的质量管理体系是品牌信誉的保障。", "Wánshàn de zhìliàng guǎnlǐ tǐxì shì pǐnpái xìnyù de bǎozhàng.", "Hệ thống quản lý chất lượng hoàn chỉnh là bảo chứng cho uy tín thương hiệu.", "体 (tổng thể) + 系 (liên hệ).", "Công việc"],
    ["架构", "jiàgòu", "Danh từ", "kiến trúc (hệ thống/tổ chức)", "微服务架构让大型应用更容易扩展和维护。", "Wēifúwù jiàgòu ràng dàxíng yìngyòng gèng róngyì kuòzhǎn hé wéihù.", "Kiến trúc microservice giúp ứng dụng lớn dễ mở rộng và bảo trì hơn.", "架 (giá đỡ) + 构 (木 cấu tạo).", "Kỹ thuật"],
    ["芯片", "xīnpiàn", "Danh từ", "chip bán dẫn", "高端芯片研发需要庞大的资金和人才投入。", "Gāoduān xīnpiàn yánfā xūyào pángdà de zījīn hé réncái tóurù.", "Nghiên cứu phát triển chip cao cấp đòi hỏi nguồn vốn và nhân lực khổng lồ.", "芯 (艹 lõi) + 片 (mảnh mỏng).", "Kỹ thuật"],
    ["自动化", "zìdònghuà", "Danh từ", "tự động hóa", "工厂引入自动化生产线后，产能翻了一倍。", "Gōngchǎng yǐnrù zìdònghuà shēngchǎnxiàn hòu, chǎnnéng fān le yí bèi.", "Sau khi nhà máy đưa dây chuyền tự động hóa vào, sản lượng tăng gấp đôi.", "自动 (tự động) + 化 (chuyển hóa).", "Kỹ thuật"],
    ["云计算", "yúnjìsuàn", "Danh từ", "điện toán đám mây", "云计算为中小企业提供了灵活的算力支持。", "Yúnjìsuàn wèi zhōngxiǎo qǐyè tígōng le línghuó de suànlì zhīchí.", "Điện toán đám mây cung cấp năng lực tính toán linh hoạt cho doanh nghiệp vừa và nhỏ.", "云 (mây) + 计算 (tính toán).", "Kỹ thuật"],
    ["物联网", "wùliánwǎng", "Danh từ", "Internet vạn vật (IoT)", "物联网传感器能实时监测农田土壤湿度。", "Wùliánwǎng chuángǎnqì néng shíshí jiāncè nóngtián tǔrǎng shīdù.", "Cảm biến IoT có thể giám sát độ ẩm đất nông nghiệp theo thời gian thực.", "物 (vật) + 联 (nối) + 网 (mạng).", "Kỹ thuật"],
    ["数字化", "shùzìhuà", "Danh từ", "số hóa", "医院推进病历数字化后，患者复诊方便多了。", "Yīyuàn tuījìn bìnglì shùzìhuà hòu, huànzhě fùzhěn fāngbiàn duō le.", "Sau khi bệnh viện đẩy mạnh số hóa bệnh án, bệnh nhân tái khám tiện hơn nhiều.", "数字 (chữ số) + 化 (biến đổi).", "Kỹ thuật"],
    ["精准", "jīngzhǔn", "Tính từ", "chính xác, chuẩn xác", "精准的数据洞察能帮助决策者少走弯路。", "Jīngzhǔn de shùjù dòngchá néng bāngzhù juécèzhě shǎo zǒu wānlù.", "Phân tích dữ liệu chuẩn xác giúp người ra quyết định tránh đi đường vòng.", "精 (tinh vi) + 准 (chuẩn).", "Kỹ thuật"],
    ["迭代", "diédài", "Động từ", "lặp lại nâng cấp (iterate)", "敏捷团队通常每两周进行一次产品迭代。", "Mǐnjié tuánduì tōngcháng měi liǎng zhōu jìnxíng yí cì chǎnpǐn diédài.", "Nhóm Agile thường thực hiện một vòng nâng cấp sản phẩm mỗi 2 tuần.", "迭 (lần lượt) + 代 (thay thế thế hệ).", "Kỹ thuật"],
    ["舆论", "yúlùn", "Danh từ", "dư luận", "面对网络舆论，企业需要及时公开真实信息。", "Miànduì wǎngluò yúlùn, qǐyè xūyào jíshí gōngkāi zhēnshí xìnxī.", "Đối mặt dư luận mạng, doanh nghiệp cần kịp thời công khai thông tin xác thực.", "舆 (xe chung) + 论 (讠 bàn luận).", "Xã hội"],
    ["矛盾", "máodùn", "Danh từ / Tính từ", "mâu thuẫn", "有效沟通是化解双方矛盾的第一步。", "Yǒuxiào gōutōng shì huàjiě shuāngfāng máodùn de dì yī bù.", "Giao tiếp hiệu quả là bước đầu tiên hóa giải mâu thuẫn hai bên.", "矛 (cái mác đâm) + 盾 (cái khiên đỡ): điển tích mâu thuẫn.", "Xã hội"],
    ["公平", "gōngpíng", "Tính từ", "công bằng", "公平的竞争环境能够激发社会的创造力。", "Gōngpíng de jìngzhēng huánjìng nénggòu jīfā shèhuì de chuàngzàolì.", "Môi trường cạnh tranh công bằng có thể khơi dậy sức sáng tạo xã hội.", "公 (chung) + 平 (ngang bằng).", "Xã hội"],
    ["权益", "quányì", "Danh từ", "quyền lợi", "新法规旨在更好地保护消费者的合法权益。", "Xīn fǎguī zhǐzài gèng hǎo de bǎohù xiāofèizhě de héfǎ quányì.", "Quy định mới nhằm bảo vệ tốt hơn quyền lợi hợp pháp của người tiêu dùng.", "权 (quyền) + 益 (lợi ích).", "Xã hội"],
    ["公益", "gōngyì", "Danh từ", "công ích, thiện nguyện", "周末很多大学生积极参加社区环保公益活动。", "Zhōumò hěn duō dàxuéshēng jījí cānjiā shèqū huánbǎo gōngyì huódòng.", "Cuối tuần nhiều sinh viên tích cực tham gia hoạt động công ích bảo vệ môi trường.", "公 (công cộng) + 益 (lợi ích chung).", "Xã hội"],
    ["志愿", "zhìyuàn", "Danh từ / Tính từ", "tình nguyện, nguyện vọng", "她在国际赛事中担任过双语志愿者。", "Tā zài guójì sàishì zhōng dānrèn guo shuāngyǔ zhìyuànzhě.", "Cô ấy từng làm tình nguyện viên song ngữ tại giải đấu quốc tế.", "志 (ý chí) + 愿 (tâm nguyện).", "Xã hội"],
    ["审美", "shěnměi", "Danh từ / Động từ", "thẩm mỹ", "不同时代的建筑风格反映了当时的审美观念。", "Bùtóng shídài de jiànzhù fēnggé fǎnyìng le dāngshí de shěnměi guānniàn.", "Phong cách kiến trúc các thời kỳ phản ánh quan niệm thẩm mỹ lúc bấy giờ.", "审 (xét) + 美 (cái đẹp).", "Văn hóa"],
    ["哲学", "zhéxué", "Danh từ", "triết học", "阅读哲学著作能锻炼人的深度思考能力。", "Yuèdú zhéxué zhùzuò néng duànliàn rén de shēndù sīkǎo nénglì.", "Đọc tác phẩm triết học giúp rèn luyện khả năng tư duy sâu sắc.", "哲 (trí tuệ sáng suốt) + 学 (học thuật).", "Văn hóa"],
    ["逻辑", "luóji", "Danh từ", "logic", "写议论文时，论点与论据之间必须逻辑严密。", "Xiě yìlùnwén shí, lùndiǎn yǔ lùnjù zhījiān bìxū luóji yánmì.", "Khi viết văn nghị luận, giữa luận điểm và luận cứ phải logic chặt chẽ.", "Phiên âm từ Logic.", "Học tập"],
    ["思辨", "sībiàn", "Danh từ / Động từ", "tư duy phản biện", "大学课堂越来越重视培养学生的思辨能力。", "Dàxué kètáng yuèláiyuè zhòngshì péiyǎng xuésheng de sībiàn nénglì.", "Giảng đường đại học ngày càng chú trọng bồi dưỡng năng lực phản biện cho sinh viên.", "思 (suy nghĩ) + 辨 (phân biện).", "Văn hóa"],
    ["表达", "biǎodá", "Động từ", "diễn đạt, biểu đạt", "用简洁准确的语言表达复杂观点是一种本领。", "Yòng jiǎnjié zhǔnquè de yǔyán biǎodá fùzá guāndiǎn shì yì zhǒng běnlǐng.", "Dùng ngôn ngữ súc tích chính xác diễn đạt quan điểm phức tạp là một bản lĩnh.", "表 (bày tỏ) + 达 (辶 truyền tới).", "Học tập"],
    ["阐述", "chǎnshù", "Động từ", "trình bày rõ, luận giải", "作者在第三章详细阐述了这一理论的应用背景。", "Zuòzhě zài dì sān zhāng xiángxì chǎnshù le zhè yì lǐlùn de yìngyòng bèijǐng.", "Tác giả đã luận giải chi tiết bối cảnh ứng dụng của lý thuyết này ở chương 3.", "阐 (mở cửa 门 nói rõ) + 述 (辶 thuật lại).", "Văn hóa"],
    ["概括", "gàikuò", "Động từ", "khái quát, tóm tắt", "请用一句话概括这段新闻的核心内容。", "Qǐng yòng yí jù huà gàikuò zhè duàn xīnwén de héxīn nèiróng.", "Hãy tóm tắt nội dung cốt lõi của bản tin này trong một câu.", "概 (khái lược) + 括 (扌 gom lại).", "Học tập"],
    ["衡量", "héngliáng", "Động từ", "cân đo, đánh giá", "不能仅仅用短期收益来衡量科研项目的价值。", "Bù néng jǐnjǐn yòng duǎnqī shōuyì lái héngliáng kēyán xiàngmù de jiàzhí.", "Không thể chỉ dùng lợi ích ngắn hạn để đo lường giá trị dự án nghiên cứu.", "衡 (cái cân) + 量 (đo lường).", "Công việc"],
    ["兼顾", "jiāngù", "Động từ", "kiêm luôn, cân nhắc cả hai mặt", "城市规划既要注重效率，也要兼顾人文关怀。", "Chéngshì guīhuà jì yào zhùzhòng xiàolǜ, yě yào jiāngù rénwén guānhuái.", "Quy hoạch đô thị vừa phải chú trọng hiệu suất vừa cân nhắc yếu tố nhân văn.", "兼 (kiêm cả hai) + 顾 (chăm lo).", "Xã hội"],
    ["推动", "tuīdòng", "Động từ", "thúc đẩy", "新能源产业的发展有力地推动了绿色转型。", "Xīn néngyuán chǎnyè de fāzhǎn yǒulì de tuīdòng le lǜsè zhuǎnxíng.", "Sự phát triển ngành năng lượng mới thúc đẩy mạnh mẽ quá trình chuyển đổi xanh.", "推 (扌 đẩy tới) + 动 (chuyển động).", "Kinh tế"],
    ["借鉴", "jièjiàn", "Động từ", "tham khảo, học hỏi kinh nghiệm", "我们可以借鉴国外成熟的垃圾分类经验。", "Wǒmen kěyǐ jièjiàn guówài chéngshú de lājī fēnlèi jīngyàn.", "Chúng ta có thể học hỏi kinh nghiệm phân loại rác chín muồi của nước ngoài.", "借 (mượn) + 鉴 (金 tấm gương soi).", "Xã hội"],
    ["落实", "luòshí", "Động từ", "thực thi, đưa vào thực tế", "好政策只有真正落实到位，群众才能受益。", "Hǎo zhèngcè zhǐyǒu zhēnzhèng luòshí dàowèi, qúnzhòng cáinéng shòuyì.", "Chính sách tốt chỉ khi thực thi đến nơi đến chốn thì người dân mới hưởng lợi.", "落 (hạ xuống) + 实 (thực tế).", "Công việc"]
  ],
  6: [
    ["格局", "géjú", "Danh từ", "cục diện, tầm vóc", "全球人工智能竞争正在重塑科技产业的整体格局。", "Quánqiú réngōng zhìnéng jìngzhēng zhèngzài chóngsù kējì chǎnyè de zhěngtǐ géjú.", "Cạnh tranh AI toàn cầu đang tái định hình cục diện chung của ngành công nghệ.", "格 (khung cách) + 局 (cục diện).", "Kinh tế"],
    ["微观", "wēiguān", "Tính từ", "vi mô", "从微观层面看，每位用户的行为偏好各不相同。", "Cóng wēiguān céngmiàn kàn, měi wèi yònghù de xíngwéi piānhào gè bù xiāngtóng.", "Xét ở tầng vi mô, sở thích hành vi của mỗi người dùng đều khác nhau.", "微 (nhỏ bé) + 观 (quan sát).", "Kinh tế"],
    ["态势", "tàishì", "Danh từ", "xu thế, cục thế", "当前跨境电商呈现出稳步增长的良好态势。", "Dāngqián kuàjìng diànshāng chéngxiàn chū wěnbù zēngzhǎng de liánghǎo tàishì.", "Hiện nay thương mại điện tử xuyên biên giới thể hiện xu thế tăng trưởng vững vàng.", "态 (trạng thái) + 势 (thế trận).", "Kinh tế"],
    ["瓶颈", "píngjǐng", "Danh từ", "nút thắt cổ chai", "算力成本曾一度成为大模型普及的最大瓶颈。", "Suànlì chéngběn céng yídù chéngwéi dà móxíng pǔjí de zuìdà píngjǐng.", "Chi phí năng lực tính toán từng là nút thắt lớn nhất ngăn mô hình lớn phổ cập.", "瓶 (cái bình) + 颈 (cái cổ thắt hẹp).", "Kỹ thuật"],
    ["枢纽", "shūniǔ", "Danh từ", "đầu mối, trung tâm then chốt", "这座港口是连接内陆与海外贸易的重要交通枢纽。", "Zhè zuò gǎngkǒu shì liánjiē nèilù yǔ hǎiwài màoyì de zhòngyào jiāotōng shūniǔ.", "Cảng này là đầu mối giao thông trọng yếu nối nội địa với thương mại hải ngoại.", "枢 (bản lề cửa 木) + 纽 (dây buộc 纟).", "Kinh tế"],
    ["引擎", "yǐnqíng", "Danh từ", "động cơ, động lực cốt lõi", "科技创新已经成为推动区域经济高质量发展的核心引擎。", "Kējì chuàngxīn yǐjīng chéngwéi tuīdòng qūyù jīngjì gāo zhìliàng fāzhǎn de héxīn yǐnqíng.", "Đổi mới sáng tạo công nghệ đã trở thành động lực cốt lõi thúc đẩy kinh tế khu vực.", "Phiên âm từ Engine.", "Kỹ thuật"],
    ["颠覆", "diānfù", "Động từ", "lật đổ, tạo đột phá đảo lộn", "智能手机的普及彻底颠覆了人们获取信息的方式。", "Zhìnéng shǒujī de pǔjí chèdǐ diānfù le rénmen huòqǔ xìnxī de fāngshì.", "Sự phổ cập của smartphone đã thay đổi triệt để cách con người tiếp cận thông tin.", "颠 (đỉnh đảo lộn) + 覆 (lật úp).", "Kỹ thuật"],
    ["前沿", "qiányán", "Danh từ", "tuyến đầu, tiền duyên (công nghệ/khoa học)", "量子计算和基因编辑属于当今自然科学的前沿领域。", "Liàngzǐ jìsuàn hé jīyīn biānjí shǔyú dāngjīn zìrán kēxué de qiányán lǐngyù.", "Máy tính lượng tử và chỉnh sửa gen thuộc các lĩnh vực tuyến đầu của khoa học tự nhiên.", "前 (trước) + 沿 (mép bờ).", "Kỹ thuật"],
    ["溯源", "sùyuán", "Động từ", "truy xuất nguồn gốc", "区块链技术有助于实现农产品从田间到餐桌的全程溯源。", "Qūkuàiliàn jìshù yǒuzhùyú shíxiàn nóngchǎnpǐn cóng tiánjiān dào cānzhuō de quánchéng sùyuán.", "Công nghệ blockchain giúp truy xuất nguồn gốc nông sản từ đồng ruộng tới bàn ăn.", "溯 (氵 ngược dòng) + 源 (nguồn suối).", "Kỹ thuật"],
    ["治理", "zhìlǐ", "Động từ", "quản trị, xử lý", "人工智能伦理治理需要政府、企业与公众共同参与。", "Réngōng zhìnéng lúnlǐ zhìlǐ xūyào zhèngfǔ, qǐyè yǔ gōngzhòng gòngtóng cānyù.", "Quản trị đạo đức AI cần chính phủ, doanh nghiệp và công chúng cùng tham gia.", "治 (氵 trị thủy) + 理 (sắp đặt).", "Xã hội"],
    ["协同", "xiétóng", "Động từ", "hiệp đồng, phối hợp đồng bộ", "多部门高效协同是应对突发公共事件的关键。", "Duō bùmén gāoxiào xiétóng shì yìngduì tūfā gōnggòng shìjiàn de guānjiàn.", "Phối hợp đồng bộ hiệu quả giữa nhiều bộ phận là chìa khóa ứng phó sự cố công cộng.", "协 (十 + 办 chung sức) + 同 (cùng).", "Xã hội"],
    ["韧性", "rènxìng", "Danh từ", "sức bền bỉ, khả năng phục hồi", "全球经济波动考验着各国供应链的韧性。", "Quánqiú jīngjì bōdòng kǎoyànzhe gèguó gōngyìngliàn de rènxìng.", "Biến động kinh tế toàn cầu thử thách sức chống chịu của chuỗi cung ứng các nước.", "韧 (mềm dẻo nhưng không đứt) + 性 (tính chất).", "Kinh tế"],
    ["博弈", "bóyì", "Động từ / Danh từ", "cạnh tranh chiến lược, ván cờ đấu trí", "市场份额的争夺往往是一场长期的策略博弈。", "Shìchǎng fèn'é de zhēngduó wǎngwǎng shì yì chǎng chángqī de cèlüè bóyì.", "Cuộc giành giật thị phần thường là một ván cờ đấu trí chiến lược dài hơi.", "博 + 弈 (chơi cờ vây): tính toán nước đi.", "Kinh tế"],
    ["权衡", "quánhéng", "Động từ", "cân nhắc lợi hại", "工程师需要在算法精度与响应速度之间做出权衡。", "Gōngchéngshī xūyào zài suànfǎ jīngdù yǔ xiǎngyìng sùdù zhījiān zuòchū quánhéng.", "Kỹ sư cần cân nhắc đánh đổi giữa độ chính xác thuật toán và tốc độ phản hồi.", "权 (quả cân) + 衡 (đòn cân).", "Kỹ thuật"],
    ["诠释", "quánshì", "Động từ", "lý giải, diễn giải sâu sắc", "这部纪录片生动诠释了工匠精神的真正内涵。", "Zhè bù jìlùpiàn shēngdòng quánshì le gōngjiàng jīngshén de zhēnzhèng nèihán.", "Bộ phim tài liệu này diễn giải sinh động nội hàm thực sự của tinh thần nghệ nhân.", "诠 (讠 giảng rõ) + 释 (giải thích).", "Văn hóa"],
    ["凝练", "níngliàn", "Tính từ / Động từ", "cô đọng, hàm súc", "优秀的新闻标题讲究用词凝练、重点突出。", "Yōuxiù de xīnwén biāotí jiǎngjiu yòngcí níngliàn, zhòngdiǎn tūchū.", "Tiêu đề báo chí xuất sắc chú trọng dùng từ cô đọng, nổi bật trọng tâm.", "凝 (đọng lại) + 练 (trau chuốt).", "Văn hóa"],
    ["彰显", "zhāngxiǎn", "Động từ", "làm nổi bật, thể hiện rõ", "细节设计往往最能彰显产品的匠心与品质。", "Xìjié shèjì wǎngwǎng zuì néng zhāngxiǎn chǎnpǐn de jiàngxīn yǔ pǐnzhì.", "Thiết kế chi tiết thường thể hiện rõ nhất tâm huyết và phẩm chất sản phẩm.", "彰 (tô vẽ rực rỡ) + 显 (hiển lộ).", "Văn hóa"],
    ["践行", "jiànxíng", "Động từ", "thực hành, làm theo thực tế", "越来越多年轻人主动践行低碳环保的生活方式。", "Yuèláiyuè duō niánqīngrén zhǔdòng jiànxíng dītàn huánbǎo de shēnghuó fāngshì.", "Ngày càng nhiều người trẻ chủ động thực hành lối sống xanh ít carbon.", "践 (足 bước chân dẫm lên thực tiễn) + 行 (làm).", "Xã hội"],
    ["倡导", "chàngdǎo", "Động từ", "khởi xướng, cổ vũ", "社会各界共同倡导终身学习的理念。", "Shèhuì gèjiè gòngtóng chàngdǎo zhōngshēn xuéxí de lǐniàn.", "Mọi tầng lớp xã hội cùng cổ vũ quan niệm học tập suốt đời.", "倡 (xướng đầu) + 导 (dẫn dắt).", "Xã hội"],
    ["弘扬", "hóngyáng", "Động từ", "phát huy, lan tỏa", "举办文化节有助于弘扬优秀的传统艺术。", "Jǔbàn wénhuàjié yǒuzhùyú hóngyáng yōuxiù de chuántǒng yìshù.", "Tổ chức lễ hội văn hóa giúp lan tỏa nghệ thuật truyền thống ưu tú.", "弘扬 (mở rộng nâng cao).", "Văn hóa"],
    ["传承", "chuánchéng", "Động từ", "kế thừa và truyền lại", "非物质文化遗产需要一代又一代人的精心传承。", "Fēi wùzhì wénhuà yíchǎn xūyào yídài yòu yídài rén de jīngxīn chuánchéng.", "Di sản văn hóa phi vật thể cần sự kế thừa tận tâm qua nhiều thế hệ.", "传 (truyền lại) + 承 (tiếp nhận).", "Văn hóa"],
    ["积淀", "jīdiàn", "Danh từ / Động từ", "lắng đọng, tích tụ sâu dày", "深厚的历史积淀赋予了这座古城独特的魅力。", "Shēnhòu de lìshǐ jīdiàn fùyǔ le zhè zuò gǔchéng dútè de mèilì.", "Bề dày lịch sử lắng đọng ban tặng cho cổ trấn này sức hút độc đáo.", "积 (tích tụ) + 淀 (氵 lắng cặn tinh hoa).", "Văn hóa"],
    ["熏陶", "xūntáo", "Động từ / Danh từ", "hun đúc, ảnh hưởng tốt", "从小受艺术氛围的熏陶，培养了她敏锐的审美力。", "Cóng xiǎo shòu yìshù fēnwéi de xūntáo, péiyǎng le tā mǐnruì de shěnměilì.", "Chịu sự hun đúc từ bầu không khí nghệ thuật từ nhỏ giúp cô có gu thẩm mỹ nhạy bén.", "熏 (hun khói hương) + 陶 (nặn gốm rèn tính).", "Văn hóa"],
    ["循序渐进", "xúnxù jiànjìn", "Thành ngữ", "tuần tự tiệm tiến, đi từng bước vững chắc", "攻克高级词汇应该循序渐进，切忌急功近利。", "Gōngkè gāojí cíhuì yīnggāi xúnxù jiànjìn, qièjì jígōng jìnlì.", "Chinh phục từ vựng cao cấp nên đi từng bước vững chắc, tránh nóng vội.", "循序 (theo thứ tự) + 渐进 (tiến dần).", "Văn hóa"],
    ["与时俱进", "yǔ shí jù jìn", "Thành ngữ", "tiến kịp thời đại", "传统媒体唯有与时俱进，才能赢得新一代读者。", "Chuántǒng méitǐ wéiyǒu yǔ shí jù jìn, cáinéng yíngdé xīn yídài dúzhě.", "Truyền thông truyền thống chỉ khi tiến kịp thời đại mới chinh phục được thế hệ độc giả mới.", "与时 (cùng thời đại) + 俱进 (cùng tiến lên).", "Xã hội"],
    ["精益求精", "jīng yì qiú jīng", "Thành ngữ", "đã tốt càng cầu toàn hơn nữa", "对待核心算法，研发团队始终保持精益求精的态度。", "Duìdài héxīn suànfǎ, yánfā tuánduì shǐzhōng bǎochí jīng yì qiú jīng de tàidù.", "Với thuật toán cốt lõi, đội ngũ R&D luôn giữ thái độ cầu toàn không ngừng tối ưu.", "精 (tinh túy) + 益 (càng thêm) + 求精.", "Kỹ thuật"],
    ["实事求是", "shí shì qiú shì", "Thành ngữ", "thực tế cầu thị, nhìn thẳng sự thật", "撰写调研报告必须坚持实事求是的原则。", "Zhuànxiě diàoyán bàogào bìxū jiānchí shí shì qiú shì de yuánzé.", "Viết báo cáo khảo sát phải kiên trì nguyên tắc thực tế khách quan.", "实事 (việc thật) + 求是 (tìm chân lý).", "Xã hội"],
    ["统筹兼顾", "tǒngchóu jiāngù", "Thành ngữ", "hoạch định toàn cục và hài hòa các mặt", "大型城市治理必须学会统筹兼顾发展与生态。", "Dàxíng chéngshì zhìlǐ bìxū xuéhuì tǒngchóu jiāngù fāzhǎn yǔ shēngtà.", "Quản trị đô thị lớn phải biết hoạch định toàn cục hài hòa phát triển và sinh thái.", "统筹 (tính chung) + 兼顾 (lo đủ mọi bề).", "Xã hội"],
    ["融会贯通", "rónghuì guàntōng", "Thành ngữ", "dung hợp và thông suốt kiến thức", "学语言不能死记硬背，要把词汇与语境融会贯通。", "Xué yǔyán bù néng sǐjì yìngbèi, yào bǎ cíhuì yǔ yǔjìng rónghuì guàntōng.", "Học ngôn ngữ không thể học vẹt, phải dung hợp thông suốt từ vựng với ngữ cảnh.", "融会 (hòa hợp) + 贯通 (xuyên suốt).", "Văn hóa"],
    ["脱颖而出", "tuō yǐng ér chū", "Thành ngữ", "nổi bật vượt trội khỏi đám đông", "凭借扎实的创新能力，这家年轻企业在行业中脱颖而出。", "Píngjiè zhāshí de chuàngxīn nénglì, zhè jiā niánqīng qǐyè zài hángyè zhōng tuō yǐng ér chū.", "Nhờ năng lực đổi mới vững chắc, doanh nghiệp trẻ này nổi bật hẳn lên trong ngành.", "Mũi dùi (颖) xuyên thủng túi vải lộ ra ngoài.", "Kinh tế"],
    ["未雨绸缪", "wèi yǔ chóumóu", "Thành ngữ", "lo xa phòng bị trước khi sự việc xảy ra", "企业应当未雨绸缪，提前建立数据备份与应急方案。", "Qǐyè yīngdāng wèi yǔ chóumóu, tíqián jiànlì shùjù bèifèn yǔ yìngjí fāng'àn.", "Doanh nghiệp nên phòng xa từ sớm, lập phương án sao lưu và ứng phó khẩn cấp.", "Chưa mưa đã sửa sang tổ ấm trước.", "Kinh tế"],
    ["迎刃而解", "yíng rèn ér jiě", "Thành ngữ", "vấn đề khó tự nhiên được giải quyết trôi chảy", "抓住了核心矛盾，其余次要问题便会迎刃而解。", "Zhuāzhù le héxīn máodùn, qíyú cìyào wèntí biàn huì yíng rèn ér jiě.", "Nắm được mâu thuẫn cốt lõi, các vấn đề thứ yếu khác sẽ giải quyết trôi chảy.", "Lưỡi dao sắc chạm vào đốt tre tự tách ra.", "Xã hội"],
    ["一举两得", "yì jǔ liǎng dé", "Thành ngữ", "một công đôi việc", "通过AI对话练习既能练听力又能练口语，真是一举两得。", "Tōngguò AI duìhuà liànxí jì néng liàn tīnglì yòu néng liàn kǒuyǔ, zhēn shì yì jǔ liǎng dé.", "Luyện hội thoại AI vừa luyện nghe vừa luyện nói, đúng là một công đôi việc.", "一举 (một hành động) + 两得 (hai lợi ích).", "Xã hội"],
    ["事半功倍", "shì bàn gōng bèi", "Thành ngữ", "làm ít mà hiệu quả gấp bội", "掌握科学的记忆方法，往往能达到事半功倍的效果。", "Zhǎngwò kēxué de jìyì fāngfǎ, wǎngwǎng néng dádào shì bàn gōng bèi de xiàoguǒ.", "Nắm vững phương pháp ghi nhớ khoa học thường đạt hiệu quả gấp bội.", "事半 (công sức một nửa) + 功倍 (thành quả gấp đôi).", "Văn hóa"],
    ["相辅相成", "xiāngfǔ xiāngchéng", "Thành ngữ", "bổ trợ và hoàn thiện lẫn nhau", "理论研究与工程实践从来都是相辅相成的。", "Lǐlùn yánjiū yǔ gōngchéng shíjiàn cónglái dōu shì xiāngfǔ xiāngchéng de.", "Nghiên cứu lý thuyết và thực tiễn kỹ thuật xưa nay luôn bổ trợ cho nhau.", "辅 (giúp đỡ) + 成 (hoàn thành).", "Kỹ thuật"],
    ["不可替代", "bù kě tìdài", "Cụm từ", "không thể thay thế", "人类独有的共情能力与创造力依然不可替代。", "Rénlèi dúyǒu de gòngqíng nénglì yǔ chuàngzàolì yīrán bù kě tìdài.", "Năng lực đồng cảm và sáng tạo riêng có của con người vẫn không thể thay thế.", "不可 (không thể) + 替代 (thay thế).", "Xã hội"],
    ["里程碑", "lǐchéngbēi", "Danh từ", "cột mốc lịch sử", "这次航天任务的成功标志着我国深空探测的新里程碑。", "Zhè cì hángtiān rènwu de chénggōng biāozhìzhe wǒguó shēnkōng tàncè de xīn lǐchéngbēi.", "Thành công của sứ mệnh vũ trụ này đánh dấu cột mốc mới trong thám hiểm không gian sâu.", "里程 (hành trình) + 碑 (tấm bia đá).", "Kỹ thuật"],
    ["瓶颈期", "píngjǐngqī", "Danh từ", "giai đoạn chững lại (plateau)", "学语言遇到瓶颈期时，改变练习方式往往很有效。", "Xué yǔyán yùdào píngjǐngqī shí, gǎibiàn liànxí fāngshì wǎngwǎng hěn yǒuxiào.", "Khi học ngôn ngữ gặp giai đoạn chững lại, đổi cách luyện thường rất hiệu quả.", "瓶颈 (cổ chai) + 期 (thời kỳ).", "Văn hóa"],
    ["契机", "qìjī", "Danh từ", "thời cơ, cơ hội chuyển mình", "数字化浪潮为传统手工业焕发新生提供了契机。", "Shùzìhuà làngcháo wèi chuántǒng shǒugōngyè huànfā xīnshēng tígōng le qìjī.", "Làn sóng số hóa mang lại cơ hội chuyển mình mới cho ngành thủ công truyền thống.", "契 (hợp nhau) + 机 (cơ hội).", "Kinh tế"],
    ["格局", "géjú", "Danh từ", "tầm nhìn, cục diện", "提升格局", "tíshēng géjú", "nâng tầm nhìn", "Trùng kiểm tra.", "Xã hội"],
    ["迭代", "diédài", "Động từ", "nâng cấp liên tục", "快速迭代", "kuàisù diédài", "nâng cấp nhanh", "Trùng kiểm tra.", "Kỹ thuật"],
    ["落地", "luòdì", "Động từ", "triển khai vào thực tiễn", "让人工智能技术真正落地到日常医疗场景中。", "Ràng réngōng zhìnéng jìshù zhēnzhèng luòdì dào rìcháng yīliáo chǎngjǐng zhōng.", "Đưa công nghệ AI thực sự đi vào các kịch bản y tế hằng ngày.", "落 (rơi xuống) + 地 (mặt đất thực tế).", "Kỹ thuật"],
    ["赋能", "fùneng", "Động từ", "trao quyền, tiếp sức", "技术赋能", "jìshù fùneng", "công nghệ tiếp sức", "Trùng kiểm tra.", "Kỹ thuật"],
    ["破局", "pòjú", "Động từ", "phá vỡ thế bế tắc", "面对激烈的同质化竞争，必须靠差异化创新实现破局。", "Miànduì jīliè de tóngzhìhuà jìngzhēng, bìxū kào chāyìhuà chuàngxīn shíxiàn pòjú.", "Trước cạnh tranh đồng nhất khốc liệt, phải dựa vào đổi mới khác biệt để phá thế bế tắc.", "破 (phá) + 局 (thế cục).", "Kinh tế"],
    ["洞察", "dòngchá", "Động từ / Danh từ", "nhìn thấu, am hiểu sâu sắc", "敏锐的市场洞察力帮助品牌抢占了先机。", "Mǐnruì de shìchǎng dòngchálì bāngzhù pǐnpái qiǎngzhàn le xiānjī.", "Khả năng nhìn thấu thị trường nhạy bén giúp thương hiệu chiếm tiên cơ.", "洞 (nhìn xuyên suốt) + 察 (quan sát).", "Kinh tế"]
  ]
};

const HSK_LEGACY_VOCAB_ID_MAP = {};

function makeStableExtraVocabId(lvl, hanzi) {
  const input = `${lvl}:${String(hanzi || '').trim()}`;
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return `hsk${lvl}-vx-${(h >>> 0).toString(36).padStart(7, '0')}`;
}

(() => {
  [1, 2, 3, 4, 5, 6].forEach((lvl) => {
    const base = HSK_DEFAULT_DATA[lvl];
    const extras = HSK_EXTRA_VOCAB[lvl];
    if (!base || !Array.isArray(extras)) return;
    const seen = new Set(base.vocab.map((v) => v.hanzi));
    const seenIds = new Set(base.vocab.map((v) => v.id));
    const topicSet = new Set(base.topics || []);
    let seq = 1;
    extras.forEach((r) => {
      if (!Array.isArray(r) || !r[0] || seen.has(r[0])) return;
      seen.add(r[0]);
      const legacyId = `hsk${lvl}-vx${String(seq++).padStart(3, '0')}`;
      let stableId = makeStableExtraVocabId(lvl, r[0]);
      if (seenIds.has(stableId)) {
        let suffix = 2;
        while (seenIds.has(`${stableId}_${suffix}`)) suffix += 1;
        stableId = `${stableId}_${suffix}`;
      }
      seenIds.add(stableId);
      HSK_LEGACY_VOCAB_ID_MAP[legacyId] = stableId;

      const topic = r[8] || 'Đời sống';
      topicSet.add(topic);
      base.vocab.push({
        id: stableId,
        hanzi: r[0],
        pinyin: r[1] || '',
        pos: r[2] || 'Từ vựng',
        meaning: r[3] || '',
        example: r[4] || r[0],
        examplePinyin: r[5] || r[1] || '',
        exampleMeaning: r[6] || r[3] || '',
        radicalTip: r[7] || '',
        topic,
      });
    });
    base.topics = Array.from(topicSet);
  });
})();

/* ==========================================================================
   HSK Learning & Practice Hub (HSK 1–6) — Application Engine
   ========================================================================== */

(() => {
  'use strict';

  const STATE_KEY = 'hsk_hub_state_v1';
  const API_CONFIG_KEY = 'hsk_hub_api_config_v1';
  const ADMIN_SESSION_KEY = 'hsk_hub_admin_session_v1';
  const USER_SESSION_KEY = 'hsk_hub_user_session_v1';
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
  const DAY_MS = 86400000;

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

  let activeTab = 'flashcards';
  let fcSpeed = 1.0;
  let fcDeck = [];
  let fcIndex = 0;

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
      emoji: '🍜',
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
      emoji: '🛒',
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
      emoji: '🚕',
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
      emoji: '💼',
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
      emoji: '🏥',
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
      emoji: '💻',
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
    return {
      activeLevel: 1,
      activeTopic: 'all',
      hidePinyin: false,
      hideMeaning: false,
      streak: { count: 0, lastStudyDate: null },
      srs: {},
      masteredGrammar: {},
      mockScores: {},
      mistakes: [],
      deletedMistakeIds: {},
      customContent: {},
      chatSessions: {},
      updatedAt: 0,
    };
  }

  function getActiveStateKey() {
    if (userSession?.user?.username && userSession.user.role !== 'admin') {
      return `hsk_hub_state_user_${userSession.user.username}`;
    }
    return STATE_KEY;
  }

  function normalizeDeletedMistakes(rawMap) {
    if (!rawMap || typeof rawMap !== 'object' || Array.isArray(rawMap)) return {};
    const entries = Object.entries(rawMap)
      .filter(([k, ts]) => k && Number(ts) > 0)
      .sort((a, b) => Number(b[1]) - Number(a[1]))
      .slice(0, 200);
    return Object.fromEntries(entries.map(([k, ts]) => [k, Number(ts)]));
  }

  function migrateSrsRecords(rawSrs) {
    if (!rawSrs || typeof rawSrs !== 'object' || Array.isArray(rawSrs)) return {};
    const out = {};
    Object.entries(rawSrs).forEach(([k, v]) => {
      if (!v || typeof v !== 'object') return;
      const targetKey = HSK_LEGACY_VOCAB_ID_MAP[k] || k;
      const prev = out[targetKey];
      if (!prev || (Number(v.lastRated) || 0) >= (Number(prev.lastRated) || 0)) {
        out[targetKey] = v;
      }
    });
    return out;
  }

  function normalizeStateObject(parsed) {
    const base = getDefaultState();
    if (!parsed || typeof parsed !== 'object') return base;
    return {
      ...base,
      ...parsed,
      activeLevel: [1, 2, 3, 4, 5, 6].includes(Number(parsed.activeLevel))
        ? Number(parsed.activeLevel)
        : 1,
      activeTopic: typeof parsed.activeTopic === 'string' ? parsed.activeTopic : 'all',
      hidePinyin: Boolean(parsed.hidePinyin),
      hideMeaning: Boolean(parsed.hideMeaning),
      streak:
        parsed.streak && typeof parsed.streak === 'object'
          ? {
              count: Number(parsed.streak.count) || 0,
              lastStudyDate: parsed.streak.lastStudyDate || null,
            }
          : base.streak,
      srs: migrateSrsRecords(parsed.srs),
      masteredGrammar:
        parsed.masteredGrammar && typeof parsed.masteredGrammar === 'object'
          ? parsed.masteredGrammar
          : {},
      mockScores:
        parsed.mockScores && typeof parsed.mockScores === 'object' ? parsed.mockScores : {},
      mistakes: Array.isArray(parsed.mistakes) ? parsed.mistakes : [],
      deletedMistakeIds: normalizeDeletedMistakes(parsed.deletedMistakeIds),
      customContent:
        parsed.customContent && typeof parsed.customContent === 'object'
          ? parsed.customContent
          : {},
      chatSessions:
        parsed.chatSessions && typeof parsed.chatSessions === 'object'
          ? parsed.chatSessions
          : {},
      updatedAt: Number(parsed.updatedAt) || 0,
    };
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
      localStorage.setItem(getActiveStateKey(), JSON.stringify(state));
      if (!skipCloudSync && userSession?.token && userSession?.user?.role !== 'admin') {
        scheduleCloudProgressSync();
      }
    } catch (e) {
      showToast('Không thể lưu dữ liệu vào trình duyệt (bộ nhớ đầy).', 'error');
    }
  }

  function hasMeaningfulProgress(st) {
    if (!st || typeof st !== 'object') return false;
    if (st.srs && Object.keys(st.srs).length > 0) return true;
    if (st.masteredGrammar && Object.values(st.masteredGrammar).some(Boolean)) return true;
    if (st.mockScores && Object.values(st.mockScores).some((arr) => Array.isArray(arr) && arr.length > 0)) {
      return true;
    }
    if (Array.isArray(st.mistakes) && st.mistakes.length > 0) return true;
    if (st.streak && Number(st.streak.count) > 0) return true;
    if (st.customContent && typeof st.customContent === 'object') {
      const hasCustom = Object.values(st.customContent).some(
        (b) =>
          b &&
          typeof b === 'object' &&
          ((Array.isArray(b.vocab) && b.vocab.length) ||
            (Array.isArray(b.grammar) && b.grammar.length) ||
            (Array.isArray(b.confusables) && b.confusables.length) ||
            (Array.isArray(b.mockQuestions) && b.mockQuestions.length) ||
            (Array.isArray(b.news) && b.news.length))
      );
      if (hasCustom) return true;
    }
    return false;
  }

  function mergeLearningStates(localRaw, remoteRaw) {
    const local = normalizeStateObject(localRaw);
    const remote = normalizeStateObject(remoteRaw);
    const preferRemoteUi = remote.updatedAt > local.updatedAt;
    const out = getDefaultState();

    out.activeLevel = preferRemoteUi ? remote.activeLevel : local.activeLevel;
    out.activeTopic = preferRemoteUi ? remote.activeTopic : local.activeTopic;
    out.hidePinyin = preferRemoteUi ? remote.hidePinyin : local.hidePinyin;
    out.hideMeaning = preferRemoteUi ? remote.hideMeaning : local.hideMeaning;
    out.updatedAt = Math.max(local.updatedAt, remote.updatedAt);

    // Streak: giữ ngày mới hơn, cùng ngày lấy count cao hơn
    const lDate = local.streak?.lastStudyDate || '';
    const rDate = remote.streak?.lastStudyDate || '';
    const lCount = Number(local.streak?.count) || 0;
    const rCount = Number(remote.streak?.count) || 0;
    if (rDate > lDate) {
      out.streak = { count: rCount, lastStudyDate: rDate || null };
    } else if (lDate > rDate) {
      out.streak = { count: lCount, lastStudyDate: lDate || null };
    } else {
      out.streak = {
        count: Math.max(lCount, rCount),
        lastStudyDate: lDate || rDate || null,
      };
    }

    // SRS: hợp nhất và giữ bản có lastRated mới nhất
    [local.srs, remote.srs].forEach((src) => {
      Object.entries(src || {}).forEach(([k, v]) => {
        if (!v || typeof v !== 'object') return;
        const cur = out.srs[k];
        if (!cur || (Number(v.lastRated) || 0) >= (Number(cur.lastRated) || 0)) {
          out.srs[k] = v;
        }
      });
    });

    // Ngữ pháp đã nắm
    [local.masteredGrammar, remote.masteredGrammar].forEach((src) => {
      Object.entries(src || {}).forEach(([k, v]) => {
        if (v) out.masteredGrammar[k] = true;
      });
    });

    // Điểm thi thử theo cấp độ
    [1, 2, 3, 4, 5, 6].forEach((lvl) => {
      const key = String(lvl);
      const combined = [
        ...(Array.isArray(local.mockScores[key]) ? local.mockScores[key] : []),
        ...(Array.isArray(remote.mockScores[key]) ? remote.mockScores[key] : []),
      ];
      if (!combined.length) return;
      const seen = new Set();
      const deduped = [];
      combined.forEach((s) => {
        if (!s || typeof s !== 'object') return;
        const sig = `${s.date || ''}|${s.skill || ''}|${s.score ?? ''}|${s.total ?? ''}`;
        if (!seen.has(sig)) {
          seen.add(sig);
          deduped.push(s);
        }
      });
      deduped.sort((a, b) => String(a.date || '').localeCompare(String(b.date || '')));
      out.mockScores[key] = deduped;
    });

    // Lịch sử xóa lỗi sai (tombstones)
    const delMap = { ...(local.deletedMistakeIds || {}) };
    Object.entries(remote.deletedMistakeIds || {}).forEach(([k, ts]) => {
      const n = Number(ts) || 0;
      if (n > (Number(delMap[k]) || 0)) delMap[k] = n;
    });
    out.deletedMistakeIds = normalizeDeletedMistakes(delMap);

    // Sổ lỗi sai (giữ bản mới hơn, tôn trọng tombstone xóa nếu xóa sau wrongAt)
    const mistakeMap = new Map();
    [...local.mistakes, ...remote.mistakes].forEach((m) => {
      if (!m || !m.id) return;
      const wrongTs = Date.parse(m.wrongAt || '') || 0;
      const delTs = Number(out.deletedMistakeIds[m.id]) || 0;
      if (delTs > wrongTs) return;
      const prev = mistakeMap.get(m.id);
      const prevTs = prev ? Date.parse(prev.wrongAt || '') || 0 : -1;
      if (!prev || wrongTs >= prevTs) {
        mistakeMap.set(m.id, m);
      }
    });
    out.mistakes = Array.from(mistakeMap.values()).sort(
      (a, b) => (Date.parse(b.wrongAt || '') || 0) - (Date.parse(a.wrongAt || '') || 0)
    );

    // Custom content (HSK 1-6)
    [1, 2, 3, 4, 5, 6].forEach((lvl) => {
      const key = String(lvl);
      const lBucket = local.customContent[key] || local.customContent[lvl];
      const rBucket = remote.customContent[key] || remote.customContent[lvl];
      if (!lBucket && !rBucket) return;
      const target = {
        vocab: [...(Array.isArray(lBucket?.vocab) ? lBucket.vocab : [])],
        grammar: [...(Array.isArray(lBucket?.grammar) ? lBucket.grammar : [])],
        confusables: [...(Array.isArray(lBucket?.confusables) ? lBucket.confusables : [])],
        mockQuestions: [...(Array.isArray(lBucket?.mockQuestions) ? lBucket.mockQuestions : [])],
        news: [...(Array.isArray(lBucket?.news) ? lBucket.news : [])],
        updatedAt: lBucket?.updatedAt || null,
      };
      if (rBucket && typeof rBucket === 'object') {
        mergeCustomArrays(target, rBucket);
        if (rBucket.updatedAt && (!target.updatedAt || rBucket.updatedAt > target.updatedAt)) {
          target.updatedAt = rBucket.updatedAt;
        }
      }
      out.customContent[key] = target;
    });

    // Chat sessions (giữ phiên mới hơn hoặc nhiều tin nhắn hơn)
    [1, 2, 3, 4, 5, 6].forEach((lvl) => {
      const key = String(lvl);
      const lc = local.chatSessions[key] || local.chatSessions[lvl];
      const rc = remote.chatSessions[key] || remote.chatSessions[lvl];
      if (!lc && !rc) return;
      if (!lc) {
        out.chatSessions[key] = rc;
      } else if (!rc) {
        out.chatSessions[key] = lc;
      } else {
        const lTs = Number(lc.updatedAt) || 0;
        const rTs = Number(rc.updatedAt) || 0;
        if (rTs > lTs) {
          out.chatSessions[key] = rc;
        } else if (lTs > rTs) {
          out.chatSessions[key] = lc;
        } else {
          const lLen = Array.isArray(lc.messages) ? lc.messages.length : 0;
          const rLen = Array.isArray(rc.messages) ? rc.messages.length : 0;
          out.chatSessions[key] = rLen > lLen ? rc : lc;
        }
      }
    });

    return out;
  }

  function prepareCloudSyncPayload(srcState) {
    const clean = normalizeStateObject(JSON.parse(JSON.stringify(srcState || {})));
    const encoder = typeof TextEncoder !== 'undefined' ? new TextEncoder() : null;
    const byteLen = (obj) => {
      const str = JSON.stringify(obj);
      return encoder ? encoder.encode(str).byteLength : str.length * 2;
    };

    const trimChats = (limit) => {
      if (!clean.chatSessions || typeof clean.chatSessions !== 'object') return;
      Object.keys(clean.chatSessions).forEach((k) => {
        const sess = clean.chatSessions[k];
        if (sess && Array.isArray(sess.messages) && sess.messages.length > limit) {
          sess.messages = sess.messages.slice(-limit);
        }
      });
    };

    trimChats(12);
    if (byteLen(clean) > 220000) trimChats(4);
    if (byteLen(clean) > 220000) clean.chatSessions = {};
    if (byteLen(clean) > 220000 && Array.isArray(clean.mistakes) && clean.mistakes.length > 150) {
      clean.mistakes = clean.mistakes.slice(0, 150);
    }
    return clean;
  }

  function loadApiConfig() {
    const base = { apiKey: '', proxyUrl: '', model: DEFAULT_GEMINI_MODEL, useGrounding: false };
    try {
      const raw = localStorage.getItem(API_CONFIG_KEY);
      if (!raw) return base;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return base;
      const apiKey = typeof parsed.apiKey === 'string' ? parsed.apiKey.trim() : '';
      let model = VALID_GEMINI_MODELS.includes(parsed.model)
        ? parsed.model
        : DEFAULT_GEMINI_MODEL;
      if (!apiKey && (model === 'gemini-2.5-flash' || model === 'gemini-2.5-pro')) {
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

  function applyAuthGate() {
    const locked = !isAuthenticated();
    document.body.classList.toggle('auth-locked', locked);
    if (locked) {
      if ($('input-login-password')) $('input-login-password').value = '';
      if ($('panel-auth-register')?.classList.contains('hidden')) {
        $('tab-auth-login')?.classList.add('active');
        $('tab-auth-register')?.classList.remove('active');
      }
    }
  }

  function applyRoleUI() {
    const admin = isAdmin();
    document.body.classList.toggle('role-admin', admin);
    const btn = $('btn-role-auth');
    if (btn) {
      btn.classList.toggle('is-admin', admin);
      btn.textContent = admin ? '🛡️ Admin (Đăng xuất)' : '🔐 Admin';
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
          return;
        }
      }
    } catch (_) {}
    clearAdminSession();
    applyRoleUI();
  }

  function logoutAdmin() {
    clearAdminSession();
    closeApiModal();
    closeAdminUsersModal();
    applyRoleUI();
    applyAuthUI();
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
    const btn = $('btn-user-auth');
    if (btn) {
      btn.classList.toggle('is-logged-in', loggedIn);
      if (loggedIn) {
        const label = userSession.user.displayName || userSession.user.username;
        btn.textContent = `👤 ${label}`;
        btn.title = `Tài khoản: @${userSession.user.username} (bấm để xem hoặc đồng bộ)`;
      } else {
        btn.textContent = '👤 Tài khoản';
        btn.title = 'Thông tin tài khoản học tập';
      }
    }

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
        updateSyncStatusLabel(`☁️ Đã đồng bộ lúc ${timeStr}`);
      } else {
        updateSyncStatusLabel('☁️ Sẵn sàng đồng bộ tiến độ học');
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
    if (!isUserLoggedIn()) {
      applyAuthGate();
      return;
    }
    const modal = $('modal-user-auth');
    if (!modal) return;
    if ($('change-pass-status')) {
      $('change-pass-status').textContent = '';
      $('change-pass-status').className = 'api-test-status';
    }
    $('panel-change-password')?.classList.add('hidden');
    applyAuthUI();
    modal.classList.remove('hidden');
  }

  function closeUserAuthModal() {
    const modal = $('modal-user-auth');
    if (modal) modal.classList.add('hidden');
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
    updateSyncStatusLabel('☁️ Đang lưu lên đám mây...');
    try {
      const syncState = prepareCloudSyncPayload(state);
      const res = await fetch(`${proxyUrl}/user/progress`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${userSession.token}`,
        },
        body: JSON.stringify({ state: syncState }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.ok) {
        throw new Error(data?.error?.message || 'Không thể đồng bộ tiến độ.');
      }
      lastCloudSyncAt = data.updatedAt || Date.now();
      const timeStr = new Date(lastCloudSyncAt).toLocaleTimeString('vi-VN', {
        hour: '2-digit',
        minute: '2-digit',
      });
      updateSyncStatusLabel(`☁️ Đã đồng bộ lúc ${timeStr}`);
      if (!silent) showToast('Đã đồng bộ tiến độ học lên đám mây!', 'success');
      return true;
    } catch (err) {
      updateSyncStatusLabel('⚠️ Chưa đồng bộ được (sẽ thử lại sau)');
      if (!silent) showToast(`Đồng bộ thất bại: ${err.message}`, 'error');
      return false;
    }
  }

  async function pullCloudProgress(opts = {}) {
    if (!isUserLoggedIn()) return false;
    const proxyUrl = getEffectiveProxyUrl();
    if (!proxyUrl) return false;
    updateSyncStatusLabel('☁️ Đang tải tiến độ từ đám mây...');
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
          applyAuthUI();
          renderAll();
          if (mergedStr !== remoteStr) {
            await pushCloudProgress(true);
          }
        } else {
          state = remoteNormalized;
          saveState(true);
          lastCloudSyncAt = data.updatedAt || Date.now();
          applyAuthUI();
          renderAll();
        }
        return true;
      }
      if (opts.uploadLocalIfCloudEmpty) {
        await pushCloudProgress(true);
      } else {
        updateSyncStatusLabel('☁️ Tài khoản mới (chưa có dữ liệu cũ)');
      }
      return true;
    } catch (_) {
      updateSyncStatusLabel('⚠️ Không thể kết nối đồng bộ');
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
        saveAdminSession({ token: data.token, expiresAt: data.expiresAt });
        currentRole = 'admin';
        state = loadState();
        applyRoleUI();
        applyAuthUI();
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
      currentRole = 'user';
      saveUserSession({
        token: data.token,
        expiresAt: data.expiresAt,
        user: data.user,
      });
      state = loadState();
      applyRoleUI();
      applyAuthUI();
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
        statusEl.textContent = `❌ ${err.message}`;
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
      currentRole = 'user';
      saveUserSession({
        token: data.token,
        expiresAt: data.expiresAt,
        user: data.user,
      });
      state = loadState();
      saveState(true);
      await pushCloudProgress(true);
      applyRoleUI();
      applyAuthUI();
      renderAll();
      if ($('input-reg-password')) $('input-reg-password').value = '';
      if ($('input-reg-confirm')) $('input-reg-confirm').value = '';
      if (statusEl) {
        statusEl.textContent = '';
        statusEl.className = 'api-test-status';
      }
      showToast(`Tạo tài khoản thành công! Chào ${data.user?.displayName || username}.`, 'success');
    } catch (err) {
      setErr(`❌ ${err.message}`);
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
    closeUserAuthModal();
    state = loadState();
    applyAuthUI();
    applyRoleUI();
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
        statusEl.textContent = '✅ Đã đổi mật khẩu thành công!';
        statusEl.className = 'api-test-status success';
      }
      showToast('Đã đổi mật khẩu thành công!', 'success');
    } catch (err) {
      setErr(`❌ ${err.message}`);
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
        statusEl.textContent = `❌ ${err.message}`;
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
              <span class="admin-stat-chip">📘 HSK ${Number(s.activeLevel) || 1}</span>
              <span class="admin-stat-chip">🔥 ${Number(s.streak) || 0} ngày</span>
              <span class="admin-stat-chip">🃏 ${Number(s.masteredVocab) || 0} từ</span>
              <span class="admin-stat-chip">📐 ${Number(s.masteredGrammar) || 0} ngữ pháp</span>
              <span class="admin-stat-chip">📝 ${Number(s.examsCount) || 0} đề</span>
              <span class="admin-stat-chip">⚠️ ${Number(s.mistakesCount) || 0} lỗi sai</span>
            </div>

            <div class="admin-user-actions">
              <button
                type="button"
                class="btn btn-outline btn-sm"
                data-open-reset="${escapeHtml(u.id)}"
              >
                🔑 Đặt lại MK
              </button>
              <button
                type="button"
                class="btn btn-outline btn-sm"
                data-open-delete="${escapeHtml(u.id)}"
              >
                🗑️ Xóa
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
        statusEl.textContent = `✅ Đã đặt lại mật khẩu cho @${data.username}.`;
        statusEl.className = 'api-test-status success';
      }
      renderAdminUsersList();
      showToast(`Đã đặt lại mật khẩu cho @${data.username}!`, 'success');
    } catch (err) {
      if (statusEl) {
        statusEl.textContent = `❌ ${err.message}`;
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
        statusEl.textContent = `✅ Đã xóa tài khoản @${username || data.username}.`;
        statusEl.className = 'api-test-status success';
      }
      renderAdminUsersList();
      showToast(`Đã xóa tài khoản @${username || data.username}.`, 'info');
    } catch (err) {
      if (statusEl) {
        statusEl.textContent = `❌ ${err.message}`;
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
    const mergeBy = (arrTarget, arrInc, keyFn) => {
      if (!Array.isArray(arrInc)) return;
      const seen = new Set(arrTarget.map(keyFn));
      arrInc.forEach((item) => {
        if (!item || typeof item !== 'object') return;
        const k = keyFn(item);
        if (k && !seen.has(k)) {
          seen.add(k);
          arrTarget.push(item);
        }
      });
    };
    mergeBy(target.vocab, incoming.vocab, (v) => v.hanzi || v.id);
    mergeBy(target.grammar, incoming.grammar, (g) => g.title || g.id);
    mergeBy(target.confusables, incoming.confusables, (c) => c.pair || c.id);
    mergeBy(target.mockQuestions, incoming.mockQuestions, (q) => q.prompt || q.id);
    mergeBy(target.news, incoming.news, (n) => n.title || n.id);
  }

  function getLevelData(level) {
    const base = (typeof HSK_DEFAULT_DATA !== 'undefined' && HSK_DEFAULT_DATA[level]) || {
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
    const news = [...(base.news || []), ...(Array.isArray(custom.news) ? custom.news : [])];

    const topicSet = new Set(Array.isArray(base.topics) ? base.topics : []);
    vocab.forEach((v) => {
      if (v.topic) topicSet.add(v.topic);
    });

    return {
      ...base,
      vocab,
      grammar,
      confusables,
      mockQuestions,
      news,
      topics: Array.from(topicSet),
      updatedAt: custom.updatedAt || null,
    };
  }

  // --------------------------------------------------------------------------
  // Speech Synthesis (zh-CN)
  // --------------------------------------------------------------------------
  function extractChineseForSpeech(text) {
    let s = String(text || '');
    s = s.replace(/\([^)]*\)/g, ' ').replace(/（[^）]*）/g, ' ');
    s = s.replace(/\s*\/\s*/g, '，');
    return s
      .replace(/[^0-9\u4e00-\u9fff\u3000-\u303f\uff00-\uffef，。？！、；：\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  let ttsAudioEl = null;
  let ttsPlaySeq = 0;

  function splitTextForAudioTts(text, maxLen = 150) {
    const clean = String(text || '').trim();
    if (!clean) return [];
    if (clean.length <= maxLen) return [clean];

    const parts = clean
      .split(/(?<=[。！？!?；;\n])/)
      .map((s) => s.trim())
      .filter(Boolean);
    const chunks = [];
    let current = '';

    const pushCurrent = () => {
      if (current) {
        chunks.push(current);
        current = '';
      }
    };

    for (let i = 0; i < parts.length; i += 1) {
      const part = parts[i];
      if (part.length > maxLen) {
        pushCurrent();
        for (let offset = 0; offset < part.length; offset += maxLen) {
          chunks.push(part.slice(offset, offset + maxLen));
        }
        continue;
      }
      if (!current) {
        current = part;
      } else if (current.length + 1 + part.length <= maxLen) {
        current += ` ${part}`;
      } else {
        pushCurrent();
        current = part;
      }
    }
    pushCurrent();
    return chunks;
  }

  function playAudioTtsFallback(cleanText, rate = 1.0) {
    const chunks = splitTextForAudioTts(cleanText, 150);
    if (!chunks.length) return;

    const proxyUrl = getEffectiveProxyUrl();
    if (!proxyUrl) {
      showToast('Không thể phát âm trên trình duyệt này.', 'error');
      return;
    }

    ttsPlaySeq += 1;
    const mySeq = ttsPlaySeq;
    const safeRate = Math.min(2.0, Math.max(0.5, Number(rate) || 1.0));
    let errorShown = false;

    if (!ttsAudioEl) {
      ttsAudioEl = new Audio();
      ttsAudioEl.preload = 'auto';
    }

    const notifyError = () => {
      if (mySeq !== ttsPlaySeq || errorShown) return;
      errorShown = true;
      showToast('Không thể phát âm thanh lúc này. Hãy thử mở bằng Chrome/Safari.', 'error');
    };

    const playChunk = (idx) => {
      if (mySeq !== ttsPlaySeq || idx >= chunks.length) return;
      const chunk = chunks[idx];
      const audioUrl = `${proxyUrl}/tts?lang=zh-CN&text=${encodeURIComponent(chunk)}`;

      ttsAudioEl.onended = () => {
        if (mySeq !== ttsPlaySeq) return;
        playChunk(idx + 1);
      };
      ttsAudioEl.onerror = () => {
        notifyError();
      };
      ttsAudioEl.src = audioUrl;
      ttsAudioEl.playbackRate = safeRate;

      const p = ttsAudioEl.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {
          notifyError();
        });
      }
    };

    playChunk(0);
  }

  function speakChinese(text, rate = 1.0) {
    let clean = String(text || '').trim();
    if (/[\u4e00-\u9fff]/.test(clean)) {
      clean = clean
        .replace(/\([^)\u4e00-\u9fff]*\)/g, ' ')
        .replace(/（[^）\u4e00-\u9fff]*）/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
    }
    if (!clean) return;

    stopSpeaking();

    const ua = navigator.userAgent || '';
    const isInAppWebView =
      /(Zalo|FBAN|FBAV|Messenger|Instagram|Line|MicroMessenger|BytedanceWebview|TikTok|; wv\))/i.test(
        ua
      );
    const hasSpeech =
      'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';

    if (!hasSpeech) {
      playAudioTtsFallback(clean, rate);
      return;
    }

    try {
      const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
      const zhVoice =
        voices.find((v) => v.lang && v.lang.toLowerCase() === 'zh-cn') ||
        voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('zh'));

      if (isInAppWebView && !zhVoice) {
        playAudioTtsFallback(clean, rate);
        return;
      }

      const utter = new SpeechSynthesisUtterance(clean);
      utter.lang = 'zh-CN';
      utter.rate = rate;
      if (zhVoice) utter.voice = zhVoice;
      utter.onerror = (ev) => {
        if (ev && (ev.error === 'interrupted' || ev.error === 'canceled')) return;
        playAudioTtsFallback(clean, rate);
      };
      window.speechSynthesis.speak(utter);
    } catch (_) {
      playAudioTtsFallback(clean, rate);
    }
  }

  function stopSpeaking() {
    ttsPlaySeq += 1;
    if (ttsAudioEl) {
      try {
        ttsAudioEl.pause();
        ttsAudioEl.onended = null;
        ttsAudioEl.onerror = null;
        ttsAudioEl.removeAttribute('src');
        ttsAudioEl.load();
      } catch (_) {}
    }
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch (_) {}
    }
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
      btnPinyin.textContent = state.hidePinyin ? '👁️ Hiện Pinyin' : '🙈 Ẩn Pinyin';
    }

    const btnMeaning = $('btn-toggle-meaning');
    if (btnMeaning) {
      btnMeaning.classList.toggle('active', !state.hideMeaning);
      btnMeaning.setAttribute('aria-pressed', String(!state.hideMeaning));
      btnMeaning.textContent = state.hideMeaning ? '👁️ Hiện Nghĩa' : '🙈 Ẩn Nghĩa';
    }

    const streakBadge = $('streak-badge');
    if (streakBadge) {
      const count = getEffectiveStreakCount();
      streakBadge.textContent = `🔥 ${count} ngày`;
      streakBadge.title = state.streak?.lastStudyDate
        ? `Học gần nhất: ${state.streak.lastStudyDate}`
        : 'Hãy hoàn thành 1 thẻ hoặc bài tập để tính chuỗi ngày học!';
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
      $('level-band-badge').textContent = `${data.band || ''} • Mục tiêu ${data.targetVocab} từ`;
    }

    // Vocab mastery & due count
    const totalVocab = data.vocab.length;
    let masteredVocab = 0;
    let dueCount = 0;
    data.vocab.forEach((v) => {
      const rec = state.srs[v.id];
      if (rec && rec.level === 'mastered') masteredVocab++;
      if (!rec || (Number(rec.nextReview) || 0) <= now) dueCount++;
    });
    const vocabPct = totalVocab ? Math.round((masteredVocab / totalVocab) * 100) : 0;

    if ($('stat-vocab-progress')) {
      $('stat-vocab-progress').textContent = `${masteredVocab}/${totalVocab} (${vocabPct}%)`;
    }
    if ($('bar-vocab-progress')) {
      $('bar-vocab-progress').style.width = `${vocabPct}%`;
    }
    if ($('stat-due-count')) {
      $('stat-due-count').textContent = `${dueCount} từ`;
    }

    // Grammar mastery
    const totalGrammar = data.grammar.length;
    const masteredGrammarCount = data.grammar.filter((g) => Boolean(state.masteredGrammar[g.id])).length;
    const grammarPct = totalGrammar ? Math.round((masteredGrammarCount / totalGrammar) * 100) : 0;
    if ($('stat-grammar-progress')) {
      $('stat-grammar-progress').textContent = `${masteredGrammarCount}/${totalGrammar} (${grammarPct}%)`;
    }
    if ($('bar-grammar-progress')) {
      $('bar-grammar-progress').style.width = `${grammarPct}%`;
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

  function switchTab(tab) {
    if (activeTab === 'chat' && tab !== 'chat') {
      stopChatMic();
      stopChatReflexTimer();
      stopSpeaking();
    }
    activeTab = tab;
    const tabsEl = $('main-tabs');
    if (tabsEl) {
      tabsEl.querySelectorAll('[data-tab]').forEach((btn) => {
        const isMatch = btn.dataset.tab === tab;
        btn.classList.toggle('active', isMatch);
        btn.setAttribute('aria-selected', String(isMatch));
      });
    }
    const panels = ['flashcards', 'writing', 'grammar', 'mocktest', 'news', 'chat'];
    panels.forEach((p) => {
      const panel = $(`panel-${p}`);
      if (!panel) return;
      const show = p === tab;
      panel.classList.toggle('active', show);
      panel.classList.toggle('hidden', !show);
    });

    if (tab === 'writing') {
      ensureWritingLoaded();
    } else if (tab === 'chat') {
      renderChatPanel();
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

    let list = data.vocab.filter((v) => {
      if (state.activeTopic !== 'all' && v.topic !== state.activeTopic) return false;
      if (search) {
        const hay = `${v.hanzi} ${v.pinyin} ${v.meaning} ${v.topic || ''}`.toLowerCase();
        if (!hay.includes(search)) return false;
      }
      const rec = state.srs[v.id];
      if (mode === 'due') {
        return !rec || (Number(rec.nextReview) || 0) <= now;
      }
      if (mode === 'hard') {
        return Boolean(
          rec && (rec.lapses > 0 || rec.level === 'forgot' || rec.level === 'vague')
        );
      }
      if (mode === 'mastered') {
        return Boolean(rec && rec.level === 'mastered');
      }
      return true;
    });

    fcDeck = list;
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
      if ($('fc-front-hanzi')) $('fc-front-hanzi').textContent = '🎉';
      if ($('fc-front-pinyin')) {
        $('fc-front-pinyin').textContent = 'Không có thẻ nào trong bộ lọc này';
      }
      if ($('fc-back-hanzi')) $('fc-back-hanzi').textContent = '🎉';
      if ($('fc-back-pinyin')) $('fc-back-pinyin').textContent = '';
      if ($('fc-back-pos')) $('fc-back-pos').textContent = '';
      if ($('fc-back-meaning')) {
        $('fc-back-meaning').textContent =
          'Hãy chuyển chế độ sang "Tất cả" hoặc xóa từ khóa tìm kiếm.';
      }
      if ($('fc-back-example')) $('fc-back-example').textContent = '';
      if ($('fc-back-example-pinyin')) $('fc-back-example-pinyin').textContent = '';
      if ($('fc-back-example-meaning')) $('fc-back-example-meaning').textContent = '';
      if ($('fc-back-radical')) $('fc-back-radical').textContent = '';
    } else {
      const srsInfo = getSrsStatusInfo(current.id);
      if ($('fc-srs-badge')) {
        $('fc-srs-badge').textContent = srsInfo.label;
        $('fc-srs-badge').className = `srs-badge ${srsInfo.cls}`;
      }
      if ($('fc-front-hanzi')) $('fc-front-hanzi').textContent = current.hanzi || '';
      if ($('fc-front-pinyin')) $('fc-front-pinyin').textContent = current.pinyin || '';

      if ($('fc-back-hanzi')) $('fc-back-hanzi').textContent = current.hanzi || '';
      if ($('fc-back-pinyin')) $('fc-back-pinyin').textContent = current.pinyin || '';
      if ($('fc-back-pos')) $('fc-back-pos').textContent = current.pos || 'Từ vựng';
      if ($('fc-back-meaning')) $('fc-back-meaning').textContent = current.meaning || '';
      if ($('fc-back-example')) $('fc-back-example').textContent = current.example || '';
      if ($('fc-back-example-pinyin')) {
        $('fc-back-example-pinyin').textContent = current.examplePinyin || '';
      }
      if ($('fc-back-example-meaning')) {
        $('fc-back-example-meaning').textContent = current.exampleMeaning || '';
      }
      if ($('fc-back-radical')) {
        $('fc-back-radical').textContent = current.radicalTip
          ? `🧩 Chiết tự: ${current.radicalTip}`
          : '';
      }
    }

    renderVocabGrid(current?.id);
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
              <span class="vocab-card-hanzi">${escapeHtml(v.hanzi)}</span>
              <span class="srs-badge ${srsInfo.cls}">${escapeHtml(srsInfo.label)}</span>
            </div>
            <div class="vocab-card-pinyin pinyin-toggleable">${escapeHtml(v.pinyin)}</div>
            <div class="vocab-card-meaning meaning-toggleable">${escapeHtml(v.meaning)}</div>
            <div class="vocab-card-meta">
              <span class="vocab-topic-tag">${escapeHtml(v.topic || '')}</span>
              <button type="button" class="btn-icon vocab-speak-btn" data-speak="${escapeHtml(v.hanzi)}" title="Nghe phát âm">🔊</button>
            </div>
          </div>
        `;
      })
      .join('');
  }

  function rateCurrentCard(rating) {
    const current = fcDeck[fcIndex];
    if (!current) {
      showToast('Không có thẻ hiện tại để đánh giá.', 'info');
      return;
    }
    const prev = state.srs[current.id];
    const prevInterval = prev ? Number(prev.intervalDays) || 0 : 0;
    const prevLapses = prev ? Number(prev.lapses) || 0 : 0;

    let level = 'vague';
    let intervalDays = 1;
    let lapses = prevLapses;
    let msg = '';

    if (rating === 'forgot') {
      level = 'forgot';
      intervalDays = 0.007; // ~10 minutes
      lapses = prevLapses + 1;
      msg = `Đã đặt lịch ôn "${current.hanzi}" sau ~10 phút.`;
    } else if (rating === 'vague') {
      level = 'vague';
      intervalDays = prevInterval >= 1 ? Math.max(1, Math.round(prevInterval * 1.5)) : 1;
      msg = `Đã đặt lịch ôn "${current.hanzi}" sau ${intervalDays} ngày.`;
    } else {
      level = 'mastered';
      intervalDays = prevInterval >= 1 ? Math.max(3, Math.round(prevInterval * 2.5)) : 3;
      msg = `Tuyệt vời! "${current.hanzi}" đã thuộc (ôn lại sau ${intervalDays} ngày).`;
    }

    state.srs[current.id] = {
      level,
      intervalDays,
      nextReview: Date.now() + intervalDays * DAY_MS,
      lapses,
      lastRated: Date.now(),
    };

    recordStudyAction();
    saveState();
    showToast(msg, rating === 'mastered' ? 'success' : 'info');

    const mode = $('fc-mode-select')?.value || 'due';
    if (mode !== 'due') {
      fcIndex = (fcIndex + 1) % Math.max(1, fcDeck.length);
    }
    renderDashboard();
    renderFlashcardView();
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
          <span class="hw-info-hanzi">${escapeHtml(hwWord.hanzi)}</span>
          ${hwWord.pinyin ? `<span class="hw-info-pinyin pinyin-toggleable">${escapeHtml(hwWord.pinyin)}</span>` : ''}
          ${hwWord.meaning ? `<span class="hw-info-meaning meaning-toggleable">— ${escapeHtml(hwWord.meaning)}</span>` : ''}
        </div>
        ${hwWord.radicalTip ? `<div class="hw-info-radical">🧩 ${escapeHtml(hwWord.radicalTip)}</div>` : ''}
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
          `<button type="button" class="hw-char-pill ${idx === hwCharIndex ? 'active' : ''}" data-char-idx="${idx}">${escapeHtml(ch)}</button>`
      )
      .join('');
  }

  function loadWritingChar(char) {
    const target = $('hanzi-writer-target');
    const feedback = $('hw-feedback');
    if (!target) return;

    // Always clear previous HanziWriter instance/SVG
    target.innerHTML = '';
    hwInstance = null;

    if (feedback) {
      feedback.textContent = `Đang xem chữ "${char}". Bấm "Viết thử (Quiz)" để tự luyện nét trên khung 田字格.`;
      feedback.className = 'hw-feedback';
    }

    if (typeof HanziWriter === 'undefined') {
      target.innerHTML = `
        <div class="hw-fallback">
          <div class="hw-fallback-char">${escapeHtml(char)}</div>
          <p class="hw-fallback-msg">Không thể tải thư viện Hanzi Writer (kiểm tra kết nối CDN). Bạn vẫn có thể xem chữ mẫu và luyện đọc.</p>
        </div>
      `;
      return;
    }

    const boxSize = Math.min(target.clientWidth || 280, 280);
    hwInstance = HanziWriter.create('hanzi-writer-target', char, {
      width: boxSize,
      height: boxSize,
      padding: 16,
      showOutline: hwOutlineVisible,
      strokeAnimationSpeed: 1,
      delayBetweenStrokes: 180,
      strokeColor: '#0f172a',
      radicalColor: '#dc2626',
      outlineColor: '#cbd5e1',
      drawingColor: '#0d9488',
      drawingWidth: 20,
      showHintAfterMisses: 2,
      highlightOnComplete: true,
    });
  }

  function startHwQuiz() {
    const feedback = $('hw-feedback');
    if (!hwInstance) {
      showToast('Hanzi Writer chưa sẵn sàng để chấm nét.', 'error');
      return;
    }
    const char = hwChars[hwCharIndex] || '';
    if (feedback) {
      feedback.textContent = `Hãy dùng chuột hoặc ngón tay viết chữ "${char}" theo đúng thứ tự nét...`;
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
        recordStudyAction();
        if (feedback) {
          feedback.textContent = `🎉 Hoàn thành chữ "${summaryData.character}"! Tổng số lần sai: ${summaryData.totalMistakes}.`;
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
                      <span class="hanzi">${escapeHtml(ex.hanzi)}</span>
                      <button type="button" class="btn-icon grammar-speak-btn" data-speak="${escapeHtml(ex.hanzi)}" title="Nghe ví dụ">🔊</button>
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
                <div class="grammar-examples">${examplesHtml}</div>
                <div class="grammar-card-actions">
                  <button type="button" class="btn btn-sm ${mastered ? 'btn-jade' : 'btn-outline'}" data-grammar-toggle="${escapeHtml(g.id)}">
                    ${mastered ? '✅ Đã nắm vững' : '⬜ Đánh dấu đã nắm vững'}
                  </button>
                  <button type="button" class="btn btn-sm btn-jade-soft" data-grammar-ai="${escapeHtml(g.id)}">
                    🤖 AI Giải thích thêm ví dụ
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
                      <button type="button" class="btn-icon" data-speak="${escapeHtml(extractChineseForSpeech(c.left?.term))}" title="Nghe phát âm">🔊</button>
                    </div>
                    <p class="confusable-usage">${escapeHtml(c.left?.usage || '')}</p>
                    <div class="confusable-example">
                      <span class="hanzi">${escapeHtml(c.left?.example || '')}</span>
                      <button type="button" class="btn-icon" data-speak="${escapeHtml(extractChineseForSpeech(c.left?.example))}" title="Nghe ví dụ">🔊</button>
                    </div>
                  </div>
                  <div class="right compare-side">
                    <div class="confusable-term-row">
                      <span class="compare-word">${escapeHtml(c.right?.term || '')}</span>
                      <button type="button" class="btn-icon" data-speak="${escapeHtml(extractChineseForSpeech(c.right?.term))}" title="Nghe phát âm">🔊</button>
                    </div>
                    <p class="confusable-usage">${escapeHtml(c.right?.usage || '')}</p>
                    <div class="confusable-example">
                      <span class="hanzi">${escapeHtml(c.right?.example || '')}</span>
                      <button type="button" class="btn-icon" data-speak="${escapeHtml(extractChineseForSpeech(c.right?.example))}" title="Nghe ví dụ">🔊</button>
                    </div>
                  </div>
                </div>
                <div class="confusable-tip">💡 ${escapeHtml(c.summary)}</div>
              </article>
            `
          )
          .join('');
      }
    }
  }

  // --------------------------------------------------------------------------
  // Panel 4: Mock Test & Mistake Notebook
  // --------------------------------------------------------------------------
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
  }

  function startMockExam() {
    const data = getLevelData(state.activeLevel);
    const skill = $('mock-skill-select')?.value || 'all';
    const durationMode = $('mock-duration-select')?.value || 'official';

    let questions = data.mockQuestions.filter((q) => (skill === 'all' ? true : q.skill === skill));
    if (!questions.length) {
      showToast('Không có câu hỏi cho kỹ năng đã chọn.', 'error');
      return;
    }

    // Clone answers state cleanly
    const answers = {};
    questions.forEach((q) => {
      if (q.subType === 'word_order') answers[q.id] = []; // array of word indices
      else if (q.subType === 'keyword_essay') answers[q.id] = '';
      else answers[q.id] = null;
    });

    const totalSec = durationMode === 'quick' ? 15 * 60 : (Number(data.examMinutes) || 40) * 60;
    if (activeExam?.timerId) clearInterval(activeExam.timerId);

    activeExam = {
      level: state.activeLevel,
      skill,
      durationMode,
      questions,
      answers,
      remainingSeconds: totalSec,
      timerId: null,
    };

    renderExamQuestions();
    updateExamHeader();
    showMockView('active');

    activeExam.timerId = setInterval(() => {
      if (!activeExam) return;
      activeExam.remainingSeconds = Math.max(0, activeExam.remainingSeconds - 1);
      updateExamTimerDisplay();
      if (activeExam.remainingSeconds === 0) {
        showToast('Hết giờ! Hệ thống tự động nộp bài.', 'info');
        submitMockExam();
      }
    }, 1000);
  }

  function updateExamTimerDisplay() {
    const timerEl = $('exam-timer');
    if (!timerEl || !activeExam) return;
    const sec = activeExam.remainingSeconds;
    const mins = Math.floor(sec / 60);
    const rem = sec % 60;
    timerEl.textContent = `⏱️ ${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
    timerEl.classList.toggle('timer-warning', sec <= 120);
  }

  function updateExamHeader() {
    updateExamTimerDisplay();
    const progEl = $('exam-progress-text');
    if (!progEl || !activeExam) return;
    const total = activeExam.questions.length;
    const answered = activeExam.questions.filter((q) => {
      const a = activeExam.answers[q.id];
      if (q.subType === 'word_order') return Array.isArray(a) && a.length > 0;
      if (q.subType === 'keyword_essay') return typeof a === 'string' && a.trim().length > 0;
      return a !== null && a !== undefined;
    }).length;
    progEl.textContent = `Đã làm ${answered} / ${total} câu`;
  }

  function skillBadgeLabel(skill, subType) {
    if (skill === 'listening') return '🎧 Nghe hiểu';
    if (skill === 'reading') {
      if (subType === 'fill_blank') return '📖 Đọc — Điền từ';
      if (subType === 'sentence_order') return '📖 Đọc — Sắp xếp câu';
      return '📖 Đọc — Đọc hiểu đoạn văn';
    }
    if (subType === 'word_order') return '✍️ Viết — Sắp xếp từ thành câu';
    return '✍️ Viết — Viết đoạn văn theo từ khóa';
  }

  function renderExamQuestions() {
    const container = $('exam-questions-container');
    if (!container || !activeExam) return;

    container.innerHTML = activeExam.questions
      .map((q, idx) => {
        const num = idx + 1;
        const badge = skillBadgeLabel(q.skill, q.subType);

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
          return `
            <div class="exam-question-card" data-qid="${escapeHtml(q.id)}">
              <div class="question-meta-row">
                <span class="pill-badge">Câu ${num}</span>
                <span class="pill-badge">${badge}</span>
              </div>
              <div class="exam-audio-bar">
                <button type="button" class="btn btn-primary btn-sm" data-speak="${escapeHtml(q.audioText || '')}" data-rate="1">🔊 Nghe (1.0x)</button>
                <button type="button" class="btn btn-outline btn-sm" data-speak="${escapeHtml(q.audioText || '')}" data-rate="0.75">🐢 Nghe chậm (0.75x)</button>
              </div>
              <p class="question-prompt">${escapeHtml(q.prompt)}</p>
              <div class="options-list">${optsHtml}</div>
            </div>
          `;
        }

        if (q.skill === 'reading') {
          const optsHtml = (q.options || [])
            .map(
              (opt, oIdx) => `
              <button type="button" class="option-pill ${activeExam.answers[q.id] === oIdx ? 'selected' : ''}" data-qid="${escapeHtml(q.id)}" data-opt-idx="${oIdx}">
                <span class="opt-letter">${String.fromCharCode(65 + oIdx)}.</span>
                <span class="opt-text">${escapeHtml(opt)}</span>
              </button>`
            )
            .join('');
          return `
            <div class="exam-question-card" data-qid="${escapeHtml(q.id)}">
              <div class="question-meta-row">
                <span class="pill-badge">Câu ${num}</span>
                <span class="pill-badge">${badge}</span>
              </div>
              ${q.passage ? `<div class="question-passage">${escapeHtml(q.passage)}</div>` : ''}
              <p class="question-prompt">${escapeHtml(q.prompt)}</p>
              ${q.promptPinyin ? `<p class="exam-q-pinyin pinyin-toggleable">${escapeHtml(q.promptPinyin)}</p>` : ''}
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

          return `
            <div class="exam-question-card" data-qid="${escapeHtml(q.id)}">
              <div class="question-meta-row">
                <span class="pill-badge">Câu ${num}</span>
                <span class="pill-badge">${badge}</span>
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

        // keyword_essay
        const userText = String(activeExam.answers[q.id] || '');
        const kwBadges = (q.keywords || [])
          .map((kw) => {
            const hit = userText.includes(kw);
            return `<span class="keyword-badge ${hit ? 'matched' : ''}">${hit ? '✓ ' : ''}${escapeHtml(kw)}</span>`;
          })
          .join('');
        return `
          <div class="exam-question-card" data-qid="${escapeHtml(q.id)}">
            <div class="question-meta-row">
              <span class="pill-badge">Câu ${num}</span>
              <span class="pill-badge">${badge}</span>
            </div>
            <p class="question-prompt">${escapeHtml(q.prompt)}</p>
            <div class="keyword-list" id="kw-row-${escapeHtml(q.id)}">${kwBadges}</div>
            <textarea class="exam-essay-textarea" rows="4" data-essay-qid="${escapeHtml(q.id)}" placeholder="Nhập câu hoặc đoạn văn tiếng Trung có chứa các từ khóa trên...">${escapeHtml(userText)}</textarea>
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

    let score = 0;
    const total = exam.questions.length;
    const reviewItems = [];

    exam.questions.forEach((q) => {
      const evalRes = evaluateExamQuestion(q, exam.answers[q.id]);
      if (evalRes.isCorrect) {
        score++;
      } else {
        // Push deduplicated mistake into state.mistakes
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
        if (state.deletedMistakeIds && typeof state.deletedMistakeIds === 'object') {
          delete state.deletedMistakeIds[q.id];
        }
        const existingIdx = state.mistakes.findIndex((m) => m.id === q.id);
        if (existingIdx >= 0) {
          state.mistakes[existingIdx] = mistakeEntry;
        } else {
          state.mistakes.unshift(mistakeEntry);
        }
      }
      reviewItems.push({ q, evalRes });
    });

    const lvlKey = String(exam.level);
    if (!Array.isArray(state.mockScores[lvlKey])) state.mockScores[lvlKey] = [];
    state.mockScores[lvlKey].push({
      date: new Date().toISOString(),
      score,
      total,
      skill: exam.skill,
    });

    recordStudyAction();
    saveState();
    renderDashboard();
    renderExamResults(exam.level, score, total, reviewItems);
    showMockView('results');
    showToast(`Đã nộp bài: ${score}/${total} câu đúng!`, score >= Math.ceil(total * 0.6) ? 'success' : 'info');
  }

  function cancelMockExam() {
    if (activeExam?.timerId) clearInterval(activeExam.timerId);
    activeExam = null;
    stopSpeaking();
    showMockView('lobby');
  }

  function renderExamResults(level, score, total, reviewItems) {
    const pct = total ? Math.round((score / total) * 100) : 0;
    const summaryEl = $('result-summary');
    if (summaryEl) {
      summaryEl.innerHTML = `
        <div class="result-score-card">
          <div class="result-score-big">${score} / ${total} <span>(${pct}%)</span></div>
          <div class="result-score-meta">HSK ${level} • ${pct >= 60 ? '🎉 Đạt yêu cầu!' : '💪 Tiếp tục luyện tập nhé!'}</div>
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
                <span class="review-badge ${evalRes.isCorrect ? 'badge-ok' : 'badge-err'}">${evalRes.isCorrect ? '✅ Đúng' : '❌ Cần xem lại'}</span>
              </div>
              ${q.audioText ? `<div class="review-audio-text">🎧 Script: ${escapeHtml(q.audioText)} <span class="pinyin-toggleable">(${escapeHtml(q.audioPinyin || '')})</span> <button type="button" class="btn-icon" data-speak="${escapeHtml(q.audioText)}">🔊</button></div>` : ''}
              ${q.passage ? `<div class="question-passage">${escapeHtml(q.passage)}</div>` : ''}
              <p class="review-prompt"><strong>Đề:</strong> ${escapeHtml(q.prompt)}</p>
              <div class="review-answers">
                <div><strong>Bài làm của bạn:</strong> ${escapeHtml(evalRes.userDisplay)}</div>
                <div><strong>Đáp án chuẩn / Mẫu:</strong> ${escapeHtml(evalRes.correctDisplay)}</div>
              </div>
              ${kwCheckHtml}
              ${q.explanation ? `<div class="review-explanation">💡 ${escapeHtml(q.explanation)}</div>` : ''}
              ${
                showAiBtn
                  ? `<div class="review-ai-actions">
                      <button type="button" class="btn btn-sm btn-jade-soft" data-review-ai-idx="${idx}">🤖 AI Chấm &amp; Sửa lỗi diễn đạt</button>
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

  function renderMistakesNotebook() {
    const listEl = $('mistakes-list');
    if (!listEl) return;
    if (!state.mistakes.length) {
      listEl.innerHTML = `<div class="empty-state">🎉 Sổ lỗi sai đang trống! Hãy duy trì phong độ nhé.</div>`;
      return;
    }

    listEl.innerHTML = state.mistakes
      .map((m, idx) => {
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
              <span class="pill-badge">HSK ${escapeHtml(m.level)} • ${skillBadgeLabel(m.skill, m.subType)}</span>
              <button type="button" class="btn btn-outline btn-xs" data-mistake-remove="${escapeHtml(m.id)}">✅ Đã khắc phục (Xóa)</button>
            </div>
            ${m.audioText ? `<div class="mistake-audio">🎧 ${escapeHtml(m.audioText)} <button type="button" class="btn-icon" data-speak="${escapeHtml(m.audioText)}">🔊</button></div>` : ''}
            ${m.passage ? `<div class="question-passage">${escapeHtml(m.passage)}</div>` : ''}
            <p class="question-prompt">${escapeHtml(m.prompt)}</p>
            <div class="muted-meta">Lần trước bạn trả lời: <em>${escapeHtml(m.userAnswer || '')}</em></div>
            ${retryHtml}
            <div class="mistake-retry-feedback" id="mistake-feedback-${idx}"></div>
            <div class="mistake-actions-row">
              <button type="button" class="btn btn-sm btn-jade-soft" data-mistake-ai="${idx}">🤖 AI Giải thích chi tiết</button>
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

    const paragraphsHtml = (article.paragraphs || [])
      .map(
        (p, pIdx) => `
        <div class="news-paragraph">
          <div class="news-para-top">
            <p class="news-paragraph-hanzi">${escapeHtml(p.hanzi)}</p>
            <button type="button" class="btn-icon" data-speak-news-para="${pIdx}" title="Đọc đoạn này">🔊</button>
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
          <button type="button" class="btn-icon" data-speak="${escapeHtml(kv.hanzi)}" title="Nghe">🔊</button>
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
        </div>
        <h2 class="news-article-title">${escapeHtml(article.title)}</h2>
        <div class="news-paragraph-pinyin pinyin-toggleable">${escapeHtml(article.titlePinyin || '')}</div>
        <div class="news-paragraph-meaning meaning-toggleable">${escapeHtml(article.titleMeaning || '')}</div>
      </header>
      <section class="news-paragraphs">${paragraphsHtml}</section>
      <section class="news-key-vocab-section">
        <h3 class="section-heading">Từ vựng trọng tâm</h3>
        <div class="news-vocab-chips">${keyVocabHtml}</div>
      </section>
      <section class="news-quiz-box">
        <h3 class="section-heading">Câu hỏi đọc hiểu nhanh</h3>
        ${quizHtml}
      </section>
    `;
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
      timerEl.textContent = `⏱ ${chatReflexRemaining}s`;
      timerEl.classList.toggle('is-urgent', chatReflexRemaining <= 5);
      timerEl.classList.remove('is-timeout');
    } else {
      timerEl.textContent = '⏱ Hết giờ phản xạ — thử trả lời ngay!';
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
      micBtn.textContent = '🎤 Nói';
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
        micBtn.textContent = '⏹ Đang nghe...';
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
                  <span class="hanzi" lang="zh-CN">${escapeHtml(kp.hanzi)}</span>
                  <span class="pinyin-toggleable"> · ${escapeHtml(kp.pinyin || '')}</span>
                  <span class="meaning-toggleable"> — ${escapeHtml(kp.meaning || '')}</span>
                </div>
                <div class="toolbar-group">
                  <button type="button" class="btn btn-outline btn-xs" data-chat-speak="${escapeHtml(kp.hanzi)}">🔊</button>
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
          <strong>📊 Tổng kết phiên phản xạ (${escapeHtml(session.topicTitle || 'Hội thoại')})</strong>
          <div class="muted-meta">Phản xạ trung bình: ${Number.isFinite(avgSec) && avgSec > 0 ? `${escapeHtml(String(avgSec))}s / lượt` : 'Chưa đo'} · ${userTurns} lượt trả lời</div>
        </div>
        <div class="chat-summary-score">${overallScore ? `${overallScore}/100` : 'Thống kê'}</div>
      </div>
      ${
        fluencyVal
          ? `<div class="chat-summary-metrics">
              <div class="chat-summary-metric">⚡ Độ trôi chảy: <strong>${fluencyVal}/10</strong></div>
              <div class="chat-summary-metric">📚 Từ vựng: <strong>${vocabVal}/10</strong></div>
              <div class="chat-summary-metric">📐 Ngữ pháp: <strong>${grammarVal}/10</strong></div>
            </div>`
          : ''
      }
      ${s.strengths ? `<div><strong>✅ Điểm mạnh:</strong> ${escapeHtml(s.strengths)}</div>` : ''}
      ${s.improvements ? `<div><strong>🎯 Cần cải thiện:</strong> ${escapeHtml(s.improvements)}</div>` : ''}
      ${phrasesHtml}
    `;
  }

  function renderChatPanel() {
    const session = getChatSession(state.activeLevel);

    // Scenario sidebar buttons
    const scenEl = $('chat-scenario-list');
    if (scenEl) {
      const activeId = session.messages.length ? session.scenarioId : chatSelectedScenarioId;
      scenEl.innerHTML = CHAT_SCENARIOS.map(
        (sc) => `
        <button
          type="button"
          class="chat-scenario-btn ${sc.id === activeId && !(session.messages.length && session.customTopic) ? 'active' : ''}"
          data-chat-scenario="${escapeHtml(sc.id)}"
        >
          <span class="chat-scenario-title">${escapeHtml(sc.emoji)} ${escapeHtml(sc.title)}</span>
          <span class="chat-scenario-roles">AI: ${escapeHtml(sc.roleAi)} · Bạn: ${escapeHtml(sc.roleUser)}</span>
        </button>`
      ).join('');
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
            <p class="muted-meta">Chọn một chủ đề bên trái (hoặc tự nhập tình huống), chỉnh đồng hồ phản xạ và bấm <strong>🎬 Bắt đầu hội thoại mới</strong>.</p>
          </div>
        `;
      } else {
        const bannerHtml = session.isDemo
          ? `<div class="chat-demo-banner">⚡ Đang chạy ở <strong>chế độ Demo Offline</strong>. Nhập <strong>Gemini API Key</strong> ở góc trên để AI đối đáp tự do mọi chủ đề và sửa lỗi chi tiết từng câu!</div>`
          : '';

        const msgsHtml = session.messages
          .map((m) => {
            if (m.role === 'ai') {
              return `
                <div class="chat-msg is-ai">
                  <div class="chat-bubble">
                    <div class="chat-msg-sender">🤖 ${escapeHtml(session.roleAi || 'Gia sư AI')}</div>
                    <div class="chat-hanzi" lang="zh-CN">${escapeHtml(m.hanzi)}</div>
                    ${m.pinyin ? `<div class="chat-pinyin pinyin-toggleable">${escapeHtml(m.pinyin)}</div>` : ''}
                    ${m.meaning ? `<div class="chat-meaning meaning-toggleable">${escapeHtml(m.meaning)}</div>` : ''}
                    <div class="chat-meta-row">
                      <button type="button" class="btn btn-outline btn-xs" data-chat-speak="${escapeHtml(m.hanzi)}">🔊 Nghe</button>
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
                    <span>✨ Góp ý phản xạ</span>
                    ${fb.score !== undefined ? `<span class="pill-badge">${fb.score}/10</span>` : ''}
                  </div>
                  ${
                    fb.correction
                      ? `<div class="chat-feedback-correction">
                          <span lang="zh-CN">👉 ${escapeHtml(fb.correction)}</span>
                          <button type="button" class="btn btn-outline btn-xs" data-chat-speak="${escapeHtml(fb.correction)}">🔊</button>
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
                  <div class="chat-msg-sender">🧑 Bạn (${escapeHtml(session.roleUser || 'Học viên')})</div>
                  <div class="chat-hanzi" lang="zh-CN">${escapeHtml(m.text)}</div>
                  <div class="chat-meta-row">
                    ${m.responseSec ? `<span class="chat-reflex-badge">⚡ ${m.responseSec}s</span>` : ''}
                    <span>${formatMsgTime(m.ts)}</span>
                  </div>
                </div>
                ${fbHtml}
              </div>
            `;
          })
          .join('');

        const typingHtml = chatLoading
          ? `<div class="chat-msg is-ai"><div class="chat-bubble"><span class="chat-typing">🤖 AI đang suy nghĩ và chuẩn bị câu trả lời...</span></div></div>`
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
            ? '🙈 Ẩn gợi ý trả lời'
            : '💡 Xem gợi ý trả lời';
        }
        sugList.innerHTML = suggestions
          .map(
            (s, idx) => `
            <button type="button" class="chat-hint-chip" data-chat-hint-idx="${idx}">
              <span class="chat-hint-hanzi" lang="zh-CN">${escapeHtml(s.hanzi)}</span>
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

  async function startChatSession() {
    if (chatLoading) return;
    stopChatMic();
    stopChatReflexTimer();
    stopSpeaking();

    const lvl = state.activeLevel;
    const customTopic = ($('chat-custom-topic')?.value || '').trim();
    const scenario =
      CHAT_SCENARIOS.find((s) => s.id === chatSelectedScenarioId) || CHAT_SCENARIOS[0];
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
      const opener = customTopic
        ? {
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
          }
        : scenario.demoOpener;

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
      showToast(err.message, 'error');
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
      const scenario =
        CHAT_SCENARIOS.find((s) => s.id === session.scenarioId) || CHAT_SCENARIOS[0];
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

      const prompt = `Bạn là đối tác hội thoại "${session.roleAi}" kiêm gia sư tiếng Trung 1-1 cho học viên Việt Nam đang ôn thi HSK ${lvl}.
Chủ đề hội thoại: "${session.topicTitle}".
Lịch sử hội thoại gần nhất:
${historyLines}

Nhiệm vụ của bạn với câu trả lời mới nhất của học viên ("${text}"):
1. Chấm & góp ý phản xạ ngắn gọn: nếu học viên gõ Pinyin hoặc tiếng Việt (lúc bị bí), hãy chỉ ra cách nói bằng chữ Hán tự nhiên trong "correction"; nếu học viên viết đúng & tự nhiên rồi thì đánh dấu isNatural: true và khen ngắn gọn.
2. Đáp lại tự nhiên 1–2 câu để kéo dài hội thoại thực tế, dùng từ vựng trong phạm vi HSK 1–${lvl}.
3. Đưa ra 2 gợi ý ngắn để học viên tiếp tục phản xạ ở lượt sau.

Trả về JSON đúng cấu trúc:
{
  "feedback": {
    "score": 8,
    "isNatural": true,
    "correction": "Câu tiếng Trung chuẩn/tự nhiên hơn",
    "correctionPinyin": "Pinyin câu sửa",
    "explanation": "Giải thích ngắn gọn bằng tiếng Việt (từ vựng/ngữ pháp/cách diễn đạt tự nhiên)"
  },
  "replyHanzi": "Câu đáp lại bằng tiếng Trung Giản thể",
  "replyPinyin": "Pinyin đầy đủ",
  "replyMeaning": "Dịch nghĩa tiếng Việt",
  "suggestions": [
    { "hanzi": "...", "pinyin": "...", "meaning": "..." },
    { "hanzi": "...", "pinyin": "...", "meaning": "..." }
  ]
}`;

      const res = await callGeminiJSON({ prompt, useGrounding: false });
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
      showToast(err.message, 'error');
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

      const res = await callGeminiJSON({ prompt, useGrounding: false });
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

  async function postGemini(payload, overrideKey, overrideModel, overrideProxy) {
    const key = (overrideKey !== undefined ? overrideKey : apiConfig.apiKey || '').trim();
    const proxyUrl = getEffectiveProxyUrl(overrideProxy);
    const model = overrideModel || apiConfig.model || DEFAULT_GEMINI_MODEL;

    if (!key && !proxyUrl) {
      throw new Error('Bạn chưa nhập Proxy URL hoặc Gemini API Key. Hãy mở "Gemini AI" ở góc trên để cấu hình.');
    }

    const useDirectKey = Boolean(key);
    const headers = { 'Content-Type': 'application/json' };
    if (!useDirectKey) {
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

    let res = await postGemini(attemptPayload, overrideKey, overrideModel, overrideProxy);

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
      res = await postGemini(basePayload, overrideKey, overrideModel, overrideProxy);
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

    const text = stripMarkdownFences(extractGeminiText(respJson));
    if (!text) {
      throw new Error('Gemini không trả về nội dung (có thể bị bộ lọc an toàn chặn).');
    }

    try {
      return JSON.parse(text);
    } catch (_) {
      // Fallback: try extracting first JSON object or array
      const objMatch = text.match(/\{[\s\S]*\}/);
      const arrMatch = text.match(/\[[\s\S]*\]/);
      const candidate = objMatch ? objMatch[0] : arrMatch ? arrMatch[0] : null;
      if (candidate) {
        return JSON.parse(candidate);
      }
      throw new Error('Không thể phân tích dữ liệu JSON từ Gemini trả về.');
    }
  }

  async function callGeminiText(prompt) {
    const payload = {
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.65,
      },
    };
    const res = await postGemini(payload);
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
      const res = await callGeminiJSON({ prompt, useGrounding: false });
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
      const article = await callGeminiJSON({ prompt, useGrounding: apiConfig.useGrounding });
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

  async function handleAiGrammarExplain(grammarId, btn) {
    const data = getLevelData(state.activeLevel);
    const g = data.grammar.find((item) => item.id === grammarId);
    const slot = $(`ai-grammar-slot-${grammarId}`);
    if (!g || !slot) return;

    setButtonLoading(btn, true, '⏳ Đang hỏi AI...');
    try {
      const prompt = `Tôi đang học HSK ${state.activeLevel}, điểm ngữ pháp: "${g.title}" (cấu trúc: ${g.pattern}).
Hãy giải thích ngắn gọn bằng tiếng Việt mẹo phân biệt hoặc lỗi người Việt hay mắc khi dùng cấu trúc này, và cho thêm 2 câu ví dụ mới kèm Pinyin và nghĩa tiếng Việt.`;
      const reply = await callGeminiText(prompt);
      slot.classList.remove('hidden');
      slot.innerHTML = `<div class="ai-tutor-box"><strong>🤖 Gia sư AI:</strong><div class="ai-tutor-text">${escapeHtml(reply).replace(/\n/g, '<br>')}</div></div>`;
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setButtonLoading(btn, false);
    }
  }

  async function handleAiReviewExplain(reviewIdx, btn) {
    const item = window.__lastReviewItems?.[reviewIdx];
    const slot = $(`ai-review-slot-${reviewIdx}`);
    if (!item || !slot) return;

    const { q, evalRes } = item;
    setButtonLoading(btn, true, '⏳ AI đang chấm...');
    try {
      const prompt = `Bạn là giáo viên chấm thi HSK ${state.activeLevel}.
Đề bài (${q.subType}): ${q.prompt}
${q.keywords ? `Từ khóa bắt buộc: ${q.keywords.join(', ')}` : ''}
Bài làm của học viên: ${evalRes.userDisplay}
Đáp án chuẩn / Câu mẫu: ${evalRes.correctDisplay}

Hãy nhận xét ngắn gọn bằng tiếng Việt:
1) Chỉ ra lỗi sai ngữ pháp/dùng từ (nếu có).
2) Gợi ý câu diễn đạt tự nhiên hơn (kèm chữ Hán + Pinyin).`;
      const reply = await callGeminiText(prompt);
      slot.classList.remove('hidden');
      slot.innerHTML = `<div class="ai-tutor-box"><strong>🤖 AI Chấm &amp; Sửa lỗi:</strong><div class="ai-tutor-text">${escapeHtml(reply).replace(/\n/g, '<br>')}</div></div>`;
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setButtonLoading(btn, false);
    }
  }

  async function handleAiMistakeExplain(mistakeIdx, btn) {
    const m = state.mistakes[mistakeIdx];
    const slot = $(`ai-mistake-slot-${mistakeIdx}`);
    if (!m || !slot) return;

    setButtonLoading(btn, true, '⏳ Đang giải thích...');
    try {
      const prompt = `Giải thích cho học viên HSK ${m.level} bằng tiếng Việt tại sao đáp án đúng của câu sau là "${m.correctAnswer || (m.options && m.options[m.answerIndex]) || m.sampleAnswer}":
Đề: ${m.prompt}
${m.audioText ? `Transcript: ${m.audioText}` : ''}
${m.passage ? `Đoạn văn: ${m.passage}` : ''}
Trả lời súc tích, dễ nhớ.`;
      const reply = await callGeminiText(prompt);
      slot.classList.remove('hidden');
      slot.innerHTML = `<div class="ai-tutor-box"><strong>🤖 Gia sư AI:</strong><div class="ai-tutor-text">${escapeHtml(reply).replace(/\n/g, '<br>')}</div></div>`;
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setButtonLoading(btn, false);
    }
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
    if ($('input-gemini-key')) $('input-gemini-key').value = apiConfig.apiKey || '';
    if ($('select-gemini-model')) $('select-gemini-model').value = apiConfig.model || DEFAULT_GEMINI_MODEL;
    if ($('checkbox-use-grounding')) {
      $('checkbox-use-grounding').checked = Boolean(apiConfig.useGrounding);
    }
    if ($('api-test-status')) {
      const effectiveProxy = getEffectiveProxyUrl();
      if (apiConfig.apiKey) {
        $('api-test-status').textContent = `Đang dùng API Key cá nhân (${apiConfig.model}).`;
      } else if (effectiveProxy) {
        $('api-test-status').textContent = `Đang kết nối qua Cloudflare Proxy (${apiConfig.model}).`;
      } else {
        $('api-test-status').textContent = 'Chưa cấu hình Proxy URL hoặc API Key.';
      }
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
    const key = ($('input-gemini-key')?.value || '').trim();
    const model = $('select-gemini-model')?.value || DEFAULT_GEMINI_MODEL;
    const useGrounding = Boolean($('checkbox-use-grounding')?.checked);
    const statusEl = $('api-test-status');
    const btn = $('btn-test-api');

    if (!key && !proxyUrl && !DEFAULT_PROXY_URL) {
      if (statusEl) {
        statusEl.textContent = 'Vui lòng nhập Cloudflare Worker Proxy URL hoặc Gemini API Key trước khi kiểm tra.';
        statusEl.className = 'api-test-status error';
      }
      return;
    }

    setButtonLoading(btn, true, '⏳ Đang kiểm tra...');
    if (statusEl) {
      statusEl.textContent = key
        ? 'Đang kết nối trực tiếp tới Gemini API...'
        : 'Đang kết nối qua Cloudflare Worker Proxy...';
      statusEl.className = 'api-test-status';
    }

    try {
      const res = await callGeminiJSON({
        prompt: 'Trả về JSON đúng dạng {"ok": true, "greeting": "你好"}',
        useGrounding,
        overrideKey: key,
        overrideModel: model,
        overrideProxy: proxyUrl || DEFAULT_PROXY_URL || '',
      });
      if (statusEl) {
        const modeLabel = key ? model : `${model} · qua Proxy`;
        statusEl.textContent = `✅ Kết nối thành công (${modeLabel})! Phản hồi: ${res.greeting || 'OK'}`;
        statusEl.className = 'api-test-status success';
      }
      showToast('Kết nối Gemini AI thành công!', 'success');
    } catch (err) {
      if (statusEl) {
        statusEl.textContent = `❌ ${err.message}`;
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
    renderChatPanel();
    if (activeTab === 'writing') ensureWritingLoaded();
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
    $('btn-toggle-change-pass')?.addEventListener('click', () => {
      $('panel-change-password')?.classList.toggle('hidden');
    });
    $('btn-change-pass-submit')?.addEventListener('click', handleChangePassword);
    $('btn-user-logout')?.addEventListener('click', handleUserLogout);

    $('btn-role-auth')?.addEventListener('click', () => {
      if (isAdmin()) {
        logoutAdmin();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      closeUserAuthModal();
      closeApiModal();
      closeAdminUsersModal();
    });

    $('btn-close-api-modal')?.addEventListener('click', closeApiModal);
    $('modal-api')?.addEventListener('click', (e) => {
      if (e.target === $('modal-api')) closeApiModal();
    });

    $('btn-toggle-key-vis')?.addEventListener('click', () => {
      const input = $('input-gemini-key');
      if (!input) return;
      input.type = input.type === 'password' ? 'text' : 'password';
    });

    $('btn-test-api')?.addEventListener('click', testApiConnection);
    $('btn-save-api')?.addEventListener('click', () => {
      apiConfig.proxyUrl = ($('input-proxy-url')?.value || '').trim().replace(/\/+$/, '');
      apiConfig.apiKey = ($('input-gemini-key')?.value || '').trim();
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
      if ($('input-gemini-key')) $('input-gemini-key').value = '';
      if ($('api-test-status')) {
        $('api-test-status').textContent = 'Đã xóa cấu hình tùy chỉnh.';
        $('api-test-status').className = 'api-test-status';
      }
      renderHeaderControls();
      showToast('Đã xóa API Key và Proxy URL khỏi trình duyệt.', 'info');
    });

    // Level Switcher
    $('level-switcher')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-level]');
      if (!btn) return;
      const lvl = Number(btn.dataset.level);
      if (![1, 2, 3, 4, 5, 6].includes(lvl) || lvl === state.activeLevel) return;
      state.activeLevel = lvl;
      state.activeTopic = 'all';
      fcIndex = 0;
      hwWord = null;
      selectedNewsId = null;
      if (activeExam) cancelMockExam();
      stopChatMic();
      stopChatReflexTimer();
      stopSpeaking();
      saveState();
      renderAll();
    });

    // Topic Filter Bar
    $('topic-filter-bar')?.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-topic]');
      if (!chip) return;
      state.activeTopic = chip.dataset.topic || 'all';
      fcIndex = 0;
      saveState();
      renderDashboard();
      renderFlashcardView();
      if (activeTab === 'writing') renderWritingWordList();
    });

    $('btn-update-hsk-live')?.addEventListener('click', handleUpdateHskLive);

    // Main Tabs
    $('main-tabs')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-tab]');
      if (!btn) return;
      switchTab(btn.dataset.tab);
    });

    // Flashcards
    $('fc-mode-select')?.addEventListener('change', () => {
      fcIndex = 0;
      renderFlashcardView();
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
    $('btn-fc-jump-write')?.addEventListener('click', (e) => {
      e.stopPropagation();
      const cur = fcDeck[fcIndex];
      if (!cur) return;
      switchTab('writing');
      loadWritingWord(cur.hanzi, cur);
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
    $('btn-hw-quiz')?.addEventListener('click', startHwQuiz);
    $('btn-hw-outline')?.addEventListener('click', () => {
      hwOutlineVisible = !hwOutlineVisible;
      if (hwInstance) {
        if (hwOutlineVisible) hwInstance.showOutline();
        else hwInstance.hideOutline();
      }
      $('btn-hw-outline').textContent = hwOutlineVisible ? '👁️ Ẩn nét mờ' : '👁️ Hiện nét mờ';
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
      }
    });

    // Mock Test & Mistakes
    $('btn-start-mock')?.addEventListener('click', startMockExam);
    $('btn-ai-gen-mock')?.addEventListener('click', handleAiGenMock);
    $('btn-open-mistakes')?.addEventListener('click', () => {
      renderMistakesNotebook();
      showMockView('mistakes');
    });
    $('btn-mistakes-back')?.addEventListener('click', () => showMockView('lobby'));
    $('btn-back-lobby')?.addEventListener('click', () => showMockView('lobby'));
    $('btn-submit-exam')?.addEventListener('click', submitMockExam);
    $('btn-cancel-exam')?.addEventListener('click', cancelMockExam);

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
        }
        return;
      }

      const resetBtn = e.target.closest('[data-reset-qid]');
      if (resetBtn) {
        const qId = resetBtn.dataset.resetQid;
        activeExam.answers[qId] = [];
        refreshWordOrderCard(qId);
        updateExamHeader();
      }
    });

    $('exam-questions-container')?.addEventListener('input', (e) => {
      const ta = e.target.closest('[data-essay-qid]');
      if (!ta || !activeExam) return;
      const qId = ta.dataset.essayQid;
      activeExam.answers[qId] = ta.value;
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
        fb.textContent = ok
          ? `✅ Chính xác! ${m.explanation || ''}`
          : `❌ Chưa đúng, hãy thử chọn đáp án khác nhé.`;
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
            ? `✅ Chính xác! ${m.correctAnswer}`
            : `❌ Chưa khớp. Đáp án mẫu: ${m.correctAnswer}`;
          fb.className = `mistake-retry-feedback ${ok ? 'is-ok' : 'is-err'}`;
          if (ok) recordStudyAction();
        } else {
          const keywords = Array.isArray(m.keywords) ? m.keywords : [];
          const missing = keywords.filter((kw) => !val.includes(kw));
          const ok = val.length >= 4 && missing.length === 0;
          fb.textContent = ok
            ? `✅ Đã dùng đủ các từ khóa! Câu mẫu tham khảo: ${m.sampleAnswer || ''}`
            : `❌ Còn thiếu từ khóa: ${missing.join(', ')}`;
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

    $('news-reader-content')?.addEventListener('click', (e) => {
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

        const fb = $(`news-quiz-fb-${qIdx}`);
        if (fb) {
          fb.classList.remove('hidden', 'is-ok', 'is-err');
          fb.classList.add(isCorrect ? 'is-ok' : 'is-err');
          fb.textContent = isCorrect
            ? `✅ Chính xác! ${q.explanation || ''}`
            : `❌ Chưa đúng. ${q.explanation || ''}`;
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
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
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
  // Bootstrap
  // --------------------------------------------------------------------------
  function init() {
    if (adminSession && adminSession.token && Number(adminSession.expiresAt) > Date.now()) {
      currentRole = 'admin';
    }
    applyRoleUI();
    applyAuthUI();
    bindEvents();
    renderAll();
    switchTab('flashcards');
    showMockView('lobby');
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
