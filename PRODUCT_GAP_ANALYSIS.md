# PRODUCT GAP ANALYSIS — ĐÁNH GIÁ KHOẢNG CÁCH GIỮA SẢN PHẨM HIỆN TẠI VÀ TẦM NHÌN HSK HUB BAN ĐẦU

- **Đối tượng đánh giá:** Toàn bộ source code thực tế của **HSK Hub V3 Live (`v15`)** ([index.html](file:///d:/h%E1%BB%8Dc%20HSK/index.html), [style.css](file:///d:/h%E1%BB%8Dc%20HSK/style.css), [app.js](file:///d:/h%E1%BB%8Dc%20HSK/app.js), [modules/platform-ui.js](file:///d:/h%E1%BB%8Dc%20HSK/modules/platform-ui.js), [data/](file:///d:/h%E1%BB%8Dc%20HSK/data/hsk-data.js), [core/](file:///d:/h%E1%BB%8Dc%20HSK/core/srs-engine.js), [services/](file:///d:/h%E1%BB%8Dc%20HSK/services/ai-service.js), [worker/src/index.js](file:///d:/h%E1%BB%8Dc%20HSK/worker/src/index.js), [worker/migrations/](file:///d:/h%E1%BB%8Dc%20HSK/worker/migrations/004_v3_platform_tables.sql))
- **Hệ quy chiếu gốc:** [HSK_HUB_MASTER_PROMPT_ANTIGRAVITY.md](file:///d:/h%E1%BB%8Dc%20HSK/HSK_HUB_MASTER_PROMPT_ANTIGRAVITY.md), [HSK_HUB_PRODUCT_VISION.md](file:///d:/h%E1%BB%8Dc%20HSK/HSK_HUB_PRODUCT_VISION.md), [HSK_HUB_UI_UX_MOTION_SYSTEM.md](file:///d:/h%E1%BB%8Dc%20HSK/HSK_HUB_UI_UX_MOTION_SYSTEM.md), [HSK_HUB_DEVELOPMENT_ROADMAP.md](file:///d:/h%E1%BB%8Dc%20HSK/HSK_HUB_DEVELOPMENT_ROADMAP.md), [PHAN_TICH_THIET_KE_HSK_HUB_V2.md](file:///d:/h%E1%BB%8Dc%20HSK/PHAN_TICH_THIET_KE_HSK_HUB_V2.md) và [PHAN_TICH_THIET_KE_HSK_HUB_V3.md](file:///d:/h%E1%BB%8Dc%20HSK/PHAN_TICH_THIET_KE_HSK_HUB_V3.md)
- **Ngày đánh giá:** 02/12/2026
- **Trạng thái phiên kiểm toán:** **Chỉ đọc & phân tích** — chưa chỉnh sửa mã nguồn, chưa xóa/ghi đè V2 hoặc V3.

---

## TÓM TẮT ĐIỀU HÀNH (EXECUTIVE VERDICT)

Nếu đánh giá thẳng thắn trên tinh thần không tự an ủi bằng việc có nút bấm hay có giao diện, **HSK Hub V3 Live (`v15`) hiện mới là một MVP khung nền tảng kỹ thuật tốt (~35–40% tầm nhìn ban đầu), chưa phải là nền tảng tự học tiếng Trung toàn diện từ số 0 đến nâng cao.**

Điểm mạnh có thật là phần **xương sống kỹ thuật**: bảo mật Worker/D1 nghiêm túc (`GEMINI_API_KEY` ẩn hoàn toàn, PBKDF2-SHA256, HMAC token, CSP + SHA-384 SRI), cơ chế đồng bộ đa thiết bị (`mergeLearningStates` + tombstone), SRS đa khía cạnh, Quota AI 20 lượt/ngày và quy trình tự xóa tài khoản.

Tuy nhiên, khoảng cách lớn nhất nằm ở **4 đứt gãy cốt lõi**:
1. **Chiều sâu học liệu quá mỏng:** Kho từ vựng mới phủ **11,9%** (`651 / 5.456`), ngữ pháp **7,1%** (`30 / 424`), bài đọc **9 bài** cả 6 cấp, đề thi thử **48 câu** (không đủ 1 đề thi thật ở bất kỳ cấp nào), **0 file audio bản ngữ**, Nghe/Sắp xếp câu cắt chuỗi máy móc theo từng cặp 2 ký tự chứ không theo từ tiếng Trung.
2. **AI 4 vai trò mới là "4 nút đổi hướng dẫn trong cùng 1 khung chat nhà hàng":** Chưa phải 4 công cụ sư phạm thực thụ; cả Gia sư, Cố vấn và Đồng hành đều bị ép chạy chung vòng lặp JSON đóng vai (`roleAi`, `replyHanzi` 1–2 câu).
3. **UI/UX quá tải tầng điều hướng & Motion/Accessibility bị tuyên bố vượt sự thật:** Đầu trang chồng 4–5 lớp thanh điều khiển; `12/17` Motion Tokens khai báo trong `:root` chưa hề được dùng (`0` lần gọi); Focus Trap modal = `false`; thanh tiến độ vẫn animate theo `width` trên DOM thay vì `scaleX`.
4. **Hứa hẹn quá mức trong tài liệu V3:** Tài liệu [PHAN_TICH_THIET_KE_HSK_HUB_V3.md](file:///d:/h%E1%BB%8Dc%20HSK/PHAN_TICH_THIET_KE_HSK_HUB_V3.md) gắn nhãn `[ĐÃ TRIỂN KHAI – V3 LIVE]` cho nhiều hạng mục thực tế mới xong phần vỏ UI hoặc còn trống phía D1/nội dung.

---

## A. BẢNG ĐỐI CHIẾU YÊU CẦU BAN ĐẦU VÀ TÌNH TRẠNG HIỆN TẠI

Quy ước phân loại theo đúng Master Prompt: **`Fully Implemented`** · **`Partially Implemented`** · **`UI Only`** · **`Document Only`** · **`Broken`** · **`Missing`**.

### A.1. Đối chiếu theo 6 Trụ cột & Yêu cầu cốt lõi

| Hạng mục trong Tầm nhìn / Master Prompt | Trạng thái thực tế | Bằng chứng trực tiếp từ Source Code & Dữ liệu | Khoảng cách cốt lõi |
| :--- | :---: | :--- | :--- |
| **1. Lộ trình từ số 0 (Pinyin & Phát âm)** | **`Partially Implemented`** | [data/pinyin-data.js](file:///d:/h%E1%BB%8Dc%20HSK/data/pinyin-data.js) có 5 thanh điệu, 21 thanh mẫu, 36 vận mẫu, 4 quy tắc biến điệu, 12 bài nghe; nhưng `drillsWithRealAudio = 0`. | Thiếu audio chuẩn bản ngữ, bảng ghép ~400 âm tiết chuẩn, luyện cặp tối thiểu (`zh/ch/sh` vs `z/c/s`, `u/ü`, `n/ng`), khẩu hình/biểu đồ cao độ thanh điệu. |
| **2. Từ vựng & Chữ Hán chuẩn HSK 3.0** | **`Partially Implemented`** | [data/hsk-data.js](file:///d:/h%E1%BB%8Dc%20HSK/data/hsk-data.js) có **651 / 5.456** từ (`11,9%`) cho Cấp 1–6, `651/651` có `radicalTip` + 1 câu ví dụ + `source`, `0` trùng lặp. | Thiếu **88,1%** lượng từ HSK 1–6; Cấp 7–9 (Cao cấp `GF0025-2021`) = `0` *(được định vị thành giai đoạn mở rộng riêng **`Post-R6 / R7 (P3)`** với gói `data/packs/level-7-9.json`, không triển khai trong `R1–R6`)*; thiếu từ đồng/trái nghĩa, kết hợp từ (*collocations*), nhiều ví dụ theo ngữ cảnh, audio bản ngữ (`0/651`). |
| **3. Ngữ pháp & Cặp dễ nhầm** | **`Partially Implemented`** | Có **30 / 424** điểm ngữ pháp (`7,1%`) kèm `structureDiagram`, `commonMistake`, `drill`; 19 cặp dễ nhầm. | Quy mô quá mỏng (`HSK 4–6` chỉ 4 điểm/cấp), thiếu bài tập tự do/chuyển đổi câu, chưa liên kết chéo từ bài đọc & lỗi sai sang điểm ngữ pháp tương ứng. |
| **4. Luyện Nghe (Listening Lab)** | **`Partially Implemented`** | [modules/platform-ui.js](file:///d:/h%E1%BB%8Dc%20HSK/modules/platform-ui.js#L950-L1141) tái chế câu ví dụ từ vựng + 15 câu mock qua Web Speech / `/tts`. | **Không có kho hội thoại/độc thoại nghe riêng**; `buildListeningCloze` (L982) cắt cứng 2 chữ giữa câu với đáp án nhiễu giả `['的是','了在','好吗']`; `buildListeningReorder` (L1007) cắt mỗi 2 ký tự không phân từ; `#ls-waveform` không tự dừng khi phát xong (`Broken` UX nhỏ). |
| **5. Luyện Nói (Speaking)** | **`Partially Implemented`** | [app.js](file:///d:/h%E1%BB%8Dc%20HSK/app.js) có 8 `CHAT_SCENARIOS` cố định + Web Speech Recognition. | Chưa phân cấp HSK 1–6, không chấm thanh điệu/phát âm, STT trình duyệt dễ lỗi trên iOS Safari & Zalo WebView, không có hội thoại mẫu nghe-nhắc lại (*shadowing*). |
| **6. Luyện Đọc (Reading)** | **`Partially Implemented`** | Chỉ có **9 bài đọc** cho cả 6 cấp (`HSK 4–6`: mỗi cấp 1 bài); có click tra từ `.lookup-word` & đếm giờ đọc. | Kho bài đọc quá ít để phát triển năng lực đọc thật; tách từ `.lookup-word` dựa vào trùng chuỗi từ điển 651 từ nên từ ngoài danh sách không tra được đúng nghĩa ngữ cảnh. |
| **7. Luyện Viết nét & Viết câu** | **`Partially Implemented`** | `HanziWriter 3.5` (có Dark Mode + kiểm tra trí nhớ) hoạt động tốt; Writing Lab có 3 chế độ nhưng `sentence` chỉ có 15 câu lấy từ `mockQuestions`. | `reorder` cắt máy móc 2 chữ/mảnh từ ví dụ ngữ pháp; HSK 4–6 thiếu luyện viết đoạn văn, mô tả tranh, tóm tắt bài đọc chuẩn HSK 3.0. |
| **8. Learning Path & Placement Test** | **`Partially Implemented`** | [core/curriculum-engine.js](file:///d:/h%E1%BB%8Dc%20HSK/core/curriculum-engine.js) có 12 câu Placement đọc-viết; Unit tự sinh bằng cách gom `vocab` theo `topic`. | Placement **không test Nghe, không test Pinyin**; Unit mới chỉ là "gom từ theo chủ đề + quiz", chưa phải bài học hoàn chỉnh (*Lead-in -> Hội thoại -> Từ mới -> Ngữ pháp -> Luyện tập 4 kỹ năng*). |
| **9. Mock Test & Chuẩn bị thi HSK 3.0** | **`Partially Implemented`** | Tổng **48 câu** cả 6 cấp (`HSK 1–3`: 10 câu/cấp; `HSK 4–6`: 6 câu/cấp); giao diện có timer/`untimed` & chấm điểm. | **Chưa có dù chỉ 1 đề thi thử đầy đủ chuẩn HSK** ở bất kỳ cấp độ nào; thiếu giải thích chiến lược làm từng phần thi (*Question-type Guide*). |
| **10. Knowledge Library (`📚 Thư viện`)** | **`Partially Implemented`** | [data/knowledge-data.js](file:///d:/h%E1%BB%8Dc%20HSK/data/knowledge-data.js) có **29 mục** dài trung bình **245 ký tự** (`161–338` ký tự); có UI lọc/tìm/bookmark. | Quá ngắn (chỉ cỡ chú thích flashcard, chưa phải bài kiến thức/văn hóa thực sự); chỉ `4/29` có `sourceUrl`; bảng D1 `knowledge_articles` **không có API ghi & không có Admin UI** (D1 trống). |
| **11. AI 4 Vai trò (Tutor, Partner, Advisor, Companion)** | **`Partially Implemented` / Gần `UI Only` ở tách vai** | [services/ai-service.js](file:///d:/h%E1%BB%8Dc%20HSK/services/ai-service.js#L204-L271) định nghĩa 4 role, nhưng [app.js](file:///d:/h%E1%BB%8Dc%20HSK/app.js#L4357-L4382) luôn bọc vào kịch bản đối thoại `session.roleAi` và ép JSON hội thoại 1–2 câu. | `Tutor` không gắn ngữ cảnh tại bài đang học; `Advisor` trong chat vẫn đóng vai "Phục vụ nhà hàng"; `Companion` không điều chỉnh được lộ trình; hết quota chưa có *rule-based fallback* rõ ràng. |
| **12. Commitment & Discipline (Chống game hóa quá mức)** | **`Partially Implemented`** | Có Contract, Journal, Weakness Tracker, Recovery Plan (trong `srs-engine.js`). | **Vẫn giữ `#streak-badge` (`🔥 0 ngày`) nổi bật trên Header** toàn app (`24` chỗ xử lý streak trong `app.js`); bảng D1 `recovery_plans` đề xuất trong V3 thực tế **không tồn tại (`0` dòng trong Worker/migrations)**. |
| **13. UI/UX Design System & Motion (12 khu vực ở Phase-0 -> 14 Module ở E.4)** | **`Partially Implemented`** | `style.css` hợp nhất 1 `:root`, Dark Mode `v15` sạch lỗi tương phản, `0` layout transition. | **12/17 Motion Tokens chưa từng được dùng (`0` lần)**; thanh tiến độ vẫn render `style="width: ...%"`; thiếu animation ở Grammar/Reading/Quiz/AI typing; **Focus Trap modal = `false`**; Header & trang chủ **4–5 tầng điều hướng rối mắt**. |
| **14. Đa độ tuổi, Đa trình độ & Miễn phí bền vững** | **`Partially Implemented`** | Core học offline miễn phí, Guest Trial hoạt động, PWA ổn định trên Mobile `390x844`, Daily AI Quota D1 (`20/ngày`). | Thiếu chế độ cho trẻ em/học sinh nhỏ/người lớn tuổi, không có điều chỉnh cỡ chữ (`font-size`), **chưa làm lazy-load HSK 1–6** (`hsk-data.js` vẫn nặng **360.365 B** lúc mở app), chưa đo Lighthouse Mobile. |

---

### A.2. Các tuyên bố trong tài liệu V3 nhưng CHƯA ĐỦ BẰNG CHỨNG NGHIỆM THU (Yêu cầu #8)

Tài liệu [PHAN_TICH_THIET_KE_HSK_HUB_V3.md](file:///d:/h%E1%BB%8Dc%20HSK/PHAN_TICH_THIET_KE_HSK_HUB_V3.md) hiện gắn nhãn **`[ĐÃ TRIỂN KHAI – V3 LIVE]`** hoặc kết luận đạt chuẩn cho 7 điểm sau nhưng khi kiểm chứng source code cho thấy **chưa đạt**:

1. **Tuyên bố "Bao phủ HSK 1–6 · Chuẩn HSK 3.0 GF0025-2021":** Thực tế chỉ có 651/5.456 từ (`11,9%`) và 30/424 ngữ pháp (`7,1%`) — đặc biệt HSK 4–6 mỗi cấp chỉ ~52–54 từ và 4 điểm ngữ pháp, không thể xem là "đủ dùng học & luyện thi HSK 1–6".
2. **Tuyên bố hoàn thành "AI Learning Companion 4 vai trò + Cache D1 7 ngày":** Thực tế 3/4 vai trò bị kẹt trong prompt kịch bản nhập vai ở [app.js](file:///d:/h%E1%BB%8Dc%20HSK/app.js#L4357-L4382) và Cache D1 chỉ hoạt động khi `activeAiRole === 'tutor'` (`L4385`).
3. **Tuyên bố "Knowledge Library xuất bản động qua `GET /knowledge/published` & CMS 6 bước":** Bảng D1 `knowledge_articles` có **0 endpoint `POST/PATCH/DELETE`**, Admin Console không có giao diện thêm/sửa bài Thư viện — tính năng đồng bộ Thư viện từ D1 thực chất đang rỗng.
4. **Tuyên bố "Hệ thống Motion Tokens & Animation 12 khu vực" *(trong V3, nay chuẩn hóa thành 14 Module)*:** `12/17` biến Motion Token không có nơi sử dụng trong [style.css](file:///d:/h%E1%BB%8Dc%20HSK/style.css); thanh tiến độ Dashboard (`platform-ui.js:134`) vẫn dùng `width: ${plan.cardsPct}%` chứ chưa dùng `scaleX`; `#ls-waveform` thiếu sự kiện tắt `.is-playing` khi audio kết thúc; chưa từng test `prefers-reduced-motion` trong suite kiểm thử (`0/7` file test kiểm tra).
5. **Tuyên bố "Accessibility Focus Trap cho 7 modal":** Không có logic giữ phím `Tab` vòng trong modal (`Focus trap in JS = false`) trên cả `app.js` và `platform-ui.js` (mặc dù tài liệu Phase 0 & V3 trước đó từng yêu cầu).
6. **Tuyên bố "Phase 6 Tối ưu hiệu năng & Lazy-load":** `data/hsk-data.js` vẫn nguyên khối `360.365 B` (chưa tách `hsk-level-1..6.js` như Roadmap `P6-A`), và chưa có kết quả đo Lighthouse Mobile thực tế (`P6-B`).
7. **Tuyên bố "17 bảng D1" bao gồm Recovery Plan:** `learning_contracts` và `learning_journals` có bảng D1, còn bảng `recovery_plans` (từng nằm trong ERD Phase 0) không tồn tại trong migration; `Recovery Plan` hiện tính thuần client từ SRS & `lastActiveDate`.

---

## B. DANH SÁCH THIẾU SÓT, VẤN ĐỀ VÀ NGUYÊN NHÂN GỐC RỄ

### B.1. Kiểm toán quy mô & chất lượng học thuật (Yêu cầu #4)

| Phân hệ học liệu | Quy mô hiện tại (đo từ code) | Chuẩn tối thiểu cho Nền tảng toàn diện (HSK 3.0) | Tỷ lệ đáp ứng | Vấn đề chất lượng phát hiện |
| :--- | :--- | :--- | :---: | :--- |
| **Từ vựng HSK 1** | **256 từ** | 500 từ | `51,2%` | Mới đạt một nửa cấp thấp nhất; chưa có đồng/trái nghĩa, lượng từ đi kèm, audio bản ngữ. |
| **Từ vựng HSK 2** | **135 từ** (lũy kế 391) | +772 từ mới (lũy kế 1.272) | `17,5%` | Hụt hơn 600 từ cốt lõi Sơ cấp 2. |
| **Từ vựng HSK 3** | **101 từ** (lũy kế 492) | +973 từ mới (lũy kế 2.245) | `10,4%` | Chưa đủ vốn từ đọc hiểu & hội thoại trung sơ cấp. |
| **Từ vựng HSK 4–6** | **54 + 52 + 53 = 159 từ** | 1.000 + 1.071 + 1.140 = 3.211 từ mới | **`4,9%`** | Mang tính minh họa/demo; người học Trung cấp không thể dùng để ôn thi thật. |
| **Ngữ pháp HSK 1–6** | **30 điểm** (`6/6/6/4/4/4`) | 48 / 102 / 210 / 286 / 357 / 424 (lũy kế 424) | **`7,1%`** | Thiếu hàng trăm mẫu câu trọng tâm, bổ ngữ kết quả/xu hướng, câu chữ `把/被` nâng cao, liên từ câu phức. |
| **Pinyin & Thanh điệu** | 5 thanh, 21 thanh mẫu, 36 vận mẫu, 4 biến điệu, 12 drill | Bảng ~400 âm tiết tương tác + 30+ bài luyện cặp tối thiểu + **audio bản ngữ thật** | `~25%` | Không có audio thật (`drillsWithRealAudio = 0`), hoàn toàn phụ thuộc TTS tổng hợp vốn đọc không chuẩn âm tiết đơn lẻ như `zh/ch/sh/r`, `j/q/x`, `ü`. |
| **Bài nghe (`Listening Lab`)** | **0 bài nghe chuyên biệt** (tái chế `vocab` + `mockQuestions`) | Hội thoại/độc thoại phân cấp + câu hỏi theo chuẩn HSK Nghe + audio tốc độ chuẩn/chậm | **`< 5%`** | `buildListeningCloze` & `buildListeningReorder` cắt cứng theo số lượng ký tự (2 chữ/mảnh) nên hay cắt đôi từ ghép 2 âm tiết (ví dụ cắt giữa `医院`, `高兴`), tạo bài tập sai ngôn ngữ học. |
| **Bài đọc (`Reading`)** | **9 bài** (`2,4` đoạn/bài; `2,0` câu hỏi/bài) | Tối thiểu 10–15 bài/cấp (60–90 bài HSK 1–6) | **`~10%`** | HSK 4–6 mỗi cấp chỉ đúng 1 bài; chưa có đọc đối thoại, đọc bảng hiệu/tin nhắn/email thực tế. |
| **Hội thoại (`Speaking`)** | **8 kịch bản chung** | 30–48 tình huống phân cấp từ HSK 1 đến HSK 6 + mẫu câu & shadowing | **`~15%`** | Không phân tầng HSK, không có bài luyện nói theo chủ đề thi HSKK (Sơ/Trung/Cao). |
| **Thư viện Kiến thức** | **29 mục** (~245 ký tự/mục) | Kho bài viết sâu có mục lục, bảng tra cứu, trích dẫn tin cậy (`60–120+` bài) | **`~15%`** | Mỗi mục hiện ngắn như 1 đoạn chú thích (~40–55 chữ Việt), không đủ chiều sâu về văn hóa, lịch sử, thành ngữ hay chiến lược luyện thi HSK. |
| **Đề thi thử (`Mock Test`)** | **48 câu** cả 6 cấp | Tối thiểu 2–3 đề chuẩn đầy đủ mỗi cấp (`~40–100` câu/đề tùy cấp) | **`< 8%`** | HSK 4–6 chỉ có 6 câu/cấp — bấm thi thử xong trong 1 phút, không phản ánh áp lực & cấu trúc đề HSK thật. |

**Nguyên nhân gốc rễ:** Toàn bộ lộ trình Phase 1–6 vừa qua tập trung vào **xây tính năng giao diện và hạ tầng kỹ thuật**, chỉ sửa lỗi trùng lặp trên bộ seed 651 từ cũ mà chưa đầu tư pipeline xây dựng/biên tập học liệu chuẩn hóa theo cấp độ.

---

### B.2. Đánh giá sâu 4 trải nghiệm AI (Yêu cầu #5)

Hiện tại trong [app.js](file:///d:/h%E1%BB%8Dc%20HSK/app.js#L4346-L4410) và [services/ai-service.js](file:///d:/h%E1%BB%8Dc%20HSK/services/ai-service.js#L204-L271), **4 nút chọn vai trò AI mới chỉ thay đổi chuỗi văn bản `roleInfo` gắn đầu prompt**, chưa tạo ra 4 trải nghiệm sư phạm khác biệt:

1. **AI Tutor (Gia sư):**
   - **Hiện tại:** Sống chung trong tab *Nói & AI 1-1* (`#panel-chat`), bị chèn ngữ cảnh `Ngữ cảnh hội thoại "${session.roleAi}" — Chủ đề: "${session.topicTitle}"` (mặc định đang ở kịch bản *Phục vụ nhà hàng*) và bị ép trả JSON `replyHanzi` + `suggestions` hội thoại.
   - **Thiếu sót:** Không gọi được AI Tutor ngay tại Flashcard (hỏi sắc thái từ gần nghĩa), tại Ngữ pháp (đặt thêm ví dụ, giải thích câu học viên tự đặt), tại Bài đọc (giải thích cả câu phức) hoặc ngay trên câu làm sai ở Mock Test; chưa có nút *Lưu từ/ngữ pháp từ câu giải thích AI vào SRS*.
2. **AI Speaking Partner (Bạn luyện nói):**
   - **Hiện tại:** 8 kịch bản + ghi âm Web Speech API + gửi JSON chấm tự nhiên.
   - **Thiếu sót:** Không phân biệt độ khó HSK 1 (nói chậm 3–5 từ/câu) với HSK 5 (thảo luận quan điểm); không đánh giá được thanh điệu/phát âm (vì chỉ nhận text từ Web Speech API chứ không gửi audio hay phân tích âm vị); không tự động tắt/bật theo ngưỡng trình độ; chưa có tổng kết từ mới cần ôn sau buổi nói để đẩy thẳng sang SRS.
3. **AI Learning Advisor (Cố vấn học tập):**
   - **Hiện tại:** Có 1 nút gọi `buildStudyCoachPrompt` ở tab *Tiến độ* trả ra khối chữ kế hoạch 7 ngày (không lưu, không hành động được), còn trong Chat thì vẫn bị kẹt trong JSON hội thoại tiếng Trung.
   - **Thiếu sót:** Không đọc dữ liệu sâu (xu hướng điểm Mock Test, điểm Placement Test, ghi chú *Learning Journal*, cam kết *Learning Contract*, ngày dự kiến thi HSK); không tạo ra hành động nhấn-là-chạy (ví dụ nút *Áp dụng kế hoạch tuần này vào Lộ trình*).
4. **AI Learning Companion (Đồng hành học tập):**
   - **Hiện tại:** Mới chỉ có 1 dòng nhắc trong system prompt (`nếu là companion thì chia nhỏ bước 10–15 phút`).
   - **Thiếu sót:** Không có cơ chế chủ động nhận diện quá tải/gián đoạn để đề nghị chuyển nhịp nhẹ nhàng, không có phiên đối thoại định hướng bằng tiếng Việt thuần khi học viên chán nản/bí cách học mà vẫn ép trả `replyHanzi`.

---

### B.3. Đánh giá UI/UX & Animation theo từng Module (Yêu cầu #6)

#### Vấn đề UI/UX & Kiến trúc thông tin (IA)
- **Quá tải tầng điều hướng ở màn hình chính:** Một người mới mở app thấy lần lượt từ trên xuống:
  1. Sticky Header với **10 nút/badge** (`Ẩn Pinyin`, `Ẩn Nghĩa`, `🔥 0 ngày`, `🤖 AI`, `Kiểm tra đầu vào`, `🔔`, `Xuất JSON`, `Nhập JSON`, `🌙`, `Tài khoản`)
  2. Banner Học thử (`Guest Trial`)
  3. Khung `dashboard-banner` khổng lồ luôn chiếm màn hình đầu (6 nút HSK 1–6 + 4 thẻ KPI + 7 chip chủ đề) **nằm cố định phía trên mọi tab**
  4. Thanh 7 tab chính (`Tổng quan`, `Lộ trình`, `Từ vựng & SRS`, `Luyện kỹ năng`, `Thi thử`, `Tiến độ`, `Thư viện`)
  5. Thanh 7 tab kỹ năng con (`Cấp 0: Pinyin`, `Nghe`, `Nói & AI`, `Đọc hiểu`, `Viết câu`, `Viết nét`, `Ngữ pháp`).
  -> Trên màn hình Laptop `1280x800`, phần nội dung học thực sự bị đẩy xuống tận nửa dưới màn hình; người mới dễ bị choáng ngợp ngay lần đầu vào app.
- **Mâu thuẫn với triết lý "Progress over Streaks":** Dù Master Prompt nhấn mạnh *"Không lấy streak làm trung tâm"*, `#streak-badge` (`🔥 0 ngày`) vẫn nằm chễm chệ trên Header mọi màn hình.

#### Kiểm toán Animation thực tế trên 12 khu vực cũ của Phase-0 *(Chuẩn hóa thành 14 Module ở Mục E.4)*

| Khu vực | Thiết kế mục tiêu | Thực tế trong code (`style.css`, `app.js`, `platform-ui.js`) | Đánh giá |
| :--- | :--- | :--- | :---: |
| **Motion Tokens (`:root`)** | Dùng đồng bộ 17 token (`duration`, `easing`, `delay`, `dist`, `scale`) | `12/17` token có **0 lần sử dụng**; chỉ có `--motion-fast` (17), `--motion-hover` (7), `--motion-normal` (3), `--motion-progress` (2), `--ease-decelerate` (1). | **Chưa đạt** |
| **1. Dashboard** | Stagger reveal (`--delay-stagger`), progress bar chạy bằng `scaleX` | Progress bar Hero (`platform-ui.js:134`) vẫn animate `style="width: ...%"`, `0` stagger reveal. | **Chưa đạt** |
| **2. Navigation** | Tab chuyển mượt `240ms` (`--motion-tab`), indicator trượt | Chuyển panel đột ngột bằng `.hidden`, `--motion-tab` không được dùng (`0` lần). | **Partial** |
| **3. Vocabulary (Flashcards)** | Lật 3D `450ms`, rung sai `translateX`, phản hồi đúng | Lật 3D dùng `0.45s` cứng (không dùng `--motion-flip`), **không có animation khi bấm Quên / Mơ hồ / Đã thuộc**. | **Partial** |
| **4. Chinese Characters** | HanziWriter + vòng phản hồi hoàn thành `600ms` | HanziWriter hoạt động tốt; thiếu hiệu ứng hoàn thành `--motion-complete` (`0` lần). | **Partial** |
| **5. Grammar** | Mở/thu gọn ví dụ & hộp lỗi, phản hồi drill mượt | Hiện thẳng danh sách tĩnh, **0 animation** mở/đóng hay khi chọn đáp án drill. | **Missing** |
| **6. Listening** | Waveform sóng âm đồng bộ trạng thái đang phát | Có CSS `.audio-waveform.is-playing` (`hskWaveBar`), nhưng thiếu callback tắt `.is-playing` khi audio đọc xong nên **sóng nhảy mãi không tự dừng**. | **Broken UX** |
| **7. Speaking** | `micPulse`, skeleton AI, hiện khối feedback theo thứ tự | `micPulse` hoạt động; chưa có typing indicator 3 chấm cho AI. | **Partial** |
| **8. Reading / Writing** | Popover tra từ trượt lên `6px`, `definiteErrors` trượt mượt | `#news-lookup-popover` & kết quả chấm viết bật/tắt tức thì qua `.hidden`, không dùng `--dist-sm` hay `--motion-modal`. | **Missing** |
| **9. Quiz / Mock Test** | Chuyển câu hỏi, chọn đáp án, tổng kết điểm `600ms` | Chỉ có `timerPulse` khi sắp hết giờ; chuyển câu & trang kết quả không có motion. | **Partial** |
| **10. Analytics** | Biểu đồ cột dùng `transform: scaleY` không reflow | Biểu đồ cột vẫn render inline `height: ...%`, không animate `scaleY`. | **Chưa đạt** |
| **11. AI Companion** | Chỉ báo AI đang suy nghĩ + tin nhắn mới trồi lên `6px` | Tin nhắn mới không có `animation`, loading chỉ là dòng chữ tĩnh. | **Missing** |
| **12. System UI & Accessibility** | Modal `220ms`, Focus Trap cho 7 modal, test `prefers-reduced-motion` | `modalPop` & `toastSlideIn` hoạt động; **Focus Trap (`Tab`) = `false`** ở toàn bộ 7 modal; `prefers-reduced-motion` chưa có bài kiểm tra tự động/QA. | **Partial** |

---

### B.4. Đánh giá khả năng tiếp cận đa độ tuổi, đa trình độ & trải nghiệm miễn phí (Yêu cầu #7)

1. **Đa độ tuổi (Học sinh nhỏ tuổi · Sinh viên · Người đi làm · Người lớn tuổi):**
   - **Cỡ chữ & Đọc thoải mái:** Không có tùy chọn tăng/giảm cỡ chữ Hán hay cỡ chữ giao diện; người lớn tuổi hoặc học sinh dùng điện thoại màn hình nhỏ khó tự điều chỉnh.
   - **Chế độ thân thiện trẻ em / người mới hoàn toàn:** Thuật ngữ UI nhiều chỗ mang nặng kỹ thuật/học thuật (*SRS đa khía cạnh*, *Xuất/Nhập JSON*, *Cloze*, *Token cache*) gây bối rối cho học sinh phổ thông hoặc người lớn tuổi không rành công nghệ.
   - **Kiểm soát an toàn theo nhóm tuổi:** Không có chọn nhóm tuổi khi onboarding -> hệ thống và AI không phân biệt phong cách/ngữ cảnh cho học sinh dưới 16 tuổi vs người đi làm.
2. **Đa trình độ (Từ số 0 đến HSK 6+):**
   - **Người từ số 0:** Mở app bằng Guest Trial bị thả thẳng vào *Tổng quan* với `256 từ cần ôn (SRS)` và danh sách chữ Hán thay vì dẫn dắt ngay vào **Bài 1 Cấp 0 (Pinyin & 4 thanh điệu)**; auth gate vẫn đứng chắn trước khi dùng thử.
   - **Người trình độ Trung cấp – Cao cấp (HSK 4–6):** Chỉ có ~53 từ/cấp, 4 ngữ pháp/cấp, 1 bài đọc/cấp, 6 câu thi thử/cấp -> người học HSK 4–6 thực chất **không có gì để học lâu dài** trên ứng dụng.
3. **Trải nghiệm miễn phí & Hiệu năng thiết bị phổ thông:**
   - Lõi offline miễn phí là điểm cộng lớn, **nhưng** file `data/hsk-data.js` vẫn nặng **360.365 B** (360 KB JS phân tích ngay lần tải đầu tiên dù người học mới ở HSK 1) — chưa thực hiện tách lazy-load theo cấp độ (`P6-A`), sẽ ngày càng chậm nếu mở rộng lên 2.245–5.456 từ!

---

## C. ĐỀ XUẤT TINH CHỈNH PRODUCT VISION (GIỮ NGUYÊN ĐỊNH HƯỚNG CỐT LÕI)

Không thay đổi sứ mệnh, triết lý *Learn with Purpose* hay 6 nguyên tắc chống game hóa quá mức — mà **chuẩn hóa thành 4 bản Hiến chương ràng buộc chất lượng** bổ sung cho [HSK_HUB_PRODUCT_VISION.md](file:///d:/h%E1%BB%8Dc%20HSK/HSK_HUB_PRODUCT_VISION.md) để chấm dứt tình trạng "xong giao diện nhưng rỗng ruột":

### C.1. Hiến chương Chất lượng Học liệu Đi trước Số lượng (*Quality-First Content Standard*)
- **Nguyên tắc sắt:** Tuyệt đối **không chạy đua bơm số lượng** bằng sinh tự động hàng loạt thiếu kiểm chứng hay sao chép thô không ngữ cảnh. Mỗi lô học liệu (ví dụ lô 100–125 từ hoặc 10 bài đọc) chỉ được phát hành khi đạt **100% tiêu chuẩn chất lượng** dưới đây; trên UI luôn hiển thị minh bạch tỷ lệ phủ thực tế của từng cấp thay vì gắn nhãn chung "đầy đủ HSK 1–6".

| Loại học liệu | Tiêu chí chất lượng bắt buộc (phải đạt 100% mới cho phát hành) | Điều kiện loại bỏ (*Rejection Gate*) |
| :--- | :--- | :--- |
| **Pinyin Cấp 0** | Có audio bản ngữ chuẩn rõ âm đầu/vần/thanh điệu; kèm mẹo khẩu hình cho người Việt, bảng ghép âm tiết & bài tập cặp tối thiểu (`zh/ch/sh` vs `z/c/s`, `j/q/x`, `u/ü`, `n/ng`). | Dùng TTS máy đọc sai âm tiết đơn lẻ; không có luyện phân biệt cặp dễ nhầm. |
| **Từ vựng HSK 3.0** | Đúng cấp độ `GF0025-2021`, `0` trùng lặp chéo cấp; có chữ Hán, Pinyin, từ loại, nghĩa tiếng Việt chính xác, `radicalTip` gợi nhớ, **tối thiểu 2 ví dụ ngữ cảnh khác nhau** kèm `segments` phân từ chuẩn, ghi nhận kết hợp từ (*collocation*) / đồng-trái nghĩa (với động/tính từ) và trường `source`. | Từ chỉ có 1 dòng dịch máy; thiếu ví dụ thực tế; thiếu `segments`; sai thanh điệu/Pinyin. |
| **Ngữ pháp** | Giải thích rõ bản chất dùng trong giao tiếp, có `structureDiagram`, **lỗi sai người Việt hay mắc (`commonMistake`)**, 2–3 ví dụ đối chiếu sắc thái và tối thiểu **3 bài drill khác dạng** + liên kết tới từ vựng/bài đọc dùng mẫu đó. | Giải thích hàn lâm khó hiểu cho người mới; thiếu ví dụ đối chiếu đúng/sai; câu drill cắt chữ máy móc. |
| **Bài nghe** | Nội dung hội thoại/độc thoại tự nhiên viết riêng cho kỹ năng Nghe (không tái chế thô câu ví dụ từ điển), có danh sách `segments`, nhiễu ngữ nghĩa hợp lý, audio phát rõ và đồng bộ hoàn chỉnh trạng thái phát/tạm dừng/kết thúc. | Cắt chuỗi cứng mỗi 2 ký tự gây đứt đôi từ ghép; đáp án nhiễu ngẫu nhiên vô nghĩa. |
| **Bài đọc** | Có cốt truyện/ngữ cảnh thực tế theo cấp độ (hội thoại, tin nhắn, bảng hiệu, văn hóa, bài báo ngắn), 100% phân đoạn `segments` chuẩn để tra từng từ chính xác, câu hỏi đánh giá *hiểu ý chính + chi tiết* chứ không chỉ tìm chữ giống nhau. | Bài quá ngắn, dịch từng chữ cứng nhắc, hoặc tra không ra từ khóa trong bài. |
| **Hội thoại & Đề thi thử** | Tình huống nói phân cấp HSK 1–6 kèm câu mẫu & cụm từ then chốt; mỗi đề Mock Test bám sát tỷ lệ Nghe–Đọc–Viết, thang điểm và thời gian của cấp tương ứng kèm giải thích đáp án từng câu. | Trộn 6–10 câu rời rạc gọi là "thi thử HSK"; tình huống nói không phân cấp độ khó. |
| **Thư viện Kiến thức** | Bài viết chuyên sâu có cấu trúc (`800–2.000` ký tự): Khái niệm cốt lõi -> Bảng/ví dụ đối chiếu -> Lưu ý người Việt -> Từ vựng liên kết bấm lưu SRS -> `source` + `sourceUrl` hợp pháp. | Đoạn ghi chú ngắn 2–3 câu (~200 ký tự) thiếu nguồn kiểm chứng hoặc vi phạm bản quyền. |

#### Cơ chế vận hành Quality Gate (Kiểm duyệt · Phát hiện lỗi · Cập nhật có phiên bản)
Để bảo đảm **100% nội dung xuất bản đều đạt chuẩn**, mọi học liệu (tĩnh trong `data/packs/` và động trên Cloudflare D1) phải đi qua chu trình 4 lớp bắt buộc:
1. **Kiểm tra tự động trước xuất bản (*Pre-Publish Automated Quality Gate*):** Script `tests/content-quality.test.mjs` bắt buộc kiểm tra 100% bản ghi mới/cập nhật: đủ schema, đúng thanh điệu Pinyin, `0` trùng lặp chéo cấp, `segments` ghép lại bằng chính xác `hanzi` (không rách từ ghép), tối thiểu 2 ví dụ khác ngữ cảnh, có `source`/`sourceUrl`, và mọi asset audio tham chiếu trả về HTTP `200`/tồn tại cục bộ. Bất kỳ 1 bản ghi lỗi nào đều **chặn phát hành toàn lô**.
2. **Kiểm duyệt 6 bước & Phê duyệt phát hành (*Content Review & Approval*):** Gói học liệu tĩnh kiểm tra chéo theo bảng checklist C.1 trước khi gộp phát hành; học liệu động trên D1 (`cms_items`, `knowledge_articles`) bắt buộc qua 6 trạng thái (`draft -> validated -> in_review -> approved -> published -> archived`), lưu lịch sử sửa đổi tại `content_versions` và `admin_audit_logs`.
3. **Phát hiện lỗi sau phát hành & Kênh báo lỗi tại chỗ (`content_reports` D1/API):**
   - Trên mỗi thẻ Từ vựng, Ngữ pháp, Bài nghe/đọc, Đề thi thử và Thư viện gắn nút **"Báo lỗi nội dung"**.
   - **Lược đồ D1 (`worker/migrations/005_content_reports.sql`, nâng `schemaVersion: 6` -> 18 bảng):** Bảng `content_reports (id TEXT PK, user_id TEXT, item_type TEXT, item_id TEXT, level INTEGER, error_type TEXT, note TEXT, content_version TEXT, status TEXT DEFAULT 'open', resolution_note TEXT, resolved_by TEXT, created_at INTEGER, updated_at INTEGER)` kèm index `(status, created_at DESC)` và `(item_id, status)`.
   - **Enum chuẩn hóa:** `item_type IN ('pinyin','vocab','grammar','listening','reading','mock','knowledge')`; `error_type IN ('pinyin_tone','meaning','example','segments','audio','answer_key','source','other')`; `status IN ('open','triaged','fixed','dismissed')`.
   - **Endpoint & Bảo mật chống spam:** `POST /user/content-reports` (chỉ User đăng nhập; Guest lưu ghi chú cục bộ hoặc gợi ý đăng nhập nhẹ tránh spam ẩn danh), `GET /admin/content-reports?status=open` và `PATCH /admin/content-reports/:id` (Admin-only, tự ghi `admin_audit_logs`). Giới hạn tối đa `5` báo lỗi/User/ngày (vượt trả HTTP `429`), `note <= 300` ký tự, chặn gửi trùng báo lỗi đang `open` cho cùng `(user_id, item_id)` (trả HTTP `409`), `100%` `.prepare().bind()` và `escapeHtml()`.
4. **Cập nhật có phiên bản & Bảo toàn tiến độ (*Versioned Update & Safe Rollback*):** Mỗi gói `data/packs/level-0-pinyin.json`, `level-1.json`..`level-6.json` mang `contentVersion` và mã kiểm tra; khi có bản sửa lỗi/mở rộng, Client tự làm mới cache IndexedDB/SW mà **không làm mất tiến độ SRS của người học** (khóa bởi ID ổn định + `HSK_LEGACY_VOCAB_ID_MAP`), và Admin có thể hoàn tác phiên bản cũ từ `content_versions`.

### C.2. Thiết kế Trải nghiệm & Nhiệm vụ Riêng cho 4 Vai trò AI
Tuyệt đối **không dùng 1 khung chat nhập vai chung** cho mọi vai trò. Mỗi vai trò có không gian kích hoạt, dữ liệu đầu vào, cấu trúc đầu ra, quy tắc cache và phương án *fallback* khi hết quota riêng:

| Vai trò AI | Không gian UI & Điểm vào riêng | Nhiệm vụ cốt lõi (*LÀM gì*) | Ranh giới nghiêm cấm (*KHÔNG LÀM gì*) | Dữ liệu đầu vào & Đầu ra hành động | Cache D1 & Fallback khi hết quota |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1. AI Tutor** *(Gia sư tại chỗ)* | Nút **✨ Hỏi Gia sư** gắn trực tiếp trên: thẻ Flashcard, thẻ Ngữ pháp, Popover tra từ Bài đọc, câu sai Mock Test & Writing Lab. | Giải thích sắc thái từ gần nghĩa, phân tích cấu trúc câu đang xem, giải thích *tại sao sai* và tách riêng `definiteErrors` / `styleSuggestions` theo đúng cấp HSK & nhóm tuổi. | Không nhảy sang đóng vai phục vụ nhà hàng; không trả lời hội thoại lan man lạc khỏi mục đang học. | **Vào:** `itemId`, `hanzi/pattern`, `userAnswer`, `level`, `ageGroup`.<br>**Ra:** Card giải thích có cấu trúc + 2 ví dụ + nút **"+ Lưu từ mới vào SRS"**. | **Cache D1 `scope='global'` chỉ cho Allowlist ID chuẩn** (`ai_tutor_vocab:{vocabId}:h{level}:{ageGroup}`, `ai_tutor_grammar:{grammarId}:h{level}`, `ai_tutor_mock:{questionId}` — **0 trừ quota**, tuyệt đối **không cache text tự do/PII**). Bài viết có câu tự do của User hoặc không cache hoặc cô lập `u:{userIdHash}`. Hết quota -> dùng `commonMistake` / `confusables` / `radicalTip`. |
| **2. AI Speaking Partner** *(Bạn luyện nói)* | Phòng **Hội thoại & Phát âm** riêng (gồm kịch bản phân cấp HSK 1–6 + chủ đề mở). | Đóng vai tự nhiên theo cấp HSK người dùng (HSK 1 câu ngắn chậm, HSK 4–6 mở rộng ý), gợi ý phản hồi khi bí, nhận xét cách dùng từ & độ tự nhiên bằng **Text + Web Speech STT (trình duyệt hỗ trợ) + Shadowing nghe đối chiếu**. | Không tự ý giảng ngữ pháp dài dòng bằng tiếng Việt cắt ngang nhịp nói; **không hứa chấm thanh điệu tiếng Trung bằng AI** (vượt giới hạn Web Speech API trên iOS/WebView). | **Vào:** `scenarioId`, `level`, lịch sử `<= 6` lượt gần nhất.<br>**Ra:** Thoại tiếng Trung + Pinyin tùy chọn + thẻ góp ý ngắn + tổng kết cụm từ đáng lưu SRS cuối phiên. | **Không cache dùng chung** (chỉ nén ngữ cảnh riêng phiên học). Hết quota -> chuyển sang chế độ **Hội thoại mẫu & Shadowing** hoàn toàn miễn phí. |
| **3. AI Learning Advisor** *(Cố vấn chiến lược)* | Bảng điều phối trong tab **Tiến độ & Phân tích** (tách hoàn toàn khỏi khung chat). | Tổng hợp tiến độ thực tế để chỉ ra **1–2 điểm nghẽn lớn nhất**, sắp xếp lại thứ tự ưu tiên kỹ năng và đề xuất kế hoạch tuần vừa sức theo quỹ thời gian người học. | Không đóng vai nhân vật hội thoại; không phán xét, không đặt mục tiêu nhồi nhét vô lý khi người học bận. | **Vào:** SRS due/hard, `Weakness Tracker`, xu hướng Placement/Mock, `Learning Contract`, `Learning Journal`, ngày thi mục tiêu.<br>**Ra:** Chẩn đoán + lộ trình 7 ngày kèm nút **"Áp dụng vào Cam kết tuần / Mở Unit yếu nhất"**. | Cache **cô lập theo từng tài khoản (`u:{userIdHash}:advisor:...`)** trong 24h (**tự xóa khi xóa tài khoản**), tuyệt đối không dùng chung giữa các tài khoản. Hết quota -> tính cục bộ bằng `computeWeaknessSummary()` & `computeRecoveryPlan()`. |
| **4. AI Learning Companion** *(Đồng hành bền vững)* | Trigger tự động khi người học nghỉ `>= 3` ngày, tồn `>= 25` thẻ SRS, hoặc bấm nút **"Hôm nay mình hơi quá tải"** trên Dashboard. | Đối thoại bằng tiếng Việt rõ ràng, chia nhỏ mục tiêu lớn thành gói nhẹ **5 / 10 / 15 phút**, giúp người học chọn 1 việc dễ bắt đầu lại ngay mà không thấy áp lực. | **Không giả vờ là con người**, không tạo lệ thuộc cảm xúc, không dùng giọng trách móc mất chuỗi streak, giữ ranh giới sư phạm an toàn mọi lứa tuổi. | **Vào:** `gapDays`, `dueCount`, `ageGroup`, `learningContract`.<br>**Ra:** Gợi ý 2–3 lựa chọn phiên học nhẹ + nút **"Bắt đầu gói 10 phút ngay"**. | Khung điều phối & gói chia nhỏ chạy **100% bằng logic cục bộ trước**; AI chỉ bổ sung lời hướng dẫn tùy biến khi còn quota (không cache chung PII). |

### C.3. Hiến chương Nội dung Cốt lõi Miễn phí & Không tạo rào cản không cần thiết
- **Tầng 1 — 100% Miễn phí · Không ép đăng nhập · Chạy Offline:**
  - Người dùng mở web là có thể chọn mục tiêu/trình độ và học ngay **toàn bộ kiến thức lõi**: Cấp 0 Pinyin kèm audio chuẩn, toàn bộ Từ vựng HSK + Bộ từ cá nhân + SRS, Tập viết nét `HanziWriter`, Ngữ pháp + Cặp dễ nhầm + Drill, Bài nghe, Bài đọc tra từ tại chỗ, Viết câu cơ bản, Placement Test, Mock Test, Thư viện Kiến thức, Cam kết tuần, Nhật ký học và Kế hoạch phục hồi.
  - Tiến độ học thử lưu bền vững trong trình duyệt (`localStorage` / `IndexedDB`) và hỗ trợ Xuất/Nhập tệp JSON sao lưu thủ công hoàn toàn miễn phí.
- **Tầng 2 — Tài khoản Miễn phí Tùy chọn (Chỉ để Đồng bộ & AI):**
  - Chỉ mời đăng ký/đăng nhập (không ép trước khi học thử) khi người học muốn **đồng bộ tiến độ qua lại nhiều thiết bị trên D1** hoặc **dùng hạn mức AI miễn phí theo ngày (`20 lượt/ngày`)**. Khi đăng ký mới, dữ liệu học thử được gộp toàn vẹn, không mất bài đã học.
- **Các rào cản bị nghiêm cấm:**
  - Không dựng tường đăng nhập khóa trước trang chủ.
  - Không khóa học viên khỏi SRS, bài đọc, bài nghe hay đề thi thử khi hết 20 lượt AI/ngày (mọi tính năng học chuyển mượt sang *rule-based fallback* + học liệu sẵn có).
  - Không dùng mật độ nút kỹ thuật rườm rà (*Export JSON*, *token quota*, *Cloze*, *SRS intervals*) che lấp nút *"Học bài đầu tiên"* đối với người mới, học sinh nhỏ hoặc người lớn tuổi.

### C.4. Chuẩn 4 Hồ sơ Người học (*Age & Goal Profiles*)
Hệ thống tự thích ứng ngôn ngữ hướng dẫn, mật độ giao diện, cỡ chữ mặc định, bộ lọc nội dung và giọng điệu AI theo 4 nhóm:
- **Mới từ số 0 (*Zero-Beginner*):** Mở thẳng **Bài 0 Pinyin & Thanh điệu**, bật mặc định Pinyin hỗ trợ, ẩn các thiết lập kỹ thuật phức tạp.
- **Học sinh / Tuổi teen:** Giao diện gọn, cỡ chữ thoải mái, bộ lọc an toàn tuyệt đối cho mọi câu ví dụ & AI, ngữ cảnh học đường và đời sống lành mạnh.
- **Sinh viên / Luyện thi HSK:** Hiển thị đầy đủ ma trận tiến độ HSK 3.0, bộ đề Mock Test hoàn chỉnh, Sổ lỗi sai phân loại và Cố vấn luyện thi.
- **Người đi làm / Yêu văn hóa:** Ưu tiên phiên học nhanh 10–15 phút, kịch bản giao tiếp công sở/du lịch và lối vào nhanh Thư viện Văn hóa – Thành ngữ – Đọc hiểu thực tế.

### C.5. Chuẩn Kiểm thử Offline Thực tế cho Từng Chức năng Cốt lõi & Khôi phục Tiến độ
Vì HSK Hub hướng tới người học phổ thông và đường truyền không ổn định, **"Offline-first" chỉ được công nhận khi kiểm thử thực tế ở chế độ mất Internet (`Network: Offline` trong DevTools / tắt mạng)** trên tất cả **11 chức năng học cốt lõi** và vượt qua **3 kịch bản lưu – khôi phục (`O1–O3`)**:

| STT | Chức năng học cốt lõi | Yêu cầu hoạt động khi mất Internet hoàn toàn (`Offline`) | Tiêu chí đạt bắt buộc |
| :---: | :--- | :--- | :--- |
| 1 | **Cấp 0: Pinyin & Thanh điệu** | Mở được bảng thanh mẫu/vận mẫu/4 thanh điệu; phát audio bản ngữ tĩnh từ `hsk-audio-v1` (sau khi nghe hoặc tải gói Cấp 0 theo lô `20` file/đợt); làm hết bài drill cặp tối thiểu. | Phát audio `0` lỗi mạng; lưu điểm drill cục bộ; SW cài đặt không treo dù tắt mạng giữa chừng. |
| 2 | **Từ vựng, Flashcards SRS & Bộ từ `custom`** | Mở thẻ từ vựng, lật mặt sau, thêm từ vào bộ `custom`, đánh giá `Quên / Mơ hồ / Đã thuộc` tính lại lịch SRS. | Lịch ôn mới & từ `custom` ghi ngay vào local/IndexedDB. |
| 3 | **Tập viết nét (`HanziWriter`)** | Viết thử và kiểm tra trí nhớ với JSON nét chữ đã lưu trong `hsk-hanzi-strokes-v1` (giới hạn `maxEntries: 600` LRU); nếu chữ chưa có stroke cache thì rơi mượt về khung mẫu tĩnh + tự vẽ không crash. | `0` lỗi JS, vẫn luyện viết và lưu lịch sử chữ đã viết; nút xóa cache giải phóng dung lượng mà giữ nguyên lịch sử viết. |
| 4 | **Ngữ pháp, Cặp dễ nhầm & Drill** | Đọc công thức, lỗi hay gặp, chọn đáp án bài drill và đánh dấu đã nắm ngữ pháp. | Trạng thái `masteredGrammar` lưu bền vững cục bộ. |
| 5 | **Phòng luyện Nghe (`Listening Lab`)** | Làm đủ 4 chế độ (`mcq`, `cloze`, `reorder`, `dictation`) bằng audio đã cache hoặc Web Speech offline; tự ghi câu sai vào Sổ lỗi sai. | Đúng/sai & Sổ lỗi sai lưu đầy đủ khi mất mạng. |
| 6 | **Đọc hiểu & Tra từ tại chỗ** | Mở bài đọc cấp đã tải, bấm `.lookup-word` mở popover tra nghĩa, chạy bộ đếm giờ đọc và lưu từ mới vào SRS `custom`. | Tra từ + timer + lưu SRS hoạt động 100% không gọi API. |
| 7 | **Phòng luyện Viết (`Writing Lab`)** | Làm bài `reorder`, `fill_blank`, và `sentence` với chấm điểm & gợi ý cục bộ (*rule-based fallback* theo từ khóa & lỗi mẫu). | Không treo nút chấm; trả phản hồi cục bộ rõ ràng. |
| 8 | **Placement Test** | Làm bài đánh giá đầu vào và nhận kết quả xếp trình độ ngay trên client. | Xếp trình độ & gợi ý Unit lưu thành công khi offline. |
| 9 | **Mock Test (`timed` / `untimed`)** | Thi thử từ gói đề cấp đã tải, nộp bài, chấm điểm, xem giải thích và ghi nhận câu sai vào Sổ lỗi sai. | Điểm thi & lịch sử bài thi giữ nguyên sau khi tải lại trang. |
| 10 | **Thư viện Kiến thức (`📚 Thư viện`)** | Lọc/tìm kiếm bài viết tĩnh + bài đã đồng bộ cache trước đó, bookmark, đánh dấu đã đọc, lưu từ vựng sang SRS. | Bookmark/Đã đọc không bị mất khi reload offline. |
| 11 | **Cam kết, Nhật ký & Kế hoạch phục hồi** | Cập nhật mục tiêu tuần (`Contract`), viết ghi chú `Journal`, tạo/hoàn thành lô `Recovery Plan` 10 phút. | Mọi thay đổi xếp vào hàng đợi đồng bộ `pendingSyncQueue`. |

**3 Kịch bản Lưu & Khôi phục Tiến độ bắt buộc (`O1–O3`):**
- **`O1` (Ghi nhận bền vững khi mất mạng):** Thực hiện tối thiểu 1 thao tác học ở các phân hệ trên khi trình duyệt đang ở chế độ `Offline`; hệ thống lưu tức thì vào `localStorage`/`IndexedDB`, đánh dấu cờ chờ đồng bộ (`pendingSyncQueue`) và hiển thị nhãn *"Đang học Offline — tiến độ đã lưu an toàn trên máy"*.
- **`O2` (Đóng/Mở lại trình duyệt khi vẫn Offline):** Thực hiện `F5` (reload) hoặc đóng hoàn toàn tab rồi mở lại trang vẫn ở chế độ `Offline`; `100%` tiến độ SRS, bộ từ `custom`, điểm Mock, Nhật ký, Cam kết và Bookmark vẫn hiển thị đầy đủ (`0` mất dữ liệu, `0` màn hình trắng lỗi mạng).
- **`O3` (Khôi phục & Đồng bộ khi có mạng trở lại):** Bật lại kết nối mạng -> hệ thống tự phát hiện sự kiện `online` (hoặc đồng bộ ở lần thao tác kế tiếp), hợp nhất an toàn hai chiều lên Cloudflare D1 qua `mergeLearningStates()`, **không ghi đè mất tiến độ đã học ở thiết bị khác**, không nhân đôi bản ghi Nhật ký/Lỗi sai và tôn trọng tombstone lỗi sai đã xóa.

### C.6. Ranh giới Phạm vi Chính thức (`R1–R6`) & Phạm vi Mở rộng Cao cấp HSK 7–9 (`Post-R6 / R7`)
- **Phạm vi chính thức của lộ trình `R1–R6`:** Bao phủ trọn vẹn từ **Cấp 0 Pinyin đến HSK 6** (nhóm Sơ cấp HSK 1–3 và Trung cấp HSK 4–6 theo chuẩn `GF0025-2021`).
- **Định vị HSK 7–9 (Cao cấp theo `GF0025-2021`):** Được xác định là **phạm vi mở rộng riêng ở giai đoạn `Post-R6 / R7 (P3)`** với tên gói dữ liệu thống nhất duy nhất là **`data/packs/level-7-9.json`**.
- **Ranh giới kiến trúc vs triển khai:** Trong suốt `R1–R6`, hệ thống chỉ **thiết kế kiến trúc mở rộng** (khóa cấp độ trong `HSK30_STANDARDS`, `data/hsk-meta.json` và bộ nạp `core/data-loader.js` cho phép gắn thêm khóa cấp 7–9 về sau) và **không biên soạn hay triển khai dữ liệu HSK 7–9 trong `R1–R6`**.
- **Xác nhận tác động:** Việc định vị phạm vi này **không làm phát sinh thay đổi kiến trúc bắt buộc** trong đợt hiệu chỉnh hiện tại; toàn bộ dự toán nguồn lực biên soạn, kiểm duyệt, audio và lưu trữ cho HSK 7–9 sẽ được lập riêng khi bước vào `Post-R6 / R7 (P3)`.

---

## D. ROADMAP PHÁT TRIỂN MỚI (R1 -> R6) — ƯU TIÊN CHẤT LƯỢNG THỰC TẾ

Khác với Roadmap V3 cũ, **mỗi pha mới đều có Tiêu chí Nghiệm thu định lượng (Definition of Done)** buộc phải kiểm chứng bằng dữ liệu thật và test thực tế trước khi đánh dấu hoàn thành. Phạm vi chính thức `R1–R6` là **Cấp 0 Pinyin đến HSK 6**; **HSK 7–9 Cao cấp** thuộc nhánh mở rộng riêng `Post-R6 / R7 (P3)`.

```mermaid
flowchart LR
    R1["R1: Tai cau truc UX, Onboarding, Da do tuoi & Lazy-load"] --> R2a["R2a: Cap 0 Pinyin, Quality Gate, content_reports, HSK 1 (500 tu)"]
    R2a --> R2b["R2b: HSK 2 (+772 tu / >=54 ngu phap)"]
    R2b --> R2c["R2c: HSK 3 (+973 tu / >=50 ngu phap)"]
    R2a --> R3["R3: Nghe-Doc-Viet-Noi segments & De thi that (HSK 1 -> 3)"]
    R2a --> R4["R4: Knowledge Library Chieu sau & D1 CMS"]
    R3 --> R5["R5: Tach 4 Khong gian AI + Cache PII + Rule Fallback"]
    R4 --> R5
    R5 --> R6["R6: Motion System 14 Module, A11y Focus Trap & Mo rong HSK 4-6"]
    R6 -.->|"P3 Mo rong rieng"| R7["Post-R6 / R7 (P3): HSK 7-9 Cao cap (data/packs/level-7-9.json)"]
```

### R1 — Tái cấu trúc Kiến trúc Thông tin, Onboarding, Đa độ tuổi & Tách gói Dữ liệu *(P0 — Nền móng trước khi bơm nội dung)*
- **R1.1 — Giải nén Header & Giao diện Học tập (`Focus Workspace`):**
  - Rút Header xuống tối đa 4–5 điểm chạm chính (Thương hiệu + Đổi cấp + Trạng thái Đồng bộ/Quota + Nút cài đặt Trợ năng/Theme), gom *Xuất/Nhập JSON*, *Kiểm tra đầu vào phụ*, *Quản trị* vào ngăn kéo gọn hoặc Menu Tài khoản.
  - Gỡ bỏ `#streak-badge` khỏi vị trí thống trị Header (chuyển chỉ số ngày hoạt động thành thống kê phụ nhẹ nhàng trong *Tiến độ*), thực thi đúng triết lý *Progress over Streaks*.
  - Đưa khối chọn cấp/thống kê khổng lồ ra khỏi đầu mọi tab để nội dung học hiển thị ngay trong vùng nhìn chính.
- **R1.2 — Onboarding 3 bước không rào cản & Hồ sơ Đa độ tuổi:**
  - Người mới vào thấy giới thiệu giá trị HSK Hub -> chọn Nhóm tuổi/Mục tiêu + Trình độ (`Từ số 0` / `Kiểm tra đầu vào` / `Đã biết cơ bản`) -> vào thẳng bài học đầu tiên không qua form đăng nhập chặn đường.
  - Thêm bảng Cài đặt Trợ năng: **4 mức Cỡ chữ** (Tiêu chuẩn / Lớn / Rất lớn / Tăng cỡ chữ Hán), bật/tắt **Chế độ Đơn giản** (ẩn thuật ngữ kỹ thuật SRS/JSON cho trẻ em & người lớn tuổi).
- **R1.3 — Tách Data Lazy-Load (`data/hsk-meta.json` + `data/packs/level-0-pinyin.json` & `level-1.json`..`level-6.json` + IndexedDB Cache):**
  - Tách `data/hsk-data.js` (`351,9 KB` raw; baseline JS lõi `433,7 KB` raw / `103,5 KB` gzip / `85,7 KB` brotli) thành metadata nhẹ + gói dữ liệu theo cấp độ để mở rộng lên hàng nghìn từ mà lần tải đầu vẫn gọn nhẹ; giữ `user_progress.state_json` gọn (`< 150 KB` ở mốc `2.500` từ đã ôn) bằng cách tách `learning_journals`, `user_mistakes`, `study_sessions` ra bảng D1 riêng.

**Bảng Nghiệm thu Thực tế R1:**

| Hạng mục kiểm chứng | Ngưỡng đạt / Hành vi bắt buộc | Phương pháp & Bằng chứng kiểm chứng | Điều kiện CHẶN |
| :--- | :--- | :--- | :--- |
| **Luồng mở đầu không rào cản** | Vào thẳng bài học đầu tiên sau `<= 2` bước chọn; không ép đăng nhập; tiến độ lưu thử tự gộp khi đăng ký. | Browser E2E Desktop (`1280x800`) & Mobile (`390x844`) từ trạng thái sạch cache. | Vẫn hiện màn hình khóa Auth Gate chặn trước khi xem bài học. |
| **Gọn nhẹ Header & Triết lý** | Header `<= 5` nút chính; `#streak-badge` không còn trên Header; nội dung học nằm trong màn hình đầu tiên (`above the fold`). | Đo DOM + kiểm tra ảnh chụp thực tế Desktop & Mobile (`0px` tràn ngang). | Header vẫn rối `8–10` nút hoặc streak vẫn nằm nổi bật trên Header. |
| **Đa độ tuổi & Cỡ chữ** | Đổi được tối thiểu 3–4 mức cỡ chữ & Chế độ Đơn giản; áp dụng tức thì và lưu qua reload. | Browser QA test đổi cỡ chữ & kiểm tra không vỡ layout ở mức chữ lớn. | Vỡ giao diện khi tăng cỡ chữ trên Mobile `390x844`. |
| **Hiệu năng Lazy-load (Raw / Gzip / Brotli) & Offline vỏ R1** | **Transfer Size JS khởi tạo:** **Gzip `<= 140 KB`** hoặc **Brotli `<= 120 KB`** (đã gồm JS lõi + loader + `hsk-meta.json` + 1 gói cấp mở); **Raw JS lõi:** `<= 500 KB` Zero-build chưa minify (hoặc `<= 290 KB` nếu bật minify); **`0 KB`** tải trước 5 cấp chưa mở; `state_json < 150 KB` ở `2.500` SRS + `100` nhật ký; reload offline giữ cấu hình (`O1–O2`). | DevTools Network log (đo Transfer Size & Uncompressed Size) + test payload `2.500` từ + Offline reload + Lighthouse Mobile (`Performance >= 85`, `Accessibility >= 90`). | Vượt ngưỡng Gzip/Brotli hoặc Raw JS, tải trọn bộ 6 cấp lúc mở trang, hoặc trang trắng khi reload offline. |
| **Animation 4 trục (Onboarding & Header)** | Khung chuyển bước Onboarding, chỉ báo Tab & nút bấm dùng token chuẩn (`transform/opacity`), `0` CLS, Focus Ring rõ, tắt mượt khi `reduced-motion`. | Browser QA + giả lập `prefers-reduced-motion: reduce` trên Desktop/Mobile. | Chỉ báo tab giật layout hoặc thiếu trạng thái `:focus-visible`. |

---

### R2 — Làm đầy Học liệu Cốt lõi theo Chuẩn Chất lượng *(Chia 3 đợt độc lập `R2a / R2b / R2c`)*
- *Chia nhỏ thành 3 đợt nghiệm thu độc lập để **HSK 0 -> HSK 1 hoàn chỉnh 100%** mở khóa sớm cho `R3` và `R4`, không bị nghẽn bởi khối lượng `2.245` từ HSK 1–3; hiển thị minh bạch `%` độ phủ thực tế cho từng cấp trên UI.*

#### Đợt `R2a` *(P0 — Cấp 0 Pinyin + Quality Gate + `content_reports` + HSK 1 trọn vẹn 100% — Mở khóa `R3` & `R4`)*
- **Cấp 0 Pinyin & Chiến lược Cache thiết bị:** Tích hợp Audio bản ngữ mã nguồn mở (CC0/CC-BY, nén `.opus`/`.mp3` `24–32 kbps`, tổng `~4–6 MB`), bảng ghép ~400 âm tiết & `>= 40` bài cặp tối thiểu. **Không đưa ~400 audio vào `sw.js` `CORE_ASSETS`** (SW install chỉ `< 20` request); dùng `hsk-audio-v1` + `hsk-hanzi-strokes-v1` (`maxEntries: 600` LRU) + nút tải Offline theo lô `20` file/đợt có kiểm tra `navigator.storage.estimate()` + nút *"Xóa bộ nhớ đệm Offline"* không mất SRS.
- **Quality Gate 100% & `content_reports`:** Hoàn thiện `tests/content-quality.test.mjs`, cập nhật `contentVersion`, migration `005_content_reports.sql` (`schemaVersion: 6`), 3 API (`POST /user/content-reports`, `GET /admin/content-reports`, `PATCH /admin/content-reports/:id`), chống spam `<= 5/ngày` (`429`) và trùng `open` (`409`).
- **HSK 1 trọn vẹn (`500` từ + `48` ngữ pháp + Unit 4 bước):** Đạt 100% chuẩn C.1 (`>= 2` ví dụ, `segments`, `radicalTip`, `source`, `0` trùng lặp).

**Bảng Nghiệm thu Thực tế R2a:**

| Hạng mục kiểm chứng | Ngưỡng đạt / Hành vi bắt buộc | Phương pháp & Bằng chứng kiểm chứng | Điều kiện CHẶN |
| :--- | :--- | :--- | :--- |
| **Quality Gate HSK 1 & `content_reports`** | `500` từ + `48` ngữ pháp HSK 1 qua `100%` `content-quality.test.mjs`; migration `005_content_reports.sql` chạy thật; gửi báo lỗi HTTP `201`, lần thứ 6 HTTP `429`, trùng HTTP `409`, Admin xử lý ghi `admin_audit_logs`. | Chạy validator 100% gói `level-0-pinyin.json` & `level-1.json` + Live D1 API test `content_reports` & `contentVersion`. | Còn 1 từ HSK 1 thiếu ví dụ/`segments`/nguồn hoặc thiếu chống spam `429`/`409`. |
| **Audio Pinyin thật & Cache an toàn thiết bị** | `100%` thanh mẫu/vận mẫu/thanh điệu & `>= 40` cặp tối thiểu dùng audio thật; `sw.js` install `< 20` file; tải gói Cấp 0 theo lô `20` file kiểm tra `navigator.storage.estimate()`; xóa cache giữ nguyên `100%` SRS. | DevTools SW install log + tắt Web Speech phát audio Cấp 0 + test Offline tải/xóa `hsk-audio-v1` & `hsk-hanzi-strokes-v1`. | Nhét 400 audio vào `CORE_ASSETS` hoặc xóa cache làm mất tiến độ SRS/Nhật ký. |
| **Offline `O1–O3` & Animation 4 trục (R2a)** | Offline hoàn chỉnh Pinyin, Flashcard SRS, `custom`, Ngữ pháp, Unit HSK 1 -> reload Offline giữ nguyên -> online đồng bộ D1; Flashcard 3D, Pinyin nhịp thanh điệu, `HanziWriter` Light/Dark đạt 4 trục (`reduced-motion`). | Browser E2E `Network: Offline` + Keyboard `Space/1/2/3` + `prefers-reduced-motion: reduce`. | Mất thẻ khi reload offline hoặc lật thẻ nhòe/lỗi `reduced-motion`. |

#### Đợt `R2b` *(P1 — HSK 2 hoàn chỉnh 100%, chạy song song sau R2a)*
- Bổ sung `+772` từ mới HSK 2 (lũy kế `1.272` từ) + `>= 54` ngữ pháp HSK 2 + Unit 4 bước đạt 100% chuẩn C.1 vào gói `data/packs/level-2.json`.
- **Nghiệm thu thực tế R2b:** `tests/content-quality.test.mjs` đạt `100%` cho `level-2.json` (`0` trùng lặp với `level-1`, `>= 2` ví dụ, `segments`, `source`), nâng `contentVersion` không mất SRS, kiểm thử Offline `O1–O3` gói HSK 2 & cập nhật nhãn UI `HSK 2: 100%`.

#### Đợt `R2c` *(P1 — HSK 3 hoàn chỉnh 100%, hoàn tất dứt điểm Sơ cấp)*
- Bổ sung `+973` từ mới HSK 3 (lũy kế `2.245` từ) + `>= 50` ngữ pháp HSK 3 (`>= 152` ngữ pháp HSK 1–3) + Unit 4 bước đạt 100% chuẩn C.1 vào gói `data/packs/level-3.json`.
- **Nghiệm thu thực tế R2c:** `tests/content-quality.test.mjs` đạt `100%` cho toàn bộ Sơ cấp `level-1.json`..`level-3.json` (`2.245` từ, `0` trùng lặp), kiểm thử Offline `O1–O3` gói HSK 3 & hiển thị đúng `%` độ phủ từng cấp HSK 1–6 trên UI.

---

### R3 — Xây lại Phòng luyện Nghe, Đọc, Viết, Nói & Đề thi thử thật *(P1)*
- **R3.1 — Tiền xử lý tách từ tiếng Trung (`segments`) & Sửa lỗi Listening Lab:**
  - Xóa bỏ thuật toán cắt chuỗi 2 ký tự/lần ở `buildListeningCloze` & `buildListeningReorder`; dùng mảng `segments` chuẩn ngôn ngữ học và phương án nhiễu cùng từ loại/thanh điệu hợp lý.
  - Sửa `#ls-waveform` đồng bộ callback `onStart` / `onEnd` / `onError` từ `audio-service.js`.
- **R3.2 — Kho bài Nghe, Đọc, Viết chuyên biệt (cuốn chiếu theo `R2a -> R2b -> R2c`, HSK 1 mở ngay sau `R2a`):**
  - Tối thiểu **15 bài nghe hội thoại/cấp** (tổng `>= 45` bài), **15 bài đọc thực tế/cấp** (tổng `>= 45` bài gắn `segments` tra từ), và bài tập viết câu/đoạn gắn ngữ pháp cấp đó.
- **R3.3 — Placement Test 2 phần & Đề thi thử đầy đủ cấu trúc:**
  - Placement Test kiểm tra cả **Nghe & Pinyin** (cho người mới) + Từ vựng/Ngữ pháp phân tầng, định vị chính xác **Cấp 0 -> HSK 6**.
  - Cung cấp ít nhất **2 bộ đề Mock Test hoàn chỉnh/cấp cho HSK 1, 2, 3** (tổng `>= 6` đề chuẩn cấu trúc Nghe–Đọc–Viết, kèm giải thích từng câu; HSK 1 hoàn thiện trước ngay sau `R2a`).

**Bảng Nghiệm thu Thực tế R3:**

| Hạng mục kiểm chứng | Ngưỡng đạt / Hành vi bắt buộc | Phương pháp & Bằng chứng kiểm chứng | Điều kiện CHẶN |
| :--- | :--- | :--- | :--- |
| **Quality Gate Kho Nghe – Đọc – Đề thi** | `>= 45` bài nghe riêng, `>= 45` bài đọc thực tế, `>= 6` đề Mock Test chuẩn HSK 1–3, Placement 2 phần (Nghe/Pinyin + Đọc); `100%` vượt validator `segments`, `0` cắt đôi từ ghép. | Script `content-quality` kiểm tra 100% bài nghe/đọc/đề + E2E chọn sai Pinyin xếp về Cấp 0. | Còn hàm cắt chuỗi 2 ký tự cố định hoặc dùng 6–10 câu lẻ làm Mock Test. |
| **Offline Nghe, Đọc, Viết, Placement & Mock Test** | Khi mất Internet (`Offline`): chạy đủ 4 chế độ Nghe, tra `.lookup-word` bài Đọc, chấm Writing Lab fallback, hoàn thành Placement & Mock Test -> reload vẫn giữ điểm & Sổ lỗi sai -> online tự đồng bộ D1 (`O1–O3`). | Browser E2E bật `Network: Offline` qua từng phân hệ kỹ năng + reload tab. | Treo màn hình chờ API khi chấm Writing hoặc mất Sổ lỗi sai khi reload offline. |
| **Animation 4 trục (Listening, Reading, Writing, Mock Test)** | `#ls-waveform` tự tắt `< 200ms` sau `onEnd`; Popover `.lookup-word` trượt `--dist-sm`; `definiteErrors`/`styleSuggestions` tách lớp êm; Mock Test chuyển câu & `timerPulse` mượt; tắt gọn khi `reduced-motion`. | Browser QA quan sát DOM `is-playing`, test bàn phím chọn đáp án & `emulateMedia({ reducedMotion: 'reduce' })`. | Waveform nhảy vĩnh viễn sau khi đọc xong hoặc Popover che mất nút trên Mobile. |

---

### R4 — Knowledge Library Chiều sâu & Đồng bộ CMS D1 đầy đủ *(P1/P2)*
- **R4.1 — Nâng cấp chiều sâu kho Tri thức:** Mở rộng tối thiểu **60 bài chuyên khảo có cấu trúc** (`800–2.000` ký tự/bài, đủ 4 mảng: Ngôn ngữ/Thành ngữ, Chiến lược HSK, Văn hóa–Lịch sử–Ẩm thực, Tài nguyên tin cậy), `100%` gắn `source` + `sourceUrl` kiểm chứng được và từ vựng bấm lưu SRS.
- **R4.2 — Hoàn thiện vòng đời D1 `knowledge_articles`:** Thêm API `POST / PATCH / DELETE /admin/knowledge` trong [worker/src/index.js](file:///d:/h%E1%BB%8Dc%20HSK/worker/src/index.js) + tab quản trị trong Admin Console áp dụng quy trình CMS 6 bước.

**Bảng Nghiệm thu Thực tế R4:**

| Hạng mục kiểm chứng | Ngưỡng đạt / Hành vi bắt buộc | Phương pháp & Bằng chứng kiểm chứng | Điều kiện CHẶN |
| :--- | :--- | :--- | :--- |
| **Quality Gate & Vòng đời CMS 6 bước D1** | `>= 60` bài chuyên sâu (`>= 800` ký tự/bài, đủ 4 mảng, `100%` có `source` + `sourceUrl` & `relatedVocab`); `knowledge_articles` có đủ CRUD API + duyệt 6 bước + báo lỗi + rollback `content_versions`. | Automated schema test + E2E Admin tạo/duyệt/xuất bản/sửa bài D1 hiển thị tức thì ở `#panel-library`. | Bài vẫn ngắn ~245 ký tự, thiếu nguồn, hoặc `knowledge_articles` vẫn không có API ghi. |
| **Offline Thư viện Kiến thức** | Khi mất Internet (`Offline`): lọc/tìm kiếm bài viết tĩnh & bài đã cache, bookmark, đánh dấu đã đọc, lưu từ về SRS `custom` -> reload offline vẫn giữ nguyên -> online đồng bộ D1 (`O1–O3`). | Browser E2E bật `Network: Offline` trong `#panel-library` + reload tab. | Mất bookmark/trạng thái đã đọc khi mất mạng hoặc sập trang khi `GET /knowledge/published` lỗi. |
| **Animation 4 trục (Thư viện & Admin CMS)** | Thẻ bài viết hiện êm, nút bookmark nảy `--scale-pop`, ngăn chi tiết bài & modal CMS đóng/mở `--motion-modal`, bàn phím điều hướng & đóng `Esc` chuẩn, tắt mượt khi `reduced-motion`. | Browser QA + Keyboard-only test trên danh sách thẻ & khung đọc chi tiết. | Thẻ nhảy layout khi bookmark hoặc không thao tác được lọc/bookmark bằng phím `Tab/Enter`. |

---

### R5 — Tách 4 Trải nghiệm AI Thực thụ & Cơ chế Miễn phí Không lệ thuộc AI *(P1)*
- **R5.1 — Tách 4 không gian & luồng AI độc lập** theo đúng bảng Hợp đồng C.2 (*Tutor tại chỗ*, *Speaking Partner Text + STT + Shadowing phân cấp HSK*, *Advisor hành động được trong Tiến độ*, *Companion tiếng Việt tự nhiên gắn Recovery*).
- **R5.2 — Bảo mật Cache D1, Chống Prompt Injection & Rule-based Fallback:**
  - Áp dụng Allowlist nghiêm ngặt cho `ai_response_cache`: `scope = 'global'` chỉ dành cho ID học liệu chuẩn (cấm tuyệt đối text tự do/PII); dữ liệu cá nhân (*Advisor*, *Companion*, *Writing*) không cache chung hoặc cô lập `u:{userIdHash}` và bị xóa sạch khi User chạy `POST /auth/delete-account`.
  - Giới hạn độ dài input (`<= 500` ký tự Tutor/Chat, `<= 1.200` ký tự Writing), tách biệt `systemInstruction` với payload người dùng, giới hạn tốc độ `<= 5 req/phút/user` (HTTP `429`) song song với `20 req/ngày`.
  - Bổ sung bảng D1 `recovery_plans` (`worker/migrations/006_recovery_plans.sql`) nếu lưu kế hoạch phục hồi dài ngày; mọi chức năng khi hết quota hoặc Offline chuyển mượt về fallback cục bộ.

**Bảng Nghiệm thu Thực tế R5:**

| Hạng mục kiểm chứng | Ngưỡng đạt / Hành vi bắt buộc | Phương pháp & Bằng chứng kiểm chứng | Điều kiện CHẶN |
| :--- | :--- | :--- | :--- |
| **4 Luồng AI Độc lập & Giới hạn STT** | 4 vai trò dùng 4 prompt/schema & điểm vào UI khác nhau; *Tutor* không dính "Phục vụ nhà hàng"; *Speaking Partner* dùng Text + STT + Shadowing (không hứa chấm thanh điệu AI); *Advisor* áp dụng vào Contract; *Companion* mở gói 10 phút. | Unit test prompt/schema 4 role + E2E test từng luồng & xác nhận thay đổi state khi bấm nút hành động. | Bất kỳ vai trò nào ngoài Speaking Partner vẫn bị bọc trong `CHAT_SCENARIOS` hoặc AI chỉ trả text tĩnh. |
| **Bảo mật Cache (0 Rò rỉ PII), Rate-limit & `state_json`** | Truy vấn text tự do/PII không bao giờ ghi `scope = 'global'`; Tài khoản B không nhận được cache từ Tài khoản A; vượt `5 req/phút` trả HTTP `429`; tự xóa tài khoản xóa sạch cache riêng; `state_json < 150 KB` khi mô phỏng `2.500` SRS + `100` nhật ký. | Live Worker / Unit test cách ly cache A vs B, test burst `429`, test `/auth/delete-account`, test mô phỏng payload `2.500` từ. | Cache chung lưu text cá nhân của User hoặc vượt trần `220 KB` ở `2.500` từ. |
| **Cache D1, Offline & Hết Quota Fallback** | Lặp lại *AI Tutor* theo ID chuẩn trả `X-AI-Cache: HIT` (**0 trừ quota**); khi mất Internet (`Offline`) hoặc quota = `0`: cả 4 điểm vào AI & *Contract/Journal* vẫn hoạt động & lưu tiến độ (`O1–O3`). | Live Worker header check + Browser E2E tắt mạng / quota = `0` qua cả 4 điểm vào AI. | Chức năng học bị khóa chết khi offline hoặc hết 20 lượt AI/ngày. |
| **Animation 4 trục (4 Không gian AI, Speaking, Tiến độ/Nhật ký)** | Biểu đồ Tiến độ dùng `scaleY()` (`0` reflow); Speaking `micPulse`; AI hiện typing indicator 3 chấm & tin nhắn trồi `--dist-sm`; Contrast/Aria-live thông báo phản hồi AI rõ; tuân thủ `reduced-motion`. | Browser QA + kiểm tra `aria-live` & Performance Trace trên biểu đồ Tiến độ. | Biểu đồ Analytics vẫn animate bằng `height` hoặc thiếu phản hồi trạng thái chờ AI. |

---

### R6 — Motion System Riêng Từng Module (`14 Module`), Accessibility Hoàn chỉnh & Mở rộng HSK 4–6 *(P2/P3)*
- **R6.1 — Hoàn thiện Animation riêng 14 Module (Mục E.4):** Kết nối thực tế **17/17 Motion Tokens**, bỏ hoàn toàn `width`/`height` animation ở thanh tiến độ & biểu đồ sang `scaleX`/`scaleY`, bổ sung hiệu ứng đặc thù cho Grammar, Reading Popover, Writing Feedback, Mock Test transition, AI typing indicator và Speaking/Listening.
- **R6.2 — Accessibility & Kiểm thử tự động toàn diện:** Viết `trapFocus()` cho tất cả modal (`Tab`/`Shift+Tab`/`Esc` + trả focus), chạy test tự động `prefers-reduced-motion: reduce`, Keyboard-only E2E và Lighthouse Mobile.
- **R6.3 — Mở rộng HSK 3.0 Cấp 4–6 (3.211 từ mới, 300+ ngữ pháp, đề thi HSK 4–6)** theo các gói lazy-load `data/packs/level-4.json` ... `data/packs/level-6.json` đạt cùng chuẩn chất lượng C.1 (giữ sẵn cổng mở rộng kiến trúc cho `data/packs/level-7-9.json` ở giai đoạn **`Post-R6 / R7 (P3)`**; không triển khai dữ liệu HSK 7–9 trong `R6`).

**Bảng Nghiệm thu Thực tế R6:**

| Hạng mục kiểm chứng | Ngưỡng đạt / Hành vi bắt buộc | Phương pháp & Bằng chứng kiểm chứng | Điều kiện CHẶN |
| :--- | :--- | :--- | :--- |
| **Quality Gate HSK 4–6 & Báo lỗi/Rollback** | `3.211` từ mới HSK 4–6, `>= 300` ngữ pháp, đề thi thử HSK 4–6; `100%` vượt `tests/content-quality.test.mjs`; quy trình báo lỗi & hoàn tác `content_versions` chạy ổn. | Chạy validator toàn bộ 6 cấp + test tạo/xử lý 1 báo lỗi nội dung & rollback phiên bản CMS. | Bất kỳ gói HSK 4–6 nào thiếu ví dụ/`segments`/nguồn hoặc trùng lặp chéo cấp. |
| **Offline Toàn diện 11 Chức năng & O1–O3** | Toàn bộ **11/11** chức năng trong ma trận **C.5** hoạt động khi mất Internet (`Offline`), tải lại giữ `100%` tiến độ (`O2`), có mạng tự hợp nhất D1 (`O3`). | Checklist E2E Offline trên Desktop & Mobile qua đủ 11 chức năng + mô phỏng mất mạng -> reload -> bật mạng. | Còn dù chỉ 1 trong 11 chức năng cốt lõi treo, báo lỗi trắng hoặc mất dữ liệu khi mất mạng. |
| **Animation 4 Trục 14 Module & Lighthouse** | `17/17` Motion Tokens được dùng; `0` transition layout; `14/14` module đạt đủ **4 trục** tại Bảng **E.4**; `100%` modal có Focus Trap (`Tab/Esc`); Lighthouse `Performance >= 85`, `Accessibility >= 95`. | CSS audit + Performance trace (`0` Layout Shifts) + Keyboard-only E2E + `prefers-reduced-motion: reduce` test + Lighthouse Mobile. | Chỉ kiểm tra Dashboard, thiếu Focus Trap ở bất kỳ modal nào, hoặc chưa test `reduced-motion`. |

---

## E. ĐỀ XUẤT KIẾN TRÚC VÀ GIẢI PHÁP TRIỂN KHAI PHÙ HỢP NĂNG LỰC HỆ THỐNG

Giữ nguyên lựa chọn công nghệ **Zero-build PWA + Cloudflare Worker + Cloudflare D1** (không đổi sang React/Next.js gây phức tạp hóa cài đặt & chi phí server), nhưng tái cấu trúc **3 lớp kỹ thuật then chốt** để gánh được quy mô học liệu lớn gấp 8–10 lần hiện tại:

### E.1. Kiến trúc Phân mảnh Dữ liệu Tải lười (Chunked Data + IndexedDB Cache + `state_json` Gọn)
- Tách `data/hsk-data.js` (`351,9 KB` raw; baseline JS lõi `433,7 KB` raw / `103,5 KB` gzip / `85,7 KB` brotli) thành:
  - `data/hsk-meta.json` (`~15 KB`): Ma trận `HSK30_STANDARDS`, bảng tra ánh xạ ID cũ (`HSK_LEGACY_VOCAB_ID_MAP`), danh mục chủ đề và danh sách Unit nhẹ.
  - `data/packs/level-0-pinyin.json` & `data/packs/level-1.json` ... `data/packs/level-6.json` cho phạm vi chính thức `R1–R6` (chứa từ vựng đã gắn `segments`, ngữ pháp, hội thoại nghe, bài đọc và đề thi thử của từng cấp).
  - **Cổng mở rộng Cao cấp (`Post-R6 / R7`):** Kiến trúc loader & `HSK30_STANDARDS` hỗ trợ sẵn quy ước gói **`data/packs/level-7-9.json`** để mở rộng nhóm trình độ Cao cấp HSK 7–9 (`GF0025-2021`) sau khi hoàn tất `R6` — **không triển khai dữ liệu HSK 7–9 trong `R1–R6`** và **không làm phát sinh thay đổi kiến trúc bắt buộc** trong đợt hiệu chỉnh này.
- Client chỉ `fetch()` cấp độ người học đang mở, lưu đệm vào **IndexedDB** (thay vì nhét hàng MB JSON vào `localStorage` giới hạn ~5 MB) và cập nhật theo `contentVersion` trong `sw.js`.
- **Tách tải `user_progress.state_json`:** Chỉ lưu trạng thái SRS rút gọn của các từ đã tương tác + cấu hình hồ sơ (`< 150 KB` kể cả khi đạt `2.500` từ đã ôn); `learning_journals`, `user_mistakes` và `study_sessions` đồng bộ theo từng bảng D1 riêng biệt thay vì phình `state_json`.

### E.2. Chiến lược Audio & Cache Theo Dung lượng Thiết bị (3 Tầng)
- **Tầng 1 (Bắt buộc chuẩn — Cấp 0 Pinyin & âm tiết cơ bản):** Đóng gói ~400 file audio ngắn nén `.opus`/`.mp3` (`24–32 kbps`, `~8–15 KB/file`, tổng **`~4–6 MB`**) mã nguồn mở (CC0/CC-BY ghi rõ nguồn) trên GitHub Pages CDN.
- **Quy tắc Cache `sw.js` an toàn thiết bị:**
  - **Tuyệt đối không nhét ~400 file audio vào `CORE_ASSETS`** (bước `install` của SW giữ `< 20` file shell để cài đặt tức thì trên 3G yếu).
  - Quản lý bằng 2 `CacheStorage` runtime riêng: **`hsk-audio-v1`** (On-demand Cache-First khi phát hoặc qua nút tải gói **"📥 Tải gói Cấp 0 Offline (~5 MB)"** theo từng lô `20` file/đợt kèm kiểm tra `navigator.storage.estimate()`) và **`hsk-hanzi-strokes-v1`** (Cache-First JSON nét `hanzi-writer-data@2.0`, giới hạn **`maxEntries: 600` LRU**, `~3–5 MB`).
  - Có nút **"🗑️ Xóa bộ nhớ đệm Offline"** trong Cài đặt chỉ dọn 2 cache media trên mà **giữ nguyên `100%` tiến độ SRS/Nhật ký**.
- **Tầng 2 (Từ vựng & Bài nghe cấp 1–3):** Dùng giọng đọc neural/proxy `/tts` kèm cache trình duyệt (`hsk-audio-v1`) để hoạt động mượt kể cả trên Zalo/Messenger WebView và khi mất mạng sau lần nghe đầu.
- **Tầng 3 (Bài đọc dài):** Chunking `<= 150` ký tự như `audio-service.js` hiện có, bổ sung Promise/callback `onStart` / `onEnd` / `onError` chuẩn để đồng bộ waveform và tự chuyển câu khi nghe bài hội thoại.

### E.3. Kiến trúc AI 4 Luồng Độc lập, Cách ly Cache PII & Kiểm soát Chi phí Bền vững
- **Worker Endpoint/Feature Routing:** Vẫn đi qua `POST /v1beta/models/:model:generateContent`, nhưng tách 4 luồng và 3 lớp bảo vệ:
  - `ai_tutor_explain` -> **Cache Allowlist `scope = 'global'`:** Chỉ được cache toàn cục với khóa học liệu chuẩn hóa theo ID (`ai_tutor_vocab:{vocabId}:h{level}:{ageGroup}`, `ai_tutor_grammar:{grammarId}:h{level}`, `ai_tutor_mock:{questionId}`) -> trúng `ai_response_cache` (**0 trừ quota**, không chứa dữ liệu cá nhân).
  - `ai_writing_grade` -> Chấm viết 2 lớp (`definiteErrors` vs `styleSuggestions`), **không cache toàn cục**, fallback rule-based khi hết quota.
  - `ai_speaking_turn` -> Hội thoại **Text + STT (trình duyệt hỗ trợ) + Shadowing nghe đối chiếu** theo kịch bản phân cấp HSK, nén `<= 6` lượt gần nhất, **không cache dùng chung**.
  - `ai_advisor_plan` -> Đọc hồ sơ + điểm yếu + journal, cache 24h **cô lập theo từng tài khoản (`u:{userIdHash}:advisor:...`)** và tự xóa khi chạy `POST /auth/delete-account` (`DELETE FROM ai_response_cache WHERE user_id = ?`).
- **Chống Prompt Injection & Burst Rate-Limit:** Giới hạn độ dài input (`<= 500` ký tự cho Tutor/Chat, `<= 1.200` ký tự cho Writing), tách rõ `systemInstruction` với payload người học trích dẫn ở Worker, giới hạn tốc độ **`<= 5 request / phút / user`** (HTTP `429`) song song với hạn mức `20 request / ngày`.

### E.4. Kiến trúc Animation Riêng cho từng Module, Đồng bộ Toàn hệ thống & Tiêu chí Nghiệm thu 4 Trục
- **Cơ chế 2 tầng đồng bộ:**
  - **Tầng 1 (Đồng bộ toàn cục):** Mọi module bắt buộc kế thừa chung 1 bảng Motion Tokens (`--motion-button: 140ms`, `--motion-hover: 170ms`, `--motion-tab: 240ms`, `--motion-modal: 220ms`, `--motion-flip: 450ms`, `--motion-complete: 600ms`, `--motion-progress: 650ms`, `--ease-standard`, `--ease-decelerate`, `--ease-accelerate`, `--delay-stagger: 40ms`, `--dist-sm: 6px`, `--dist-md: 14px`, `--scale-press: 0.98`, `--scale-pop: 1.02`), chỉ được animate `transform` và `opacity` (GPU-only, `0` layout reflow), đồng bộ tắt tức thì qua `@media (prefers-reduced-motion: reduce)`.
  - **Tầng 2 (Ngôn ngữ chuyển động riêng cho từng module + Nghiệm thu 4 trục bắt buộc):** Mỗi module chỉ được xem là đạt chuẩn Animation khi qua đủ **4 trục kiểm tra**: *(1) Chuyển động đúng vai trò sư phạm*, *(2) Hiệu năng GPU mượt 60fps & `0` Layout Shift*, *(3) Khả năng truy cập bàn phím/tương phản/ARIA* và *(4) Hoạt động sạch sẽ khi bật `prefers-reduced-motion: reduce`*:

| Module / Khu vực | 1. Tiêu chí Chuyển động (Motion) | 2. Hiệu năng (Performance) | 3. Khả năng truy cập (Accessibility) | 4. Reduced Motion (`prefers-reduced-motion`) |
| :--- | :--- | :--- | :--- | :--- |
| **1. Onboarding & Chuyển cấp** | Bước chọn mục tiêu trượt ngang `--motion-tab` (`--dist-md`); chuyển cấp có cross-fade mượt. | Chỉ `transform`/`opacity`; chuyển cấp đã cache `< 50ms`, `0` CLS. | `Tab`/`Enter` chọn được hồ sơ; đổi 4 mức cỡ chữ không cắt xén chữ trên Mobile. | Bỏ trượt ngang, chuyển bước tức thì `<= 0.01ms` giữ focus ở tiêu đề bước mới. |
| **2. Header & Điều hướng chính** | Chỉ báo tab trượt mượt `--motion-tab`; nút bấm co `--scale-press` trong `--motion-button` (`140ms`). | GPU compositor 60fps; `0` animate `width`/`padding` trên Header. | `Skip-to-content` hoạt động; mọi nút Header `>= 44x44px` vùng chạm & có `:focus-visible`. | Đổi border/trạng thái active tức thì, giữ nguyên `:focus-visible`. |
| **3. Dashboard Action Center** | Tối đa 4 thẻ stagger `--delay-stagger` (`40ms`); thanh tiến độ ngày kéo bằng `transform: scaleX()`. | `0` animate `style.width`; render xong dưới 160ms. | Thứ tự DOM khớp thứ tự đọc màn hình; tương phản chữ Light/Dark `>= 4.5:1`. | Tắt stagger & kéo thanh tiến độ, hiển thị ngay tỷ lệ phần trăm cuối cùng. |
| **4. Learning Path & Unit** | Hoàn thành Mini-Quiz mở khóa Unit tiếp theo có nhịp sáng & `--scale-pop` trong `--motion-complete`. | Không trigger reflow toàn lưới Unit khi cập nhật 1 thẻ. | Huy hiệu hoàn thành có nhãn text/`aria-label` (không chỉ dựa vào màu sắc). | Hiện huy hiệu mở khóa tĩnh tức thì, giữ nguyên trạng thái Unit mới. |
| **5. Cấp 0: Pinyin & Thanh điệu** | Nhấn sáng ô âm tiết (`--motion-hover`) & chỉ báo nhịp theo thanh điệu 1–4 khi nghe. | Audio phát ngay `< 100ms` từ cache; không giật khi bấm liên tiếp nhiều ô. | Có nút phát bằng bàn phím + hiển thị rõ dấu thanh & chú thích cho người khiếm thính. | Tắt hiệu ứng phóng to, giữ viền sáng rõ ô âm tiết đang phát. |
| **6. Từ vựng & Flashcards SRS** | Lật 3D trục Y `--motion-flip` (`450ms`); nút *Quên* rung ngang nhẹ, *Đã thuộc* nảy `--scale-pop` + thẻ mới trồi êm. | Dùng `backface-visibility: hidden` & `transform`; không nhòe chữ Hán trên Mobile Safari/Chrome. | Phím tắt `Space` (lật), `1/2/3` (đánh giá) hoạt động chuẩn; đọc `aria-live` mặt sau. | Đổi mặt thẻ bằng `opacity` tức thì (không xoay 3D gây chóng mặt). |
| **7. Tập viết nét (`HanziWriter`)** | Nét mẫu vẽ tuần tự rõ; hoàn thành chữ theo trí nhớ có vòng phản hồi `--motion-complete`. | Canvas/SVG `280x280` cố định kích thước (`0` CLS); đổi Light/Dark vẽ lại ngay. | Đủ nút điều khiển cho bàn phím (Phát mẫu, Viết thử, Trí nhớ, Xóa) & tương phản nét Dark `>= 4.5:1`. | Cho phép hiện nét tĩnh trực tiếp hoặc giữ tốc độ tiêu chuẩn ổn định. |
| **8. Ngữ pháp & Bài tập Drill** | Mở/đóng hộp ví dụ & lỗi hay mắc dùng `--motion-normal` (`--dist-sm`); đáp án drill phản hồi đúng/sai tức thì. | Tuyệt đối không animate `height`; dùng `opacity`/`transform`. | Nút mở rộng có `aria-expanded`; đúng/sai đi kèm biểu tượng ✓/✕ chứ không chỉ màu. | Mở/đóng hiển thị ngay không trượt; giữ dấu ✓/✕ rõ ràng. |
| **9. Phòng luyện Nghe** | **5 cột sóng `#ls-waveform` nhấp nhô khớp thời gian phát và tự dừng `< 200ms` sau `onEnd`/`onError`**. | `hskWaveBar` chỉ dùng `scaleY`; CPU/GPU nhàn rỗi khi dừng phát. | Nút Nghe/Dừng/Tốc độ/Script thao tác bằng `Enter`; có bản chép `Script` đầy đủ cho người cần đọc. | Dừng hẳn dao động sóng, thay bằng nhãn chữ *"Đang phát..."* & icon 🔊 tĩnh. |
| **10. Phòng luyện Nói (`Speaking`)** | Vòng sóng thu âm `micPulse` đều nhịp; chuyển trạng thái thu -> chấm rõ ràng. | Chỉ animate `transform` & `opacity` trên lớp giả/SVG; không giật ô nhập liệu. | Có cả nút nhập gõ chữ thay thế cho thiết bị hỏng micro/môi trường ồn. | Tắt vòng sóng nhấp nháy, giữ viền đỏ đậm + nhãn *"Đang ghi âm"*. |
| **11. Đọc hiểu & Phòng luyện Viết** | Popover `.lookup-word` trượt lên `--dist-sm` (`--motion-modal`); `definiteErrors`/`styleSuggestions` vào tuần tự. | Popover định vị `transform`, `0` đẩy dòng chữ bài đọc (`0` CLS). | Popover tự né mép màn hình Mobile, đóng bằng `Esc` trả focus về đúng từ vừa bấm. | Bật Popover & thẻ sửa lỗi tức thì; giữ nguyên logic đóng bằng `Esc`. |
| **12. Phòng thi thử & Placement** | Chuyển câu mượt `--motion-tab`; đồng hồ `< 5 phút` nhắc nhẹ `timerPulse`; trang tổng kết `--motion-complete`. | `0` reflow khi chuyển 50+ câu thi thử; không lag cuộn trên thanh `.exam-sticky-bar`. | Cảnh báo hết giờ dùng `aria-live="polite"`; chọn đáp án A/B/C/D bằng phím mũi tên/`Tab`. | Tắt `timerPulse` nhấp nháy, giữ màu cảnh báo tương phản cao tĩnh. |
| **13. Thư viện & Tiến độ / Nhật ký** | Bookmark nhảy `--scale-pop`; biểu đồ cột Tiến độ kéo bằng **`transform: scaleY()`**; thẻ Nhật ký mới trượt `--dist-sm`. | Loại bỏ hoàn toàn animate `height` ở biểu đồ; FPS mượt trên Mobile tầm trung. | Mọi cột biểu đồ có nhãn số đọc được; danh sách Thư viện lọc/đánh dấu hoàn toàn bằng bàn phím. | Biểu đồ đứng sẵn chiều cao cuối, giữ nguyên thông số định lượng rõ ràng. |
| **14. 4 Không gian AI & System UI** | Typing indicator 3 chấm khi AI xử lý; tin nhắn mới trượt `--dist-sm`; toàn bộ Modal `220ms` (`modalPop`); Toast `toastSlideIn`. | `0` reflow khi chèn tin nhắn/toast; tự dọn DOM toast sau khi ẩn. | **`trapFocus()` khóa vòng `Tab`/`Shift+Tab` trong 100% modal**, `Esc` đóng & trả focus về nút mở; `aria-live` thông báo câu trả lời AI. | Tắt bounce modal, toast & typing bounce; thay typing bằng chữ *"AI đang tổng hợp..."*. |

---

## F. DANH SÁCH HẠNG MỤC CẦN LÀM LẠI · CẦN MỞ RỘNG · CẦN GIỮ NGUYÊN

| Phân loại | Hạng mục cụ thể | Lý do & Định hướng xử lý |
| :--- | :--- | :--- |
| **CẦN LÀM LẠI (Rebuild)** | 1. **Điều hướng chính & Onboarding đầu trang** | Header 10 nút + banner cố định 4 tầng gây quá tải. Làm lại theo hướng Onboarding 3 bước không ép đăng nhập trước, gom menu cài đặt/JSON/cỡ chữ, bỏ `#streak-badge` khỏi Header. |
| | 2. **Kiến trúc 4 vai trò AI (`#panel-chat` + nút ngữ cảnh)** | Gỡ bỏ mô hình "1 chatbox nhà hàng cho mọi vai trò". Tách 4 không gian & prompt/JSON riêng cho Tutor, Speaking Partner, Advisor và Companion. |
| | 3. **Thuật toán tách câu bài tập Nghe & Viết (`Cloze`/`Reorder`)** | Xóa bỏ cách cắt chuỗi máy móc mỗi 2 ký tự; thay bằng dữ liệu `segments` phân từ chuẩn tiếng Trung + sửa lỗi waveform `#ls-waveform` không tự tắt. |
| | 4. **Cơ chế nạp dữ liệu nguyên khối (`data/hsk-data.js`)** | Tái cấu trúc sang các gói JSON theo từng cấp độ + IndexedDB để đủ sức chứa 2.245–5.456 từ mà không làm nặng lần mở trang đầu. |
| **CẦN MỞ RỘNG (Expand)** | 1. **Kho học liệu HSK 3.0 (Cấp 0 -> HSK 1–3 trước, sau đó 4–6)** | Tăng theo các lô chất lượng đạt 100% rubric C.1: đủ 2.245 từ HSK 1–3, 120+ ngữ pháp, 45+ bài đọc/nghe chuyên biệt và 6+ bộ đề thi thử hoàn chỉnh. |
| | 2. **Pinyin Cấp 0** | Bổ sung audio bản ngữ thật + bảng ghép ~400 âm tiết tương tác + 40+ bài tập cặp tối thiểu (`zh/ch/sh` vs `z/c/s`, `u/ü`, `n/ng`). |
| | 3. **Thư viện Kiến thức + D1 `knowledge_articles` CMS** | Mở rộng độ sâu mỗi bài (từ ~245 ký tự lên 800–2.000 ký tự có liên kết học liệu & `sourceUrl`), bổ sung CRUD API và giao diện Admin CMS cho bảng `knowledge_articles`. |
| | 4. **Khả năng tiếp cận Đa độ tuổi & Cỡ chữ** | Thêm tùy chọn 4 mức cỡ chữ, chế độ Đơn giản cho học sinh/người lớn tuổi, nhóm tuổi trong Onboarding để điều chỉnh AI & ví dụ phù hợp. |
| | 5. **Motion System 14 Module & Accessibility thật** | Gắn toàn bộ 17 Motion Tokens đang bỏ trống vào CSS theo bảng E.4, chuyển progress/bar sang `scaleX/scaleY`, thêm `trapFocus()` cho toàn bộ modal và kiểm thử `prefers-reduced-motion`. |
| **CẦN GIỮ NGUYÊN (Keep)** | 1. **Nền tảng kiến trúc Cloudflare Worker + D1 & Bảo mật** | Giữ Worker Secrets (`GEMINI_API_KEY` ẩn tuyệt đối), PBKDF2-SHA256, HMAC Token + `token_version`, `.prepare().bind()`, CSP + SHA-384 SRI, tự xóa tài khoản 10 bảng D1. |
| | 2. **Lõi SRS đa khía cạnh, Sync Merge & Tombstone (`core/srs-engine.js`)** | Thuật toán SRS 4 khía cạnh, `mergeLearningStates`, bảo toàn lịch sử 617 ID cũ (`HSK_LEGACY_VOCAB_ID_MAP`) và dữ liệu `radicalTip` đã viết tốt. |
| | 3. **Các công cụ thực hành hiệu quả đã chạy ổn** | Giữ nguyên `HanziWriter 3.5` (kèm nét vẽ Dark/Light & kiểm tra trí nhớ), WebView `/tts` fallback (`services/audio-service.js`), hệ thống bảng màu Light/Dark `v15`, cơ chế Export/Import JSON cá nhân và khung `node --test`. |

---

## BƯỚC TIẾP THEO CHỜ PHÊ DUYỆT TỪ BẠN *(CHƯA TRIỂN KHAI R1)*

Cả hai tài liệu nền tảng — [PRODUCT_GAP_ANALYSIS.md](file:///d:/h%E1%BB%8Dc%20HSK/PRODUCT_GAP_ANALYSIS.md) và [DEVELOPMENT_ROADMAP.md](file:///d:/h%E1%BB%8Dc%20HSK/DEVELOPMENT_ROADMAP.md) — đã hoàn thiện đầy đủ toàn bộ yêu cầu kiểm toán, **Quality Gate 100% (kiểm duyệt · phát hiện lỗi · cập nhật có phiên bản)**, **Ma trận kiểm thử Offline thực tế 11 chức năng + khôi phục `O1–O3`**, và **Nghiệm thu Animation 4 trục riêng cho 14 Module**. **Tuyệt đối chưa triển khai R1, chưa sửa source code và chưa thay đổi Production.**

Khi bạn sẵn sàng, chỉ cần xác nhận **phê duyệt triển khai R1** (hoặc yêu cầu điều chỉnh bất kỳ tiêu chí nào trong **Quality Gate**, **Offline Matrix**, **4-Axis Animation**, hay lộ trình **R1–R6**) để chúng ta bắt đầu thực hiện tuần tự và nghiệm thu chặt chẽ từng giai đoạn.
