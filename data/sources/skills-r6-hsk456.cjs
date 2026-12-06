'use strict';

const { createSegmenter } = require('./segmenter.cjs');

const SOURCE = 'HSK 3.0 (GF0025-2021) · Biên soạn HSK Hub';
const SOURCE_URL = 'https://www.chinesetest.cn/';

const RAW_LISTENING = {
  4: [
    [
      '无论工作多么繁忙，每天抽出半小时锻炼身体都是非常必要的。',
      'Wúlùn gōngzuò duōme fánmáng, měitiān chōuchū bàn xiǎoshí duànliàn shēntǐ dōu shì fēicháng bìyào de.',
      'Dù công việc bận rộn đến đâu, mỗi ngày dành ra nửa tiếng tập thể dục vẫn vô cùng cần thiết.',
      'Người nói nhấn mạnh thói quen nào bất kể công việc bận rộn?',
      ['Làm thêm giờ vào buổi tối', 'Dành nửa tiếng mỗi ngày để rèn luyện sức khỏe', 'Ăn trưa đúng giờ tại công ty', 'Ngủ đủ chín tiếng mỗi đêm'],
      1,
      'Cụm "每天抽出半小时锻炼身体都是非常必要的" khẳng định việc dành nửa tiếng tập thể dục mỗi ngày là rất cần thiết.',
    ],
    [
      '小陈之所以能顺利通过这次面试，是因为他提前做好了充分的准备。',
      'Xiǎo Chén zhīsuǒyǐ néng shùnlì tōngguò zhè cì miànshì, shì yīnwèi tā tíqián zuòhǎo le chōngfèn de zhǔnbèi.',
      'Sở dĩ Tiểu Trần có thể vượt qua buổi phỏng vấn lần này suôn sẻ là vì anh ấy đã chuẩn bị kỹ lưỡng từ trước.',
      'Nguyên nhân giúp Tiểu Trần vượt qua buổi phỏng vấn là gì?',
      ['Nhờ có người quen giới thiệu', 'Vì đề phỏng vấn quá đơn giản', 'Vì đã chuẩn bị đầy đủ từ trước', 'Vì kinh nghiệm làm việc mười năm'],
      2,
      'Cấu trúc "之所以…是因为…" nêu rõ lý do: "提前做好了充分的准备" (chuẩn bị kỹ lưỡng từ trước).',
    ],
    [
      '随着电子支付越来越普及，很多人出门已经习惯不带现金了。',
      'Suízhe diànzǐ zhīfù yuèláiyuè pǔjí, hěn duō rén chūmén yǐjīng xíguàn bú dài xiànjīn le.',
      'Cùng với việc thanh toán điện tử ngày càng phổ biến, nhiều người ra ngoài đã quen không mang tiền mặt nữa.',
      'Sự phổ biến của thanh toán điện tử dẫn đến thói quen gì?',
      ['Mọi người ngại đi mua sắm trực tiếp', 'Nhiều người ra ngoài không còn mang tiền mặt', 'Ngân hàng đóng cửa các quầy giao dịch', 'Giá cả hàng hóa tăng nhanh hơn'],
      1,
      'Câu có "出门已经习惯不带现金了" nghĩa là ra đường đã quen không mang theo tiền mặt.',
    ],
    [
      '尽管那家新开的餐厅位置有点偏僻，但因为菜品地道，每天晚上依然座无虚席。',
      'Jǐnguǎn nà jiā xīn kāi de cāntīng wèizhi yǒudiǎn piānpì, dàn yīnwèi càipǐn dìdao, měitiān wǎnshang yīrán zuòwúxūxí.',
      'Mặc dù vị trí của nhà hàng mới mở đó hơi khuất, nhưng vì món ăn chuẩn vị nên tối nào cũng kín chỗ.',
      'Nhược điểm của nhà hàng mới mở là gì?',
      ['Giá cả quá đắt đỏ', 'Phục vụ chậm chạp', 'Vị trí hơi khuất, hẻo lánh', 'Thực đơn quá ít món'],
      2,
      'Mệnh đề nhượng bộ "尽管…位置有点偏僻" chỉ ra vị trí nhà hàng hơi khuất, nhưng món ăn ngon nên vẫn đông khách.',
    ],
    [
      '在团队合作中，学会倾听别人的意见往往比急着表达自己更重要。',
      'Zài tuánduì hézuò zhōng, xuéhuì qīngtīng biérén de yìjiàn wǎngwǎng bǐ jízhe biǎodá zìjǐ gèng zhòngyào.',
      'Trong làm việc nhóm, học cách lắng nghe ý kiến của người khác thường quan trọng hơn việc vội vàng thể hiện bản thân.',
      'Theo người nói, điều gì thường quan trọng hơn khi làm việc nhóm?',
      ['Luôn bảo vệ quan điểm cá nhân đến cùng', 'Biết lắng nghe ý kiến của người khác', 'Hoàn thành phần việc một mình thật nhanh', 'Tránh tranh luận trong các cuộc họp'],
      1,
      '"学会倾听别人的意见往往比急着表达自己更重要" nhấn mạnh kỹ năng lắng nghe đồng đội.',
    ],
    [
      '因为明天上午有一场暴雨，学校决定把原定的春季运动会推迟到下周五。',
      'Yīnwèi míngtiān shàngwǔ yǒu yì chǎng bàoyǔ, xuéxiào juédìng bǎ yuándìng de chūnjì yùndònghuì tuīchí dào xià zhōuwǔ.',
      'Vì sáng mai có một trận mưa lớn, nhà trường quyết định hoãn hội thao mùa xuân dự kiến sang thứ Sáu tuần sau.',
      'Hội thao mùa xuân của trường thay đổi lịch như thế nào?',
      ['Hủy bỏ hoàn toàn trong năm nay', 'Chuyển vào nhà thi đấu trong ngày mai', 'Hoãn sang thứ Sáu tuần sau', 'Dời sang chiều nay'],
      2,
      'Câu nêu rõ "推迟到下周五" nghĩa là hoãn đến thứ Sáu tuần sau do có mưa bão sáng mai.',
    ],
    [
      '刚到国外留学的前几个月，语言和饮食习惯的差异确实让我感到有些不适应。',
      'Gāng dào guówài liúxué de qián jǐ gè yuè, yǔyán hé yǐnshí xíguàn de chāyì quèshí ràng wǒ gǎndào yǒuxiē bú shìyìng.',
      'Mấy tháng đầu mới đi du học nước ngoài, sự khác biệt về ngôn ngữ và thói quen ăn uống quả thực khiến tôi hơi khó thích nghi.',
      'Thời gian đầu du học, điều gì khiến người nói thấy chưa quen?',
      ['Khí hậu quá lạnh vào mùa đông', 'Sự khác biệt về ngôn ngữ và thói quen ăn uống', 'Học phí cao hơn dự kiến', 'Phương tiện giao thông phức tạp'],
      1,
      '"语言和饮食习惯的差异" nghĩa là sự khác biệt về ngôn ngữ và thói quen ăn uống.',
    ],
    [
      '其实失败并不可怕，可怕的是失去重新开始和总结经验的勇气。',
      'Qíshí shībài bìng bù kěpà, kěpà de shì shīqù chóngxīn kāishǐ hé zǒngjié jīngyàn de yǒngqì.',
      'Thực ra thất bại không hề đáng sợ, điều đáng sợ là đánh mất dũng khí bắt đầu lại và đúc kết kinh nghiệm.',
      'Theo người nói, điều thực sự đáng sợ là gì?',
      ['Gặp phải thất bại ngay lần đầu', 'Đánh mất dũng khí làm lại và rút kinh nghiệm', 'Bị đồng nghiệp phê bình công khai', 'Chọn sai ngành nghề ngay từ đầu'],
      1,
      'Vế sau giải thích rõ: "可怕的是失去重新开始和总结经验的勇气".',
    ],
    [
      '为了减少塑料垃圾，这家超市从这个月起不再免费提供一次性塑料袋。',
      'Wèile jiǎnshǎo sùliào lājī, zhè jiā chāoshì cóng zhège yuè qǐ bú zài miǎnfèi tígōng yícìxìng sùliàodài.',
      'Để giảm thiểu rác thải nhựa, siêu thị này từ tháng này trở đi không còn phát miễn phí túi nilon dùng một lần nữa.',
      'Siêu thị thay đổi quy định gì từ tháng này?',
      ['Đóng cửa sớm hơn một tiếng mỗi ngày', 'Ngừng phát miễn phí túi nilon dùng một lần', 'Chỉ bán thực phẩm hữu cơ', 'Tặng túi vải cho mọi hóa đơn'],
      1,
      '"不再免费提供一次性塑料袋" nghĩa là không còn cung cấp miễn phí túi nhựa dùng một lần.',
    ],
    [
      '王经理虽然对工作要求非常严格，但平时对待下属总是很耐心，也很关心大家的生活。',
      'Wáng jīnglǐ suīrán duì gōngzuò yāoqiú fēicháng yángé, dàn píngshí duìdài xiàshǔ zǒngshì hěn nàixīn, yě hěn guānxīn dàjiā de shēnghuó.',
      'Giám đốc Vương tuy yêu cầu công việc rất nghiêm khắc, nhưng bình thường đối xử với cấp dưới luôn rất kiên nhẫn và quan tâm đến đời sống mọi người.',
      'Nhận xét nào đúng về Giám đốc Vương?',
      ['Khó tính và không bao giờ lắng nghe nhân viên', 'Nghiêm khắc trong công việc nhưng kiên nhẫn, quan tâm cấp dưới', 'Thoải mái về tiến độ nhưng ít giao tiếp', 'Chỉ chú trọng doanh số bán hàng'],
      1,
      'Câu dùng cấu trúc "虽然…但是…" nêu rõ hai mặt: nghiêm khắc trong công việc ("对工作要求非常严格") nhưng kiên nhẫn và quan tâm cấp dưới.',
    ],
  ],
  5: [
    [
      '近年来，越来越多的年轻人选择带着笔记本电脑在咖啡馆或共享空间办公，这种灵活的工作方式显著提升了他们的创造力。',
      'Jìnniánlái, yuèláiyuè duō de niánqīngrén xuǎnzé dàizhe bǐjìběn diànnǎo zài kāfēiguǎn huò gòngxiǎng kōngjiān bàngōng, zhè zhǒng línghuó de gōngzuò fāngshì xiǎnzhù tíshēng le tāmen de chuàngzàolì.',
      'Những năm gần đây, ngày càng nhiều người trẻ chọn mang laptop tới quán cà phê hoặc không gian làm việc chung; phương thức làm việc linh hoạt này nâng cao rõ rệt sức sáng tạo của họ.',
      'Phương thức làm việc tại quán cà phê hay không gian chung mang lại tác dụng gì cho người trẻ?',
      ['Giúp họ giảm hoàn toàn chi phí đi lại', 'Nâng cao rõ rệt khả năng sáng tạo của họ', 'Giúp họ tránh phải họp trực tuyến', 'Tăng thời gian ngủ trưa mỗi ngày'],
      1,
      'Cụm "显著提升了他们的创造力" nghĩa là nâng cao rõ rệt sức sáng tạo của họ.',
    ],
    [
      '虽然人工智能可以快速整理大量数据并生成报告，但它仍然无法完全取代人类在情感沟通和审美判断方面的独特优势。',
      'Suīrán réngōng zhìnéng kěyǐ kuàisù zhěnglǐ dàliàng shùjù bìng shēngchéng bàogào, dàn tā réngrán wúfǎ wánquán qǔdài rénlèi zài qínggǎn gōutōng hé shěnměi pànduàn fāngmiàn de dútè yōushì.',
      'Tuy trí tuệ nhân tạo có thể nhanh chóng tổng hợp lượng lớn dữ liệu và tạo báo cáo, nhưng nó vẫn không thể thay thế hoàn toàn ưu thế độc đáo của con người về giao tiếp cảm xúc và đánh giá thẩm mỹ.',
      'Theo đoạn nghe, trí tuệ nhân tạo vẫn chưa thể thay thế hoàn toàn con người ở khía cạnh nào?',
      ['Tính toán và lưu trữ dữ liệu khổng lồ', 'Giao tiếp cảm xúc và đánh giá thẩm mỹ', 'Tốc độ viết báo cáo tài chính', 'Dịch thuật văn bản hành chính đơn giản'],
      1,
      'Vế sau chỉ rõ: "无法完全取代人类在情感沟通和审美判断方面的独特优势".',
    ],
    [
      '一项针对城市居民的调查显示，每天步行半小时以上的人，不仅睡眠质量更高，焦虑情绪也明显低于长期久坐的人群。',
      'Yí xiàng zhēnduì chéngshì jūmín de diàochá xiǎnshì, měitiān bùxíng bàn xiǎoshí yǐshàng de rén, bùjǐn shuìmián zhìliàng gēng gāo, jiāolǜ qíngxù yě míngxiǎn dīyú chángqī jiǔzuò de rénqún.',
      'Một khảo sát đối với cư dân thành thị cho thấy những người đi bộ trên nửa tiếng mỗi ngày không chỉ có chất lượng giấc ngủ cao hơn mà cảm xúc lo âu cũng thấp hơn rõ rệt so với nhóm ngồi lâu dài hạn.',
      'Kết quả khảo sát cho thấy người đi bộ trên 30 phút mỗi ngày có đặc điểm gì?',
      ['Ăn uống ngon miệng hơn vào buổi sáng', 'Ngủ ngon hơn và ít lo âu hơn người ngồi lâu', 'Thích làm việc vào ban đêm hơn', 'Ít sử dụng điện thoại thông minh hơn'],
      1,
      '"不仅睡眠质量更高，焦虑情绪也明显低于长期久坐的人群" nêu hai lợi ích về giấc ngủ và giảm lo âu.',
    ],
    [
      '在购买商品时，消费者往往容易受到“限时折扣”的心理暗示，从而买下许多原本并不急需的物品。',
      'Zài gòumǎi shāngpǐn shí, xiāofèizhě wǎngwǎng róngyì shòudào "xiànshí zhékòu" de xīnlǐ ànshì, cóng’ér mǎixià xǔduō yuánběn bìng bù jíxū de wùpǐn.',
      'Khi mua sắm hàng hóa, người tiêu dùng thường dễ chịu tác động tâm lý từ "giảm giá có thời hạn", từ đó mua nhiều món đồ vốn dĩ không thực sự cần gấp.',
      'Hiệu ứng tâm lý "giảm giá có thời hạn" thường khiến người tiêu dùng làm gì?',
      ['Chờ đợi đến năm sau mới mua hàng', 'So sánh giá kỹ lưỡng giữa nhiều cửa hàng', 'Mua nhiều món đồ vốn không cần thiết ngay lúc đó', 'Chỉ mua các sản phẩm gia dụng thiết yếu'],
      2,
      '"从而买下许多原本并不急需的物品" nghĩa là từ đó mua nhiều đồ vốn không hề cần gấp.',
    ],
    [
      '老城区的改造并不意味着把所有旧建筑全部拆除，而是在保留历史风貌的同时，改善居民的现代生活设施。',
      'Lǎo chéngqū de gǎizào bìng bù yìwèizhe bǎ suǒyǒu jiù jiànzhù quánbù chāichú, érshì zài bǎoliú lìshǐ fēngmào de tóngshí, gǎishàn jūmín de xiàndài shēnghuó shèshī.',
      'Cải tạo khu phố cổ không đồng nghĩa với việc phá bỏ toàn bộ công trình cũ, mà là vừa giữ gìn diện mạo lịch sử vừa nâng cấp tiện nghi sinh hoạt hiện đại cho cư dân.',
      'Quan điểm đúng về cải tạo khu phố cổ theo đoạn nghe là gì?',
      ['Phá dỡ toàn bộ nhà cũ để xây trung tâm thương mại', 'Giữ gìn diện mạo lịch sử đồng thời cải thiện tiện nghi sống', 'Giữ nguyên hiện trạng, không sửa sang hạ tầng', 'Di dời toàn bộ cư dân ra ngoại ô'],
      1,
      'Cấu trúc "并不是…而是…" nhấn mạnh: "在保留历史风貌的同时，改善居民的现代生活设施".',
    ],
    [
      '面对突发状况时，真正成熟的管理者不会急着追究责任，而是先冷静分析局势并制定可行的应对方案。',
      'Miànduì tūfā zhuàngkuàng shí, zhēnzhèng chéngshú de guǎnlǐzhě bú huì jízhe zhuījiū zérèn, érshì xiān lěngjìng fēnxī júshì bìng zhìdìng kěxíng de yìngduì fāng’àn.',
      'Khi đối mặt tình huống đột xuất, nhà quản lý thực sự chín chắn sẽ không vội quy trách nhiệm mà trước hết bình tĩnh phân tích tình hình và đề ra phương án ứng phó khả thi.',
      'Nhà quản lý chín chắn làm gì trước tiên khi gặp sự cố bất ngờ?',
      ['Lập tức phê bình người phụ trách trực tiếp', 'Bình tĩnh phân tích tình hình và lập phương án xử lý', 'Tạm dừng toàn bộ dự án để chờ chỉ thị', 'Thay đổi nhân sự trong nhóm ngay lập tức'],
      1,
      '"先冷静分析局势并制定可行的应对方案" là hành động ưu tiên của người quản lý chín chắn.',
    ],
    [
      '父母对孩子的教育方式常常产生潜移默化的影响，与其反复说教，不如用自己的日常言行作出榜样。',
      'Fùmǔ duì háizi de jiàoyù fāngshì chángcháng chǎnshēng qiányímòhuà de yǐngxiǎng, yǔqí fǎnfù shuōjiào, bùrú yòng zìjǐ de rìcháng yánxíng zuòchū bǎngyàng.',
      'Cách giáo dục của cha mẹ thường tạo ra ảnh hưởng âm thầm mà sâu sắc; thay vì thuyết giáo lặp đi lặp lại, thà làm gương bằng chính lời nói và hành động hằng ngày của mình.',
      'Theo người nói, cha mẹ nên giáo dục con cái như thế nào để hiệu quả hơn?',
      ['Nhắc nhở lý thuyết thật nhiều lần mỗi ngày', 'Làm gương qua lời nói và hành động hằng ngày', 'Giao toàn bộ việc dạy dỗ cho nhà trường', 'Đưa ra các quy định thưởng phạt thật nghiêm khắc'],
      1,
      'Cấu trúc "与其…不如…" khuyên nên "用自己的日常言行作出榜样" (làm gương bằng lời nói và hành động hằng ngày).',
    ],
    [
      '随着人们环保意识的增强，二手物品交易平台不仅帮助大家节省了开支，也让闲置资源得到了更充分的利用。',
      'Suízhe rénmen huánbǎo yìshi de zēngqiáng, èrshǒu wùpǐn jiāoyì píngtái bùjǐn bāngzhù dàjiā jiéshěng le kāizhī, yě ràng xiánzhì zīyuán dédào le gèng chōngfèn de lìyòng.',
      'Cùng với sự nâng cao nhận thức bảo vệ môi trường, nền tảng trao đổi đồ cũ không chỉ giúp mọi người tiết kiệm chi tiêu mà còn giúp tài nguyên bỏ không được tận dụng hiệu quả hơn.',
      'Nền tảng giao dịch đồ cũ mang lại hai lợi ích nào được nhắc đến?',
      ['Tăng giá bán sản phẩm mới và mở rộng kho bãi', 'Tiết kiệm chi tiêu và tận dụng tối đa tài nguyên nhàn rỗi', 'Thay thế hoàn toàn siêu thị truyền thống', 'Giảm thời gian sử dụng điện thoại'],
      1,
      '"不仅帮助大家节省了开支，也让闲置资源得到了更充分的利用" nêu hai lợi ích rõ ràng.',
    ],
    [
      '阅读经典文学作品之所以让人受益匪浅，是因为它们跨越了时代的限制，深刻揭示了人类共通的情感与困惑。',
      'Yuèdú jīngdiǎn wénxué zuòpǐn zhīsuǒyǐ ràng rén shòuyì fěiqiǎn, shì yīnwèi tāmen kuàyuè le shídài de xiànzhì, shēnkè jiēshì le rénlèi gòngtōng de qínggǎn yǔ kùnhuò.',
      'Sở dĩ đọc tác phẩm văn học kinh điển mang lại nhiều lợi ích sâu sắc là vì chúng vượt qua giới hạn thời đại, phản ánh sâu sắc những tình cảm và trăn trở chung của nhân loại.',
      'Vì sao tác phẩm văn học kinh điển vẫn có giá trị lớn với người đọc ngày nay?',
      ['Vì ngôn từ ngắn gọn, dễ thuộc lòng', 'Vì vượt qua giới hạn thời đại và chạm tới cảm xúc chung của con người', 'Vì thường xuyên được chuyển thể thành phim ngắn', 'Vì chỉ viết về kỹ năng quản lý hiện đại'],
      1,
      '"跨越了时代的限制，深刻揭示了人类共通的情感与困惑" giải thích giá trị vượt thời gian của tác phẩm kinh điển.',
    ],
    [
      '在跨文化交流中，很多误解并不是源于语言障碍，而是因为双方对彼此的文化背景和社交礼仪缺乏了解。',
      'Zài kuà wénhuà jiāoliú zhōng, hěn duō wùjiě bìng bú shì yuányú yǔyán zhàng’ài, érshì yīnwèi shuāngfāng duì bǐcǐ de wénhuà bèijǐng hé shèjiāo lǐyí quēfá liǎojiě.',
      'Trong giao lưu liên văn hóa, nhiều hiểu lầm không bắt nguồn từ rào cản ngôn ngữ, mà do hai bên thiếu hiểu biết về bối cảnh văn hóa và lễ nghi giao tiếp của nhau.',
      'Nguyên nhân chủ yếu dẫn đến nhiều hiểu lầm trong giao lưu liên văn hóa là gì?',
      ['Do phát âm ngoại ngữ chưa chuẩn xác', 'Do thiếu hiểu biết về bối cảnh văn hóa và lễ nghi giao tiếp của nhau', 'Do khoảng cách địa lý quá xa', 'Do sử dụng phần mềm dịch tự động'],
      1,
      '"而是因为双方对彼此的文化背景和社交礼仪缺乏了解" chỉ rõ nguyên nhân nằm ở sự thiếu hiểu biết về bối cảnh văn hóa và lễ nghi.',
    ],
  ],
  6: [
    [
      '任何一项伟大的科学发现，表面上看似乎源自偶然的灵感，实则是研究者长期深耕专业领域、反复试错之后水到渠成的结果。',
      'Rènhé yí xiàng wěidà de kēxué fāxiàn, biǎomiàn shàng kàn sìhū yuánzì ǒurán de línggǎn, shízé shì yánjiūzhě chángqī shēngēng zhuānyè lǐngyù, fǎnfù shìcuò zhīhòu shuǐdàoqúchéng de jiéguǒ.',
      'Bất kỳ phát minh khoa học vĩ đại nào thoạt nhìn dường như bắt nguồn từ cảm hứng ngẫu nhiên, kỳ thực đều là kết quả tất yếu sau quá trình nhà nghiên cứu miệt mài chuyên sâu và thử sai liên tục.',
      'Theo đoạn nghe, thực chất phía sau các phát hiện khoa học vĩ đại là gì?',
      ['Sự may mắn thuần túy không cần nỗ lực', 'Quá trình đào sâu chuyên môn lâu dài và thử sai kiên trì', 'Nguồn tài trợ khổng lồ từ doanh nghiệp', 'Sự thay thế hoàn toàn của máy tính siêu cấp'],
      1,
      'Cụm "实则是研究者长期深耕专业领域、反复试错之后水到渠成的结果" làm rõ bản chất tích lũy lâu dài.',
    ],
    [
      '在信息爆炸的时代，人们获取资讯的渠道固然空前便捷，但如何在海量信息中去伪存真、保持独立思考，却成了亟待提升的能力。',
      'Zài xìnxī bàozhà de shídài, rénmen huòqǔ zīxùn de qúdào gùrán kōngqián biànjié, dàn rúhé zài hǎiliàng xìnxī zhōng qùwěicúnzhēn, bǎochí dúlì sīkǎo, què chéng le jídài tíshēng de nénglì.',
      'Trong thời đại bùng nổ thông tin, kênh tiếp nhận tin tức của con người tuy thuận tiện chưa từng có, nhưng làm sao lọc bỏ giả tạo giữ lấy chân thực và duy trì tư duy độc lập giữa biển thông tin lại trở thành năng lực cấp thiết cần nâng cao.',
      'Năng lực nào được xem là cấp thiết cần trau dồi trong thời đại bùng nổ thông tin?',
      ['Đọc lướt càng nhiều tin tức mỗi ngày càng tốt', 'Sàng lọc thông tin thật giả và giữ tư duy độc lập', 'Chia sẻ tin tức ngay khi vừa nhìn thấy tiêu đề', 'Ngừng hoàn toàn việc sử dụng mạng xã hội'],
      1,
      '"如何在海量信息中去伪存真、保持独立思考，却成了亟待提升的能力" nhấn mạnh năng lực kiểm chứng và tư duy độc lập.',
    ],
    [
      '中国传统绘画讲究“留白”，看似空无一物的画面，往往能够激发观者无限的想象空间，体现出虚实相生的美学意境。',
      'Zhōngguó chuántǒng huìhuà jiǎngjiu "liúbái", kànsì kōngwúyīwù de huàmiàn, wǎngwǎng nénggòu jīfā guānzhě wúxiàn de xiǎngxiàng kōngjiān, tǐxiàn chū xūshí xiāngshēng de měixué yìjìng.',
      'Hội họa truyền thống Trung Hoa đề cao thủ pháp "lưu bạch" (để khoảng trống); phần tranh tưởng như trống không ấy lại khơi gợi không gian tưởng tượng vô hạn cho người xem, thể hiện cảnh giới thẩm mỹ hư thực tương sinh.',
      'Thủ pháp "留白" trong hội họa truyền thống Trung Hoa có tác dụng thẩm mỹ gì?',
      ['Tiết kiệm mực vẽ và rút ngắn thời gian sáng tác', 'Khơi gợi không gian tưởng tượng vô hạn và tạo ý cảnh hư thực hài hòa', 'Làm nổi bật màu sắc rực rỡ của bức tranh sơn dầu', 'Giúp người vẽ dễ dàng chỉnh sửa chi tiết bị lỗi'],
      1,
      '"激发观者无限的想象空间，体现出虚实相生的美学意境" giải thích ý nghĩa thẩm mỹ của khoảng trống.',
    ],
    [
      '推动非物质文化遗产的传承，不能仅仅停留在博物馆里的静态展示，更需要将其融入当代人的日常生活与审美需求之中。',
      'Tuīdòng fēi wùzhì wénhuà yíchǎn de chuánchéng, bù néng jǐnjǐn tíngliú zài bówùguǎn lǐ de jìngtài zhǎnshì, gèng xūyào jiāng qí róngrù dāngdàirén de rìcháng shēnghuó yǔ shěnměi xūqiú zhīzhōng.',
      'Thúc đẩy kế thừa di sản văn hóa phi vật thể không thể chỉ dừng lại ở trưng bày tĩnh trong bảo tàng, mà càng cần đưa nó hòa nhập vào đời sống thường nhật và nhu cầu thẩm mỹ của người đương đại.',
      'Để di sản văn hóa phi vật thể được kế thừa bền vững, cần làm gì?',
      ['Cấm hoàn toàn việc cải biên mẫu mã truyền thống', 'Đưa di sản hòa nhập vào đời sống và thị hiếu đương đại', 'Chỉ lưu giữ tư liệu số hóa trong kho lưu trữ', 'Giới hạn biểu diễn trong các dịp lễ lớn cấp quốc gia'],
      1,
      'Cấu trúc "不能仅仅…更需要…" nhấn mạnh: "将其融入当代人的日常生活与审美需求之中".',
    ],
    [
      '城市公共空间的设计如果只顾及宏伟壮观的视觉效果，却忽视了老年人与残障人士的出行便利，那么这样的设计便难以称得上以人为本。',
      'Chéngshì gōnggòng kōngjiān de shèjì rúguǒ zhǐ gùjí hóngwěi zhuàngguān de shìjué xiàoguǒ, què hūshì le lǎoniánrén yǔ cánzhàng rénshì de chūxíng biànlì, nàme zhèyàng de shèjì biàn nányǐ chēngdeshàng yǐrénwéiběn.',
      'Thiết kế không gian công cộng đô thị nếu chỉ chú trọng hiệu ứng thị giác hoành tráng mà bỏ qua sự thuận tiện đi lại của người cao tuổi và người khuyết tật, thì thiết kế ấy khó có thể gọi là lấy con người làm gốc.',
      'Theo đoạn nghe, tiêu chí nào quyết định một thiết kế đô thị có thực sự "lấy con người làm gốc" hay không?',
      ['Chi phí đầu tư vật liệu cao cấp', 'Đảm bảo sự thuận tiện cho cả người cao tuổi và người khuyết tật', 'Quy mô quảng trường rộng lớn nhất khu vực', 'Kiến trúc giống hệt các thành phố cổ đại'],
      1,
      'Đoạn văn phê phán việc "忽视了老年人与残障人士的出行便利", cho thấy thiết kế nhân bản phải bảo đảm tiện ích tiếp cận cho mọi đối tượng.',
    ],
    [
      '优秀的文学翻译绝非字词层面的机械对应，译者必须深刻体悟原作的语境、节奏与文化底蕴，方能在另一种语言中重现其神韵。',
      'Yōuxiù de wénxué fānyì juéfēi zìcí céngmiàn de jīxiè duìyìng, yìzhě bìxū shēnkè tǐwù yuánzuò de yǔjìng, jiézòu yǔ wénhuà dǐyùn, fāng néng zài lìng yì zhǒng yǔyán zhōng chóngxiàn qí shényùn.',
      'Dịch thuật văn học xuất sắc tuyệt đối không phải sự đối chiếu máy móc từng câu chữ; dịch giả phải thấu cảm sâu sắc ngữ cảnh, nhịp điệu và nền tảng văn hóa của nguyên tác mới có thể tái hiện thần thái tác phẩm ở ngôn ngữ khác.',
      'Điều kiện để dịch giả tái hiện được thần thái của tác phẩm văn học gốc là gì?',
      ['Dùng từ điển song ngữ dịch sát từng từ một', 'Thấu hiểu sâu sắc ngữ cảnh, nhịp điệu và chiều sâu văn hóa của nguyên tác', 'Lược bỏ hết các điển cố văn hóa khó hiểu', 'Chỉ giữ lại cốt truyện chính và viết lại hoàn toàn văn phong'],
      1,
      '"译者必须深刻体悟原作的语境、节奏与文化底蕴" nêu rõ yêu cầu cốt lõi đối với dịch giả văn học.',
    ],
    [
      '企业在追求短期利润的同时，倘若以牺牲生态环境和员工福祉为代价，长远来看无异于杀鸡取卵，终将丧失可持续发展的根基。',
      'Qǐyè zài zhuīqiú duǎnqī lìrùn de tóngshí, tǎngruò yǐ xīshēng shēngtàihuánjìng hé yuángōng fúzhǐ wéi dàijià, chángyuǎn láikàn wúyìyú shājīqǔluǎn, zhōng jiāng sàngshī kě chíxù fāzhǎn de gēnjī.',
      'Doanh nghiệp khi theo đuổi lợi nhuận ngắn hạn mà đánh đổi bằng môi trường sinh thái và phúc lợi nhân viên, xét về lâu dài chẳng khác nào "giết gà lấy trứng", rốt cuộc sẽ đánh mất nền tảng phát triển bền vững.',
      'Thành ngữ "杀鸡取卵" trong đoạn nghe dùng để phê phán cách làm nào của doanh nghiệp?',
      ['Đầu tư dài hạn vào nghiên cứu công nghệ xanh', 'Hy sinh môi trường và phúc lợi nhân viên để lấy lợi nhuận ngắn hạn', 'Mở rộng đào tạo nghề cho nhân viên mới', 'Hợp tác bình đẳng với các đối tác quốc tế'],
      1,
      '"以牺牲生态环境和员工福祉为代价…无异于杀鸡取卵" phê phán lối phát triển ngắn hạn bất chấp hậu quả lâu dài.',
    ],
    [
      '真正的自律并非压抑本能的苦行，而是清晰地知道自己真正珍视什么，并心甘情愿地为此剔除无关紧要的干扰。',
      'Zhēnzhèng de zìlǜ bìng fēi yāyì běnnéng de kǔxíng, érshì qīngxī de zhīdào zìjǐ zhēnzhèng zhēnshì shénme, bìng xīngānqíngyuàn de wèicǐ tīchú wúguānjǐnyào de gānrǎo.',
      'Kỷ luật tự giác đích thực không phải sự khổ hạnh kìm nén bản năng, mà là biết rõ điều mình thực sự trân trọng và tự nguyện gạt bỏ những nhiễu loạn không quan trọng vì điều đó.',
      'Người nói định nghĩa "kỷ luật tự giác đích thực" như thế nào?',
      ['Ép buộc bản thân làm việc liên tục không nghỉ ngơi', 'Hiểu rõ điều mình trân quý và chủ động loại bỏ xao nhãng thừa thãi', 'Tuân thủ cứng nhắc lịch trình của người khác', 'Từ bỏ mọi sở thích cá nhân để tiết kiệm thời gian'],
      1,
      '"清晰地知道自己真正珍视什么，并心甘情愿地为此剔除无关紧要的干扰" là định nghĩa cốt lõi của tác giả.',
    ],
    [
      '近年来“银发经济”的兴起，折射出老龄化社会需求结构的深刻变迁：当代长者不再满足于基本照料，而是愈发重视精神文化与自我价值的实现。',
      'Jìnniánlái "yínfà jīngjì" de xīngqǐ, zhéshè chū lǎolínghuà shèhuì xūqiú jiégòu de shēnkè biànqiān: dāngdài zhǎngzhě bú zài mǎnzú yú jīběn zhàoliào, érshì yùfā zhòngshì jīngshén wénhuà yǔ zìwǒ jiàzhí de shíxiàn.',
      'Sự trỗi dậy của "kinh tế tóc bạc" những năm gần đây phản ánh sự chuyển dịch sâu sắc trong cơ cấu nhu cầu xã hội già hóa: người cao tuổi đương đại không còn chỉ hài lòng với chăm sóc cơ bản mà ngày càng coi trọng đời sống tinh thần và khẳng định giá trị bản thân.',
      'Sự trỗi dậy của "kinh tế tóc bạc" phản ánh xu hướng nhu cầu nào ở người cao tuổi hiện đại?',
      ['Chỉ quan tâm đến thuốc men và trợ cấp tối thiểu', 'Coi trọng hơn đời sống tinh thần văn hóa và phát huy giá trị bản thân', 'Giảm hoàn toàn nhu cầu đi lại và giao tiếp xã hội', 'Ưa chuộng sống tách biệt hoàn toàn với cộng đồng'],
      1,
      '"不再满足于基本照料，而是愈发重视精神文化与自我价值的实现" thể hiện bước chuyển về nhu cầu tinh thần của người cao tuổi.',
    ],
    [
      '面对观念分歧，成熟的公共讨论应当立足事实与逻辑，就事论事地展开理性对话，而非动辄将对方贴上标签甚至进行情绪化攻击。',
      'Miànduì guānniàn fēnqí, chéngshú de gōnggòng tǎolùn yīngdāng lìzú shìshí yǔ luóji, jiùshìlùnshì de zhǎnkāi lǐxìng duìhuà, ér fēi dòngzhé jiāng duìfāng tiēshàng biāoqiān shènzhì jìnxíng qíngxùhuà gōngjī.',
      'Trước bất đồng quan điểm, một cuộc thảo luận công cộng trưởng thành cần dựa trên sự thật và logic, bàn việc xét lý một cách lý trí, chứ không nên hễ chút là dán nhãn đối phương hay công kích cảm tính.',
      'Thảo luận công cộng trưởng thành cần tuân thủ nguyên tắc nào khi có bất đồng quan điểm?',
      ['Tránh né hoàn toàn các chủ đề gây tranh cãi', 'Dựa trên sự thật, logic và đối thoại lý trí thay vì dán nhãn cảm tính', 'Ủng hộ quan điểm của số đông bất kể chứng cứ', 'Dùng lời lẽ gay gắt để áp đảo đối phương ngay từ đầu'],
      1,
      '"立足事实与逻辑，就事论事地展开理性对话" là nguyên tắc cốt lõi được đề cao.',
    ],
  ],
};

const RAW_READING = {
  4: [
    {
      title: 'Cân bằng giữa công việc và cuộc sống',
      category: 'Đời sống',
      difficulty: 'Trung cấp',
      minutes: 5,
      paragraphs: [
        [
          '在现代社会，许多上班族习惯了每天加班到深夜，总觉得工作越忙越能体现自己的价值。然而，长期缺乏休息不仅会让身体亮起红灯，反而会降低第二天的工作效率。',
          'Zài xiàndài shèhuì, xǔduō shàngbānzú xíguàn le měitiān jiābān dào shēnyè, zǒng juéde gōngzuò yuè máng yuè néng tǐxiàn zìjǐ de jiàzhí. Rán’ér, chángqī quēfá xiūxi bùjǐn huì ràng shēntǐ liàngqǐ hóngdēng, fǎn’ér huì jiàngdī dì èr tiān de gōngzuò xiàolǜ.',
          'Trong xã hội hiện đại, nhiều nhân viên văn phòng quen tăng ca tới khuya mỗi ngày, luôn nghĩ càng bận rộn càng thể hiện được giá trị bản thân. Tuy nhiên, thiếu nghỉ ngơi kéo dài không chỉ khiến cơ thể báo động đỏ mà trái lại còn làm giảm hiệu suất làm việc ngày hôm sau.',
        ],
        [
          '其实，真正高效的人懂得合理安排时间。下班后陪家人吃顿晚饭、散散步，或者发展一门兴趣爱好，能帮助大脑彻底放松。只有劳逸结合，才能在职业道路上走得更稳、更远。',
          'Qíshí, zhēnzhèng gāoxiào de rén dǒngde hélǐ ānpái shíjiān. Xiàbān hòu péi jiārén chī dùn wǎnfàn, sànsanbù, huòzhě fāzhǎn yì mén xìngqù àihào, néng bāngzhù dànǎo chèdǐ fàngsōng. Zhǐyǒu láoyì jiéhé, cái néng zài zhíyè dàolù shàng zǒu de gèng wěn, gèng yuǎn.',
          'Thực ra người thực sự hiệu quả biết sắp xếp thời gian hợp lý. Sau giờ làm ăn bữa tối cùng gia đình, đi dạo hoặc theo đuổi một sở thích giúp não bộ thư giãn hoàn toàn. Chỉ có kết hợp làm việc và nghỉ ngơi hợp lý mới có thể đi vững và xa hơn trên con đường sự nghiệp.',
        ],
      ],
      questions: [
        ['Theo đoạn đầu, việc tăng ca kéo dài thiếu nghỉ ngơi dẫn đến hậu quả gì?', ['Giúp thăng chức nhanh gấp đôi', 'Ảnh hưởng sức khỏe và làm giảm hiệu suất hôm sau', 'Khiến đồng nghiệp nể phục hơn', 'Giúp tiết kiệm chi phí sinh hoạt'], 1, '"不仅会让身体亮起红灯，反而会降低第二天的工作效率".'],
        ['Tác giả khuyên nên làm gì để phát triển sự nghiệp bền vững?', ['Làm việc không ngừng nghỉ cả cuối tuần', 'Kết hợp hợp lý giữa làm việc và nghỉ ngơi (劳逸结合)', 'Chuyển sang làm việc từ xa hoàn toàn', 'Từ bỏ các sở thích cá nhân'], 1, '"只有劳逸结合，才能在职业道路上走得更稳、更远".'],
      ],
    },
    {
      title: 'Kỹ năng giao tiếp khéo léo nơi công sở',
      category: 'Công việc',
      difficulty: 'Trung cấp',
      minutes: 5,
      paragraphs: [
        [
          '刚步入职场的年轻人，往往把全部精力放在提升专业能力上，却忽略了沟通的重要性。事实上，一项任务能否顺利完成，很大程度上取决于同事之间的配合与理解。',
          'Gāng bùrù zhíchǎng de niánqīngrén, wǎngwǎng bǎ quánbù jīnglì fàngzài tíshēng zhuānyè nénglì shàng, què hūlüè le gōutōng de zhòngyàoxìng. Shìshí shàng, yí xiàng rènwu néngfǒu shùnlì wánchéng, hěn dà chéngdù shàng qǔjué yú tóngshì zhījiān de pèihé yǔ lǐjiě.',
          'Người trẻ mới bước vào môi trường làm việc thường dồn hết sức lực vào nâng cao chuyên môn mà bỏ qua tầm quan trọng của giao tiếp. Thực tế, một nhiệm vụ có hoàn thành suôn sẻ hay không phụ thuộc rất lớn vào sự phối hợp và thấu hiểu giữa đồng nghiệp.',
        ],
        [
          '当遇到意见不一致的时候，与其争论谁对谁错，不如先把重点放在解决问题上。说话时态度诚恳、条理清晰，既能减少不必要的误会，也能逐渐赢得大家的信任。',
          'Dāng yùdào yìjiàn bù yízhì de shíhou, yǔqí zhēnglùn shéi duì shéi cuò, bùrú xiān bǎ zhòngdiǎn fàngzài jiějué wèntí shàng. Shuōhuà shí tàidù chéngkěn, tiáolǐ qīngxī, jì néng jiǎnshǎo bú bìyào de wùhuì, yě néng zhújiàn yíngdé dàjiā de xìnrèn.',
          'Khi gặp bất đồng ý kiến, thay vì tranh cãi ai đúng ai sai, thà đặt trọng tâm vào việc giải quyết vấn đề trước. Lúc nói chuyện giữ thái độ chân thành, mạch lạc vừa giảm hiểu lầm không đáng có vừa dần chiếm được lòng tin của mọi người.',
        ],
      ],
      questions: [
        ['Người trẻ mới đi làm thường hay bỏ sót điều gì?', ['Kỹ năng sử dụng máy tính', 'Tầm quan trọng của giao tiếp', 'Việc đến công ty đúng giờ', 'Kiến thức chuyên ngành đại học'], 1, '"却忽略了沟通的重要性".'],
        ['Khi bất đồng ý kiến với đồng nghiệp, tác giả khuyên nên ưu tiên điều gì?', ['Tranh luận đến cùng xem ai đúng', 'Tập trung giải quyết vấn đề với thái độ chân thành, rõ ràng', 'Nhờ cấp trên xử lý thay mọi việc', 'Giữ im lặng không góp ý nữa'], 1, '"先把重点放在解决问题上。说话时态度诚恳、条理清晰".'],
      ],
    },
    {
      title: 'Thói quen phân loại rác tại khu dân cư',
      category: 'Môi trường',
      difficulty: 'Trung cấp',
      minutes: 5,
      paragraphs: [
        [
          '以前大家习惯把所有垃圾装进同一个袋子里扔掉，既浪费了可以回收的资源，也增加了处理垃圾的难度。近几年，越来越多的社区开始推行严格的垃圾分类制度。',
          'Yǐqián dàjiā xíguàn bǎ suǒyǒu lājī zhuāngjìn tóng yí gè dàizi lǐ rēngdiào, jì làngfèi le kěyǐ huíshōu de zīyuán, yě zēngjiā le chǔlǐ lājī de nándù. Jìn jǐ nián, yuèláiyuè duō de shèqū kāishǐ tuīxíng yángé de lājī fēnlèi zhìdù.',
          'Trước đây mọi người quen bỏ mọi loại rác vào chung một túi rồi vứt đi, vừa lãng phí tài nguyên có thể tái chế vừa tăng độ khó cho việc xử lý rác. Vài năm gần đây, ngày càng nhiều khu dân cư bắt đầu triển khai quy định phân loại rác nghiêm ngặt.',
        ],
        [
          '刚开始很多居民觉得麻烦，常常分不清楚哪些属于可回收物。经过社区志愿者的耐心宣传和示范，如今连小朋友都能准确地把塑料瓶、废纸箱和厨余垃圾分开放入不同的垃圾桶。',
          'Gāng kāishǐ hěn duō jūmín juéde máfan, chángcháng fēn bu qīngchu nǎxiē shǔyú kě huíshōuwù. Jīngguò shèqū zhìyuànzhě de nàixīn xuānchuán hé shìfàn, rújīn lián xiǎopéngyou dōu néng zhǔnquè de bǎ sùliàopíng, fèizhǐxiāng hé chúyú lājī fēnkāi fàngrù bùtóng de lājītǒng.',
          'Ban đầu nhiều cư dân thấy phiền phức, hay nhầm lẫn thứ nào thuộc rác tái chế. Nhờ tình nguyện viên khu dân cư kiên nhẫn tuyên truyền và hướng dẫn mẫu, ngày nay ngay cả trẻ nhỏ cũng bỏ đúng chai nhựa, thùng giấy cũ và rác nhà bếp vào các thùng khác nhau.',
        ],
      ],
      questions: [
        ['Việc bỏ chung mọi loại rác vào một túi trước đây gây ra tác hại gì?', ['Làm túi rác nhanh hỏng hơn', 'Lãng phí tài nguyên tái chế và gây khó khăn cho khâu xử lý', 'Khiến xe rác chạy chậm hơn', 'Làm tăng giá điện nước'], 1, '"既浪费了可以回收的资源，也增加了处理垃圾的难度".'],
        ['Ai đã giúp cư dân hình thành thói quen phân loại rác đúng cách?', ['Nhân viên siêu thị gần nhà', 'Các tình nguyện viên khu dân cư kiên nhẫn tuyên truyền và làm mẫu', 'Các công ty sản xuất bao bì', 'Giáo viên thể dục'], 1, '"经过社区志愿者的耐心宣传和示范".'],
      ],
    },
    {
      title: 'Giá trị của việc đọc sách sâu',
      category: 'Giáo dục',
      difficulty: 'Trung cấp',
      minutes: 5,
      paragraphs: [
        [
          '如今短视频和社交软件占据了我们大量的碎片时间，许多人习惯了快节奏地浏览信息，却很难静下心来完整地读完一本书。',
          'Rújīn duǎn shìpín hé shèjiāo ruǎnjiàn zhànjù le wǒmen dàliàng de suìpiàn shíjiān, xǔduō rén xíguàn le kuài jiézòu de liúlǎn xìnxī, què hěn nán jìngxià xīn lái wánzhěng de dúwán yì běn shū.',
          'Ngày nay video ngắn và ứng dụng mạng xã hội chiếm lượng lớn thời gian vụn vặt của chúng ta; nhiều người quen lướt thông tin nhịp độ nhanh nhưng rất khó tĩnh tâm đọc trọn vẹn một cuốn sách.',
        ],
        [
          '短视频虽然能带来一时的快乐，但提供的知识往往比较零散。相比之下，认真阅读一本好书能锻炼我们的专注力和思考能力，就像与作者进行一场深入的对话。',
          'Duǎn shìpín suīrán néng dàilái yìshí de kuàilè, dàn tígōng de zhīshi wǎngwǎng bǐjiào língsǎn. Xiāngbǐ zhīxià, rènzhēn yuèdú yì běn hǎoshū néng duànliàn wǒmen de zhuānzhùlì hé sīkǎo nénglì, jiù xiàng yǔ zuòzhě jìnxíng yì chǎng shēnrù de duìhuà.',
          'Video ngắn tuy đem lại niềm vui nhất thời nhưng kiến thức cung cấp thường khá rời rạc. So sánh lại, nghiêm túc đọc một cuốn sách hay rèn luyện khả năng tập trung và tư duy của chúng ta, giống như thực hiện một cuộc đối thoại sâu sắc với tác giả.',
        ],
      ],
      questions: [
        ['Nhược điểm của kiến thức từ video ngắn được nêu trong bài là gì?', ['Nội dung quá dài dòng', 'Kiến thức thường rời rạc, thiếu hệ thống', 'Không có hình ảnh minh họa', 'Chỉ dành cho trẻ em'], 1, '"提供的知识往往比较零散".'],
        ['Việc nghiêm túc đọc một cuốn sách hay giúp rèn luyện hai năng lực nào?', ['Khả năng giao tiếp ngoại ngữ và nấu ăn', 'Sự tập trung và năng lực tư duy', 'Tốc độ đánh máy và ghi nhớ số điện thoại', 'Kỹ năng chỉnh sửa video'], 1, '"能锻炼我们的专注力和思考能力".'],
      ],
    },
    {
      title: 'Khám phá nét đẹp phố cổ bằng xe đạp',
      category: 'Du lịch',
      difficulty: 'Trung cấp',
      minutes: 5,
      paragraphs: [
        [
          '去外地旅游时，越来越多年轻人不再选择赶景点的跟团方式，而是租一辆自行车，按照自己的节奏穿行在城市的大街小巷。',
          'Qù wàidì lǚyóu shí, yuèláiyuè duō niánqīngrén bú zài xuǎnzé gǎn jǐngdiǎn de gēntuán fāngshì, érshì zū yí liàng zìxíngchē, ànzhào zìjǐ de jiézòu chuānxíng zài chéngshì de dàjiē xiǎoxiàng.',
          'Khi đi du lịch nơi khác, ngày càng nhiều người trẻ không chọn kiểu đi theo đoàn chạy sô điểm tham quan nữa, mà thuê một chiếc xe đạp, đi qua các con phố lớn ngõ nhỏ theo nhịp điệu riêng của mình.',
        ],
        [
          '骑车慢游的好处在于随时可以停下来拍照，或者拐进胡同里品尝当地的小吃。这种自由自在的旅行体验，往往让人真正感受到一座城市的温度与人情味。',
          'Qíchē mànyóu de hǎochu zàiyú suíshí kěyǐ tíng xiàlái pāizhào, huòzhě guǎijìn hútòng lǐ pǐncháng dāngdì de xiǎochī. Zhè zhǒng zìyóuzìzài de lǚxíng tǐyàn, wǎngwǎng ràng rén zhēnzhèng gǎnshòudào yí zuò chéngshì de wēndù yǔ rénqíngwèi.',
          'Cái hay của du lịch chậm bằng xe đạp là bất cứ lúc nào cũng có thể dừng lại chụp ảnh, hoặc rẽ vào ngõ nhỏ thưởng thức món ăn vặt địa phương. Trải nghiệm du lịch tự do tự tại này thường giúp người ta thực sự cảm nhận được hơi ấm và tình người của một thành phố.',
        ],
      ],
      questions: [
        ['Xu hướng du lịch mới của nhiều người trẻ được nhắc tới trong bài là gì?', ['Đi theo đoàn thật đông để tiết kiệm', 'Thuê xe đạp tự do khám phá phố phường theo nhịp riêng', 'Chỉ ở trong khách sạn nghỉ dưỡng', 'Thuê trực thăng ngắm toàn cảnh thành phố'], 1, '"租一辆自行车，按照自己的节奏穿行在城市的大街小巷".'],
        ['Du lịch chậm bằng xe đạp giúp du khách cảm nhận rõ điều gì?', ['Tốc độ phát triển công nghiệp nặng', 'Hơi ấm và tình người của thành phố đó', 'Giá bất động sản ở trung tâm', 'Quy mô các khu công nghiệp'], 1, '"让人真正感受到一座城市的温度与人情味".'],
      ],
    },
    {
      title: 'Cách vượt qua áp lực trước kỳ thi quan trọng',
      category: 'Tâm lý',
      difficulty: 'Khá',
      minutes: 5,
      paragraphs: [
        [
          '每当临近重要考试，不少学生都会感到紧张和失眠，甚至越想考好越容易发挥失常。适度的紧张能提醒我们认真复习，但过度的焦虑却会消耗大量精力。',
          'Měidāng línjìn zhòngyào kǎoshì, bùshǎo xuésheng dōu huì gǎndào jǐnzhāng hé shīmián, shènzhì yuè xiǎng kǎohǎo yuè róngyì fāhuī shīcháng. Shìdù de jǐnzhāng néng tíxǐng wǒmen rènzhēn fùxí, dàn guòdù de jiāolǜ què huì xiāohào dàliàng jīnglì.',
          'Mỗi khi cận kề kỳ thi quan trọng, không ít học sinh cảm thấy căng thẳng và mất ngủ, thậm chí càng muốn thi tốt càng dễ làm bài mất phong độ. Căng thẳng vừa phải nhắc ta ôn tập nghiêm túc, nhưng lo âu quá mức lại tiêu hao rất nhiều tinh lực.',
        ],
        [
          '心理老师建议，考生可以把大目标拆分成每天可执行的小计划，每完成一项就给自己一点鼓励。考前一晚尽量早睡，保持平常心往往能发挥出最佳水平。',
          'Xīnlǐ lǎoshī jiànyì, kǎoshēng kěyǐ bǎ dà mùbiāo chāifēn chéng měitiān kě zhíxíng de xiǎo jìhuà, měi wánchéng yí xiàng jiù gěi zìjǐ yìdiǎn gǔlì. Kǎoqián yì wǎn jìnliàng zǎoshuì, bǎochí píngchángxīn wǎngwǎng néng fāhuī chū zuìjiā shuǐpíng.',
          'Giáo viên tâm lý khuyên thí sinh có thể chia mục tiêu lớn thành các kế hoạch nhỏ thực hiện được hằng ngày, hoàn thành mỗi mục lại tự khích lệ bản thân một chút. Đêm trước ngày thi cố gắng ngủ sớm, giữ tâm thế bình thường thường giúp phát huy phong độ tốt nhất.',
        ],
      ],
      questions: [
        ['Sự khác biệt giữa căng thẳng vừa phải và lo âu quá mức là gì?', ['Cả hai đều có hại như nhau', 'Căng thẳng vừa phải nhắc ôn tập nghiêm túc, còn lo âu quá mức làm hao tổn tinh lực', 'Lo âu quá mức giúp thức khuya học giỏi hơn', 'Căng thẳng vừa phải gây mất ngủ kéo dài'], 1, '"适度的紧张能提醒我们认真复习，但过度的焦虑却会消耗大量精力".'],
        ['Giáo viên tâm lý đề xuất phương pháp lập kế hoạch nào?', ['Học dồn toàn bộ kiến thức vào đêm cuối', 'Chia mục tiêu lớn thành kế hoạch nhỏ thực hiện hằng ngày', 'Bỏ qua các môn phụ để chỉ học một môn', 'Không cần đặt mục tiêu gì cả'], 1, '"把大目标拆分成每天可执行的小计划".'],
      ],
    },
    {
      title: 'Bữa cơm sum họp và nếp sống gia đình',
      category: 'Gia đình',
      difficulty: 'Trung cấp',
      minutes: 5,
      paragraphs: [
        [
          '尽管现在点外卖非常方便，但在我家里，周末晚上大家还是尽量亲自下厨，围坐在一起吃一顿热腾腾的晚饭。',
          'Jǐnguǎn xiànzài diǎn wàimài fēicháng fāngbiàn, dàn zài wǒ jiālǐ, zhōumò wǎnshang dàjiā háishi jìnliàng qīnzì xiàchú, wéizuò zài yìqǐ chī yí dùn rètēngtēng de wǎnfàn.',
          'Mặc dù hiện nay đặt đồ ăn ngoài rất tiện lợi, nhưng ở nhà tôi, tối cuối tuần mọi người vẫn cố gắng tự tay vào bếp, quây quần ăn cùng nhau một bữa tối nóng hổi.',
        ],
        [
          '饭桌上没有人在低头看手机，父母聊聊工作上的趣事，我说说学校的新鲜见闻。饭菜的味道也许并不比高档餐厅精致，但那份温暖与陪伴却是任何外卖都无法替代的。',
          'Fànzhuō shàng méiyǒu rén zài dītóu kàn shǒujī, fùmǔ liáoliao gōngzuò shàng de qùshì, wǒ shuōshuo xuéxiào de xīnxiān jiànwén. Fàncài de wèidao yěxǔ bìng bù bǐ gāodàng cāntīng jīngzhì, dàn nà fèn wēnnuǎn yǔ péibàn què shì rènhé wàimài dōu wúfǎ tìdài de.',
          'Trên bàn ăn không ai cúi đầu xem điện thoại; bố mẹ kể chuyện vui nơi công sở, tôi kể những điều mới mẻ ở trường. Hương vị món ăn có lẽ không cầu kỳ bằng nhà hàng sang trọng, nhưng sự ấm áp và đồng hành ấy lại không món đặt ngoài nào thay thế được.',
        ],
      ],
      questions: [
        ['Trên bàn ăn tối cuối tuần của gia đình tác giả có thói quen tích cực nào?', ['Vừa ăn vừa xem phim truyền hình', 'Không ai cúi đầu dùng điện thoại mà cùng trò chuyện chia sẻ', 'Luôn đặt đồ ăn từ nhà hàng sang trọng', 'Mỗi người ăn vào một giờ khác nhau'], 1, '"饭桌上没有人在低头看手机，父母聊聊…我说说…".'],
        ['Theo tác giả, điều gì ở bữa cơm nhà không thể thay thế bằng đồ ăn đặt ngoài?', ['Giá thành rẻ hơn nhiều', 'Sự ấm áp và đồng hành giữa các thành viên', 'Món ăn cay hơn và nhiều dầu mỡ hơn', 'Thời gian dọn dẹp nhanh hơn'], 1, '"那份温暖与陪伴却是任何外卖都无法替代的".'],
      ],
    },
    {
      title: 'Kinh nghiệm chọn nghề của sinh viên mới tốt nghiệp',
      category: 'Nghề nghiệp',
      difficulty: 'Khá',
      minutes: 5,
      paragraphs: [
        [
          '临近毕业时，许多大学生都会面临选择第一份工作的困惑：是去大城市寻找高薪机会，还是留在离家近的小城市追求安稳？',
          'Línjìn bìyè shí, xǔduō dàxuéshēng dōu huì miànlín xuǎnzé dì yī fèn gōngzuò de kùnhuò: shì qù dà chéngshì xúnzhǎo gāoxīn jīhuì, háishi liúzài lí jiā jìn de xiǎo chéngshì zhuīqiú ānwěn?',
          'Khi sắp tốt nghiệp, nhiều sinh viên đại học đứng trước băn khoăn chọn công việc đầu tiên: đến thành phố lớn tìm cơ hội lương cao, hay ở lại thành phố nhỏ gần nhà tìm sự ổn định?',
        ],
        [
          '其实这两种选择并没有绝对的好坏之分。关键在于了解自己的性格特点和长期规划。无论留在哪里，只要保持不断学习的态度，都能在适合自己的岗位上发光发热。',
          'Qíshí zhè liǎng zhǒng xuǎnzé bìng méiyǒu juéduì de hǎohuài zhī fēn. Guānjiàn zàiyú liǎojiě zìjǐ de xìnggé tèdiǎn hé chángqī guīhuà. Wúlùn liúzài nǎlǐ, zhǐyào bǎochí búduàn xuéxí de tàidù, dōu néng zài shìhé zìjǐ de gǎngwèi shàng fāguāng fārè.',
          'Thực ra hai lựa chọn này không có sự phân định tốt xấu tuyệt đối. Điểm mấu chốt nằm ở việc hiểu rõ đặc điểm tính cách và kế hoạch dài hạn của bản thân. Dù ở lại đâu, chỉ cần giữ thái độ không ngừng học hỏi thì đều có thể tỏa sáng ở vị trí phù hợp với mình.',
        ],
      ],
      questions: [
        ['Sinh viên sắp tốt nghiệp thường băn khoăn điều gì khi chọn việc làm đầu tiên?', ['Nên học thêm ngoại ngữ nào', 'Đến thành phố lớn lương cao hay ở lại gần nhà ổn định', 'Mặc trang phục gì khi đi phỏng vấn', 'Làm việc toàn thời gian hay làm thêm buổi tối'], 1, '"是去大城市寻找高薪机会，还是留在离家近的小城市追求安稳？".'],
        ['Theo bài đọc, yếu tố then chốt để chọn công việc phù hợp là gì?', ['Nghe hoàn toàn theo ý kiến của bạn bè', 'Hiểu rõ tính cách bản thân và kế hoạch dài hạn', 'Chọn công ty có văn phòng đẹp nhất', 'Ưu tiên nơi có nhiều ngày nghỉ nhất'], 1, '"关键在于了解自己的性格特点和长期规划".'],
      ],
    },
    {
      title: 'Thói quen chi tiêu thông minh của người trẻ',
      category: 'Tài chính',
      difficulty: 'Khá',
      minutes: 5,
      paragraphs: [
        [
          '网上购物虽然便捷，但也容易让人不知不觉花掉许多冤枉钱。不少年轻人到了月底才发现工资所剩无几，却想不起钱到底花在了哪里。',
          'Wǎngshàng gòuwù suīrán biànjié, dàn yě róngyì ràng rén bùzhībùjué huādiào xǔduō yuānwǎngqián. Bùshǎo niánqīngrén dàole yuèdǐ cái fāxiàn gōngzī suǒshèng wújǐ, què xiǎng bu qǐ qián dàodǐ huā zài le nǎlǐ.',
          'Mua sắm trực tuyến tuy tiện lợi nhưng cũng dễ khiến người ta vô tình tiêu tốn nhiều khoản tiền uổng phí. Không ít người trẻ đến cuối tháng mới phát hiện lương chẳng còn bao nhiêu mà chẳng nhớ tiền đã tiêu vào đâu.',
        ],
        [
          '为了改变这种状况，记账是一个简单而有效的方法。把每个月的收入分成日常开支、储蓄和自我提升三部分，坚持一段时间后，你会发现自己的生活反而更有安全感。',
          'Wèile gǎibiàn zhè zhǒng zhuàngkuàng, jìzhàng shì yí gè jiǎndān ér yǒuxiào de fāngfǎ. Bǎ měi gè yuè de shōurù fēnchéng rìcháng kāizhī, chǔxù hé zìwǒ tíshēng sān bùfen, jiānchí yí duàn shíjiān hòu, nǐ huì fāxiàn zìjǐ de shēnghuó fǎn’ér gèng yǒu ānquángǎn.',
          'Để thay đổi tình trạng này, ghi chép chi tiêu là một phương pháp đơn giản mà hiệu quả. Chia thu nhập hằng tháng thành ba phần: chi tiêu thường ngày, tiết kiệm và nâng cao bản thân; kiên trì một thời gian, bạn sẽ thấy cuộc sống mình trái lại có cảm giác an toàn hơn.',
        ],
      ],
      questions: [
        ['Phương pháp đơn giản và hiệu quả mà bài viết gợi ý để kiểm soát chi tiêu là gì?', ['Khóa hết tài khoản ngân hàng', 'Ghi chép chi tiêu và chia thu nhập thành 3 phần rõ ràng', 'Chỉ mua hàng vào dịp giảm giá cuối năm', 'Nhờ bạn bè giữ tiền hộ'], 1, '"记账是一个简单而有效的方法。把每个月的收入分成…三部分".'],
        ['Thu nhập mỗi tháng được khuyên chia thành những phần nào?', ['Ăn uống, giải trí và du lịch', 'Chi tiêu hằng ngày, tiết kiệm và nâng cao bản thân', 'Tiền nhà, tiền xe và quà tặng', 'Đầu tư chứng khoán và tiền mặt'], 1, '"分成日常开支、储蓄和自我提升三部分".'],
      ],
    },
    {
      title: 'Học ngoại ngữ qua phim ảnh có phụ đề',
      category: 'Học tập',
      difficulty: 'Trung cấp',
      minutes: 5,
      paragraphs: [
        [
          '很多学习汉语的朋友喜欢通过看中国电影或电视剧来练习听力。这种方法不仅趣味性强，还能让人了解地道的生活用语和文化细节。',
          'Hěn duō xuéxí Hànyǔ de péngyou xǐhuan tōngguò kàn Zhōngguó diànyǐng huò diànshìjù lái liànxí tīnglì. Zhè zhǒng fāngfǎ bùjǐn qùwèixìng qiáng, hái néng ràng rén liǎojiě dìdao de shēnghuó yòngyǔ hé wénhuà xìjié.',
          'Nhiều bạn học tiếng Trung thích luyện nghe thông qua xem phim điện ảnh hoặc phim truyền hình Trung Quốc. Phương pháp này không chỉ giàu tính thú vị mà còn giúp hiểu thêm khẩu ngữ đời sống chuẩn xác và chi tiết văn hóa.',
        ],
        [
          '不过，如果只是放松地看一遍，提高往往有限。更好的做法是挑选一段两三分钟的对话，先关掉母语字幕仔细听几遍，再模仿人物的语气跟读，坚持一个月就能看到明显进步。',
          'Búguò, rúguǒ zhǐshì fàngsōng de kàn yí biàn, tígāo wǎngwǎng yǒuxiàn. Gèng hǎo de zuòfǎ shì tiāoxuǎn yí duàn liǎng sān fēnzhōng de duìhuà, xiān guāndiào mǔyǔ zìmù zǐxì tīng jǐ biàn, zài mófǎng rénwù de yǔqì gēndú, jiānchí yí gè yuè jiù néng kàndào míngxiǎn jìnbù.',
          'Tuy nhiên, nếu chỉ xem thư giãn một lượt thì tiến bộ thường có hạn. Cách làm tốt hơn là chọn một đoạn hội thoại dài hai ba phút, tắt phụ đề tiếng mẹ đẻ nghe kỹ vài lượt trước rồi bắt chước ngữ điệu nhân vật đọc theo; kiên trì một tháng sẽ thấy tiến bộ rõ rệt.',
        ],
      ],
      questions: [
        ['Xem phim một lượt chỉ để giải trí có hạn chế gì đối với việc học ngoại ngữ?', ['Làm hỏng thị lực nhanh hơn', 'Mức độ tiến bộ thường bị hạn chế', 'Tốn quá nhiều dung lượng mạng', 'Không hiểu được nội dung phim'], 1, '"如果只是放松地看一遍，提高往往有限".'],
        ['Tác giả gợi ý bước luyện tập nào hiệu quả hơn khi xem phim?', ['Bật cả ba loại phụ đề cùng lúc', 'Chọn đoạn hội thoại 2-3 phút, tắt phụ đề tiếng mẹ đẻ nghe kỹ rồi nhại theo ngữ điệu', 'Chỉ xem phim hoạt hình không có lời thoại', 'Ghi chép lại toàn bộ kịch bản của cả bộ phim'], 1, '"先关掉母语字幕仔细听几遍，再模仿人物的语气跟读".'],
      ],
    },
  ],
  5: [
    {
      title: 'Tinh thần nghệ nhân trong thời đại công nghiệp',
      category: 'Văn hóa & Xã hội',
      difficulty: 'Khá',
      minutes: 6,
      paragraphs: [
        [
          '在追求“快”与“量产”的现代工业时代，许多商品的设计与制造周期被不断压缩。然而，真正能够经受时间考验、赢得消费者长期口碑的，往往是那些凝聚着“工匠精神”的作品。',
          'Zài zhuīqiú "kuài" yǔ "liàngchǎn" de xiàndài gōngyè shídài, xǔduō shāngpǐn de shèjì yǔ zhìzào zhōuqī bèi búduàn yāsuō. Rán’ér, zhēnzhèng nénggòu jīngshòu shíjiān kǎoyàn, yíngdé xiāofèizhě chángqī kǒubēi de, wǎngwǎng shì nàxiē níngjùzhe "gōngjiàng jīngshén" de zuòpǐn.',
          'Trong thời đại công nghiệp hiện đại theo đuổi sự "nhanh" và "sản xuất hàng loạt", chu kỳ thiết kế và chế tạo nhiều sản phẩm liên tục bị nén lại. Tuy vậy, những tác phẩm thực sự vượt qua thử thách thời gian và giành được uy tín lâu dài từ người tiêu dùng thường là những sản phẩm kết tinh "tinh thần nghệ nhân".',
        ],
        [
          '所谓工匠精神，并不局限于传统手工业，它同样适用于科研、编程甚至日常服务业。核心在于对细节一丝不苟的打磨，以及在枯燥重复的环节中始终保持敬畏与耐心。',
          'Suǒwèi gōngjiàng jīngshén, bìng bù júxiàn yú chuántǒng shǒugōngyè, tā tóngyàng shìyòng yú kēyán, biānchéng shènzhì rìcháng fúwùyè. Héxīn zàiyú duì xìjié yìsībùgǒu de dǎmó, yǐjí zài kūzào chóngfù de huánjié zhōng shǐzhōng bǎochí jìngwèi yǔ nàixīn.',
          'Cái gọi là tinh thần nghệ nhân không chỉ bó hẹp trong nghề thủ công truyền thống, mà còn áp dụng cho nghiên cứu khoa học, lập trình và cả ngành dịch vụ thường nhật. Cốt lõi nằm ở sự trau chuốt tỉ mỉ không sơ sót từng chi tiết, cũng như luôn giữ lòng trân trọng và kiên nhẫn giữa những công đoạn lặp lại khô khan.',
        ],
        [
          '当一个团队愿意把九十九分的质量继续打磨到九十九点九分时，这种对卓越的执着不仅创造了更高的产品价值，也为整个行业树立了值得尊敬的标杆。',
          'Dāng yí gè tuánduì yuànyì bǎ jiǔshíjiǔ fēn de zhìliàng jìxù dǎmó dào jiǔshíjiǔ diǎn jiǔ fēn shí, zhè zhǒng duì zhuóyuè de zhízhuó bùjǐn chuàngzào le gēng gāo de chǎnpǐn jiàzhí, yě wèi zhěnggè hángyè shùlì le zhídé zūnjìng de biāogān.',
          'Khi một tập thể sẵn lòng mài giũa chất lượng từ 99 điểm lên 99,9 điểm, sự bền bỉ theo đuổi xuất sắc ấy không chỉ tạo ra giá trị sản phẩm cao hơn mà còn dựng nên chuẩn mực đáng kính trọng cho cả ngành.',
        ],
      ],
      questions: [
        ['Theo bài đọc, "tinh thần nghệ nhân" (工匠精神) có chỉ dành riêng cho nghề thủ công truyền thống không?', ['Có, chỉ áp dụng cho làm gốm và mộc', 'Không, còn áp dụng cho nghiên cứu khoa học, lập trình và dịch vụ', 'Chỉ áp dụng cho ngành thời trang cao cấp', 'Chỉ tồn tại trước thế kỷ 20'], 1, '"并不局限于传统手工业，它同样适用于科研、编程甚至日常服务业".'],
        ['Cốt lõi của tinh thần nghệ nhân là gì?', ['Giảm tối đa giá thành sản xuất', 'Chăm chút chi tiết tỉ mỉ, kiên nhẫn và trân trọng công việc lặp lại', 'Tung ra mẫu mã mới mỗi tuần', 'Thay thế toàn bộ nhân công bằng máy móc'], 1, '"核心在于对细节一丝不苟的打磨，以及在枯燥重复的环节中始终保持敬畏与耐心".'],
      ],
    },
    {
      title: 'Khoa học về giấc ngủ và nhịp sinh học',
      category: 'Sức khỏe',
      difficulty: 'Khá',
      minutes: 6,
      paragraphs: [
        [
          '长期以来，许多人把睡眠仅仅看作“停止工作”的消极状态，甚至有人以熬夜压缩睡眠来换取更多学习或工作时间。殊不知，大脑在深度睡眠期间正进行着极其繁重的整理与修复任务。',
          'Chángqī yǐlái, xǔduō rén bǎ shuìmián jǐnjǐn kànzuò "tíngzhǐ gōngzuò" de xiāojí zhuàngtài, shènzhì yǒurén yǐ áoyè yāsuō shuìmián lái huànqǔ gèng duō xuéxí huò gōngzuò shíjiān. Shūbùzhī, dànǎo zài shēndù shuìmián qījiān zhèng jìnxíngzhe jíqí fánzhòng de zhěnglǐ yǔ xiūfù rènwu.',
          'Từ lâu, nhiều người chỉ xem giấc ngủ là trạng thái thụ động "ngừng làm việc", thậm chí có người thức khuya cắt giảm giấc ngủ để đổi lấy thêm thời gian học tập hay làm việc. Nào ngờ, trong giai đoạn ngủ sâu não bộ đang thực hiện nhiệm vụ sắp xếp và phục hồi vô cùng nặng nhọc.',
        ],
        [
          '睡眠医学研究表明，夜间优质睡眠有助于巩固白天学到的记忆，清除大脑代谢废物，并调节情绪稳定。一旦睡眠长期不足，人的注意力、判断力乃至免疫力都会出现明显滑坡。',
          'Shuìmián yīxué yánjiū biǎomíng, yèjiān yōuzhì shuìmián yǒuzhùyú gǒnggù báitiān xuédào de jìyì, qīngchú dànǎo dàixiè fèiwù, bìng tiáojié qíngxù wěndìng. Yídàn shuìmián chángqī bùzú, rén de zhùyìlì, pànduànlì nǎizhì miǎnyìlì dōu huì chūxiàn míngxiǎn huápō.',
          'Nghiên cứu y học giấc ngủ chỉ ra rằng giấc ngủ đêm chất lượng giúp củng cố ký ức học được ban ngày, đào thải chất thải chuyển hóa của não và điều hòa ổn định cảm xúc. Một khi thiếu ngủ kéo dài, sự tập trung, khả năng phán đoán cho tới hệ miễn dịch đều suy giảm rõ rệt.',
        ],
        [
          '要想改善睡眠，除了保持固定的作息时间，还应在睡前一小时减少强光刺激，让身体顺应自然节律，慢慢进入放松状态。',
          'Yào xiǎng gǎishàn shuìmián, chúle bǎochí gùdìng de zuòxī shíjiān, hái yīng zài shuìqián yì xiǎoshí jiǎnshǎo qiángguāng cìjī, ràng shēntǐ shùnyìng zìrán jiélǜ, mànmàn jìnrù fàngsōng zhuàngtài.',
          'Muốn cải thiện giấc ngủ, ngoài việc giữ giờ giấc sinh hoạt cố định, còn nên giảm kích thích ánh sáng mạnh trước khi ngủ một tiếng để cơ thể thuận theo nhịp điệu tự nhiên, từ từ bước vào trạng thái thư giãn.',
        ],
      ],
      questions: [
        ['Trong khi ngủ sâu, não bộ thực hiện những nhiệm vụ quan trọng nào?', ['Hoàn toàn ngừng hoạt động sinh học', 'Củng cố trí nhớ, dọn chất thải chuyển hóa và phục hồi', 'Chỉ tạo ra giấc mơ ngẫu nhiên', 'Tăng tốc độ nhịp tim gấp đôi'], 1, '"巩固白天学到的记忆，清除大脑代谢废物".'],
        ['Để cải thiện chất lượng giấc ngủ, cần chú ý gì trong 1 giờ trước khi ngủ?', ['Uống một ly trà đặc cho tỉnh táo', 'Giảm kích thích ánh sáng mạnh và giữ giờ sinh hoạt cố định', 'Tập thể dục cường độ cực cao', 'Làm thêm bài tập khó'], 1, '"保持固定的作息时间，还应在睡前一小时减少强光刺激".'],
      ],
    },
    {
      title: 'Nông nghiệp sinh thái và thực phẩm bền vững',
      category: 'Môi trường & Kinh tế',
      difficulty: 'Khá',
      minutes: 6,
      paragraphs: [
        [
          '过去数十年里，大量使用化肥与农药虽然在短期内提高了农作物产量，但也带来了土壤退化、水体污染以及农产品残留超标等隐患。如何兼顾粮食安全与生态保护，成为现代农业亟须破解的课题。',
          'Guòqù shù shí nián lǐ, dàliàng shǐyòng huàféi yǔ nóngyào suīrán zài duǎnqī nèi tígāo le nóngzuòwù chǎnliàng, dàn yě dàilái le tǔrǎng tuìhuà, shuǐtǐ wūrǎn yǐjí nóngchǎnpǐn cánliú chāobiāo děng yǐnhuàn. Rúhé jiāngù liángshi ānquán yǔ shēngtài bǎohù, chéngwéi xiàndài nóngyè jíxū pòjiě de kètí.',
          'Trong vài thập kỷ qua, việc dùng lượng lớn phân bón hóa học và thuốc trừ sâu tuy nâng cao sản lượng cây trồng trong ngắn hạn nhưng cũng kéo theo thoái hóa đất, ô nhiễm nguồn nước và dư lượng vượt chuẩn trong nông sản. Làm sao cân bằng an ninh lương thực và bảo vệ sinh thái trở thành bài toán cấp thiết của nông nghiệp hiện đại.',
        ],
        [
          '近年来兴起的生态农业模式，提倡利用轮作、生物防治以及有机肥料来维持农田生态平衡。例如在稻田里养殖鱼蟹，鱼蟹既能吃掉害虫和杂草，其排泄物又能为水稻提供天然养分。',
          'Jìnniánlái xīngqǐ de shēngtài nóngyè móshì, tíchàng lìyòng lúnzuò, shēngwù fángzhì yǐjí yǒujī féiliào lái wéichí nóngtián shēngtài pínghéng. Lìrú zài dàotián lǐ yǎngzhí yúxiè, yúxiè jì néng chīdiào hàichóng hé zácǎo, qí páixièwù yòu néng wèi shuǐdào tígōng tiānrán yǎngfèn.',
          'Mô hình nông nghiệp sinh thái nổi lên gần đây đề xướng luân canh, phòng trừ sinh học và phân hữu cơ nhằm duy trì cân bằng sinh thái đồng ruộng. Ví dụ nuôi cá cua trong ruộng lúa: cá cua vừa ăn sâu hại cỏ dại, chất thải của chúng lại cung cấp dinh dưỡng tự nhiên cho cây lúa.',
        ],
      ],
      questions: [
        ['Hệ quả lâu dài của việc lạm dụng phân hóa học và thuốc trừ sâu được nêu là gì?', ['Năng suất giảm ngay từ vụ đầu tiên', 'Thoái hóa đất, ô nhiễm nguồn nước và dư lượng vượt chuẩn', 'Nông dân mất hết đất canh tác', 'Lúa gạo không thể bảo quản quá ba ngày'], 1, '"带来了土壤退化、水体污染以及农产品残留超标等隐患".'],
        ['Mô hình nuôi cá cua trong ruộng lúa mang lại tác dụng kép nào?', ['Giảm chi phí tưới tiêu và tăng độ mặn của đất', 'Cá cua diệt sâu cỏ còn chất thải làm phân bón tự nhiên cho lúa', 'Thay thế hoàn toàn việc thu hoạch lúa gạo', 'Thu hút thêm khách du lịch quốc tế'], 1, '"鱼蟹既能吃掉害虫和杂草，其排泄物又能为水稻提供天然养分".'],
      ],
    },
    {
      title: 'Khoảng cách thế hệ và đối thoại gia đình',
      category: 'Xã hội',
      difficulty: 'Khá',
      minutes: 6,
      paragraphs: [
        [
          '在很多家庭中，父母与成年子女常常因为消费观念、婚恋选择或育儿方式不同而产生分歧。两代人成长于截然不同的社会环境，看待问题的视角自然存在差异。',
          'Zài hěn duō jiātíng zhōng, fùmǔ yǔ chéngnián zǐnǚ chángcháng yīnwèi xiāofèi guānniàn, hūnliàn xuǎnzé huò yù’ér fāngshì bùtóng ér chǎnshēng fēnqí. Liǎng dài rén chéngzhǎng yú jiérán bùtóng de shèhuì huánjìng, kàndài wèntí de shìjiǎo zìrán cúnzài chāyì.',
          'Trong nhiều gia đình, cha mẹ và con cái trưởng thành thường nảy sinh bất đồng vì quan niệm tiêu dùng, lựa chọn hôn nhân hay cách nuôi dạy trẻ khác nhau. Hai thế hệ trưởng thành trong môi trường xã hội khác hẳn nhau nên góc nhìn vấn đề tự nhiên có sự khác biệt.',
        ],
        [
          '然而，代沟并不意味着无法沟通。父母如果能够尝试理解年轻人面临的竞争压力，少一些居高临下的指责；子女也能耐心向长辈解释自己的考量，而非一味逃避，亲情就能在尊重与坦诚中变得更加融洽。',
          'Rán’ér, dàigōu bìng bù yìwèizhe wúfǎ gōutōng. Fùmǔ rúguǒ nénggòu chángshì lǐjiě niánqīngrén miànlín de jìngzhēng yālì, shǎo yìxiē jūgāolínxià de zhǐzé; zǐnǚ yě néng nàixīn xiàng zhǎngbèi jiěshì zìjǐ de kǎoliáng, ér fēi yíwèi táobì, qīnqíng jiù néng zài zūnzhòng yǔ tǎnchéng zhōng biànde gèngjiā róngqià.',
          'Tuy vậy, khoảng cách thế hệ không đồng nghĩa với việc không thể giao tiếp. Nếu cha mẹ thử thấu hiểu áp lực cạnh tranh người trẻ đối mặt và bớt trách móc bề trên; con cái cũng kiên nhẫn giải thích cân nhắc của mình với bề trên thay vì trốn tránh, tình cảm gia đình sẽ hòa hợp hơn trong sự tôn trọng và thẳng thắn.',
        ],
      ],
      questions: [
        ['Nguyên nhân sâu xa dẫn tới khác biệt quan điểm giữa hai thế hệ là gì?', ['Do không sống chung một thành phố', 'Do trưởng thành trong môi trường xã hội hoàn toàn khác nhau', 'Do thu nhập chênh lệch quá lớn', 'Do không thích ăn cùng một món ăn'], 1, '"两代人成长于截然不同的社会环境，看待问题的视角自然存在差异".'],
        ['Để thu hẹp khoảng cách thế hệ, con cái nên thay đổi thái độ như thế nào?', ['Làm theo mọi yêu cầu không cần giải thích', 'Kiên nhẫn giải thích suy nghĩ của mình thay vì né tránh giao tiếp', 'Chuyển ra ở riêng càng xa càng tốt', 'Chỉ trao đổi qua tin nhắn ngắn'], 1, '"子女也能耐心向长辈解释自己的考量，而非一味逃避".'],
      ],
    },
    {
      title: 'Nghệ thuật từ chối lịch sự trong công việc',
      category: 'Kỹ năng mềm',
      difficulty: 'Trung cấp - Cao',
      minutes: 5,
      paragraphs: [
        [
          '职场中总有一些人因为害怕得罪同事或领导，面对任何额外请求都一口答应，结果导致自己的本职工作积压，身心俱疲，最后反而因为无法按时交付而影响了信誉。',
          'Zhíchǎng zhōng zǒng yǒu yìxiē rén yīnwèi hàipà dézuì tóngshì huò lǐngdǎo, miànduì rènhé éwài qǐngqiú dōu yìkǒu dāying, jiéguǒ dǎozhì zìjǐ de běnzhí gōngzuò jīyā, shēnxīn jùpí, zuìhòu fǎn’ér yīnwèi wúfǎ ànshí jiāofù ér yǐngxiǎng le xìnyù.',
          'Nơi công sở luôn có những người vì sợ mất lòng đồng nghiệp hoặc lãnh đạo nên bất kỳ đề nghị thêm nào cũng gật đầu nhận hết, kết quả khiến công việc chính tồn đọng, kiệt sức cả thể chất lẫn tinh thần, cuối cùng lại làm giảm uy tín vì không bàn giao đúng hạn.',
        ],
        [
          '学会礼貌而坚定地拒绝，其实是一种成熟的工作边界感。拒绝时不妨先肯定对方的需求，再客观说明自己当前的任务安排，并尽量给出替代方案或可行的协调时间，这样既保护了自己的精力，又不会破坏合作关系。',
          'Xuéhuì lǐmào ér jiāndìng de jùjué, qíshí shì yì zhǒng chéngshú de gōngzuò biānjiègǎn. Jùjué shí bùfáng xiān kěndìng duìfāng de xūqiú, zài kèguān shuōmíng zìjǐ dāngqián de rènwu ānpái, bìng jìnliàng gěichū tìdài fāng’àn huò kěxíng de xiétiáo shíjiān, zhèyàng jì bǎohù le zìjǐ de jīnglì, yòu bú huì pòhuài hézuò guānxi.',
          'Học cách từ chối lịch sự nhưng dứt khoát thực ra là biểu hiện chín chắn về ranh giới công việc. Khi từ chối, hãy ghi nhận nhu cầu của đối phương trước, sau đó trình bày khách quan lịch trình nhiệm vụ hiện tại của mình và cố gắng đưa ra phương án thay thế hoặc thời gian điều phối khả thi.',
        ],
      ],
      questions: [
        ['Hệ quả của việc nhận bừa mọi yêu cầu phát sinh vì sợ mất lòng là gì?', ['Nhanh chóng được tăng lương', 'Việc chính tồn đọng, mệt mỏi và dễ mất uy tín do trễ hạn', 'Có thêm nhiều thời gian rảnh rỗi', 'Được miễn các cuộc họp định kỳ'], 1, '"导致自己的本职工作积压，身心俱疲，最后反而因为无法按时交付而影响了信誉".'],
        ['Cách từ chối khéo léo được khuyên gồm những bước nào?', ['Từ chối thẳng thừng không cần lý do', 'Ghi nhận nhu cầu đối phương, nêu khách quan lịch việc hiện tại và đề xuất phương án thay thế', 'Nhận lời rồi nhờ người khác làm hộ', 'Im lặng không trả lời tin nhắn'], 1, '"先肯定对方的需求，再客观说明自己当前的任务安排，并尽量给出替代方案".'],
      ],
    },
    {
      title: 'Tác động của văn hóa tình nguyện với người trẻ',
      category: 'Cộng đồng',
      difficulty: 'Khá',
      minutes: 5,
      paragraphs: [
        [
          '每逢周末或寒暑假，在博物馆导览台、社区敬老院以及环保公益活动中，都能看到许多青年志愿者的身影。他们不计报酬，用专业知识与热情服务社会。',
          'Měiféng zhōumò huò hánshǔjià, zài bówùguǎn dǎolǎntái, shèqū jìnglǎoyuàn yǐjí huánbǎo gōngyì huódòng zhōng, dōu néng kàndào xǔduō qīngnián zhìyuànzhě de shēnyǐng. Tāmen bú jì bàochóu, yòng zhuānyè zhīshi yǔ rèqíng fúwù shèhuì.',
          'Mỗi dịp cuối tuần hay kỳ nghỉ đông hè, tại quầy hướng dẫn bảo tàng, viện dưỡng lão khu dân cư và các hoạt động thiện nguyện môi trường đều thấy bóng dáng nhiều tình nguyện viên trẻ. Họ không màng thù lao, dùng kiến thức chuyên môn và nhiệt huyết phục vụ xã hội.',
        ],
        [
          '表面上是志愿者在帮助他人，实际上这种经历也深刻反哺了年轻人自身的成长。在解决真实社会问题的过程中，他们不仅锻炼了组织协调能力，更收获了对不同群体处境的同理心与社会责任感。',
          'Biǎomiàn shàng shì zhìyuànzhě zài bāngzhù tārén, shíjì shàng zhè zhǒng jīnglì yě shēnkè fǎnbǔ le niánqīngrén zìshēn de chéngzhǎng. Zài jiějué zhēnshí shèhuì wèntí de guòchéng zhōng, tāmen bùjǐn duànliàn le zǔzhī xiétiáo nénglì, gèng shōuhuò le duì bùtóng qúntǐ chǔjìng de tónglǐxīn yǔ shèhuì zérèngǎn.',
          'Thoạt nhìn là tình nguyện viên giúp đỡ người khác, thực tế trải nghiệm này cũng nuôi dưỡng sâu sắc sự trưởng thành của chính người trẻ. Trong quá trình giải quyết vấn đề xã hội thực tế, họ không chỉ rèn năng lực tổ chức điều phối mà còn gặt hái lòng thấu cảm và tinh thần trách nhiệm xã hội.',
        ],
      ],
      questions: [
        ['Từ "反哺" trong đoạn hai cho thấy hoạt động tình nguyện tác động thế nào tới người trẻ?', ['Gây tốn kém thời gian học tập', 'Nuôi dưỡng ngược lại sự trưởng thành của chính người trẻ', 'Khiến họ khó tìm việc làm toàn thời gian', 'Chỉ phù hợp với sinh viên ngành nghệ thuật'], 1, '"这种经历也深刻反哺了年轻人自身的成长".'],
        ['Người trẻ rèn luyện và thu nhận được những giá trị nào qua hoạt động cộng đồng?', ['Thu nhập thụ động cao', 'Năng lực tổ chức điều phối, sự thấu cảm và trách nhiệm xã hội', 'Chứng chỉ ngoại ngữ quốc tế', 'Bí quyết kinh doanh trực tuyến'], 1, '"锻炼了组织协调能力，更收获了对不同群体处境的同理心与社会责任感".'],
      ],
    },
    {
      title: 'Tư duy phản biện trong học tập hiện đại',
      category: 'Giáo dục',
      difficulty: 'Khá',
      minutes: 6,
      paragraphs: [
        [
          '传统应试教育往往强调对标准答案的记忆与背诵，然而在知识更新速度极快的今天，单纯记住现成结论已经远远不够，独立分析与批判性思维显得尤为珍贵。',
          'Chuántǒng yìngshì jiàoyù wǎngwǎng qiángdiào duì biāozhǔn dá’àn de jìyì yǔ bèisòng, rán’ér zài zhīshi gēngxīn sùdù jí kuài de jīntiān, dānchún jìzhù xiànchéng jiélùn yǐjīng yuǎnyuǎn búgòu, dúlì fēnxī yǔ pīpànxìng sīwéi xiǎnde yóuwéi zhēnguì.',
          'Giáo dục thi cử truyền thống thường nhấn mạnh ghi nhớ và học thuộc đáp án mẫu, nhưng trong bối cảnh tri thức đổi mới cực nhanh hôm nay, chỉ nhớ kết luận có sẵn là chưa đủ; năng lực phân tích độc lập và tư duy phản biện trở nên vô cùng quý giá.',
        ],
        [
          '所谓批判性思维，并不是凡事都盲目反对，而是在接受任何观点之前，先审视其背后的论据是否充分、逻辑是否严密。具备这种能力的学习者，更不容易被片面宣传误导，也更有潜力提出创新见解。',
          'Suǒwèi pīpànxìng sīwéi, bìng bú shì fánshì dōu mángmù fǎnduì, érshì zài jiēshòu rènhé guāndiǎn zhīqián, xiān shěnshì qí bèihòu de lùnjù shìfǒu chōngfèn, luóji shìfǒu yánmì. Jùbèi zhè zhǒng nénglì de xuéxízhě, gèng bù róngyì bèi piànmiàn xuānchuán wùdǎo, yě gèng yǒu qiánlì tíchū chuàngxīn jiànjiě.',
          'Cái gọi là tư duy phản biện không phải việc gì cũng phản đối mù quáng, mà là trước khi tiếp nhận bất kỳ quan điểm nào cần xem xét luận cứ phía sau có đầy đủ và logic có chặt chẽ hay không. Người học sở hữu năng lực này ít bị dẫn dắt sai lệch bởi tuyên truyền phiến diện và có tiềm năng đưa ra góc nhìn sáng tạo hơn.',
        ],
      ],
      questions: [
        ['Tác giả làm rõ điều gì về bản chất của "tư duy phản biện"?', ['Luôn phản bác mọi ý kiến của người khác', 'Kiểm tra tính đầy đủ của luận cứ và sự chặt chẽ của logic trước khi tiếp nhận', 'Chỉ tin vào kinh nghiệm cá nhân không cần dẫn chứng', 'Học thuộc thật nhiều đáp án chuẩn'], 1, '"不是凡事都盲目反对，而是…先审视其背后的论据是否充分、逻辑是否严密".'],
        ['Người có tư duy phản biện có ưu thế gì trong học tập và tiếp nhận thông tin?', ['Đọc thuộc lòng nhanh gấp ba lần', 'Ít bị thông tin phiến diện dẫn dắt sai và giàu tiềm năng sáng tạo', 'Không cần trao đổi với giảng viên', 'Luôn tránh mọi cuộc tranh luận học thuật'], 1, '"更不容易被片面宣传误导，也更有潜力提出创新见解".'],
      ],
    },
    {
      title: 'Giao thông công cộng xanh ở các đô thị lớn',
      category: 'Đô thị',
      difficulty: 'Khá',
      minutes: 5,
      paragraphs: [
        [
          '随着私家车数量激增，交通拥堵与尾气排放成为许多大城市难以承受之重。仅仅依靠拓宽马路往往治标不治本，优化公共交通网络才是更根本的出路。',
          'Suízhe sījiāchē shùliàng jīzēng, jiāotōng yōngdǔ yǔ wěiqì páifàng chéngwéi xǔduō dà chéngshì nányǐ chéngshòu zhī zhòng. Jǐnjǐn yīkào tuòkuān mǎlù wǎngwǎng zhìbiāo bù zhìběn, yōuhuà gōnggòng jiāotōng wǎngluò cái shì gèng gēnběn de chūlù.',
          'Cùng với lượng xe cá nhân tăng vọt, ùn tắc giao thông và khí thải trở thành gánh nặng khó kham của nhiều đô thị lớn. Chỉ dựa vào mở rộng lòng đường thường chỉ chữa phần ngọn không trị tận gốc; tối ưu mạng lưới giao thông công cộng mới là lối ra căn bản hơn.',
        ],
        [
          '当准时便捷的地铁、新能源公交车与社区共享单车实现无缝衔接时，市民自然愿意减少开车出行。绿色出行不仅改善了空气质量，也让通勤时间变得更加可控和舒适。',
          'Dāng zhǔnshí biànjié de dìtiě, xīn néngyuán gōngjiāochē yǔ shèqū gòngxiǎng dānchē shíxiàn wúfèng xiánjiē shí, shìmín zìrán yuànyì jiǎnshǎo kāichē chūxíng. Lǜsè chūxíng bùjǐn gǎishàn le kōngqì zhìliàng, yě ràng tōngqín shíjiān biànde gèngjiā kěkòng hé shūshì.',
          'Khi tàu điện ngầm đúng giờ tiện lợi, xe buýt năng lượng mới và xe đạp chia sẻ khu dân cư kết nối liền mạch, người dân tự nhiên sẵn sàng giảm lái xe riêng. Di chuyển xanh không chỉ cải thiện chất lượng không khí mà còn khiến thời gian đi làm dễ kiểm soát và thoải mái hơn.',
        ],
      ],
      questions: [
        ['Theo bài đọc, vì sao chỉ mở rộng đường bộ không giải quyết triệt để nạn kẹt xe?', ['Vì chi phí nhựa đường quá rẻ', 'Vì đó chỉ là cách chữa phần ngọn, giải pháp căn bản là tối ưu giao thông công cộng', 'Vì người dân không thích đường rộng', 'Vì xe buýt không chạy trên đường lớn'], 1, '"仅仅依靠拓宽马路往往治标不治本，优化公共交通网络才是更根本的出路".'],
        ['Điều kiện nào khiến người dân tự nguyện giảm đi xe cá nhân?', ['Cấm bán xe hơi trong mười năm', 'Khi tàu điện ngầm, xe buýt năng lượng mới và xe đạp chia sẻ kết nối liền mạch', 'Tăng giá vé tàu điện ngầm vào giờ cao điểm', 'Bãi bỏ các tuyến xe buýt ngoại thành'], 1, '"当准时便捷的地铁、新能源公交车与社区共享单车实现无缝衔接时".'],
      ],
    },
    {
      title: 'Khám phá thành phố qua những hiệu sách độc lập',
      category: 'Văn hóa',
      difficulty: 'Khá',
      minutes: 5,
      paragraphs: [
        [
          '在大型连锁书店与网络购书的双重冲击下，那些藏身于城市老街角落的独立书店依然保持着独特的生命力。它们或许面积不大，却凝聚着店主鲜明的选书品味。',
          'Zài dàxíng liánsuǒ shūdiàn yǔ wǎngluò gòushū de shuāngchóng chōngjī xià, nàxiē cángshēn yú chéngshì lǎojiē jiǎoluò de dúlì shūdiàn yīrán bǎochízhe dútè de shēngmìnglì. Tāmen huòxǔ miànjī bú dà, què níngjùzhe diànzhǔ xiānmíng de xuǎnshū pǐnwèi.',
          'Dưới sức ép kép từ chuỗi nhà sách lớn và mua sách trực tuyến, những hiệu sách độc lập ẩn mình ở góc phố cổ thành phố vẫn giữ được sức sống riêng. Diện tích chúng có thể không lớn nhưng hội tụ gu chọn sách rõ nét của chủ tiệm.',
        ],
        [
          '如今许多独立书店还定期举办新书分享会、诗歌朗诵和地方历史讲座，成为连接爱书人的社区文化客厅。推门而入，一杯热茶、几排好书，便足以让人在喧嚣都市中寻得片刻宁静。',
          'Rújīn xǔduō dúlì shūdiàn hái dìngqī jǔbàn xīnshū fēnxiǎnghuì, shīgē lǎngsòng hé dìfāng lìshǐ jiǎngzuò, chéngwéi liánjiē àishūrén de shèqū wénhuà kètīng. Tuīmén ér rù, yì bēi rèchá, jǐ pái hǎoshū, biàn zúyǐ ràng rén zài xuānxiāo dūshì zhōng xúndé piànkè níngjìng.',
          'Ngày nay nhiều hiệu sách độc lập còn định kỳ tổ chức giao lưu sách mới, ngâm thơ và tọa đàm lịch sử địa phương, trở thành phòng khách văn hóa cộng đồng kết nối người yêu sách. Đẩy cửa bước vào, một tách trà nóng và vài kệ sách hay đã đủ giúp người ta tìm được chút tĩnh lặng giữa đô thị ồn ã.',
        ],
      ],
      questions: [
        ['Điểm tạo nên sức sống riêng của hiệu sách độc lập trước sức ép mua sách online là gì?', ['Giá bán rẻ hơn sách trên mạng rất nhiều', 'Gu chọn sách đậm dấu ấn của chủ tiệm và không gian giao lưu văn hóa', 'Mặt bằng cực lớn tại các trung tâm thương mại', 'Chỉ bán sách giáo khoa cũ'], 1, '"凝聚着店主鲜明的选书品味" và hoạt động giao lưu trở thành "社区文化客厅".'],
        ['Những hoạt động nào thường được tổ chức tại các hiệu sách độc lập hiện nay?', ['Đấu giá đồ điện tử', 'Giao lưu sách mới, đọc thơ và tọa đàm lịch sử địa phương', 'Dạy lái xe và nấu ăn nhanh', 'Chiếu phim hành động suốt đêm'], 1, '"定期举办新书分享会、诗歌朗诵和地方历史讲座".'],
      ],
    },
    {
      title: 'Kỹ năng làm việc từ xa xuyên múi giờ',
      category: 'Công nghệ & Công việc',
      difficulty: 'Khá',
      minutes: 6,
      paragraphs: [
        [
          '跨国协作与远程办公的普及，让不同国家的工程师和设计师得以在同一个数字项目中共事。然而，当团队成员分散在多个时区时，如果沿用传统的“即时回复”工作节奏，很快就会令人身心疲惫。',
          'Kuàguó xiézuò yǔ yuǎnchéng bàngōng de pǔjí, ràng bùtóng guójiā de gōngchéngshī hé shèjìshī déyǐ zài tóng yí gè shùzì xiàngmù zhōng gòngshì. Rán’ér, dāng tuánduì chéngyuán fēnsàn zài duō gè shíqū shí, rúguǒ yányòng chuántǒng de "jíshí huífù" gōngzuò jiézòu, hěn kuài jiù huì lìng rén shēnxīn píbèi.',
          'Sự phổ biến của hợp tác đa quốc gia và làm việc từ xa giúp kỹ sư, nhà thiết kế ở nhiều nước cùng làm một dự án số. Tuy nhiên, khi thành viên phân tán ở nhiều múi giờ, nếu giữ nguyên nhịp làm việc "phản hồi tức thì" truyền thống thì rất nhanh sẽ khiến mọi người kiệt sức.',
        ],
        [
          '为此，高效率的远程团队普遍推崇“异步沟通”原则：将需求背景、设计依据与决策文档清晰地记录在共享平台，减少不必要的跨夜视频会议。这不仅保障了每个人的深度专注时段，也让协作过程有据可查。',
          'Wèicǐ, gāo xiàolǜ de yuǎnchéng tuánduì pǔbiàn tuīchóng "yìbù gōutōng" yuánzé: jiāng xūqiú bèijǐng, shèjì yījù yǔ juécè wéndàng qīngxī de jìlù zài gòngxiǎng píngtái, jiǎnshǎo bú bìyào de kuàyè shìpín huìyì. Zhè bùjǐn bǎozhàng le měi gè rén de shēndù zhuānzhù shíduàn, yě ràng xiézuò guòchéng yǒujùkěchá.',
          'Vì vậy, các nhóm từ xa hiệu suất cao phổ biến đề cao nguyên tắc "giao tiếp bất đồng bộ": ghi chép rõ bối cảnh yêu cầu, cơ sở thiết kế và tài liệu quyết định lên nền tảng chung, giảm bớt họp video xuyên đêm không cần thiết. Điều này vừa bảo vệ khoảng thời gian tập trung sâu vừa giúp quá trình phối hợp có căn cứ tra cứu.',
        ],
      ],
      questions: [
        ['Rủi ro khi nhóm làm việc xuyên múi giờ vẫn ép buộc "phản hồi tức thì" là gì?', ['Phần mềm họp trực tuyến bị lỗi phông chữ', 'Khiến thành viên nhanh chóng mệt mỏi, kiệt sức', 'Không thể chia sẻ tập tin lớn', 'Giảm số lượng dự án quốc tế'], 1, '"如果沿用传统的‘即时回复’工作节奏，很快就会令人身心疲惫".'],
        ['Nguyên tắc "giao tiếp bất đồng bộ" (异步沟通) mang lại hai lợi ích nào?', ['Không cần viết bất kỳ tài liệu nào', 'Bảo vệ khung giờ tập trung sâu và giúp quy trình hợp tác có hồ sơ tra cứu rõ ràng', 'Tăng số cuộc họp video hằng đêm', 'Loại bỏ hoàn toàn vai trò của trưởng nhóm'], 1, '"不仅保障了每个人的深度专注时段，也让协作过程有据可查".'],
      ],
    },
  ],
  6: [
    {
      title: 'Buồng vang thuật toán và tầm nhìn đa chiều',
      category: 'Công nghệ & Tư duy',
      difficulty: 'Cao cấp',
      minutes: 7,
      paragraphs: [
        [
          '智能推荐算法极大地提升了我们筛选内容的效率，但也悄然筑起了一道无形的“信息茧房”。算法倾向于不断推送符合用户既有偏好的资讯，久而久之，人们听到的几乎全是与自己立场一致的回声，误以为那就是世界的全貌。',
          'Zhìnéng tuījiàn suànfǎ jídà de tíshēng le wǒmen shāixuǎn nèiróng de xiàolǜ, dàn yě qiǎorán zhùqǐ le yí dào wúxíng de "xìnxī jiǎnfáng". Suànfǎ qīngxiàng yú búduàn tuīsòng fúhé yònghù jìyǒu piānhào de zīxùn, jiǔ ér jiǔ zhī, rénmen tīngdào de jīhū quán shì yǔ zìjǐ lìchǎng yízhì de huíshēng, wùyǐwéi nà jiùshì shìjiè de quánmào.',
          'Thuật toán đề xuất thông minh nâng cao vượt bậc hiệu suất sàng lọc nội dung, nhưng cũng âm thầm dựng lên một "kén thông tin" vô hình. Thuật toán có xu hướng liên tục đẩy những tin tức hợp với thị hiếu sẵn có của người dùng; lâu dần, điều người ta nghe thấy gần như toàn tiếng vọng trùng khớp lập trường bản thân rồi ngộ nhận đó là toàn cảnh thế giới.',
        ],
        [
          '长期困在单一视角之中，不仅会削弱个体面对复杂现实时的共情能力，还容易使社会群体之间的偏见日益固化。当不同背景的人不再共享基本的事实参照，理性的公共对话便失去了立足之地。',
          'Chángqī kùn zài dānyī shìjiǎo zhīzhōng, bùjǐn huì xuēruò gètǐ miànduì fùzá xiànshí shí de gòngqíng nénglì, hái róngyì shǐ shèhuì qúntǐ zhījiān de piānjiàn rìyì gùhuà. Dāng bùtóng bèijǐng de rén bú zài gòngxiǎng jīběn de shìshí cānzhào, lǐxìng de gōnggòng duìhuà biàn shīqù le lìzú zhī dì.',
          'Mắc kẹt lâu dài trong một góc nhìn đơn nhất không chỉ làm suy giảm khả năng đồng cảm của cá nhân trước thực tại phức tạp, mà còn dễ khiến định kiến giữa các nhóm xã hội ngày càng cố hữu. Khi những người khác bối cảnh không còn chung hệ quy chiếu sự thật cơ bản, đối thoại công cộng lý trí sẽ mất chỗ đứng.',
        ],
        [
          '打破信息茧房的关键，在于保持主动探索的自觉。不妨定期订阅不同领域的权威刊物，刻意倾听持温和异议者的理性论述；唯有在多元观点的碰撞与校准中，我们才能构筑起更为客观、包容的认知体系。',
          'Dǎpò xìnxī jiǎnfáng de guānjiàn, zàiyú bǎochí zhǔdòng tànsuǒ de zìjué. Bùfáng dìngqī dìngyuè bùtóng lǐngyù de quánwēi kānwù, kèyì qīngtīng chí wēnhé yìyìzhě de lǐxìng lùnshù; wéiyǒu zài duōyuán guāndiǎn de pèngzhuàng yǔ jiàozhǔn zhōng, wǒmen cái néng gòuzhù qǐ gèngwéi kèguān, bāoróng de rènzhī tǐxì.',
          'Chìa khóa phá vỡ kén thông tin nằm ở ý thức tự giác chủ động khám phá. Hãy định kỳ theo dõi ấn phẩm uy tín ở nhiều lĩnh vực khác nhau, chủ ý lắng nghe lập luận lý trí của người có ý kiến khác biệt ôn hòa; chỉ qua sự cọ xát và hiệu chỉnh giữa đa dạng quan điểm, ta mới xây dựng được hệ thống nhận thức khách quan và bao dung hơn.',
        ],
      ],
      questions: [
        ['Cơ chế nào khiến thuật toán vô tình tạo ra "kén thông tin" (信息茧房)?', ['Thuật toán xóa bỏ toàn bộ tin tức thời sự', 'Liên tục gợi ý nội dung khớp sẵn với sở thích và lập trường của người dùng', 'Bắt buộc người dùng trả phí để xem tin quốc tế', 'Chỉ hiển thị bài viết dài trên năm nghìn chữ'], 1, '"倾向于不断推送符合用户既有偏好的资讯".'],
        ['Hậu quả xã hội của việc bị giam trong góc nhìn đơn chiều là gì?', ['Giảm sức sáng tạo nghệ thuật truyền thống', 'Suy giảm năng lực thấu cảm và làm định kiến giữa các nhóm cứng nhắc hơn', 'Tốc độ truy cập mạng bị chậm lại', 'Không thể sử dụng công cụ tìm kiếm'], 1, '"削弱个体面对复杂现实时的共情能力，还容易使社会群体之间的偏见日益固化".'],
        ['Tác giả đề xuất biện pháp nào để thoát khỏi kén thông tin?', ['Ngừng đọc mọi loại báo chí và sách vở', 'Chủ động đọc ấn phẩm đa lĩnh vực và lắng nghe lập luận lý trí trái chiều', 'Chỉ tin tưởng nhận xét trong phần bình luận', 'Xóa tài khoản ngân hàng trực tuyến'], 1, '"保持主动探索的自觉…订阅不同领域的权威刊物，刻意倾听…理性论述".'],
      ],
    },
    {
      title: 'Chủ nghĩa dài hạn và sức bền của tri thức nền tảng',
      category: 'Khoa học & Triết lý',
      difficulty: 'Cao cấp',
      minutes: 7,
      paragraphs: [
        [
          '在追求即时反馈与短期收益的浮躁氛围下，那些周期漫长、短期内难以变现的基础科学研究与人文经典积累，往往容易遭到冷落。人们习惯于追逐立竿见影的“热点”，却低估了底层根基的决定性作用。',
          'Zài zhuīqiú jíshí fǎnkuì yǔ duǎnqī shōuyì de fúzào fēnwéi xià, nàxiē zhōuqī màncháng, duǎnqī nèi nányǐ biànxiàn de jīchǔ kēxué yánjiū yǔ rénwén jīngdiǎn jīlěi, wǎngwǎng róngyì zāodào lěngluò. Rénmen xíguàn yú zhuīzhú lìgānjiànyǐng de "rèdiǎn", què dīgū le dǐcéng gēnjī de juédìngxìng zuòyòng.',
          'Giữa bầu không khí xốc nổi chạy theo phản hồi tức thì và lợi ích ngắn hạn, những nghiên cứu khoa học cơ bản và tích lũy kinh điển nhân văn có chu kỳ dài, khó thu lợi ngay lập tức thường dễ bị lạnh nhạt. Người ta quen đuổi theo các "điểm nóng" thấy hiệu quả ngay mà đánh giá thấp vai trò quyết định của nền móng tầng sâu.',
        ],
        [
          '纵观科技史，许多颠覆当代生活的重大应用突破，其理论源头往往埋藏于几十年前看似“无用”的纯数学推导或基础物理实验之中。没有甘坐冷板凳的长期主义者默默耕耘，应用层面的繁花盛景便成了无源之水。',
          'Zòngguān kējìshǐ, xǔduō diānfù dāngdài shēnghuó de zhòngdà yìngyòng tūpò, qí lǐlùn yuántóu wǎngwǎng máicáng yú jǐshí nián qián kànsì "wúyòng" de chún shùxué tuīdǎo huò jīchǔ wùlǐ shíyàn zhīzhōng. Méiyǒu gān zuò lěngbǎndèng de chángqī zhǔyìzhě mòmò gēngyún, yìngyòng céngmiàn de fánhuā shèngjǐng biàn chéng le wúyuánzhīshuǐ.',
          'Nhìn suốt lịch sử khoa học công nghệ, nhiều đột phá ứng dụng làm thay đổi đời sống đương đại đều có cội nguồn lý thuyết ẩn sâu trong các suy diễn toán học thuần túy hay thí nghiệm vật lý cơ bản từng bị xem là "vô dụng" hàng chục năm trước. Không có những người theo chủ nghĩa dài hạn cam chịu cảnh ghế lạnh âm thầm cày xới, sự nở rộ ở tầng ứng dụng chỉ là dòng nước không nguồn.',
        ],
      ],
      questions: [
        ['Vì sao nghiên cứu khoa học cơ bản dễ bị xem nhẹ trong môi trường chạy theo lợi ích ngắn hạn?', ['Vì không cần phòng thí nghiệm hiện đại', 'Vì chu kỳ dài và khó sinh lời ngay lập tức', 'Vì đã hoàn thiện hết từ thế kỷ trước', 'Vì thiếu tài liệu tham khảo'], 1, '"周期漫长、短期内难以变现的基础科学研究…往往容易遭到冷落".'],
        ['Cụm "甘坐冷板凳" trong bài ngụ ý phẩm chất nào của nhà nghiên cứu?', ['Kiên trì bền bỉ âm thầm nghiên cứu lâu dài dù chưa được chú ý hay hưởng lợi ngay', 'Thích làm việc vào mùa đông lạnh giá', 'Từ chối hợp tác với đồng nghiệp', 'Thay đổi đề tài nghiên cứu liên tục mỗi quý'], 0, 'Ngữ cảnh "长期主义者默默耕耘" cho thấy sự bền bỉ kiên trì theo đuổi công trình dài hơi.'],
      ],
    },
    {
      title: 'Kiến trúc bền vững và ký ức bản địa',
      category: 'Kiến trúc & Đô thị',
      difficulty: 'Cao cấp',
      minutes: 7,
      paragraphs: [
        [
          '过去数十年间，全球不少城市陷入了“千城一面”的建设误区：玻璃幕墙的高楼大厦拔地而起，却与当地的气候特征和人文脉络格格不入，甚至需要耗费巨额能源来维持室内的恒温。',
          'Guòqù shù shí nián jiān, quánqiú bùshǎo chéngshì xiànrù le "qiān chéng yí miàn" de jiànshè wùqū: bōli mùqiáng de gāolóu dàshà bádì’érqǐ, què yǔ dāngdì de qìhòu tèzhēng hé rénwén màiluò gégébùrù, shènzhì xūyào hàofèi jù’é néngyuán lái wéichí shìnèi de héngwēn.',
          'Trong vài thập kỷ qua, không ít đô thị trên thế giới rơi vào sai lầm quy hoạch "nghìn thành phố một diện mạo": các tòa cao ốc tường kính mọc lên san sát nhưng lạc lõng hoàn toàn với đặc trưng khí hậu và mạch nguồn văn hóa địa phương, thậm chí tiêu tốn nguồn năng lượng khổng lồ để duy trì nhiệt độ ổn định trong nhà.',
        ],
        [
          '当代生态建筑师正重新从传统民居中汲取智慧——比如顺应主导风向的天井布局、就地取材的夯土与竹木结构，以及利用屋檐遮阳的自然通风设计。这种将现代工程技术与本土文化记忆相融合的探索，正在为城市赋予既有温度又低碳的建筑新生命。',
          'Dāngdài shēngtài jiànzhùshī zhèng chóngxīn cóng chuántǒng mínjū zhōng jíqǔ zhìhuì — bǐrú shùnyìng zhǔdǎo fēngxiàng de tiānjǐng bùjú, jiùdì qǔcái de hāngtǔ yǔ zhúmù jiégòu, yǐjí lìyòng wūyán zhēyáng de zìrán tōngfēng shèjì. Zhè zhǒng jiāng xiàndài gōngchéng jìshù yǔ běntǔ wénhuà jìyì xiāng rónghé de tànsuǒ, zhèngzài wèi chéngshì fùyǔ jì yǒu wēndù yòu dītàn de jiànzhù xīn shēngmìng.',
          'Các kiến trúc sư sinh thái đương đại đang chắt lọc lại trí tuệ từ nhà ở dân gian truyền thống — như bố cục giếng trời thuận hướng gió chủ đạo, kết cấu đất nện và tre gỗ khai thác tại chỗ, cùng thiết kế thông gió tự nhiên tận dụng mái hiên che nắng. Hướng tìm tòi kết hợp công nghệ kỹ thuật hiện đại với ký ức văn hóa bản địa này đang mang lại cho đô thị sức sống kiến trúc vừa ấm áp vừa ít phát thải carbon.',
        ],
      ],
      questions: [
        ['Hiện tượng "千城一面" trong quy hoạch đô thị chỉ vấn đề gì?', ['Mỗi khu phố có quá nhiều màu sắc khác nhau', 'Các thành phố giống hệt nhau với cao ốc kính xa rời khí hậu và văn hóa bản địa', 'Cấm xây dựng nhà cao tầng ở khu trung tâm', 'Người dân liên tục chuyển nhà giữa các thành phố'], 1, '"玻璃幕墙的高楼大厦拔地而起，却与当地的气候特征和人文脉络格格不入".'],
        ['Kiến trúc sư sinh thái học hỏi những giải pháp nào từ nhà ở truyền thống?', ['Lắp đặt máy lạnh công suất cực lớn ở mọi phòng', 'Giếng trời thuận hướng gió, vật liệu bản địa và mái hiên thông gió tự nhiên', 'Thay toàn bộ gỗ tre bằng thép không gỉ nhập khẩu', 'Xây nhà không có cửa sổ để tránh nắng'], 1, '"顺应主导风向的天井布局、就地取材的夯土与竹木结构，以及利用屋檐遮阳的自然通风设计".'],
      ],
    },
    {
      title: 'Trí tuệ cảm xúc trong lãnh đạo hiện đại',
      category: 'Quản trị',
      difficulty: 'Cao cấp',
      minutes: 7,
      paragraphs: [
        [
          '长期以来，人们衡量一位管理者是否称职，往往只看重其业务能力、战略眼光与执行魄力。然而，随着组织架构日趋扁平化、知识型员工比重不断上升，单纯依靠权威指令的“命令型领导”已愈发难以激发团队的主动性。',
          'Chángqī yǐlái, rénmen héngliáng yí wèi guǎnlǐzhě shìfǒu chènzhí, wǎngwǎng zhǐ kànzhòng qí yèwù nénglì, zhànlüè yǎnguāng yǔ zhíxíng pòlì. Rán’ér, suízhe zǔzhī jiàgòu rìqū biǎnpínghuà, zhīshixíng yuángōng bǐzhòng búduàn shàngshēng, dānchún yīkào quánwēi zhǐlìng de "mìnglìngxíng lǐngdǎo" yǐ yùfā nányǐ jīfā tuánduì de zhǔdòngxìng.',
          'Lâu nay, khi đánh giá một nhà quản lý có xứng tầm hay không, người ta thường chỉ coi trọng năng lực nghiệp vụ, tầm nhìn chiến lược và quyết đoán thực thi. Tuy nhiên, cùng với xu hướng cấu trúc tổ chức ngày càng phẳng và tỷ trọng nhân sự tri thức tăng lên, kiểu "lãnh đạo mệnh lệnh" chỉ dựa vào uy quyền ngày càng khó khơi dậy tính chủ động của tập thể.',
        ],
        [
          '高情商的领导者善于敏锐觉察团队成员的情绪波动，在高压时刻保持自身定力，从而为团队营造出敢于建言、不怕试错的“心理安全感”。当员工感受到尊重与信任时，往往会自发超越岗位职责的边界，迸发出惊人的协作潜能。',
          'Gāo qíngshāng de lǐngdǎozhě shànyú mǐnruì juéchá tuánduì chéngyuán de qíngxù bōdòng, zài gāoyā shíkè bǎochí zìshēn dìnglì, cóng’ér wèi tuánduì yíngzào chū gǎnyú jiànyán, bú pà shìcuò de "xīnlǐ ānquángǎn". Dāng yuángōng gǎnshòudào zūnzhòng yǔ xìnrèn shí, wǎngwǎng huì zìfā chāoyuè gǎngwèi zhízé de biānjiè, bèngfā chū jīngrén de xiézuò qiánnéng.',
          'Nhà lãnh đạo có trí tuệ cảm xúc cao giỏi nhận biết tinh tế biến động cảm xúc của thành viên, giữ vững bản lĩnh lúc áp lực cao, từ đó kiến tạo "cảm giác an toàn tâm lý" để đội ngũ dám góp ý, không sợ thử sai. Khi nhân viên cảm nhận được sự tôn trọng và tin tưởng, họ thường tự giác vượt qua ranh giới trách nhiệm thông thường và bộc lộ tiềm năng hợp tác đáng kinh ngạc.',
        ],
      ],
      questions: [
        ['Vì sao mô hình "lãnh đạo mệnh lệnh" ngày càng kém hiệu quả trong tổ chức hiện đại?', ['Vì nhân sự không muốn nhận lương cao', 'Vì tổ chức ngày càng phẳng và nhân sự tri thức tăng lên', 'Vì không còn các cuộc họp trực tiếp', 'Vì công nghệ thay thế toàn bộ quản lý cấp trung'], 1, '"随着组织架构日趋扁平化、知识型员工比重不断上升，单纯依靠权威指令的‘命令型领导’已愈发难以激发团队的主动性".'],
        ['"Cảm giác an toàn tâm lý" (心理安全感) trong đội ngũ giúp nhân viên làm được điều gì?', ['Thoải mái đi muộn về sớm', 'Dám thẳng thắn góp ý, không sợ thử sai và phát huy tiềm năng hợp tác', 'Miễn toàn bộ trách nhiệm khi dự án thất bại', 'Tránh phải trao đổi công việc với cấp trên'], 1, '"敢于建言、不怕试错…自发超越岗位职责的边界，迸发出惊人的协作潜能".'],
      ],
    },
    {
      title: 'Phục hồi hệ sinh thái và phát triển bền vững',
      category: 'Sinh thái',
      difficulty: 'Cao cấp',
      minutes: 7,
      paragraphs: [
        [
          '生态修复绝非简单地在荒地上种下几棵树，而是一项需要尊重自然演替规律的系统工程。如果违背当地水土条件强行引进外来单一树种，短期内看似绿意盎然，长远却可能加剧地下水位下降甚至引发病虫害蔓延。',
          'Shēngtài xiūfù juéfēi jiǎndān de zài huāngdì shàng zhòngxià jǐ kē shù, érshì yí xiàng xūyào zūnzhòng zìrán yǎntì guīlǜ de xìtǒng gōngchéng. Rúguǒ wéibèi dāngdì shuǐtǔ tiáojiàn qiángxíng yǐnjìn wàilái dānyī shùzhǒng, duǎnqī nèi kànsì lǜyì àngrán, chángyuǎn què kěnéng jiājù dìxià shuǐwèi xiàjiàng shènzhì yǐnfā bìngchónghài mànyán.',
          'Phục hồi sinh thái tuyệt đối không phải chỉ trồng vài cái cây trên đất hoang một cách giản đơn, mà là một công trình hệ thống đòi hỏi tôn trọng quy luật diễn thế tự nhiên. Nếu trái với điều kiện thổ nhưỡng thủy văn địa phương mà cưỡng ép du nhập một giống cây ngoại lai đơn lẻ, ngắn hạn trông có vẻ xanh tươi nhưng về lâu dài có thể làm tụt mực nước ngầm thậm chí bùng phát sâu bệnh.',
        ],
        [
          '真正有效的生态治理，讲究“乔灌草相结合”以及本土物种的优先恢复，让森林、湿地与野生动物重新建立起稳固的食物链与自我调节机制。只有当人类的干预懂得适时退场、把修复的主动权还给自然时，绿水青山才算真正恢复了生机。',
          'Zhēnzhèng yǒuxiào de shēngtài zhìlǐ, jiǎngjiu "qiáo guàn cǎo xiāng jiéhé" yǐjí běntǔ wùzhǒng de yōuxiān huīfù, ràng sēnlín, shīdì yǔ yěshēng dòngwù chóngxīn jiànlì qǐ wěngù de shíwùliàn yǔ zìwǒ tiáojié jīzhì. Zhǐyǒu dāng rénlèi de gānyù dǒngde shìshí tuìchǎng, bǎ xiūfù de zhǔdòngquán huángěi zìrán shí, lǜshuǐ qīngshān cái suàn zhēnzhèng huīfù le shēngjī.',
          'Quản trị sinh thái thực sự hiệu quả đề cao kết hợp "cây thân gỗ - cây bụi - thảm cỏ" và ưu tiên phục hồi loài bản địa, giúp rừng, vùng ngập nước và động vật hoang dã tái thiết chuỗi thức ăn bền vững và cơ chế tự điều tiết. Chỉ khi sự can thiệp của con người biết rút lui đúng lúc, trả quyền chủ động phục hồi cho tự nhiên, non xanh nước biếc mới thực sự hồi sinh.',
        ],
      ],
      questions: [
        ['Rủi ro của việc ép trồng một loài cây ngoại lai đơn nhất trái điều kiện thổ nhưỡng là gì?', ['Chi phí giống cây quá thấp', 'Có thể làm tụt mực nước ngầm và bùng phát dịch sâu bệnh', 'Khiến đất màu mỡ quá mức', 'Làm tăng lượng mưa bất thường quanh năm'], 1, '"长远却可能加剧地下水位下降甚至引发病虫害蔓延".'],
        ['Theo bài đọc, điểm then chốt để hệ sinh thái tự hồi sinh bền vững là gì?', ['Con người giám sát chặt chẽ từng mét đất mãi mãi', 'Kết hợp đa tầng thực vật bản địa và biết rút bớt can thiệp để tự nhiên tự điều tiết', 'Chỉ trồng cây cảnh nhập khẩu dễ chăm sóc', 'Dùng phân hóa học thúc cây lớn nhanh gấp ba lần'], 1, '"乔灌草相结合以及本土物种的优先恢复…把修复的主动权还给自然".'],
      ],
    },
    {
      title: 'Dịch thuật văn hóa và sức sống của ngôn ngữ',
      category: 'Ngôn ngữ & Văn học',
      difficulty: 'Cao cấp',
      minutes: 7,
      paragraphs: [
        [
          '语言不仅是传递信息的工具，更承载着一个民族数千年的历史记忆与思维方式。许多汉语成语或古诗词背后的典故，在另一种文化中往往找不到完全对等的表达，这正是跨文化翻译最迷人也最具挑战之处。',
          'Yǔyán bùjǐn shì chuándì xìnxī de gōngjù, gèng chéngzàizhe yí gè mínzú shù qiān nián de lìshǐ jìyì yǔ sīwéi fāngshì. Xǔduō Hànyǔ chéngyǔ huò gǔshīcí bèihòu de diǎngù, zài lìng yì zhǒng wénhuà zhōng wǎngwǎng zhǎobudào wánquán duìděng de biǎodá, zhè zhèngshì kuà wénhuà fānyì zuì mírén yě zuì jù tiǎozhàn zhī chù.',
          'Ngôn ngữ không chỉ là công cụ truyền đạt thông tin mà còn chuyên chở ký ức lịch sử và phương thức tư duy hàng nghìn năm của một dân tộc. Nhiều điển cố sau thành ngữ hay thơ cổ tiếng Hán thường không tìm được cách diễn đạt tương đương tuyệt đối ở nền văn hóa khác; đó chính là nét quyến rũ và thách thức nhất của dịch thuật liên văn hóa.',
        ],
        [
          '面对这种文化鸿沟，优秀的译者既不会生硬照搬字面意思而令读者一头雾水，也不会为了迎合目标语习惯而抹杀原作的异域色彩。他们通过巧妙的注解与意象转化，搭建起一座跨越语言疆界的桥梁，让不同文明得以在深层共鸣中相互照亮。',
          'Miànduì zhè zhǒng wénhuà hónggōu, yōuxiù de yìzhě jì bú huì shēngyìng zhàobān zìmiàn yìsi ér lìng dúzhě yìtóuwùshuǐ, yě bú huì wèile yínghé mùbiāoyǔ xíguàn ér mǒshā yuánzuò de yìyù sècǎi. Tāmen tōngguò qiǎomiào de zhùjiě yǔ yìxiàng zhuǎnhuà, dājiàn qǐ yí zuò kuàyuè yǔyán jiāngjiè de qiáoliáng, ràng bùtóng wénmíng déyǐ zài shēncéng gòngmíng zhōng xiānghù zhàoliàng.',
          'Trước khoảng cách văn hóa ấy, dịch giả xuất sắc vừa không bê nguyên nghĩa đen cứng nhắc khiến độc giả mù mờ, vừa không xóa nhòa sắc thái bản địa của nguyên tác chỉ để chiều theo thói quen ngôn ngữ đích. Họ thông qua chú giải khéo léo và chuyển hóa hình tượng để bắc cây cầu vượt qua ranh giới ngôn từ.',
        ],
      ],
      questions: [
        ['Thách thức lớn nhất trong dịch thuật liên văn hóa được đề cập là gì?', ['Thiếu phần mềm xử lý văn bản đa ngữ', 'Nhiều điển cố và sắc thái tư duy dân tộc không có từ tương đương tuyệt đối', 'Độc giả không thích đọc sách dịch', 'Tốc độ in ấn sách quá chậm'], 1, '"许多汉语成语或古诗词背后的典故，在另一种文化中往往找不到完全对等的表达".'],
        ['Cách xử lý chuẩn mực của dịch giả xuất sắc là gì?', ['Lược bỏ toàn bộ thành ngữ và thơ ca', 'Kết hợp chú giải khéo léo và chuyển hóa hình tượng để vừa dễ hiểu vừa giữ sắc thái nguyên tác', 'Chỉ dịch theo nghĩa đen từng chữ một', 'Thay toàn bộ tên nhân vật bằng tên hiện đại'], 1, '"既不会生硬照搬字面意思…也不会…抹杀原作的异域色彩。他们通过巧妙的注解与意象转化…".'],
      ],
    },
    {
      title: 'Kinh tế tuần hoàn và trách nhiệm tiêu dùng',
      category: 'Kinh tế bền vững',
      difficulty: 'Cao cấp',
      minutes: 7,
      paragraphs: [
        [
          '传统的“开采—制造—使用—丢弃”线性经济模式，建立在自然资源取之不尽的假设之上，如今已越来越接近生态承载力的极限。面对资源枯竭与废弃物围城的困境，“循环经济”正在全球范围内引发一场产业革命。',
          'Chuántǒng de "kāicǎi — zhìzào — shǐyòng — diūqì" xiànxìng jīngjì móshì, jiànlì zài zìrán zīyuán qǔzhībújìn de jiǎshè zhīshàng, rújīn yǐ yuèláiyuè jiējìn shēngtài chéngzàilì de jíxiàn. Miànduì zīyuán kūjié yǔ fèiqìwù wéichéng de kùnjìng, "xúnhuán jīngjì" zhèngzài quánqiú fànwéi nèi yǐnfā yì chǎng chǎnyè gémìng.',
          'Mô hình kinh tế tuyến tính truyền thống "khai thác - chế tạo - sử dụng - vứt bỏ" được dựng trên giả định tài nguyên thiên nhiên vô tận, nay đã tiệm cận giới hạn sức chịu đựng sinh thái. Trước cảnh tài nguyên cạn kiệt và rác thải bủa vây đô thị, "kinh tế tuần hoàn" đang châm ngòi cho cuộc cách mạng công nghiệp trên phạm vi toàn cầu.',
        ],
        [
          '循环经济的核心在于从产品设计源头出发，使其易于拆解、维修与升级，而非制造用坏即扔的“快消品”。与此同时，消费者的理性克制同样不可或缺——每次拒绝过度包装或延长电子设备使用寿命的决定，都在为地球减轻一份沉重负担。',
          'Xúnhuán jīngjì de héxīn zàiyú cóng chǎnpǐn shèjì yuántóu chūfā, shǐ qí yìyú chāijiě, wéixiū yǔ shēngjí, ér fēi zhìzào yònghuài jí rēng de "kuàixiāopǐn". Yǔcǐtóngshí, xiāofèizhě de lǐxìng kèzhì tóngyàng bùkěhuòquē — měi cì jùjué guòdù bāozhuāng huò yáncháng diànzǐ shèbèi shǐyòng shòumìng de juédìng, dōu zài wèi dìqiú jiǎnqīng yí fèn chénzhòng fùdān.',
          'Cốt lõi kinh tế tuần hoàn nằm ở việc xuất phát từ khâu thiết kế sản phẩm để dễ tháo rời, sửa chữa và nâng cấp thay vì sản xuất đồ "tiêu dùng nhanh" hỏng là bỏ. Đồng thời, sự tiết chế lý trí của người tiêu dùng cũng không thể thiếu — mỗi lần từ chối bao bì thừa thãi hay kéo dài tuổi thọ thiết bị điện tử đều giúp giảm nhẹ gánh nặng cho Trái Đất.',
        ],
      ],
      questions: [
        ['Giả định nào của mô hình kinh tế tuyến tính truyền thống không còn phù hợp thực tế?', ['Lao động thủ công là chủ đạo', 'Tài nguyên thiên nhiên là vô tận không bao giờ cạn', 'Mọi sản phẩm đều phải sửa chữa tại nhà', 'Thương mại điện tử không cần vận chuyển'], 1, '"建立在自然资源取之不尽的假设之上，如今已越来越接近生态承载力的极限".'],
        ['Trong kinh tế tuần hoàn, khâu thiết kế sản phẩm cần hướng tới tiêu chí nào?', ['Đóng gói nhiều lớp thật cầu kỳ', 'Dễ tháo rời, sửa chữa và nâng cấp thay vì hỏng là vứt', 'Không thể mở vỏ để bảo trì', 'Thay đổi cổng sạc mỗi sáu tháng'], 1, '"从产品设计源头出发，使其易于拆解、维修与升级".'],
      ],
    },
    {
      title: 'Giá trị của sự tĩnh lặng và khả năng tự phản tỉnh',
      category: 'Triết lý sống',
      difficulty: 'Cao cấp',
      minutes: 7,
      paragraphs: [
        [
          '现代人几乎时刻处于被连接的状态：清晨睁眼先查看消息推送，通勤途中戴上耳机听播客，睡前还要刷完最后几条动态。外界声音如此喧嚣，以至于人们渐渐失去了与自己独处的能力。',
          'Xiàndàirén jīhū shíkè chǔyú bèi liánjiē de zhuàngtài: qīngchén zhēngyǎn xiān chákàn xiāoxi tuīsòng, tōngqín túzhōng dàishàng ěrjī tīng bōkè, shuìqián hái yào shuāwán zuìhòu jǐ tiáo dòngtài. Wàijiè shēngyīn rúcǐ xuānxiāo, yǐzhìyú rénmen jiànjiàn shīqù le yǔ zìjǐ dúchǔ de nénglì.',
          'Người hiện đại gần như lúc nào cũng ở trạng thái kết nối: sáng mở mắt xem thông báo đẩy trước, trên đường đi làm đeo tai nghe nghe podcast, trước khi ngủ vẫn lướt nốt vài bảng tin cuối. Âm thanh bên ngoài ồn ã đến mức con người dần đánh mất khả năng ở một mình với chính mình.',
        ],
        [
          '心理学研究指出，高质量的独处并非孤僻或逃避社交，而是一种主动创造的精神留白。当外部信息流暂时静止，大脑才有机会梳理杂乱的思绪、觉察内心深处的真实诉求，从而在纷繁复杂的选择面前找回清晰的方向感。',
          'Xīnlǐxué yánjiū zhǐchū, gāo zhìliàng de dúchǔ bìng fēi gūpì huò táobì shèjiāo, érshì yì zhǒng zhǔdòng chuàngzào de jīngshén liúbái. Dāng wàibù xìnxīliú zànshí jìngzhǐ, dànǎo cái yǒu jīhuì shūlǐ záluàn de sīxù, juéchá nèixīn shēnchù de zhēnshí sùqiú, cóng’ér zài fēnfán fùzá de xuǎnzé miànqián zhǎohuí qīngxī de fāngxiànggǎn.',
          'Nghiên cứu tâm lý chỉ ra rằng ở một mình chất lượng cao không phải lập dị hay trốn tránh giao tiếp, mà là một khoảng lặng tinh thần chủ động tạo ra. Khi dòng thông tin bên ngoài tạm lắng xuống, não bộ mới có cơ hội sắp xếp lại dòng suy nghĩ ngổn ngang, nhận diện mong muốn thực sự sâu thẳm nội tâm và tìm lại phương hướng rõ ràng.',
        ],
      ],
      questions: [
        ['Thói quen "kết nối liên tục" gây ra hệ quả tâm lý nào cho con người hiện đại?', ['Giúp ngủ sâu hơn vào ban đêm', 'Dần đánh mất khả năng ở một mình và đối thoại với nội tâm', 'Tăng cường trí nhớ dài hạn tức thì', 'Giảm hẳn nhu cầu giải trí'], 1, '"以至于人们渐渐失去了与自己独处的能力".'],
        ['Ở một mình chất lượng cao mang lại lợi ích cốt lõi nào?', ['Giúp cắt đứt hoàn toàn mọi quan hệ bạn bè', 'Giúp não bộ sắp xếp suy nghĩ, nhận ra nhu cầu thật và tìm lại định hướng rõ ràng', 'Giúp tăng số lượng thông báo nhận mỗi ngày', 'Thay thế hoàn toàn nhu cầu học tập'], 1, '"梳理杂乱的思绪、觉察内心深处的真实诉求，从而…找回清晰的方向感".'],
      ],
    },
    {
      title: 'Di sản ẩm thực và bản sắc vùng miền',
      category: 'Văn hóa ẩm thực',
      difficulty: 'Cao cấp',
      minutes: 7,
      paragraphs: [
        [
          '一方水土养一方人，各地迥异的气候、物产与历史迁徙轨迹，在漫长岁月中共同塑造了丰富多彩的地方风味。透过一碗汤或一道传统点心，我们往往能读懂当地人适应自然的生活哲学。',
          'Yì fāng shuǐtǔ yǎng yì fāng rén, gèdì jiǒngyì de qìhòu, wùchǎn yǔ lìshǐ qiānxǐ guǐjì, zài màncháng suìyuè zhōng gòngtóng sùzào le fēngfù duōcǎi de dìfāng fēngwèi. Tòuguò yì wǎn tāng huò yí dào chuántǒng diǎnxīn, wǒmen wǎngwǎng néng dúdǒng dāngdìrén shìyìng zìrán de shēnghuó zhéxué.',
          'Mỗi vùng đất nuôi dưỡng một phong thổ con người; khí hậu, sản vật và dấu ấn di cư lịch sử khác biệt qua năm tháng đã cùng nhào nặn nên hương vị địa phương phong phú muôn màu. Qua một bát canh hay một món bánh truyền thống, ta thường đọc hiểu được triết lý sống thích ứng tự nhiên của cư dân bản địa.',
        ],
        [
          '然而，标准化连锁餐饮的迅速扩张，一度使不少费工费时的民间手艺濒临失传。令人欣慰的是，近年来越来越多年轻厨师选择回到故乡拜师学艺，他们既坚守古法熬煮与发酵的精髓，又借助现代冷链与图文传播，让小众的地方风味走出大山，走向更广阔的餐桌。',
          'Rán’ér, biāozhǔnhuà liánsuǒ cānyǐn de xùnsù kuòzhāng, yídù shǐ bùshǎo fèigōng fèishí de mínjiān shǒuyì bīnlín shīchuán. Lìngrén xīnwèi de shì, jìnniánlái yuèláiyuè duō niánqīng chúshī xuǎnzé huídào gùxiāng bàishī xuéyì, tāmen jì jiānshǒu gǔfǎ áozhǔ yǔ fājiào de jīngsuǐ, yòu jièzhù xiàndài lěngliàn yǔ túwén chuánbō, ràng xiǎozhòng de dìfāng fēngwèi zǒuchū dàshān, zǒuxiàng gèng guǎngkuò de cānzhuō.',
          'Tuy nhiên, sự bành trướng nhanh chóng của chuỗi nhà hàng tiêu chuẩn hóa từng đẩy nhiều kỹ nghệ dân gian tốn công tốn sức đứng bên bờ mai một. Đáng mừng là những năm gần đây ngày càng nhiều đầu bếp trẻ chọn trở về quê hương bái sư học nghề; họ vừa giữ vững tinh túy nấu ủ và lên men cổ truyền, vừa tận dụng chuỗi lạnh hiện đại và truyền thông đa phương tiện đưa hương vị địa phương bước ra khỏi núi rừng đến những bàn ăn rộng lớn hơn.',
        ],
      ],
      questions: [
        ['Sự mở rộng nhanh của chuỗi nhà hàng công nghiệp từng đe dọa điều gì?', ['Làm tăng giá nguyên liệu thô', 'Khiến nhiều tay nghề ẩm thực dân gian công phu đứng trước nguy cơ thất truyền', 'Khiến du khách không muốn ăn món địa phương', 'Làm giảm số lượng đầu bếp học nghề nhanh'], 1, '"一度使不少费工费时的民间手艺濒临失传".'],
        ['Các đầu bếp trẻ đã kết hợp truyền thống và hiện đại như thế nào để bảo tồn ẩm thực quê hương?', ['Thay toàn bộ công thức cổ bằng phụ gia công nghiệp', 'Giữ tinh túy chế biến cổ truyền kết hợp chuỗi lạnh và truyền thông hiện đại', 'Chỉ bán đồ ăn qua máy bán hàng tự động', 'Rút ngắn thời gian lên men xuống vài phút'], 1, '"既坚守古法熬煮与发酵的精髓，又借助现代冷链与图文传播".'],
      ],
    },
    {
      title: 'Bình đẳng tiếp cận tri thức trong kỷ nguyên số',
      category: 'Giáo dục & Công nghệ',
      difficulty: 'Cao cấp',
      minutes: 7,
      paragraphs: [
        [
          '互联网与开放课程平台的兴起，曾被寄予彻底打破地域教育壁垒的厚望——偏远山区的孩子似乎只要拥有一台终端设备，便能同步聆听顶尖学府的课程。',
          'Hùliánwǎng yǔ kāifàng kèchéng píngtái de xīngqǐ, céng bèi jìyǔ chèdǐ dǎpò dìyù jiàoyù bìlěi de hòuwàng — piānyuǎn shānqū de háizi sìhū zhǐyào yōngyǒu yì tái zhōngduān shèbèi, biàn néng tóngbù língtīng dǐngjiān xuéfǔ de kèchéng.',
          'Sự trỗi dậy của Internet và các nền tảng khóa học mở từng được kỳ vọng sẽ phá bỏ triệt để rào cản giáo dục vùng miền — trẻ em vùng núi xa xôi dường như chỉ cần một thiết bị đầu cuối là có thể nghe giảng đồng bộ các khóa học từ đại học hàng đầu.',
        ],
        [
          '但实践表明，仅靠铺设硬件和搬运视频并不足以弥合数字鸿沟。真正决定在线学习成效的，往往是学习者的自主规划能力、线下教师的引导陪伴以及稳定可及的网络条件。唯有在技术赋能的同时强化师资支持，优质教育资源才能真正跨越山海，落地生根。',
          'Dàn shíjiàn biǎomíng, jǐn kào pūshè yìngjiàn hé bānyùn shìpín bìng bù zúyǐ míhé shùzì hónggōu. Zhēnzhèng juédìng zàixiàn xuéxí chéngxiào de, wǎngwǎng shì xuéxízhě de zìzhǔ guīhuà nénglì, xiànxià jiàoshī de yǐndǎo péibàn yǐjí wěndìng kějí de wǎngluò tiáojiàn. Wéiyǒu zài jìshù fùnéng de tóngshí qiánghuà shīzī zhīchí, yōuzhì jiàoyù zīyuán cái néng zhēnzhèng kuàyuè shānhǎi, luòdì shēnggēn.',
          'Nhưng thực tiễn chứng minh chỉ lắp đặt phần cứng và đưa video lên mạng chưa đủ lấp đầy hố ngăn cách số. Điều thực sự quyết định hiệu quả học trực tuyến thường là năng lực tự hoạch định của người học, sự dẫn dắt đồng hành của giáo viên trực tiếp và hạ tầng mạng ổn định dễ tiếp cận. Chỉ khi song hành giữa trao quyền công nghệ và củng cố đội ngũ giáo viên, tài nguyên giáo dục chất lượng mới thực sự vượt qua núi biển mà bén rễ đâm chồi.',
        ],
      ],
      questions: [
        ['Thực tế đã chỉ ra giới hạn nào của việc chỉ phát video bài giảng trực tuyến?', ['Video thường có âm thanh quá lớn', 'Chỉ trang bị thiết bị và video chưa đủ thu hẹp khoảng cách số', 'Học sinh vùng sâu thích đọc báo giấy hơn', 'Đại học hàng đầu không chia sẻ bài giảng'], 1, '"仅靠铺设硬件和搬运视频并不足以弥合数字鸿沟".'],
        ['Theo tác giả, những yếu tố nào quyết định hiệu quả thực sự của việc học trực tuyến?', ['Giá tiền của thiết bị càng đắt càng tốt', 'Năng lực tự học của học sinh, sự đồng hành của giáo viên trực tiếp và mạng ổn định', 'Học hoàn toàn không cần giáo viên hướng dẫn', 'Chỉ xem video ngắn dưới một phút'], 1, '"学习者的自主规划能力、线下教师的引导陪伴以及稳定可及的网络条件".'],
      ],
    },
  ],
};

function getR6SkillsByLevel(level, segmenter) {
  const lv = Number(level);
  const seg = typeof segmenter === 'function' ? segmenter : createSegmenter();
  const rawListening = RAW_LISTENING[lv] || [];
  const rawReading = RAW_READING[lv] || [];

  const listening = rawListening.map((row, idx) => {
    const [hanzi, pinyin, meaning, prompt, options, answerIndex, explanation] = row;
    return {
      id: `hsk${lv}-ls-${String(idx + 1).padStart(2, '0')}`,
      hanzi,
      audioText: hanzi,
      pinyin,
      meaning,
      segments: seg(hanzi),
      prompt,
      options,
      answerIndex,
      explanation,
      source: SOURCE,
      sourceUrl: SOURCE_URL,
    };
  });

  const reading = rawReading.map((item, idx) => ({
    id: `hsk${lv}-rd-${String(idx + 1).padStart(2, '0')}`,
    title: item.title,
    category: item.category,
    difficulty: item.difficulty,
    minutes: item.minutes,
    source: SOURCE,
    sourceUrl: SOURCE_URL,
    paragraphs: item.paragraphs.map(([hanzi, pinyin, meaning]) => ({
      hanzi,
      pinyin,
      meaning,
      segments: seg(hanzi),
    })),
    questions: item.questions.map(([prompt, options, answerIndex, explanation]) => ({
      prompt,
      options,
      answerIndex,
      explanation,
    })),
  }));

  return { listening, reading };
}

module.exports = { getR6SkillsByLevel };
