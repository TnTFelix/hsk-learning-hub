'use strict';

const { createSegmenter } = require('./segmenter.cjs');

const SOURCE = 'HSK 3.0 (GF0025-2021) · Đề mô phỏng HSK Hub';
const SOURCE_URL = 'https://www.chinesetest.cn/';

const EXAM_META = {
  1: { examMinutes: 35, titles: ['Đề chuẩn HSK 1 – Số 1', 'Đề chuẩn HSK 1 – Số 2'] },
  2: { examMinutes: 50, titles: ['Đề chuẩn HSK 2 – Số 1', 'Đề chuẩn HSK 2 – Số 2'] },
  3: { examMinutes: 85, titles: ['Đề chuẩn HSK 3 – Số 1', 'Đề chuẩn HSK 3 – Số 2'] },
};

// Format per question tuple: [skill, hanzi, prompt, options, answerIndex, explanation]
const RAW_EXAMS = {
  1: [
    // HSK 1 - Exam 1 (15: 5 listening, 5 reading, 5 writing)
    [
      ['listening', '我每天上午八点半去学校上课。', 'Nghe và chọn giờ người nói đi học:', ['7 giờ 30 sáng', '8 giờ sáng', '8 giờ 30 sáng', '9 giờ sáng'], 2, '"上午八点半" nghĩa là 8 giờ 30 phút sáng.'],
      ['listening', '这是我弟弟，他今年十岁了。', 'Em trai của người nói năm nay mấy tuổi?', ['8 tuổi', '9 tuổi', '10 tuổi', '12 tuổi'], 2, '"今年十岁了" nghĩa là năm nay 10 tuổi.'],
      ['listening', '请问，去北京医院怎么走？', 'Người nói đang hỏi đường đến đâu?', ['Nhà ga Bắc Kinh', 'Bệnh viện Bắc Kinh', 'Đại học Bắc Kinh', 'Sân bay Bắc Kinh'], 1, '"去北京医院" là đi đến Bệnh viện Bắc Kinh.'],
      ['listening', '今天很热，我想喝一杯冰水。', 'Vì trời nóng, người nói muốn uống gì?', ['Một tách trà nóng', 'Một cốc nước đá', 'Một hộp sữa bò', 'Một cốc cà phê'], 1, '"喝一杯冰水" nghĩa là uống một cốc nước đá.'],
      ['listening', '妈妈在厨房做晚饭，爸爸在看电视。', 'Mẹ đang làm gì ở trong bếp?', ['Rửa hoa quả', 'Nấu bữa tối', 'Xem tivi', 'Uống trà'], 1, '"在厨房做晚饭" nghĩa là đang nấu bữa tối trong bếp.'],
      ['reading', '小李是汉语老师，他在中国北京教书。', 'Tiểu Lý làm nghề gì?', ['Bác sĩ', 'Học sinh', 'Giáo viên tiếng Trung', 'Tài xế taxi'], 2, '"小李是汉语老师" nghĩa là Tiểu Lý là giáo viên tiếng Trung.'],
      ['reading', '这件白色衣服一百二十块钱，不算贵。', 'Chiếc áo màu trắng giá bao nhiêu?', ['102 tệ', '120 tệ', '200 tệ', '112 tệ'], 1, '"一百二十块钱" nghĩa là 120 tệ.'],
      ['reading', '星期天我不工作，上午在家睡觉，下午看电影。', 'Chiều Chủ nhật người nói làm gì?', ['Đi làm thêm', 'Ngủ ở nhà', 'Đi xem phim', 'Đi mua sắm'], 2, '"下午看电影" nghĩa là buổi chiều xem phim.'],
      ['reading', '王小姐的手机放在椅子上，电脑在桌子上。', 'Chiếc điện thoại của cô Vương đang ở đâu?', ['Trên bàn', 'Dưới ghế', 'Trên ghế', 'Trong cặp sách'], 2, '"手机放在椅子上" nghĩa là điện thoại đặt trên ghế.'],
      ['reading', '大卫认识很多中国朋友，大家常常一起吃饭。', 'Đại Vệ thường làm gì cùng các bạn Trung Quốc?', ['Đi du lịch xa', 'Cùng nhau ăn cơm', 'Học hát tiếng Anh', 'Chơi bóng đá'], 1, '"常常一起吃饭" nghĩa là thường cùng nhau ăn cơm.'],
      ['writing', '我今天买了______本中文词典。', 'Chọn từ thích hợp điền vào chỗ trống:', ['二', '两', '双', '些'], 1, 'Trước lượng từ "本" phải dùng "两" (liǎng), không dùng "二".'],
      ['writing', '现在是下午四点，同学们______教室里写字。', 'Chọn giới từ đúng điền vào chỗ trống:', ['在', '是', '有', '去'], 0, 'Cấu trúc "在 + Địa điểm + Động từ" diễn tả nơi hành động diễn ra.'],
      ['writing', '我们 / 明天 / 坐飞机 / 去 / 上海', 'Chọn câu sắp xếp đúng ngữ pháp:', ['明天去上海我们坐飞机。', '我们明天坐飞机去上海。', '坐飞机我们明天去上海。', '上海去我们明天坐飞机。'], 1, 'Trật tự chuẩn: Chủ ngữ (我们) + Thời gian (明天) + Phương tiện (坐飞机) + Động từ + Địa điểm (去上海).'],
      ['writing', '请问，你认识不认识那个______？', 'Chọn chữ Hán viết đúng nghĩa "bác sĩ":', ['医生', '医院', '以前', '衣服'], 0, '"医生" (yīshēng) là bác sĩ; "医院" là bệnh viện.'],
      ['writing', '天气太冷了，我______在家喝热茶。', 'Chọn động từ năng nguyện diễn tả mong muốn:', ['想', '叫', '住', '坐'], 0, '"想" (xiǎng) nghĩa là muốn: muốn ở nhà uống trà nóng.'],
    ],
    // HSK 1 - Exam 2 (15: 5 listening, 5 reading, 5 writing)
    [
      ['listening', '昨天下午我和哥哥去商店买了两双鞋。', 'Hôm qua người nói cùng ai đi cửa hàng?', ['Bố', 'Anh trai', 'Em gái', 'Bạn cùng lớp'], 1, '"我和哥哥" nghĩa là tôi và anh trai.'],
      ['listening', '对不起，王老师不在办公室，他去开会了。', 'Tại sao thầy Vương không có ở văn phòng?', ['Thầy đi ăn trưa', 'Thầy đã về nhà', 'Thầy đi họp rồi', 'Thầy đi bệnh viện'], 2, '"他去开会了" nghĩa là thầy ấy đi họp rồi.'],
      ['listening', '我喜欢吃米饭和鱼，不太喜欢吃面条。', 'Món nào người nói không thích ăn lắm?', ['Cơm trắng', 'Cá', 'Mì sợi', 'Thịt gà'], 2, '"不太喜欢吃面条" nghĩa là không thích ăn mì sợi lắm.'],
      ['listening', '现在十二点十分，我们去食堂吃午饭吧。', 'Bây giờ là mấy giờ?', ['12 giờ đúng', '12 giờ 10 phút', '12 giờ rưỡi', '1 giờ 10 phút'], 1, '"十二点十分" là 12 giờ 10 phút.'],
      ['listening', '明天下雨，我们坐公共汽车去火车站。', 'Ngày mai họ đi ga tàu hỏa bằng gì?', ['Đi bộ', 'Đi xe taxi', 'Đi xe buýt', 'Đi tàu điện ngầm'], 2, '"坐公共汽车" nghĩa là đi xe buýt công cộng.'],
      ['reading', '小明今年八岁，他在北京一所小学读二年级。', 'Tiểu Minh hiện đang học lớp mấy?', ['Lớp 1', 'Lớp 2', 'Lớp 3', 'Lớp 8'], 1, '"读二年级" nghĩa là học lớp 2.'],
      ['reading', '房间里有一只小狗，它正坐在门旁边呢。', 'Chú chó nhỏ đang ngồi ở đâu?', ['Trên giường ngủ', 'Ngoài sân vườn', 'Bên cạnh cửa', 'Dưới bàn ăn'], 2, '"在门旁边" nghĩa là ở bên cạnh cửa.'],
      ['reading', '张小姐每天早上七点喝一杯牛奶，吃两个鸡蛋。', 'Mỗi sáng cô Trương ăn mấy quả trứng gà?', ['1 quả', '2 quả', '3 quả', 'Không ăn trứng'], 1, '"吃两个鸡蛋" nghĩa là ăn 2 quả trứng gà.'],
      ['reading', '我家前面有一个小公园，周末人非常多。', 'Phía trước nhà người nói có địa điểm nào?', ['Một siêu thị lớn', 'Một công viên nhỏ', 'Một bến xe buýt', 'Một hiệu sách'], 1, '"前面有一个小公园" nghĩa là phía trước có một công viên nhỏ.'],
      ['reading', '今天是五月四号，后天是我爸爸的生日。', 'Sinh nhật của bố là ngày mấy tháng 5?', ['Ngày 4 tháng 5', 'Ngày 5 tháng 5', 'Ngày 6 tháng 5', 'Ngày 7 tháng 5'], 2, 'Hôm nay mùng 4, ngày kia (后天 = sau 2 ngày) là mùng 6 tháng 5.'],
      ['writing', '桌子上放着三______书和一支铅笔。', 'Chọn lượng từ đúng cho sách (书):', ['件', '张', '本', '只'], 2, 'Lượng từ dùng cho sách là "本" (běn).'],
      ['writing', '你今天下午______什么地方去？', 'Chọn từ thích hợp cho câu hỏi nơi chốn:', ['去', '看', '说', '买'], 0, '"去什么地方" nghĩa là đi đâu / đi nơi nào.'],
      ['writing', '很 / 漂亮 / 姐姐 / 的 / 新帽子', 'Chọn cụm câu đúng trật tự tiếng Trung:', ['姐姐的新帽子很漂亮。', '很漂亮姐姐的新帽子。', '新帽子姐姐的很漂亮。', '姐姐很漂亮的新帽子。'], 0, 'Định ngữ đứng trước danh từ: 姐姐的新帽子 + 很漂亮。'],
      ['writing', '请问，您贵______？我姓林，叫林明。', 'Chọn chữ Hán đúng để hỏi họ một cách lịch sự:', ['性', '姓', '名', '字'], 1, '"您贵姓？" là cách hỏi họ lịch sự (姓 = họ).'],
      ['writing', '我昨天______买苹果，因为商店关门了。', 'Chọn từ phủ định đúng cho hành động đã qua:', ['不', '没', '别', '太'], 1, 'Phủ định hành động trong quá khứ dùng "没" (không phải 不).'],
    ],
  ],
  2: [
    // HSK 2 - Exam 1 (20: 7 listening, 7 reading, 6 writing)
    [
      ['listening', '虽然这个房间有点儿小，但是非常干净安静。', 'Nhược điểm của căn phòng này là gì?', ['Hơi ồn ào', 'Hơi bẩn', 'Hơi nhỏ', 'Giá quá đắt'], 2, '"有点儿小" nghĩa là hơi nhỏ, còn lại đều sạch sẽ và yên tĩnh.'],
      ['listening', '从公司到机场坐地铁只要半个小时。', 'Đi tàu điện ngầm từ công ty ra sân bay mất bao lâu?', ['15 phút', '30 phút', '45 phút', '1 tiếng'], 1, '"半个小时" nghĩa là nửa tiếng (30 phút).'],
      ['listening', '哥哥比弟弟高五厘米，也比弟弟瘦一点儿。', 'So với em trai, anh trai như thế nào?', ['Thấp hơn và béo hơn', 'Cao hơn và gầy hơn một chút', 'Bằng chiều cao nhau', 'Cao hơn nhưng nặng hơn'], 1, '"比弟弟高…也比弟弟瘦一点儿" là cao hơn và gầy hơn một chút.'],
      ['listening', '你先休息一下，我马上去给你倒杯热茶。', 'Người nói sắp làm việc gì?', ['Đi mua cơm trưa', 'Đi rót một tách trà nóng', 'Gọi điện cho bác sĩ', 'Mở điều hòa trong phòng'], 1, '"去给你倒杯热茶" nghĩa là đi rót cho bạn tách trà nóng.'],
      ['listening', '去年秋天我和同学去爬山，风景漂亮极了。', 'Họ đã đi leo núi vào mùa nào năm ngoái?', ['Mùa xuân', 'Mùa hạ', 'Mùa thu', 'Mùa đông'], 2, '"去年秋天" nghĩa là mùa thu năm ngoái.'],
      ['listening', '对不起，刚才我在开会，没接到你的电话。', 'Vì sao người nói không nghe điện thoại vừa nãy?', ['Vì điện thoại hết pin', 'Vì đang họp', 'Vì đang lái xe', 'Vì để quên máy ở nhà'], 1, '"刚才我在开会" nghĩa là vừa nãy tôi đang họp.'],
      ['listening', '这双黑色运动鞋比那双白色的便宜三十块钱。', 'Đôi giày nào đắt hơn?', ['Đôi màu đen', 'Đôi màu trắng', 'Cả hai bằng giá', 'Không có thông tin'], 1, 'Đôi đen rẻ hơn đôi trắng 30 tệ, suy ra đôi trắng đắt hơn.'],
      ['reading', '因为昨天晚上下了雪，今天早上路上非常冷，出门要多穿衣服。', 'Tại sao sáng nay trên đường rất lạnh?', ['Vì gió thổi mạnh', 'Vì tối qua trời có tuyết rơi', 'Vì đang giữa mùa mưa', 'Vì điều hòa hỏng'], 1, '"因为昨天晚上下了雪" nghĩa là vì tối qua có tuyết rơi.'],
      ['reading', '小王正在图书馆准备下周的汉语考试，他每天都复习到晚上九点。', 'Tiểu Vương đang ôn thi ở đâu?', ['Ở ký túc xá', 'Ở quán cà phê', 'Ở thư viện', 'Ở văn phòng'], 2, '"正在图书馆准备…汉语考试" nghĩa là đang ôn thi ở thư viện.'],
      ['reading', '爸爸已经戒烟半年了，现在精神好多了，也不常咳嗽了。', 'Bố đã bỏ thuốc lá được bao lâu rồi?', ['1 tháng', '3 tháng', 'Nửa năm', '1 năm'], 2, '"戒烟半年了" nghĩa là bỏ thuốc lá nửa năm rồi.'],
      ['reading', '这家面包店每天早上七点开门，卖的牛奶面包既松软又甜。', 'Tiệm bánh này mở cửa lúc mấy giờ sáng?', ['6 giờ sáng', '6 giờ rưỡi sáng', '7 giờ sáng', '8 giờ sáng'], 2, '"每天早上七点开门" nghĩa là 7 giờ sáng mở cửa.'],
      ['reading', '妹妹的爱好是画画和弹钢琴，周末她常常去少年宫上课。', 'Cuối tuần em gái thường đi đâu học năng khiếu?', ['Nhà văn hóa thiếu nhi', 'Công viên trung tâm', 'Thư viện thành phố', 'Trường đại học'], 0, '"少年宫" (shàoniángōng) nghĩa là Cung thiếu nhi / Nhà văn hóa thiếu nhi.'],
      ['reading', '您往左边走两百米，在银行对面就能看见那家邮局了。', 'Bưu điện nằm ở vị trí nào so với ngân hàng?', ['Bên trái ngân hàng', 'Phía sau ngân hàng', 'Đối diện ngân hàng', 'Cách ngân hàng 2km'], 2, '"在银行对面" nghĩa là ở đối diện ngân hàng.'],
      ['reading', '虽然我只学了半年汉语，但是已经能听懂不少简单的日常对话了。', 'Trình độ tiếng Trung hiện tại của người nói ra sao?', ['Đã viết được tiểu thuyết', 'Có thể nghe hiểu nhiều hội thoại đơn giản hằng ngày', 'Chưa nghe hiểu được gì', 'Đọc báo chuyên ngành thành thạo'], 1, '"已经能听懂不少简单的日常对话了".'],
      ['writing', '他学汉语学得______好，发音非常标准。', 'Chọn phó từ mức độ phù hợp trước tính từ sau "得":', ['一', '极', '真', '非常'], 3, 'Sau bổ ngữ trình độ "得" thường dùng "很 / 非常" (không dùng "真" hay "极" đặt trước tính từ kiểu này).'],
      ['writing', '我以前去______两次上海，那里的夜景真美。', 'Chọn trợ từ động thái diễn tả trải nghiệm từng có:', ['了', '着', '过', '的'], 2, '"动词 + 过" diễn tả trải nghiệm đã từng làm gì trong quá khứ.'],
      ['writing', '因为 / 下雨 / 所以 / 没去 / 我们 / 爬山', 'Chọn câu sắp xếp đúng:', ['因为下雨，所以我们没去爬山。', '所以因为下雨，我们没去爬山。', '我们因为爬山，所以没去下雨。', '因为我们没去，所以下雨爬山。'], 0, 'Cặp liên từ nhân quả chuẩn: 因为 + Nguyên nhân，所以 + Kết quả.'],
      ['writing', '今天比昨天______一点儿，你穿一件薄毛衣就够了。', 'Chọn tính từ hợp logic với "mặc một áo len mỏng là đủ":', ['冷', '暖和', '远', '贵'], 1, 'Chỉ cần mặc áo len mỏng tức là hôm nay ấm áp (暖和) hơn hôm qua.'],
      ['writing', '门外站______一位先生，好像在等人。', 'Chọn trợ từ diễn tả trạng thái đang tồn tại:', ['了', '过', '着', '地'], 2, '"站着" (đang đứng) dùng trợ từ "着" biểu thị trạng thái duy trì.'],
      ['writing', '请帮我把窗户打______，屋子里太热了。', 'Chọn chữ Hán đúng nghĩa "mở (cửa sổ)":', ['开', '关', '进', '出'], 0, '"打开" (dǎkāi) nghĩa là mở ra.'],
    ],
    // HSK 2 - Exam 2 (20: 7 listening, 7 reading, 6 writing)
    [
      ['listening', '我已经吃饱了，桌子上的西瓜和香蕉留着明天吃吧。', 'Vì sao họ để dưa hấu và chuối sang ngày mai?', ['Vì trái cây chưa chín', 'Vì người nói đã ăn no rồi', 'Vì tủ lạnh bị hỏng', 'Vì đợi khách tới mới ăn'], 1, '"我已经吃饱了" nghĩa là tôi đã ăn no rồi.'],
      ['listening', '星期五晚上我得加班，不能和你们一起去唱歌了。', 'Tối thứ Sáu người nói phải làm gì?', ['Đi đón bạn ở sân bay', 'Làm thêm giờ (tăng ca)', 'Đi khám bác sĩ', 'Ở nhà học bài'], 1, '"得加班" nghĩa là phải tăng ca/làm thêm giờ.'],
      ['listening', '张医生每天跑步三十分钟，所以身体一直很棒。', 'Bác sĩ Trương giữ gìn sức khỏe bằng cách nào?', ['Bơi lội mỗi tối', 'Chạy bộ 30 phút mỗi ngày', 'Đạp xe đi làm', 'Uống thuốc bổ'], 1, '"每天跑步三十分钟" là chạy bộ 30 phút mỗi ngày.'],
      ['listening', '请问，去动物园是在这一站下车，还是下一站？', 'Người nói muốn hỏi thông tin gì?', ['Giá vé vào sở thú', 'Nên xuống xe ở bến này hay bến sau', 'Sở thú mấy giờ đóng cửa', 'Xe buýt số mấy đi sở thú'], 1, '"是在这一站下车，还是下一站？" hỏi xuống ở bến này hay bến sau.'],
      ['listening', '妈妈给我买了一块新手表，今天正好戴着去学校。', 'Mẹ đã mua tặng người nói món đồ gì?', ['Một chiếc cặp mới', 'Một đôi giày thể thao', 'Một chiếc đồng hồ đeo tay mới', 'Một chiếc kính râm'], 2, '"新手表" nghĩa là đồng hồ đeo tay mới.'],
      ['listening', '今天的题太难了，我花了两个小时才全部写完。', 'Người nói mất bao lâu để làm xong hết đề bài?', ['30 phút', '1 tiếng', '2 tiếng', '3 tiếng'], 2, '"花了两个小时才全部写完" nghĩa là mất 2 tiếng mới viết xong hết.'],
      ['listening', '你别担心，行李箱我已经帮你放到卧室里了。', 'Chiếc vali hiện đang ở đâu?', ['Ngoài hành lang', 'Trong phòng ngủ', 'Trong cốp xe', 'Ở phòng khách'], 1, '"放到卧室里了" nghĩa là đã cất vào trong phòng ngủ rồi.'],
      ['reading', '下个月我们班要举行一次汉语演讲比赛，大家最近都在积极准备。', 'Lớp học sắp tổ chức hoạt động gì vào tháng tới?', ['Chuyến dã ngoại', 'Cuộc thi hùng biện tiếng Trung', 'Buổi liên hoan cuối năm', 'Kỳ thi tốt nghiệp'], 1, '"汉语演讲比赛" là cuộc thi hùng biện/diễn thuyết tiếng Trung.'],
      ['reading', '李奶奶虽然七十五岁了，但是每天都自己买菜做饭，不用孩子帮忙。', 'Điểm đáng chú ý về bà nội họ Lý là gì?', ['Bà sống ở bệnh viện', 'Dù 75 tuổi nhưng vẫn tự đi chợ nấu cơm', 'Bà không thích nấu ăn', 'Con cái phải chăm sóc hoàn toàn'], 1, '"虽然七十五岁了，但是每天都自己买菜做饭".'],
      ['reading', '从火车站坐出租车到宾馆大概要二十五块钱，如果坐公交车只要两块钱。', 'Đi xe buýt từ ga tàu về khách sạn hết bao nhiêu tiền?', ['2 tệ', '10 tệ', '20 tệ', '25 tệ'], 0, '"坐公交车只要两块钱" nghĩa là đi xe buýt chỉ mất 2 tệ.'],
      ['reading', '刚才下了一场小雨，现在的空气清新极了，树叶也被洗得绿油油的。', 'Sau cơn mưa nhỏ, không khí trở nên thế nào?', ['Oi bức hơn', 'Trong lành mát mẻ vô cùng', 'Khô hanh và nhiều bụi', 'Lạnh cóng'], 1, '"空气清新极了" nghĩa là không khí vô cùng trong lành.'],
      ['reading', '周老师告诉我，多听中国歌曲不仅有趣，而且能帮我们记住很多新词。', 'Thầy Chu gợi ý học từ mới qua việc gì?', ['Xem bản tin tài chính', 'Nghe nhiều bài hát tiếng Trung', 'Chép từ điển mỗi ngày', 'Chơi trò chơi điện tử'], 1, '"多听中国歌曲…能帮我们记住很多新词".'],
      ['reading', '我想买一双蓝色的运动鞋，可惜商店里这个颜色只剩下最小号了。', 'Vì sao người nói chưa mua được đôi giày màu xanh?', ['Vì giá quá cao', 'Vì cửa hàng chỉ còn cỡ nhỏ nhất', 'Vì giày bị lỗi', 'Vì cửa hàng sắp đóng cửa'], 1, '"这个颜色只剩下最小号了" nghĩa là màu này chỉ còn cỡ nhỏ nhất.'],
      ['reading', '今天是哥哥大学毕业的日子，全家人一起去他学校前面拍了很多照片。', 'Cả gia đình đi chụp ảnh nhân dịp gì?', ['Sinh nhật của bố', 'Ngày anh trai tốt nghiệp đại học', 'Ngày khai giảng năm học mới', 'Lễ cưới của chị gái'], 1, '"哥哥大学毕业的日子" là ngày anh trai tốt nghiệp đại học.'],
      ['writing', '老师一边讲课文，______在黑板上写生词。', 'Chọn từ nối hoàn chỉnh cấu trúc hành động song song:', ['一边', '而且', '或者', '还是'], 0, 'Cấu trúc "一边…一边…" diễn tả hai hành động xảy ra đồng thời.'],
      ['writing', '你喝茶______喝咖啡？请随便选吧。', 'Chọn liên từ dùng trong câu hỏi lựa chọn:', ['或者', '还是', '虽然', '因为'], 1, 'Trong câu hỏi lựa chọn dùng "还是" (hay là), câu trần thuật dùng "或者".'],
      ['writing', '越来越 / 天气 / 热 / 夏天 / 了', 'Chọn câu đúng ngữ pháp:', ['夏天天气越来越热了。', '天气夏天热越来越了。', '越来越夏天天气热了。', '夏天越来越天气热了。'], 0, '"越来越 + Tính từ" đứng sau chủ ngữ "天气".'],
      ['writing', '这条裤子有点儿长，能给我换一条______一点儿的吗？', 'Chọn tính từ trái nghĩa phù hợp với "长" (dài):', ['短', '高', '大', '重'], 0, 'Quần hơi dài (长) thì đổi chiếc ngắn hơn (短).'],
      ['writing', '我刚才看见他______图书馆里走出来了。', 'Chọn giới từ chỉ điểm xuất phát:', ['从', '往', '离', '向'], 0, '"从 + Địa điểm + 走出来" nghĩa là đi ra từ đâu đó.'],
      ['writing', '对不起，我______了你的名字，请再告诉我一次。', 'Chọn động từ phù hợp nghĩa "quên":', ['记', '忘', '懂', '找'], 1, '"忘了" (wàng le) nghĩa là quên mất rồi.'],
    ],
  ],
  3: [
    // HSK 3 - Exam 1 (25: 9 listening, 8 reading, 8 writing)
    [
      ['listening', '只要你每天早上坚持朗读二十分钟，口语水平就会慢慢提高。', 'Để nâng cao trình độ khẩu ngữ, người nghe cần làm gì?', ['Đọc to 20 phút mỗi sáng', 'Ngủ đủ 8 tiếng mỗi ngày', 'Viết nhật ký mỗi tuần', 'Chỉ học ngữ pháp nâng cao'], 0, '"坚持朗读二十分钟" nghĩa là kiên trì đọc to 20 phút mỗi sáng.'],
      ['listening', '本来打算周六去动物园，可是气象台预报周末有大风和暴雨。', 'Vì sao kế hoạch đi sở thú cuối tuần có thể bị ảnh hưởng?', ['Vì sở thú đóng cửa sửa chữa', 'Vì dự báo có gió lớn và mưa bão', 'Vì bạn bè bận đi công tác', 'Vì vé vào cửa đã bán hết'], 1, '"预报周末有大风和暴雨" nghĩa là dự báo cuối tuần có gió to và mưa bão.'],
      ['listening', '服务员，麻烦您帮我把这杯冰咖啡换成热绿茶，谢谢！', 'Khách hàng yêu cầu nhân viên phục vụ làm gì?', ['Tính tiền hóa đơn', 'Đổi cà phê đá thành trà xanh nóng', 'Thêm đường vào cà phê', 'Mang thêm một phần bánh ngọt'], 1, '"把这杯冰咖啡换成热绿茶" nghĩa là đổi cà phê đá lấy trà xanh nóng.'],
      ['listening', '小陈虽然工作经验还不算丰富，但他特别认真细心，很受经理欢迎。', 'Vì sao Tiểu Trần được giám đốc quý mến dù chưa nhiều kinh nghiệm?', ['Vì có người quen giới thiệu', 'Vì làm việc rất nghiêm túc và tỉ mỉ', 'Vì thường xuyên mời mọi người ăn cơm', 'Vì biết nói năm ngoại ngữ'], 1, '"特别认真细心" nghĩa là vô cùng nghiêm túc và cẩn thận tỉ mỉ.'],
      ['listening', '刚才班长通知我们，明天的书法课改在三楼二号教室上了。', 'Tiết học thư pháp ngày mai được chuyển sang đâu?', ['Phòng số 2 tầng 3', 'Phòng số 3 tầng 2', 'Phòng họp tầng 1', 'Thư viện tầng 4'], 0, '"三楼二号教室" nghĩa là phòng số 2 tầng 3.'],
      ['listening', '为了按时完成这个项目，大家连续加了三天班，今天终于结束了。', 'Dự án đã được hoàn thành sau mấy ngày tăng ca liên tiếp?', ['2 ngày', '3 ngày', '5 ngày', '7 ngày'], 1, '"连续加了三天班" nghĩa là tăng ca liên tiếp ba ngày.'],
      ['listening', '我的照相机被弟弟借去参加春游了，明天晚上才还回来。', 'Chiếc máy ảnh hiện đang ở chỗ ai?', ['Ở cửa hàng sửa ảnh', 'Em trai mượn đi dã ngoại', 'Bố mang đi công tác', 'Vẫn để trong tủ'], 1, '"被弟弟借去参加春游了" nghĩa là bị em trai mượn đi du xuân.'],
      ['listening', '除了数学以外，她对历史和地理也非常感兴趣，成绩一直名列前茅。', 'Ngoài môn Toán, cô ấy còn yêu thích môn nào?', ['Vật lý và Hóa học', 'Lịch sử và Địa lý', 'Âm nhạc và Hội họa', 'Sinh học và Thể dục'], 1, '"对历史和地理也非常感兴趣".'],
      ['listening', '奶奶常提醒我，晚上睡前别喝太多浓茶，不然容易睡不着觉。', 'Bà nội khuyên không nên làm gì trước khi đi ngủ?', ['Ăn quá nhiều trái cây', 'Uống quá nhiều trà đặc', 'Đọc sách dưới ánh đèn', 'Mở cửa sổ phòng ngủ'], 1, '"别喝太多浓茶，不然容易睡不着觉".'],
      ['reading', '随着城市交通越来越发达，很多上班族选择坐地铁而不是自己开车，这样既省时间又不用到处找停车位。', 'Vì sao nhiều người đi làm chọn tàu điện ngầm thay vì tự lái xe?', ['Vì không biết lái xe', 'Vừa tiết kiệm thời gian vừa không phải tìm chỗ đỗ xe', 'Vì công ty phát vé miễn phí', 'Vì tàu điện chạy suốt đêm'], 1, '"既省时间又不用到处找停车位".'],
      ['reading', '小刘去年搬到新小区以后，发现邻居们都非常友好，大家经常在楼下花园里聊天散步，让人感到很温暖。', 'Hàng xóm ở khu chung cư mới của Tiểu Lưu như thế nào?', ['Rất ít nói và khép kín', 'Rất thân thiện, hay trò chuyện cùng nhau', 'Thường gây ồn ào ban đêm', 'Chủ yếu là người nước ngoài'], 1, '"邻居们都非常友好，大家经常…聊天散步".'],
      ['reading', '如果遇到不会读或者不理解意思的成语，千万别随便乱用，最好先查一下词典或者请教老师，以免闹出笑话。', 'Khi gặp thành ngữ chưa hiểu rõ, tác giả khuyên nên làm gì?', ['Dùng thử theo cảm tính', 'Tra từ điển hoặc hỏi thầy cô trước', 'Bỏ qua không học', 'Tự sửa lại chữ Hán'], 1, '"最好先查一下词典或者请教老师".'],
      ['reading', '这家老字号饺子馆已经有五十多年历史了，虽然店面不大，但每天中午门口都排着长队，大家都为了吃一口鲜肉饺子。', 'Đặc điểm nổi bật của tiệm sủi cảo lâu đời này là gì?', ['Không gian cực kỳ rộng lớn', 'Có lịch sử hơn 50 năm và trưa nào khách cũng xếp hàng dài', 'Chỉ bán vào buổi tối', 'Nằm trong trung tâm thương mại mới'], 1, '"五十多年历史…每天中午门口都排着长队".'],
      ['reading', '科学家研究发现，每天保持微笑和积极乐观的心态，不仅能减轻工作压力，还有助于提高身体的免疫力。', 'Theo nghiên cứu, giữ thái độ lạc quan mang lại lợi ích gì?', ['Giảm áp lực công việc và tăng sức đề kháng', 'Giúp tăng chiều cao nhanh', 'Không cần ngủ nhiều', 'Giúp kiếm nhiều tiền hơn'], 0, '"减轻工作压力，还有助于提高身体的免疫力".'],
      ['reading', '爸爸给我买了一本介绍中国各地风俗习惯的书，我越看越入迷，真希望以后有机会能亲自去那些城市看看。', 'Cuốn sách bố mua viết về chủ đề gì?', ['Lịch sử các triều đại cổ đại', 'Phong tục tập quán các vùng miền Trung Quốc', 'Công thức nấu ăn gia đình', 'Cách học tiếng Anh nhanh'], 1, '"介绍中国各地风俗习惯的书".'],
      ['reading', '考试结束以后，老师并没有马上公布成绩，而是先带大家把最容易出错的几道题仔细分析了一遍。', 'Sau kỳ thi, thầy giáo đã làm gì trước tiên?', ['Phát phần thưởng ngay', 'Phân tích kỹ những câu dễ sai cho cả lớp', 'Cho cả lớp nghỉ một tuần', 'Chấm điểm trực tiếp trên lớp'], 1, '"先带大家把最容易出错的几道题仔细分析了一遍".'],
      ['reading', '周末我去书店本来只想买一本词典，结果看见新出的小说和杂志都很吸引人，不知不觉买了一大包书回来。', 'Cuối cùng người nói đã rời hiệu sách với kết quả ra sao?', ['Không mua được quyển nào', 'Chỉ mua đúng một quyển từ điển', 'Mua hẳn một túi sách lớn gồm cả tiểu thuyết và tạp chí', 'Quên mang tiền nên phải về tay không'], 2, '"不知不觉买了一大包书回来".'],
      ['writing', '请把桌子上那些没用的旧报纸______到楼下的垃圾桶里去。', 'Chọn động từ kết hợp đúng với câu chữ 把:', ['拿', '扔', '借', '卖'], 1, '"扔到垃圾桶里" (vứt vào thùng rác) phù hợp ngữ cảnh giấy báo cũ không dùng nữa.'],
      ['writing', '只有平时多积累词汇，写作的时候______能表达得更准确。', 'Chọn phó từ đi cặp với "只有":', ['就', '才', '却', '并'], 1, 'Cấu trúc cố định "只有…才…" (chỉ có… mới…).'],
      ['writing', '问题 / 被 / 已经 / 那个 / 解决 / 顺利 / 了', 'Chọn câu bị động chữ 被 đúng ngữ pháp:', ['那个问题已经被顺利解决了。', '已经被那个问题顺利解决了。', '那个问题顺利被已经解决了。', '被那个问题已经顺利解决了。'], 0, 'Trật tự câu chữ 被: Chủ ngữ (那个问题) + 已经 + 被 + 状语 (顺利) + 动词 (解决) + 了.'],
      ['writing', '这件事太复杂了，我一时也说______，等会儿再慢慢向你解释。', 'Chọn bổ ngữ khả năng mang nghĩa "không thể nói rõ được":', ['清楚', '不清楚', '懂', '完'], 1, '"说不清楚" (shuō bu qīngchu) nghĩa là nhất thời không nói rõ được.'],
      ['writing', '______天气变化很大，大家一定要注意及时添减衣物。', 'Chọn liên từ phù hợp với khí hậu dạo này:', ['最近', '终于', '刚才', '忽然'], 0, '"最近" (dạo gần đây) phù hợp với nhận xét về xu hướng thời tiết hiện tại.'],
      ['writing', '她不但钢琴弹得好，______还会用汉语唱很多中国民歌。', 'Chọn liên từ đi cặp với "不但":', ['而且', '但是', '所以', '或者'], 0, 'Cặp liên từ tăng tiến chuẩn là "不但…而且…" (không những… mà còn…).'],
      ['writing', '请问，您能把刚才讲的那段内容再重复一______吗？', 'Chọn động lượng từ phù hợp với hành động lặp lại:', ['次', '遍', '个', '张'], 1, '"重复一遍" (lặp lại một lượt từ đầu đến cuối) tự nhiên nhất với "遍".'],
      ['writing', '他跑得太快了，我怎么追也追不______。', 'Chọn bổ ngữ kết quả phù hợp nghĩa "không đuổi kịp":', ['上', '到', '完', '开'], 0, '"追不上" (zhuī bu shàng) nghĩa là đuổi không kịp.'],
    ],
    // HSK 3 - Exam 2 (25: 9 listening, 8 reading, 8 writing)
    [
      ['listening', '张经理明天上午十点要坐高铁去杭州参加一个重要会议。', 'Giám đốc Trương đi Hàng Châu bằng phương tiện gì?', ['Máy bay', 'Tàu cao tốc', 'Ô tô riêng', 'Tàu thủy'], 1, '"坐高铁" (zuò gāotiě) nghĩa là đi tàu cao tốc.'],
      ['listening', '这双皮鞋虽然样子很时尚，但穿起来有点儿硬，走路久了脚会疼。', 'Nhược điểm của đôi giày da này là gì?', ['Kiểu dáng lỗi thời', 'Hơi cứng, đi lâu sẽ đau chân', 'Màu sắc quá sặc sỡ', 'Không chống được nước'], 1, '"穿起来有点儿硬，走路久了脚会疼".'],
      ['listening', '别着急，离火车开车还有四十分钟，咱们先去买两瓶水吧。', 'Còn bao nhiêu phút nữa tàu hỏa mới chạy?', ['20 phút', '30 phút', '40 phút', '50 phút'], 2, '"还有四十分钟" nghĩa là còn 40 phút nữa.'],
      ['listening', '小李把借来的小说还给图书馆以后，又顺便借了一本历史书。', 'Tiểu Lý vừa mượn thêm cuốn sách gì ở thư viện?', ['Sách toán học', 'Một cuốn tiểu thuyết mới', 'Một cuốn sách lịch sử', 'Tạp chí du lịch'], 2, '"又顺便借了一本历史书" nghĩa là tiện thể mượn thêm sách lịch sử.'],
      ['listening', '今天下午的足球比赛因为场地积水，临时推迟到下周六举行。', 'Trận bóng đá chiều nay bị xử lý thế nào?', ['Hủy bỏ hoàn toàn', 'Hoãn sang thứ Bảy tuần sau', 'Chuyển sang sân trong nhà', 'Vẫn đá đúng giờ'], 1, '"临时推迟到下周六举行" nghĩa là tạm hoãn sang thứ Bảy tuần sau.'],
      ['listening', '妈妈让我下班回来的路上顺便去药店买一盒感冒药和体温计。', 'Mẹ nhờ người nói ghé đâu trên đường đi làm về?', ['Siêu thị thực phẩm', 'Hiệu thuốc', 'Bưu điện', 'Tiệm bánh'], 1, '"去药店买一盒感冒药和体温计" là ghé hiệu thuốc.'],
      ['listening', '以前我总觉得做饭太麻烦，自从学会了几个拿手菜，现在越来越喜欢下厨了。', 'Thái độ hiện tại của người nói đối với việc nấu ăn ra sao?', ['Vẫn thấy rất phiền phức', 'Ngày càng thích vào bếp nấu ăn', 'Chỉ nấu khi có khách', 'Không bao giờ nấu ăn nữa'], 1, '"现在越来越喜欢下厨了" nghĩa là ngày càng thích nấu nướng.'],
      ['listening', '为了保护视力，孩子每天使用电子产品的时间最好不要超过一小时。', 'Trẻ em nên dùng thiết bị điện tử tối đa bao lâu mỗi ngày?', ['Không quá 30 phút', 'Không quá 1 tiếng', 'Không quá 2 tiếng', 'Không quá 3 tiếng'], 1, '"最好不要超过一小时" là tốt nhất không quá 1 tiếng.'],
      ['listening', '那家新开的川菜馆味道非常地道，不过不太能吃辣的人可能要提前跟服务员说明。', 'Ai cần lưu ý dặn nhân viên trước khi gọi món ở quán Tứ Xuyên đó?', ['Người ăn chay', 'Người không ăn được cay lắm', 'Người dị ứng hải sản', 'Trẻ em dưới 5 tuổi'], 1, '"不太能吃辣的人可能要提前跟服务员说明".'],
      ['reading', '很多人习惯睡前躺在床上刷手机，但医生指出，蓝光会影响睡眠质量，甚至让人第二天感到精神疲惫。', 'Theo bác sĩ, thói quen lướt điện thoại trước khi ngủ gây tác hại gì?', ['Làm giảm chất lượng giấc ngủ và mệt mỏi hôm sau', 'Khiến điện thoại nhanh hỏng', 'Gây tăng cân nhanh', 'Làm giảm thính lực'], 0, '"会影响睡眠质量，甚至让人第二天感到精神疲惫".'],
      ['reading', '在陌生城市问路时，除了用手机地图导航，礼貌地向当地老人或者商店老板打听，往往能找到更近的小路。', 'Khi hỏi đường ở thành phố lạ, hỏi người địa phương có ưu điểm gì?', ['Được đi xe miễn phí', 'Thường tìm được đường tắt gần hơn', 'Không cần nhìn biển chỉ dẫn', 'Được tặng bản đồ giấy'], 1, '"往往能找到更近的小路" nghĩa là thường tìm được lối nhỏ gần hơn.'],
      ['reading', '小王今年大学毕业后，没有留在繁华的大城市，而是选择回到家乡教书，希望能为当地的孩子带去更多知识。', 'Tiểu Vương quyết định làm gì sau khi tốt nghiệp đại học?', ['Ở lại thành phố lớn mở công ty', 'Về quê dạy học cho trẻ em địa phương', 'Đi du học nước ngoài', 'Làm hướng dẫn viên du lịch'], 1, '"选择回到家乡教书".'],
      ['reading', '这台旧洗衣机已经用了快十年了，最近洗衣服时声音特别大，爸爸决定周末去家电市场看一台新的。', 'Vì sao bố muốn mua máy giặt mới vào cuối tuần?', ['Vì máy cũ bị mất điện', 'Vì máy cũ dùng gần 10 năm và kêu rất to khi giặt', 'Vì nhà mới chuyển đến', 'Vì muốn đổi sang màu khác'], 1, '"已经用了快十年了，最近洗衣服时声音特别大".'],
      ['reading', '学习一门外语就像盖房子一样，只有把发音和基础词汇的地基打牢了，以后学复杂的语法才会轻松顺利。', 'Tác giả ví việc học ngoại ngữ giống như điều gì?', ['Chạy đường dài', 'Xây nhà cần nền móng vững chắc', 'Leo núi cao', 'Vẽ một bức tranh'], 1, '"学习一门外语就像盖房子一样…把地基打牢".'],
      ['reading', '秋天登高赏红叶是很多家庭喜欢的周末活动，既可以呼吸山林里的新鲜空气，又能锻炼腿脚、增进家人感情。', 'Hoạt động leo núi ngắm lá đỏ mùa thu mang lại lợi ích gì?', ['Hít thở không khí trong lành, rèn sức khỏe và gắn kết gia đình', 'Hái được nhiều trái cây rừng', 'Tránh được kẹt xe thành phố', 'Tiết kiệm chi phí ăn uống'], 0, 'Bài liệt kê 3 lợi ích: không khí trong lành, rèn luyện chân tay và tăng tình cảm gia đình.'],
      ['reading', '在办公室工作时，每隔一个小时站起来活动一下肩膀和脖子，喝点水看看窗外，能有效缓解长时间久坐带来的不适。', 'Sau mỗi giờ ngồi làm việc ở văn phòng, ta nên làm gì?', ['Uống thêm cà phê đặc', 'Đứng dậy vận động vai cổ, uống nước và nhìn ra ngoài', 'Ngủ gục trên bàn 5 phút', 'Tắt hết đèn văn phòng'], 1, '"站起来活动一下肩膀和脖子，喝点水看看窗外".'],
      ['reading', '奶奶种在阳台上的那盆兰花今年终于开花了，淡淡的香味飘满整个客厅，连平时调皮的小猫都安静地凑过去闻了闻。', 'Khóm hoa lan bà nội trồng ở đâu và có gì đặc biệt?', ['Trong sân, màu đỏ rực', 'Ngoài ban công, năm nay nở hoa tỏa hương thoang thoảng khắp phòng khách', 'Trong phòng ngủ, không có mùi', 'Ở công viên gần nhà'], 1, '"种在阳台上的那盆兰花今年终于开花了，淡淡的香味飘满整个客厅".'],
      ['writing', '你先把这份报告打印______，一会儿开会的时候要用。', 'Chọn bổ ngữ xu hướng phù hợp nghĩa "in ra":', ['出来', '进去', '过去', '起来'], 0, '"打印出来" nghĩa là in bản cứng ra.'],
      ['writing', '虽然大家来自不同的国家，______因为共同的爱好很快就成了好朋友。', 'Chọn liên từ đối lập đi cặp với "虽然":', ['所以', '但是', '而且', '如果'], 1, 'Cặp liên từ chuẩn "虽然…但是…" (tuy… nhưng…).'],
      ['writing', '刚才 / 把 / 我 / 钥匙 / 忘在 / 办公室 / 了', 'Chọn câu chữ 把 đúng ngữ pháp:', ['我刚才把钥匙忘在办公室了。', '把钥匙我刚才忘在办公室了。', '我把刚才钥匙在办公室忘了。', '钥匙把刚才我忘在办公室了。'], 0, 'Cấu trúc chuẩn: Chủ ngữ (我) + Trạng ngữ (刚才) + 把 + Tân ngữ (钥匙) + 忘在 + Nơi chốn (办公室) + 了.'],
      ['writing', '老师讲得非常慢，我全部都听______了。', 'Chọn bổ ngữ kết quả phù hợp nghĩa "nghe hiểu":', ['完', '懂', '见', '错'], 1, '"听懂" (tīngdǒng) nghĩa là nghe hiểu.'],
      ['writing', '不管遇到什么困难，我们都______灰心，要勇敢面对。', 'Chọn phó từ khuyên ngăn phù hợp với "đừng nản lòng":', ['不要', '没有', '已经', '刚才'], 0, '"不要灰心" nghĩa là đừng nản lòng/nản chí.'],
      ['writing', '这个苹果已经被小猫咬______一口了，不能再吃了。', 'Chọn trợ từ/bổ ngữ đúng sau động từ trong câu chữ 被:', ['了', '着', '过', '得'], 0, '"咬了一口" biểu thị hành động đã xảy ra hoàn tất.'],
      ['writing', '他的汉语水平比半年前提高______多。', 'Chọn chữ Hán đúng trong cụm so sánh chênh lệch nhiều:', ['的', '地', '得', '了'], 2, 'Cụm "提高得多" hoặc "提高很多": sau động từ/tính từ dùng "得" trước "多".'],
      ['writing', '下个月我就去北京工作了，有空儿欢迎你来北京______我。', 'Chọn động từ phù hợp nghĩa "đến thăm tôi":', ['看', '找', '问', '等'], 0, '"来看我" (lái kàn wǒ) là cách nói tự nhiên nhất mang nghĩa "đến thăm tôi".'],
    ],
  ],
};

function getR3MockExamsByLevel(level, segmenter) {
  const lv = Number(level);
  const seg = typeof segmenter === 'function' ? segmenter : createSegmenter();
  const meta = EXAM_META[lv];
  const rawList = RAW_EXAMS[lv];
  if (!meta || !rawList) return { mockExams: [] };

  const mockExams = rawList.map((questionsRaw, examIdx) => {
    const examNum = examIdx + 1;
    return {
      id: `hsk${lv}-exam-${examNum}`,
      title: meta.titles[examIdx],
      examMinutes: meta.examMinutes,
      source: SOURCE,
      sourceUrl: SOURCE_URL,
      questions: questionsRaw.map((q, qIdx) => {
        const [skill, hanzi, prompt, options, answerIndex, explanation] = q;
        const textForSeg = hanzi || prompt;
        const item = {
          id: `hsk${lv}-e${examNum}-q${String(qIdx + 1).padStart(2, '0')}`,
          skill,
          hanzi,
          segments: seg(textForSeg),
          prompt,
          options,
          answerIndex,
          explanation,
        };
        if (skill === 'listening') {
          item.audioText = hanzi;
        }
        return item;
      }),
    };
  });

  return { mockExams };
}

module.exports = { getR3MockExamsByLevel };
