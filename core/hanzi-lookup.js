/* ==========================================================================
   HSK Hub — Offline Tap-to-Lookup & Radical Decomposition Engine
   Zero-build UMD module (Browser globalThis.HSKHanziLookup + Node CommonJS)
   ========================================================================== */

(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.HSKHanziLookup = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window, function () {
  'use strict';

  const HANZI_CHAR_RE = /[\u4e00-\u9fff]/;
  const HANZI_RUN_RE = /([\u4e00-\u9fff]+)/g;

  const RADICAL_CATALOG = [
    ['人', ['亻'], 'Nhân', 'rén', 'Con người', 2, 'Hình dáng người đứng nghiêng'],
    ['水', ['氵', '氺'], 'Thủy', 'shuǐ', 'Nước / chất lỏng', 3, 'Ba giọt nước bắn tung'],
    ['手', ['扌'], 'Thủ', 'shǒu', 'Bàn tay / động tác tay', 3, 'Hành động dùng tay'],
    ['言', ['讠'], 'Ngôn', 'yán', 'Lời nói / ngôn ngữ', 2, 'Nét chấm và gập như miệng phát âm'],
    ['口', [], 'Khẩu', 'kǒu', 'Miệng / ăn nói', 3, 'Hình cái miệng mở'],
    ['心', ['忄'], 'Tâm', 'xīn', 'Tim / tâm lý / cảm xúc', 3, 'Cảm xúc, suy nghĩ, tình cảm'],
    ['女', [], 'Nữ', 'nǚ', 'Phụ nữ / gia đình', 3, 'Dáng người phụ nữ ngồi'],
    ['木', [], 'Mộc', 'mù', 'Cây / gỗ', 4, 'Thân cây, cành và rễ'],
    ['日', [], 'Nhật', 'rì', 'Mặt trời / ngày / thời gian', 4, 'Vầng mặt trời'],
    ['月', ['⺝'], 'Nguyệt', 'yuè', 'Mặt trăng / cơ thể', 4, 'Trăng khuyết hoặc phần thịt'],
    ['火', ['灬'], 'Hỏa', 'huǒ', 'Lửa / nhiệt độ', 4, 'Ngọn lửa bốc lên'],
    ['土', [], 'Thổ', 'tǔ', 'Đất / vị trí', 3, 'Lớp đất chồng lên nhau'],
    ['金', ['钅'], 'Kim', 'jīn', 'Kim loại / tiền bạc', 5, 'Khoáng sản, kim loại, vật quý'],
    ['食', ['饣'], 'Thực', 'shí', 'Thức ăn / ăn uống', 3, 'Liên quan đồ ăn, bữa ăn'],
    ['艸', ['艹'], 'Thảo', 'cǎo', 'Cỏ cây / hoa lá', 3, 'Hai mầm cỏ mọc trên đất'],
    ['宀', [], 'Miên', 'mián', 'Mái nhà / chỗ ở', 3, 'Mái nhà che chở'],
    ['辵', ['辶'], 'Sước', 'chuò', 'Bước đi / quãng đường', 3, 'Chuyển động, đi lại'],
    ['走', [], 'Tẩu', 'zǒu', 'Đi / chạy', 7, 'Người vung tay bước chạy'],
    ['足', ['⻊'], 'Túc', 'zú', 'Chân / bước chân', 7, 'Đầu gối và bàn chân'],
    ['目', [], 'Mục', 'mù', 'Mắt / nhìn ngắm', 5, 'Con mắt dựng đứng'],
    ['耳', [], 'Nhĩ', 'ěr', 'Tai / nghe', 6, 'Hình vành tai'],
    ['竹', ['⺮'], 'Trúc', 'zhú', 'Tre / văn phòng phẩm', 6, 'Hai thân trúc có lá'],
    ['米', [], 'Mễ', 'mǐ', 'Gạo / hạt', 6, 'Hạt gạo bung tỏa'],
    ['糸', ['纟'], 'Mịch', 'mì', 'Sợi tơ / kết nối', 3, 'Cuộn chỉ bện xoắn'],
    ['衣', ['衤'], 'Y', 'yī', 'Quần áo / vải vóc', 5, 'Cổ áo và vạt áo'],
    ['示', ['礻'], 'Thị', 'shì', 'Thần linh / lễ nghi / chúc phúc', 4, 'Bàn thờ dâng lễ'],
    ['广', [], 'Nghiễm', 'guǎng', 'Mái nhà rộng / tòa nhà', 3, 'Mái hiên nhà lớn'],
    ['厂', [], 'Hán', 'hàn', 'Vách đá / xưởng', 2, 'Mái đá nhô ra'],
    ['尸', [], 'Thi', 'shī', 'Thân thể / chỗ ở', 3, 'Hình người nằm nghiêng'],
    ['门', ['門'], 'Môn', 'mén', 'Cửa / cổng', 3, 'Hai cánh cửa'],
    ['马', ['馬'], 'Mã', 'mǎ', 'Ngựa / tốc độ', 3, 'Hình chú ngựa phi'],
    ['车', ['車'], 'Xa', 'chē', 'Xe cộ / phương tiện', 4, 'Bánh xe và trục xe'],
    ['贝', ['貝'], 'Bối', 'bèi', 'Vỏ sò / tiền tài', 4, 'Tiền tệ cổ đại'],
    ['见', ['見'], 'Kiến', 'jiàn', 'Nhìn / gặp gỡ', 4, 'Mắt đặt trên bước chân'],
    ['页', ['頁'], 'Hiệt', 'yè', 'Đầu / trang sách', 6, 'Khuôn mặt và đầu người'],
    ['风', ['風'], 'Phong', 'fēng', 'Gió / khí hậu', 4, 'Luồng gió cuốn'],
    ['雨', [], 'Vũ', 'yǔ', 'Mưa / thời tiết', 8, 'Giọt mưa rơi từ mây'],
    ['山', [], 'Sơn', 'shān', 'Núi non', 3, 'Ba đỉnh núi cao'],
    ['石', [], 'Thạch', 'shí', 'Đá', 5, 'Hòn đá dưới vách núi'],
    ['田', [], 'Điền', 'tián', 'Ruộng đồng', 5, 'Thửa ruộng chia ô'],
    ['力', [], 'Lực', 'lì', 'Sức mạnh / nỗ lực', 2, 'Cánh tay gồng cơ'],
    ['刀', ['刂'], 'Đao', 'dāo', 'Dao / cắt chia', 2, 'Lưỡi dao bén'],
    ['寸', [], 'Thốn', 'cùn', 'Tấc / phép đo / tay', 3, 'Bắt mạch cổ tay'],
    ['小', [], 'Tiểu', 'xiǎo', 'Nhỏ bé', 3, 'Hạt cát nhỏ tách đôi'],
    ['大', [], 'Đại', 'dà', 'To lớn', 3, 'Người dang rộng hai tay'],
    ['子', [], 'Tử', 'zǐ', 'Con cái / đứa trẻ', 3, 'Em bé quấn tã'],
    ['工', [], 'Công', 'gōng', 'Công việc / thợ', 3, 'Thước thợ xây dựng'],
    ['彳', [], 'Xích', 'chì', 'Bước chân nhỏ / đi chậm', 3, 'Ba nét bước chân'],
    ['犬', ['犭'], 'Khuyển', 'quǎn', 'Chó / động vật', 3, 'Hình thú bốn chân'],
    ['玉', ['王'], 'Ngọc', 'yù', 'Ngọc / quý giá', 4, 'Ba viên ngọc xâu chuỗi'],
    ['疒', [], 'Nạch', 'nè', 'Bệnh tật / sức khỏe', 5, 'Người nằm giường bệnh'],
    ['戈', [], 'Qua', 'gē', 'Cây giáo / vũ khí', 4, 'Binh khí cổ'],
    ['又', [], 'Hựu', 'yòu', 'Bàn tay / lặp lại', 2, 'Bàn tay phải cầm nắm'],
    ['巾', [], 'Cân', 'jīn', 'Khăn / vải', 3, 'Tấm vải rủ xuống'],
    ['禾', [], 'Hòa', 'hé', 'Cây lúa / mùa màng', 5, 'Bông lúa trĩu hạt'],
    ['虫', [], 'Trùng', 'chóng', 'Côn trùng / sâu bọ', 6, 'Hình con rắn/sâu'],
    ['鱼', ['魚'], 'Ngư', 'yú', 'Cá', 8, 'Con cá có vây đuôi'],
    ['鸟', ['鳥'], 'Điểu', 'niǎo', 'Chim chóc', 5, 'Chú chim nhỏ'],
    ['立', [], 'Lập', 'lì', 'Đứng thẳng', 5, 'Người đứng trên mặt đất'],
    ['白', [], 'Bạch', 'bái', 'Màu trắng / rõ ràng', 5, 'Tia nắng ban mai'],
    ['欠', [], 'Khiếm', 'qiàn', 'Thiếu / ngáp / thổi', 4, 'Người mở miệng thở ra'],
    ['斤', [], 'Cân', 'jīn', 'Rìu / đơn vị cân', 4, 'Lưỡi rìu'],
    ['方', [], 'Phương', 'fāng', 'Phương hướng / vuông', 4, 'Con thuyền đầu nhọn'],
    ['文', [], 'Văn', 'wén', 'Chữ viết / văn hóa', 4, 'Hoa văn giao chéo'],
    ['夕', [], 'Tịch', 'xī', 'Buổi tối / chiều tà', 3, 'Ánh trăng non'],
    ['生', [], 'Sinh', 'shēng', 'Sinh ra / mầm sống', 5, 'Cây non nhú khỏi đất'],
    ['穴', [], 'Huyệt', 'xué', 'Hang động / khoảng trống', 5, 'Mái hang sâu'],
    ['羊', [], 'Dương', 'yáng', 'Con dê / tốt đẹp', 6, 'Sừng dê uốn cong'],
    ['老', [], 'Lão', 'lǎo', 'Già cả / thầy', 6, 'Người chống gậy'],
    ['舌', [], 'Thiệt', 'shé', 'Cái lưỡi / nói nuốt', 6, 'Lưỡi thè khỏi miệng'],
    ['西', ['覀'], 'Tây', 'xī', 'Phương Tây / che phủ', 6, 'Chim về tổ lúc hoàng hôn'],
    ['音', [], 'Âm', 'yīn', 'Âm thanh / giọng nói', 9, 'Lời (言) phát thành tiếng'],
    ['青', [], 'Thanh', 'qīng', 'Màu xanh / trẻ trung', 8, 'Cây cỏ xanh tươi'],
    ['高', [], 'Cao', 'gāo', 'Cao ráo', 10, 'Tòa lầu cao nhiều tầng'],
    ['门', [], 'Môn', 'mén', 'Cửa', 3, 'Hai cánh cửa'],
    ['亠', [], 'Đầu', 'tóu', 'Nóc / phía trên', 2, 'Nét chấm và ngang trên cùng'],
    ['冖', [], 'Mịch', 'mì', 'Che đậy / khăn phủ', 2, 'Mái trùm kín'],
    ['八', [], 'Bát', 'bā', 'Số tám / chia rẽ', 2, 'Hai nét tách ra'],
    ['十', [], 'Thập', 'shí', 'Số mười / đầy đủ', 2, 'Nét ngang dọc giao nhau'],
    ['一', [], 'Nhất', 'yī', 'Số một / nét ngang', 1, 'Một đường liền mạch'],
    ['丶', [], 'Chủ', 'zhǔ', 'Nét chấm', 1, 'Giọt mực chấm'],
    ['丿', [], 'Phiệt', 'piě', 'Nét phẩy', 1, 'Đường cong nét phẩy'],
  ];

  // Key: [canonicalRadicalGlyph, strokes, componentsFormula, mnemonicVi]
  const CHAR_RAW = {
    '我': ['戈', 7, '手 (tay) + 戈 (giáo)', 'Người cầm vũ khí bảo vệ bản thân → tôi'],
    '你': ['亻', 7, '亻 (người) + 尔 (bạn)', 'Người đối diện đang trò chuyện → bạn'],
    '好': ['女', 6, '女 (phụ nữ) + 子 (con)', 'Mẹ ôm con nhỏ → tốt đẹp, khỏe mạnh'],
    '们': ['亻', 5, '亻 (người) + 门 (cửa)', 'Nhiều người đứng cạnh nhau → số nhiều'],
    '是': ['日', 9, '日 (mặt trời) + 正 (ngay thẳng)', 'Dưới ánh mặt trời chân lý rõ ràng → là, đúng'],
    '的': ['白', 8, '白 (trắng sáng) + 勺 (gáo)', 'Điểm sáng rõ ràng → trợ từ sở hữu'],
    '不': ['一', 4, 'Mầm cây bị cản không vươn lên', 'Từ chối, phủ định → không'],
    '在': ['土', 6, '才 (tài/tồn tại) + 土 (đất)', 'Đứng vững trên mặt đất → ở, đang'],
    '有': ['月', 6, '𠂇 (bàn tay) + 月 (thịt)', 'Tay cầm miếng thịt → có, sở hữu'],
    '人': ['人', 2, 'Hai chân bước đi', 'Con người đứng thẳng'],
    '大': ['大', 3, 'Người dang rộng hai tay', 'To lớn'],
    '小': ['小', 3, 'Ba nét nhỏ tụ lại', 'Nhỏ bé'],
    '中': ['一', 4, 'Khung vuông bị vạch chia giữa', 'Ở giữa, Trung Hoa'],
    '国': ['口', 8, '囗 (biên giới) + 玉 (ngọc)', 'Vùng đất giữ ngọc quý → đất nước'],
    '学': ['子', 8, 'Mái trường + 子 (trẻ em)', 'Trẻ nhỏ ngồi dưới mái trường → học tập'],
    '生': ['生', 5, 'Mầm non nhú khỏi đất', 'Sinh ra, học sinh'],
    '老': ['老', 6, 'Người cao tuổi chống gậy', 'Già, thầy cô'],
    '师': ['巾', 6, 'Lính canh + 巾 (khăn)', 'Người chỉ huy, thầy giáo'],
    '朋': ['月', 8, '月 + 月 (song song)', 'Hai người kề vai → bạn bè'],
    '友': ['又', 4, '𠂇 + 又 (hai tay)', 'Hai bàn tay nắm lấy nhau → bạn hữu'],
    '高': ['高', 10, 'Lầu cao hai tầng', 'Cao lớn, cao hứng'],
    '兴': ['八', 6, 'Nhiều tay nâng cùng nhau', 'Hứng khởi, vui mừng'],
    '吃': ['口', 6, '口 (miệng) + 乞 (xin)', 'Đưa đồ vào miệng → ăn'],
    '喝': ['口', 12, '口 (miệng) + 曷 (khát)', 'Mở miệng giải cơn khát → uống'],
    '看': ['目', 9, '手 (tay) che trên 目 (mắt)', 'Đưa tay lên trán nhìn xa → xem, nhìn'],
    '书': ['一', 4, 'Cuốn sách và cây bút', 'Sách vở, viết'],
    '听': ['口', 7, '口 (miệng) + 斤 (rìu)', 'Lắng nghe lời nói'],
    '说': ['讠', 9, '讠 (lời) + 兑 (vui)', 'Dùng lời truyền đạt ý → nói'],
    '读': ['讠', 10, '讠 (lời) + 卖 (mãi)', 'Đọc to thành tiếng'],
    '写': ['冖', 5, '冖 (tờ giấy) + 与 (trao)', 'Đặt bút xuống giấy → viết'],
    '爱': ['心', 10, '爪 (vuốt) + 冖 + 心/友', 'Dùng tấm lòng ôm ấp → yêu thương'],
    '家': ['宀', 10, '宀 (mái nhà) + 豕 (lợn)', 'Dưới mái nhà nuôi gia súc → gia đình'],
    '爸': ['父', 8, '父 (cha) + 巴 (âm bā)', 'Người cha'],
    '妈': ['女', 6, '女 (phụ nữ) + 马 (âm mǎ)', 'Hình thanh: Nữ (nghĩa mẹ) + Mã (âm mā)'],
    '水': ['水', 4, 'Dòng suối uốn lượn', 'Nước'],
    '火': ['火', 4, 'Ngọn lửa bùng cháy', 'Lửa'],
    '山': ['山', 3, 'Ba ngọn núi', 'Núi'],
    '木': ['木', 4, 'Thân, cành và rễ cây', 'Cây, gỗ'],
    '日': ['日', 4, 'Vầng mặt trời', 'Ngày, mặt trời'],
    '月': ['月', 4, 'Trăng lưỡi liềm', 'Tháng, mặt trăng'],
    '明': ['日', 8, '日 (mặt trời) + 月 (mặt trăng)', 'Nhật nguyệt hợp chiếu → sáng rõ, ngày mai'],
    '休': ['亻', 6, '亻 (người) + 木 (cây)', 'Người tựa gốc cây nghỉ mệt → nghỉ ngơi'],
    '想': ['心', 13, '相 (âm xiāng) + 心 (tâm)', 'Suy nghĩ, nhớ nhung trong lòng'],
    '谢': ['讠', 12, '讠 (lời) + 射 (bắn/tạ)', 'Nói lời cảm ơn'],
    '请': ['讠', 10, '讠 (lời) + 青 (âm qīng)', 'Dùng lời lịch sự → mời, xin'],
    '问': ['门', 6, '门 (cửa) + 口 (miệng)', 'Gõ cửa mở miệng hỏi → hỏi thăm'],
    '话': ['讠', 8, '讠 (lời) + 舌 (lưỡi)', 'Lời nói từ miệng lưỡi → câu nói'],
    '语': ['讠', 9, '讠 (lời) + 吾 (âm wú)', 'Ngôn ngữ, tiếng nói'],
    '汉': ['氵', 5, '氵 (nước) + 又 (tay)', 'Sông Hán Thủy → người Hán, tiếng Hán'],
    '字': ['宀', 6, '宀 (mái nhà) + 子 (con)', 'Sinh sôi chữ nghĩa dưới mái nhà → chữ viết'],
    '钱': ['钅', 10, '钅 (kim loại) + 戋 (nhỏ)', 'Tiền xu kim loại → tiền bạc'],
    '买': ['一', 6, 'Móc hàng mang về', 'Mua sắm'],
    '卖': ['十', 8, '十 + 买 (đưa đồ ra)', 'Bán hàng'],
    '走': ['走', 7, 'Người bước chân nhanh', 'Đi bộ, rời đi'],
    '去': ['土', 5, 'Người rời khỏi chỗ đất', 'Đi đến nơi khác'],
    '来': ['木', 7, 'Bông lúa mang về', 'Đến, tới'],
    '回': ['口', 6, 'Vòng xoáy quay lại', 'Quay về, trả lời'],
    '到': ['刂', 8, '至 (tới nơi) + 刂 (dao)', 'Đi đến đích'],
    '坐': ['土', 7, '人 + 人 (2 người) trên 土 (đất)', 'Hai người ngồi trên gò đất → ngồi'],
    '住': ['亻', 7, '亻 (người) + 主 (chủ)', 'Người làm chủ nơi ở → cư trú, ở'],
    '做': ['亻', 11, '亻 (người) + 故 (làm)', 'Làm việc, chế tạo'],
    '作': ['亻', 7, '亻 (người) + 乍 (mới làm)', 'Làm việc, tác phẩm'],
    '工': ['工', 3, 'Thước thợ xây dựng', 'Công việc, thợ'],
    '时': ['日', 7, '日 (mặt trời) + 寸 (đo)', 'Đo bước đi mặt trời → thời gian'],
    '间': ['门', 7, '门 (cửa) + 日 (mặt trời)', 'Ánh nắng lọt khe cửa → khoảng giữa, gian'],
    '年': ['十', 6, 'Mùa lúa chín thu hoạch', 'Năm'],
    '天': ['大', 4, '一 (bầu trời) trên 大 (người)', 'Bầu trời, ngày'],
    '今': ['人', 4, 'Đóng khung hiện tại', 'Hôm nay, hiện nay'],
    '昨': ['日', 9, '日 (ngày) + 乍 (qua)', 'Ngày vừa qua → hôm qua'],
    '早': ['日', 6, '日 (mặt trời) + 十 (trên cây)', 'Mặt trời vừa ló → buổi sáng sớm'],
    '晚': ['日', 11, '日 (mặt trời) + 免 (khuất)', 'Mặt trời lặn dần → buổi tối, muộn'],
    '热': ['灬', 10, '执 + 灬 (lửa)', 'Lửa đun phía dưới → nóng nực'],
    '冷': ['冫', 7, '冫 (băng) + 令 (âm lìng)', 'Có băng giá → lạnh'],
    '雨': ['雨', 8, 'Hạt mưa rơi dưới mái mây', 'Cơn mưa'],
    '风': ['风', 4, 'Khung buồm đón gió', 'Cơn gió'],
    '电': ['日', 5, 'Tia chớp uốn cong', 'Điện lực, tia chớp'],
    '脑': ['月', 10, '月 (cơ thể) + 恼 (não)', 'Bộ phận cơ thể điều khiển suy nghĩ → não bộ'],
    '视': ['礻', 8, '礻 (thấy/lễ) + 见 (nhìn)', 'Nhìn xem, truyền hình'],
    '车': ['车', 4, 'Khung và bánh xe', 'Xe cộ'],
    '机': ['木', 6, '木 (gỗ) + 几 (cơ cấu)', 'Máy móc gỗ xưa → máy, cơ hội'],
    '路': ['足', 13, '⻊ (chân) + 各 (mỗi người)', 'Nơi bước chân mọi người đi qua → con đường'],
    '门': ['门', 3, 'Hai cánh cổng', 'Cánh cửa'],
    '房': ['户', 8, '户 (cửa) + 方 (vuông)', 'Căn phòng có cửa'],
    '店': ['广', 8, '广 (mái nhà) + 占 (chiếm)', 'Mái nhà bày hàng → cửa hàng'],
    '校': ['木', 10, '木 (gỗ) + 交 (giao lưu)', 'Trường học (xưa dựng bằng gỗ)'],
    '院': ['阝', 9, '阝 (gò đất) + 完 (trọn)', 'Khuôn viên, học viện, bệnh viện'],
    '医': ['匚', 7, '匚 (hộp) + 矢 (mũi tên)', 'Hộp thuốc chữa thương → bác sĩ, y tế'],
    '病': ['疒', 10, '疒 (bệnh) + 丙 (âm bǐng)', 'Nằm giường điều trị → ốm bệnh'],
    '药': ['艹', 9, '艹 (cỏ cây) + 约 (âm yuē)', 'Thảo mộc chữa bệnh → thuốc men'],
    '菜': ['艹', 11, '艹 (rau cỏ) + 采 (hái)', 'Hái lá cỏ dùng ăn → rau, món ăn'],
    '饭': ['饣', 7, '饣 (thức ăn) + 反 (âm fǎn)', 'Đồ ăn chính → cơm, bữa ăn'],
    '茶': ['艹', 9, '艹 (cỏ) + 人 + 木 (cây)', 'Lá cây hái uống → trà'],
    '鱼': ['鱼', 8, 'Đầu, thân và đuôi cá', 'Con cá'],
    '肉': ['肉', 6, 'Thớ thịt cắt lát', 'Thịt'],
    '鸡': ['鸟', 7, '又 (tay) + 鸟 (chim)', 'Loài gia cầm → con gà'],
    '蛋': ['虫', 11, 'Trứng ấp thành hình', 'Quả trứng'],
    '米': ['米', 6, 'Bốn hạt gạo xung quanh', 'Gạo, mét'],
    '面': ['面', 9, 'Khuôn mặt / bề mặt', 'Mặt, sợi mì'],
    '红': ['纟', 6, '纟 (sợi tơ) + 工 (âm gōng)', 'Tơ nhuộm đỏ → màu đỏ'],
    '白': ['白', 5, 'Tia sáng trắng', 'Màu trắng'],
    '黑': ['黑', 12, 'Khói bếp ám đen', 'Màu đen'],
    '绿': ['纟', 11, '纟 (sợi tơ) + 录 (âm lù)', 'Tơ nhuộm xanh lá → màu xanh lục'],
    '蓝': ['艹', 13, '艹 (cỏ chàm) + 监', 'Cây chàm tạo màu → xanh dương'],
    '黄': ['黄', 11, 'Sắc đất phù sa vàng', 'Màu vàng'],
    '多': ['夕', 6, '夕 + 夕 (nhiều lần)', 'Nhiều, dư'],
    '少': ['小', 4, '小 (nhỏ) + 丿 (bớt đi)', 'Ít ỏi, thiếu niên'],
    '快': ['忄', 7, '忄 (tâm) + 夬 (vui/nhanh)', 'Tâm trạng sảng khoái → nhanh chóng'],
    '慢': ['忄', 14, '忄 (tâm) + 曼 (kéo dài)', 'Nhịp điệu thong thả → chậm chạp'],
    '新': ['斤', 13, '木 (cây) + 斤 (rìu)', 'Dùng rìu đẽo gỗ mới → mới mẻ'],
    '旧': ['日', 5, '丨 + 日 (ngày cũ)', 'Cũ kỹ'],
    '远': ['辶', 7, '辶 (đi) + 元 (âm yuán)', 'Đi xa'],
    '近': ['辶', 7, '辶 (đi) + 斤 (âm jīn)', 'Đi gần'],
    '上': ['一', 3, 'Vạch chỉ phía trên đường', 'Bên trên, đi lên'],
    '下': ['一', 3, 'Vạch chỉ phía dưới đường', 'Bên dưới, đi xuống'],
    '左': ['工', 5, '𠂇 (tay) + 工 (cầm thước)', 'Bên trái'],
    '右': ['口', 5, '𠂇 (tay) + 口 (miệng)', 'Bên phải'],
    '前': ['刂', 9, 'Bước tiến về trước', 'Phía trước'],
    '后': ['口', 6, 'Cửa quay lại', 'Phía sau, sau này'],
    '里': ['里', 7, '田 (ruộng) + 土 (đất)', 'Bên trong, làng quê'],
    '东': ['一', 5, 'Mặt trời mọc sau rặng cây', 'Hướng Đông'],
    '西': ['西', 6, 'Chim về tổ lúc chiều tà', 'Hướng Tây'],
    '南': ['十', 9, 'Lều hướng nắng ấm', 'Hướng Nam'],
    '北': ['匕', 5, 'Hai người quay lưng vào nhau', 'Hướng Bắc'],
    '越': ['走', 12, '走 (vượt qua) + 戉', 'Vượt qua, Việt Nam'],
    '习': ['羽', 3, 'Một cánh chim tập bay', 'Tập luyện, học tập'],
    '课': ['讠', 10, '讠 (lời) + 果 (kết quả)', 'Bài giảng trên lớp → môn học, tiết học'],
    '题': ['页', 15, '是 (đề mục) + 页 (đầu)', 'Đầu đề, câu hỏi'],
    '考': ['老', 6, '老 (người già) + 丂', 'Kiểm tra, thi cử'],
    '试': ['讠', 8, '讠 (lời) + 式 (cách thức)', 'Thử nghiệm, bài thi'],
    '练': ['纟', 8, '纟 (tơ) + 东 (âm dōng)', 'Rèn giũa lặp lại → luyện tập'],
    '词': ['讠', 7, '讠 (lời) + 司 (âm sī)', 'Từ ngữ'],
    '句': ['口', 5, 'Bao quanh + 口 (miệng)', 'Một câu nói'],
    '音': ['音', 9, 'Lời (言) phát thành tiếng', 'Âm thanh'],
    '声': ['士', 7, 'Âm vang từ nhạc cụ', 'Giọng nói, thanh điệu'],
    '调': ['讠', 10, '讠 (lời) + 周 (âm zhōu)', 'Âm điệu, thanh điệu, điều chỉnh'],
    '帮': ['巾', 9, '邦 + 巾 (dải vải buộc)', 'Giúp đỡ'],
    '忙': ['忄', 6, '忄 (tâm) + 亡 (vội)', 'Trong lòng vội vã → bận rộn'],
    '穿': ['穴', 9, '穴 (hang/lỗ) + 牙', 'Xỏ xuyên qua → mặc áo, xỏ'],
    '洗': ['氵', 9, '氵 (nước) + 先 (trước)', 'Dùng nước gột sạch → rửa, giặt'],
    '游': ['氵', 12, '氵 (nước) + 旓', 'Bơi lội, du lịch'],
    '跑': ['足', 12, '⻊ (chân) + 包 (âm bāo)', 'Dùng chân chạy nhanh → chạy'],
    '跳': ['足', 13, '⻊ (chân) + 兆 (âm zhào)', 'Dùng chân bật lên → nhảy'],
    '唱': ['口', 11, '口 (miệng) + 昌 (vang xa)', 'Mở miệng ngân vang → hát'],
    '笑': ['竹', 10, '⺮ (trúc) + 夭 (nghiêng)', 'Vui cười rạng rỡ'],
    '哭': ['口', 10, '口 + 口 (hai mắt lệ) + 犬', 'Khóc nức nở'],
    '送': ['辶', 9, '辶 (đi) + 关', 'Tiễn đưa, tặng quà'],
    '拿': ['手', 10, '合 (hợp lại) + 手 (tay)', 'Bàn tay nắm giữ → cầm, lấy'],
    '给': ['纟', 9, '纟 (nối) + 合 (hợp)', 'Trao tay truyền sang → đưa cho'],
    '找': ['扌', 7, '扌 (tay) + 戈 (giáo)', 'Tìm kiếm'],
    '打': ['扌', 5, '扌 (tay) + 丁 (đóng đinh)', 'Đánh, gọi điện, chơi'],
    '买': ['一', 6, 'Lưới gom hàng', 'Mua'],
    '睡': ['目', 13, '目 (mắt) + 垂 (rũ xuống)', 'Mi mắt khép rũ xuống → ngủ'],
    '觉': ['见', 9, 'Nhận thức, tỉnh giấc', 'Cảm giác, giấc ngủ'],
    '高': ['高', 10, 'Tòa lầu cao', 'Cao'],
  };

  const RADICAL_BY_GLYPH = new Map();
  const RADICAL_LIST = RADICAL_CATALOG.map(([radical, variants, nameVi, pinyin, meaningVi, strokes, mnemonic]) => {
    const info = {
      radical,
      variants: variants || [],
      allForms: [radical, ...(variants || [])],
      nameVi,
      pinyin,
      meaningVi,
      strokes,
      mnemonic,
    };
    info.allForms.forEach((g) => {
      if (!RADICAL_BY_GLYPH.has(g)) RADICAL_BY_GLYPH.set(g, info);
    });
    return info;
  });

  function getRadicalInfo(glyph) {
    if (!glyph) return null;
    const hit = RADICAL_BY_GLYPH.get(String(glyph).trim());
    if (hit) return hit;
    return null;
  }

  function resolveRadicalFromTip(ch, tipText) {
    const tip = String(tipText || '');
    if (!tip) return null;

    // Prioritize radical mentioned near the specific character in radicalTip
    const charIdx = tip.indexOf(ch);
    const localWindow = charIdx >= 0 ? tip.slice(charIdx, charIdx + 70) : tip;

    for (const info of RADICAL_LIST) {
      for (const form of info.allForms) {
        if (form.length >= 1 && localWindow.includes(form)) return info;
      }
      if (new RegExp(`bộ\\s+${info.nameVi}\\b`, 'i').test(localWindow)) {
        return info;
      }
    }
    if (localWindow !== tip) {
      for (const info of RADICAL_LIST) {
        if (new RegExp(`bộ\\s+${info.nameVi}\\b`, 'i').test(tip)) return info;
      }
    }
    return null;
  }

  function inferRadicalByChar(ch) {
    if (RADICAL_BY_GLYPH.has(ch)) return RADICAL_BY_GLYPH.get(ch);
    return null;
  }

  function analyzeCharacter(ch, vocabEntry = null) {
    const target = String(ch || '').trim().charAt(0);
    if (!target || !HANZI_CHAR_RE.test(target)) return null;

    const raw = CHAR_RAW[target];
    if (raw) {
      const [radGlyph, strokes, components, mnemonic] = raw;
      const radInfo = getRadicalInfo(radGlyph) || {
        radical: radGlyph,
        variants: [],
        allForms: [radGlyph],
        nameVi: radGlyph,
        pinyin: '',
        meaningVi: 'Bộ thủ cấu tạo',
        strokes: 0,
        mnemonic: '',
      };
      return {
        char: target,
        radical: radInfo.radical,
        radicalVariants: radInfo.variants,
        radicalNameVi: radInfo.nameVi,
        radicalPinyin: radInfo.pinyin,
        radicalMeaningVi: radInfo.meaningVi,
        strokes,
        components,
        mnemonic,
      };
    }

    const fromTip = resolveRadicalFromTip(target, vocabEntry?.radicalTip);
    const radInfo = fromTip || inferRadicalByChar(target);
    if (radInfo) {
      return {
        char: target,
        radical: radInfo.radical,
        radicalVariants: radInfo.variants,
        radicalNameVi: radInfo.nameVi,
        radicalPinyin: radInfo.pinyin,
        radicalMeaningVi: radInfo.meaningVi,
        strokes: radInfo.strokes || null,
        components: `Bộ ${radInfo.nameVi} (${radInfo.radical})`,
        mnemonic: vocabEntry?.radicalTip || radInfo.mnemonic,
      };
    }

    return {
      char: target,
      radical: target,
      radicalVariants: [],
      radicalNameVi: 'Độc thể / Mở rộng',
      radicalPinyin: '',
      radicalMeaningVi: 'Chữ đơn hoặc ghép mở rộng',
      strokes: null,
      components: vocabEntry?.radicalTip ? vocabEntry.radicalTip : 'Chữ Hán tiêu chuẩn',
      mnemonic: vocabEntry?.radicalTip || 'Luyện viết từng nét trong khung Điền Tự Cách để nhớ cấu trúc cân đối.',
    };
  }

  function findSameRadicalWords(radicalGlyph, vocabList = [], excludeHanzi = '', limit = 8) {
    const radInfo = getRadicalInfo(radicalGlyph);
    const targetCanonical = radInfo ? radInfo.radical : String(radicalGlyph || '').trim();
    if (!targetCanonical) return [];

    const forms = radInfo ? radInfo.allForms : [targetCanonical];
    const results = [];
    const seen = new Set();

    for (const v of Array.isArray(vocabList) ? vocabList : []) {
      if (!v || !v.hanzi || v.hanzi === excludeHanzi || seen.has(v.hanzi)) continue;
      const chars = v.hanzi.match(/[\u4e00-\u9fff]/g) || [];
      let matched = false;

      for (const ch of chars) {
        const raw = CHAR_RAW[ch];
        if (raw) {
          const cRad = getRadicalInfo(raw[0])?.radical || raw[0];
          if (cRad === targetCanonical) {
            matched = true;
            break;
          }
        }
        if (forms.includes(ch)) {
          matched = true;
          break;
        }
      }

      if (!matched && v.radicalTip) {
        if (forms.some((f) => v.radicalTip.includes(f))) matched = true;
        else if (radInfo && new RegExp(`bộ\\s+${radInfo.nameVi}\\b`, 'i').test(v.radicalTip)) matched = true;
      }

      if (matched) {
        seen.add(v.hanzi);
        results.push({
          id: v.id || '',
          hanzi: v.hanzi,
          pinyin: v.pinyin || '',
          meaning: v.meaning || '',
          level: v.level || null,
        });
        if (results.length >= limit) break;
      }
    }

    return results;
  }

  function analyzeWordRadicals(hanzi, vocabEntry = null, vocabList = []) {
    const clean = String(hanzi || '').trim();
    const chars = clean.match(/[\u4e00-\u9fff]/g) || [];
    const charDetails = chars.map((ch) => analyzeCharacter(ch, vocabEntry)).filter(Boolean);
    const primaryRadical = charDetails[0]?.radical || '';
    const sameRadicalWords = primaryRadical
      ? findSameRadicalWords(primaryRadical, vocabList, clean, 8)
      : [];
    return {
      hanzi: clean,
      chars: charDetails,
      primaryRadical,
      sameRadicalWords,
    };
  }

  const SUPPLEMENTAL_WORDS = {
    '你好': { id: 'extra:你好', hanzi: '你好', pinyin: 'Nǐ hǎo', pos: 'Chào hỏi', meaning: 'Xin chào', level: 1 },
    '越南': { id: 'extra:越南', hanzi: '越南', pinyin: 'Yuènán', pos: 'Danh từ riêng', meaning: 'Việt Nam', level: 1 },
    '河内': { id: 'extra:河内', hanzi: '河内', pinyin: 'Hénèi', pos: 'Danh từ riêng', meaning: 'Hà Nội', level: 1 },
    '胡志明市': { id: 'extra:胡志明市', hanzi: '胡志明市', pinyin: 'Húzhìmíng shì', pos: 'Danh từ riêng', meaning: 'Thành phố Hồ Chí Minh', level: 2 },
    '越南语': { id: 'extra:越南语', hanzi: '越南语', pinyin: 'Yuènányǔ', pos: 'Danh từ', meaning: 'Tiếng Việt', level: 1 },
  };

  function createDictionaryIndex() {
    const idx = {
      byHanzi: new Map(),
      allVocab: [],
      seenIds: new Set(),
      maxLen: 4,
    };
    Object.values(SUPPLEMENTAL_WORDS).forEach((w) => idx.byHanzi.set(w.hanzi, w));
    return idx;
  }

  function addVocabToIndex(index, vocabList = [], level = null) {
    if (!index || !(index.byHanzi instanceof Map)) return index;
    for (const v of Array.isArray(vocabList) ? vocabList : []) {
      if (!v || !v.hanzi) continue;
      const key = String(v.hanzi).trim();
      if (!key) continue;
      const enriched = level && !v.level ? { ...v, level: Number(level) } : v;
      if (!index.byHanzi.has(key)) {
        index.byHanzi.set(key, enriched);
        if (key.length > index.maxLen) index.maxLen = Math.min(8, key.length);
      }
      const dedupeKey = enriched.id || `${enriched.level || 0}:${key}`;
      if (!index.seenIds.has(dedupeKey)) {
        index.seenIds.add(dedupeKey);
        index.allVocab.push(enriched);
      }
    }
    return index;
  }

  function segmentChineseText(text, index) {
    const raw = String(text || '');
    if (!raw) return [];
    const dict = index?.byHanzi instanceof Map ? index.byHanzi : null;
    const maxLen = Math.min(8, Math.max(1, Number(index?.maxLen) || 4));
    const tokens = [];

    const parts = raw.split(HANZI_RUN_RE);
    for (const part of parts) {
      if (!part) continue;
      if (!HANZI_CHAR_RE.test(part)) {
        tokens.push({ text: part, isHanzi: false, entry: null });
        continue;
      }

      let pos = 0;
      while (pos < part.length) {
        let matchedWord = null;
        let matchedEntry = null;
        if (dict) {
          const upper = Math.min(maxLen, part.length - pos);
          for (let len = upper; len >= 1; len -= 1) {
            const sub = part.slice(pos, pos + len);
            if (dict.has(sub)) {
              matchedWord = sub;
              matchedEntry = dict.get(sub);
              break;
            }
          }
        }
        if (matchedWord) {
          tokens.push({ text: matchedWord, isHanzi: true, entry: matchedEntry });
          pos += matchedWord.length;
        } else {
          const ch = part[pos];
          tokens.push({ text: ch, isHanzi: true, entry: dict ? dict.get(ch) || null : null });
          pos += 1;
        }
      }
    }

    return tokens;
  }

  function defaultEscape(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderTappableHtml(text, index, escapeFn = defaultEscape) {
    const tokens = segmentChineseText(text, index);
    return tokens
      .map((tok) => {
        if (!tok.isHanzi) return escapeFn(tok.text);
        const safeWord = escapeFn(tok.text);
        const knownCls = tok.entry ? ' is-known' : '';
        return `<span class="hanzi-lookup-token${knownCls}" data-lookup-hanzi="${safeWord}" lang="zh-Hans" role="button" tabindex="0">${safeWord}</span>`;
      })
      .join('');
  }

  function lookupWord(hanzi, index) {
    const clean = String(hanzi || '').trim();
    if (!clean) return null;
    const dict = index?.byHanzi instanceof Map ? index.byHanzi : null;
    const entry = dict ? dict.get(clean) || null : null;
    const allVocab = Array.isArray(index?.allVocab) ? index.allVocab : [];
    const analysis = analyzeWordRadicals(clean, entry, allVocab);
    return {
      hanzi: clean,
      foundInDict: Boolean(entry),
      entry,
      chars: analysis.chars,
      primaryRadical: analysis.primaryRadical,
      sameRadicalWords: analysis.sameRadicalWords,
    };
  }

  return {
    RADICAL_CATALOG: RADICAL_LIST,
    getRadicalInfo,
    analyzeCharacter,
    findSameRadicalWords,
    analyzeWordRadicals,
    createDictionaryIndex,
    addVocabToIndex,
    segmentChineseText,
    renderTappableHtml,
    lookupWord,
  };
});
