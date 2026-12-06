# HSK HUB — SYSTEM AUDIT REPORT (PHASE 0)

**Phạm vi kiểm tra:** Toàn bộ source code tại `d:\học HSK`, tài liệu [PHAN_TICH_THIET_KE_HSK_HUB_V2.md](file:///d:/h%E1%BB%8Dc%20HSK/PHAN_TICH_THIET_KE_HSK_HUB_V2.md) và bộ kiểm thử tự động `tests/*.test.mjs`  
**Ngày thực hiện:** 02/12/2026  
**Nguyên tắc tuân thủ:** Chỉ đọc, kiểm tra tĩnh, chạy unit test an toàn; **chưa chỉnh sửa bất kỳ tệp code, database hay deployment nào**.

---

## 1. Phạm vi kiểm tra thực tế & Hạng mục chưa xác minh

### 1.1. Các tệp và hạng mục đã kiểm tra trực tiếp
- **Tài liệu & cấu hình:** `PHAN_TICH_THIET_KE_HSK_HUB_V2.md`, `HSK_HUB_MASTER_PROMPT_ANTIGRAVITY.md`, `manifest.webmanifest`, `sw.js`, `worker/cloudflare.config.ts`.
- **Frontend & Modules:** `index.html` (1.140 dòng), `style.css` (4.345 dòng), `app.js` (5.967 dòng), `data/hsk-data.js` (3.833 dòng), `core/srs-engine.js` (880 dòng), `core/curriculum-engine.js` (443 dòng), `services/audio-service.js` (242 dòng), `services/ai-service.js` (207 dòng), `modules/platform-ui.js` (2.113 dòng).
- **Backend & Database:** `worker/src/index.js` (1.933 dòng), `worker/migrations/001_learning_platform.sql` (100 dòng), `worker/migrations/002_cms_content_tables.sql` (28 dòng).
- **Kiểm thử tự động đã chạy trong phiên Audit:** `node --test "d:\học HSK\tests\*.test.mjs"` -> **22/22 test PASS trên 5 suites** (`ai-service.test.mjs`, `audio-service.test.mjs`, `curriculum-engine.test.mjs`, `hsk-data.test.mjs`, `srs-engine.test.mjs`).

### 1.2. Các hạng mục chưa thể xác minh (`Not Verified` trong Phase 0)
- **Chỉ số Core Web Vitals thực tế (LCP, INP, CLS):** chưa đo Lighthouse trực tiếp trên thiết bị di động tầm trung hoặc mạng 3G thực tế trong lượt Phase 0 này.
- **Kiểm thử tải đồng thời (Load/Concurrency Test):** chưa chạy stress test số lượng lớn request đồng thời lên Cloudflare Worker & D1.
- **Thẩm định ngôn ngữ học bản địa:** chưa có chuyên gia tiếng Trung kiểm định thủ công toàn bộ 686 ví dụ từ vựng và 30 giải thích ngữ pháp.
- **Kiểm thử Web Speech `SpeechRecognition` trên iOS Safari / Zalo Android WebView:** chỉ xác minh logic fallback `/tts` ở mức unit test (`audio-service.test.mjs`), chưa test micro thu âm trực tiếp trên thiết bị di động thật trong phiên này.

---

## 2. Đối chiếu `PHAN_TICH_THIET_KE_HSK_HUB_V2.md` với Source Code thực tế

| Nội dung trong tài liệu V2 | Kết quả đối chiếu Source Code thực tế | Nhận định |
| :--- | :--- | :--- |
| Frontend tách 6 module (`hsk-data.js`, `srs-engine.js`, `curriculum-engine.js`, `audio-service.js`, `ai-service.js`, `platform-ui.js`) + `app.js` | Khớp 100% đường dẫn, biến export (`HSKCore`, `HSKCurriculum`, `HSKAudio`, `HSKAiService`, `HSKPlatformUI`) và số dòng thực tế | **Khớp chính xác** |
| Worker v3 có `schemaVersion: 3`, 12 bảng D1 (`users`, `user_progress` + `001` + `002`) và 24 route + Gemini proxy | Đã xác minh trong `worker/src/index.js`, `001_learning_platform.sql`, `002_cms_content_tables.sql`; đủ 52 lời gọi `.prepare()` không nội suy chuỗi | **Khớp chính xác** |
| Loại bỏ `#input-gemini-key` khỏi Frontend | Xác minh `index.html` không còn `#input-gemini-key`; `app.js` xóa `apiKey` khi lưu `API_CONFIG_KEY` | **Khớp chính xác** |
| CSS Modern Minimal dùng biến CSS tập trung và hỗ trợ `prefers-reduced-motion` | **Phát hiện sai lệch nội bộ trong `style.css`:** phần CSS bổ sung ở cuối file (`L4042–4345`) dùng biến `--card-bg`, `--surface-alt`, `--border-color`, `--text-primary`, `--accent` (không tồn tại trong `:root` chính `L5–39`), dẫn tới rơi về màu xanh `#2563eb` thay vì bảng màu `--red`/`--teal` của hệ thống | **Cần chuẩn hóa (P1)** |
| Tài liệu V2 khẳng định đầy đủ tính năng học tập cho người mới từ số 0 | **Khoảng trống lớn so với thực tế:** chưa có phân hệ học **Pinyin & 4 Thanh điệu** chuyên biệt, **Bộ thủ (Radicals)**, **Audio thật theo từ/bài chuẩn**, **Knowledge Library (Văn hóa/Thành ngữ/Đồng-Trái nghĩa)** và bị khóa chặt màn hình đăng nhập ngay từ đầu (`<body class="auth-locked">`) | **Thiếu so với Product Vision (P1)** |

---

## 3. Phân loại trạng thái chức năng hiện tại (Theo 6 nhãn chuẩn)

| Nhóm / Tính năng | Trạng thái | Bằng chứng xác minh trong source code | Ghi chú / Khoảng trống |
| :--- | :--- | :--- | :--- |
| **Xác thực, RBAC & Bảo mật Session** | **Fully Implemented** | `index.html` (`#auth-gate-screen`), `worker/src/index.js` (`/auth/register`, `/auth/login`, `/auth/me`, `/auth/logout` tăng `token_version`), PBKDF2-SHA256 `100.000` vòng + 16B salt | Chỉ thiếu cơ chế người dùng tự xóa tài khoản |
| **Từ vựng & SRS đa khía cạnh** | **Fully Implemented** | `core/srs-engine.js` (`computeSrsRating`, `facets`, `migrateSrsRecords`), `app.js` (`custom` deck, lật thẻ 3D) | Mới có 686 / 5.456 từ HSK 3.0 (`12.6%`) |
| **Chữ Hán & Thứ tự nét (Hanzi Writer)** | **Fully Implemented** | `index.html` (`#panel-writing`, `#btn-hw-memory-quiz`, `#hw-history-badge`), `app.js` tích hợp `hanzi-writer@3.5` | Tải từ CDN ngoài chưa có SRI hash (`integrity=`) |
| **Ngữ pháp & Cặp từ dễ nhầm** | **Fully Implemented** | `data/hsk-data.js` (`structureDiagram`, `commonMistake`, `drill` cho 30/30 mục), `app.js` chấm drill trực tiếp | Số lượng mới đạt 30 / 424 điểm ngữ pháp HSK 3.0 (`7.1%`) |
| **Nghe (`Listening Lab` — 4 chế độ)** | **Fully Implemented** | `modules/platform-ui.js` (`mcq`, `cloze`, `reorder`, `dictation` + tự lưu `recordMistake`), `services/audio-service.js` | Dùng TTS tổng hợp thay vì audio người bản xứ thu âm; chưa có waveform animation |
| **Đọc hiểu (`Reading Lab`)** | **Fully Implemented** | `app.js` (9 bài đọc `Graded Reader`, click `.lookup-word` mở `#news-lookup-popover`, `#news-read-timer`, lưu tóm tắt) + AI tạo bài đọc | Chưa có đọc hiểu chuyên sâu văn hóa Trung Quốc có hệ thống |
| **Viết câu & đoạn (`Writing Lab`)** | **Fully Implemented** | `modules/platform-ui.js` (`sentence`, `reorder`, `fill_blank`), `services/ai-service.js` (tách `definiteErrors` vs `styleSuggestions`) | Phụ thuộc Gemini AI cho bài tự luận mở |
| **Thi thử (`Mock Test` & Sổ lỗi sai)** | **Fully Implemented** | `app.js` (`48` câu, chế độ hẹn giờ & `untimed`, `#mock-score-history`, tombstone `deletedMistakeIds`, `/user/mistakes`) | Ngân hàng đề còn nhỏ so với chuẩn HSK 3.0 đầy đủ |
| **Đánh giá đầu vào (`Placement Test`)** | **Fully Implemented** | `core/curriculum-engine.js` (`12` câu chia đều HSK 1–6), `modules/platform-ui.js` (`#modal-placement`), D1 `placement_attempts` | Bị chặn sau màn hình đăng nhập; chưa cho khách thử trước |
| **Lộ trình học (`Learning Path`)** | **Fully Implemented** | `core/curriculum-engine.js` (`buildLearningPath`), `modules/platform-ui.js` (`#panel-learn`, `#modal-unit-lesson` mở khóa Unit) | Chưa tự động điều chỉnh độ khó động theo lỗi sai yếu nhất |
| **Phân tích tiến độ (`Analytics`)** | **Fully Implemented** | `core/srs-engine.js` (`computeSkillAnalytics`), `modules/platform-ui.js` (`#panel-analytics`, gọi `GET /user/analytics`) | Chưa có biểu đồ xu hướng nhiều tuần chi tiết |
| **Admin Console & CMS HSK 3.0** | **Fully Implemented** | `index.html` (`#modal-admin-console` 4 tab), `worker/src/index.js` (`/admin/cms/items`, `/content/published`, `/admin/audit-logs`, `/admin/ai-usage`) | Chưa có quy trình tự động validate schema/trùng lặp khi nhập hàng loạt |
| **Hội thoại AI 1-1 (`Speaking Partner`)** | **Partially Implemented** | `app.js` (`CHAT_SCENARIOS` 8 kịch bản, Web Speech `SpeechRecognition`, đồng hồ lượt, tổng kết sửa lỗi) | Phụ thuộc trình duyệt cho mic; chưa chấm phát âm âm vị/thanh điệu |
| **Trung tâm Thông báo & Mục tiêu ngày** | **Partially Implemented** | `core/srs-engine.js` (`buildNotifications`), `modules/platform-ui.js` (`#modal-notifications`, `profile` goals) | Thiếu nhắc lịch thông minh qua PWA Push và Recovery Plan khi nghỉ dài ngày |
| **Kiểm soát chi phí / Quota AI bền vững** | **Partially Implemented** | `worker/src/index.js` (`rateLimitStore = new Map()` 30 req/phút trong RAM isolate, ghi bảng `ai_usage_logs`) | Giới hạn chỉ nằm trong RAM tạm (reset khi cold start), chưa có quota ngày/tháng trên D1 và chưa có AI response cache |
| **Pinyin & Thanh điệu chuyên sâu (Cấp 0)** | **Missing** | Đã kiểm tra `index.html`, `app.js`, `data/hsk-data.js`: chỉ có trường `pinyin` hiển thị trên từ/ví dụ, không có module bảng ghép âm, luyện nghe/phân biệt 4 thanh điệu + biến điệu | **Thiếu hoàn toàn** đối với người học từ số 0 |
| **Knowledge Library (Văn hóa, Thành ngữ, Đồng/Trái nghĩa)** | **Missing** | Không có module/route thư viện văn hóa, lịch sử, thành ngữ (`成语`) hay tra cứu từ đồng nghĩa/trái nghĩa chuyên biệt | **Thiếu hoàn toàn** (Trụ cột 2) |
| **AI Learning Advisor & Companion (Đa vai trò)** | **Missing** | Chỉ có prompt đơn lẻ cho Chat kịch bản, Sửa viết, Giải thích lỗi, Gợi ý lộ trình cơ bản; chưa có Advisor tự tổng hợp yếu điểm dài hạn & Companion hồi phục sau gián đoạn | **Chưa đạt tầm Trụ cột 3** |
| **Commitment: Learning Contract, Journal, Recovery Plan** | **Missing** | Đã tìm kiếm toàn bộ codebase: không có bảng/giao diện Learning Contract chính thức, Learning Journal hay Recovery Plan giảm tải khi nghỉ lâu | **Thiếu hoàn toàn** (Trụ cột 4); hiện vẫn hiển thị streak |
| **Motion Design Tokens mở rộng & Waveform Audio** | **Partially Implemented** | `style.css` có 32 biến (5 biến motion) & 7 `@keyframes`; đã có animation cơ bản nhưng thiếu token `delay/distance/scale/opacity`, waveform Nghe, hiệu ứng Nói/Đọc/Chart và lỗi token drift L4042–4345 | **Chưa hoàn thiện** theo chuẩn Mục 5 |

---

## 4. Kiểm tra Dữ liệu & Quy trình Quản trị Nội dung

### 4.1. Thống kê chất lượng dữ liệu hiện tại (`data/hsk-data.js` & `core/curriculum-engine.js`)

| Loại nội dung | Số lượng hiện có | Số lượng đã kiểm tra | Số lượng hợp lệ kỹ thuật | Mục tiêu HSK 3.0 (GF0025-2021) | Khoảng trống cần bổ sung / Lưu ý |
| :--- | ---: | ---: | ---: | ---: | :--- |
| **Từ vựng (HSK 1–6)** | 686 | 686 (tự động) | 686 (đủ `hanzi`, `pinyin`, `meaning`, `example`, `radicalTip`, `topic`) | 5.456 từ | Còn thiếu **4.770 từ** (`87,4%`); phát hiện **35 chữ Hán trùng giữa các cấp độ** (ví dụ `手机`, `好吃`, `新`, `快`, `咖啡` xuất hiện ở cả HSK 1 & 2); **0/686 có trường `source`** |
| **Ngữ pháp (HSK 1–6)** | 30 | 30 (tự động) | 30 (`0` drill lỗi `answerIndex`) | 424 điểm ngữ pháp | Còn thiếu **394 điểm ngữ pháp** (`92,9%`); phủ HSK 1 (`6/48`), HSK 2 (`6/102`), HSK 3 (`6/210`), HSK 4 (`4/286`), HSK 5 (`4/357`), HSK 6 (`4/424`) |
| **Cặp từ dễ nhầm (`confusables`)** | 19 | 19 | 19 | Mở rộng theo cấp độ | Phân bổ: HSK 1 (3), HSK 2 (4), HSK 3–6 (3/cấp) |
| **Câu hỏi thi thử (`mockQuestions`)** | 48 | 48 | 48 | Đề đầy đủ theo cấp | Chia đều 6 dạng (`listening_mcq: 15`, `fill_blank: 9`, `word_order: 9`, `passage: 6`, `keyword_essay: 6`, `sentence_order: 3`) |
| **Bài đọc hiểu (`news`)** | 9 | 9 | 9 (có trường `source`) | Kho thư viện đa chủ đề | Nguồn ghi `HSK 1–6 Graded Reader`; HSK 4–6 mới có 1 bài/cấp |
| **Placement Questions** | 12 | 12 | 12 (2 câu/cấp HSK 1–6) | 12–18 câu thích ứng | Đủ dùng cơ bản, chưa có thích ứng độ khó (Adaptive) |
| **Kịch bản AI Chat** | 8 | 8 | 8 | Mở rộng tình huống | Chạy qua `CHAT_SCENARIOS` trong `app.js` |

### 4.2. Đề xuất Quy trình Quản trị Nội dung 6 bước (Phù hợp quy mô dự án)
Tận dụng sẵn bảng `content_reviews`, `cms_items`, `content_versions` và `admin_audit_logs` trên D1, chuẩn hóa quy trình vận hành gọn nhẹ không cần đội ngũ lớn:
1. **Content Creation:** Người quản trị hoặc AI nháp học liệu qua CMS, bắt buộc gắn trường `source_label` (`Tự biên soạn HSK Hub`, `HSK 3.0 GF0025-2021`, hoặc URL nguồn mở hợp pháp).
2. **Content Validation (Tự động):** Script/Worker kiểm tra bắt buộc đủ trường (`hanzi`, `pinyin` có dấu thanh hợp lệ, `meaning`, `example`), kiểm tra trùng `hanzi` trong cấp độ và cảnh báo trùng chéo cấp độ.
3. **Content Review:** Mục từ AI sinh ra đi vào trạng thái `draft` trong `content_reviews` để đối chiếu ngữ nghĩa và mức độ phù hợp cấp độ HSK 3.0.
4. **Content Approval:** Admin duyệt chuyển trạng thái sang `approved` (ghi vết vào `admin_audit_logs`).
5. **Content Publishing:** Đẩy sang `cms_items` (`status = 'published'`) và gắn tag phiên bản trong `content_versions`.
6. **Content Update:** Cho phép cập nhật tăng `version` trên `cms_items` để sửa lỗi Pinyin/nghĩa mà không làm hỏng `id` thẻ SRS của học viên đã lưu.

---

## 5. Security Audit (12 Hạng mục)

| Hạng mục | Hiện trạng xác minh trong source code | Mức rủi ro | Khuyến nghị khắc phục |
| :--- | :--- | :---: | :--- |
| **1. API Key Security** | Đã gỡ `#input-gemini-key`, không lưu key ở `localStorage`; Worker đọc `env.GEMINI_API_KEY` | Thấp (Tốt) | Duy trì tuyệt đối không đưa key về client |
| **2. Password Storage** | PBKDF2-SHA256 `100.000` vòng + 16-byte random salt (`worker/src/index.js` L20, L365–374) | Thấp (Tốt) | Giữ nguyên chuẩn, nâng cấp thuật toán nếu Cloudflare mở giới hạn cao hơn |
| **3. Authentication** | Token ký HMAC-SHA256 (`AUTH_SECRET`); hỗ trợ cả User (`7 ngày`) và Admin (`24 giờ`) | Thấp (Tốt) | Hỗ trợ refresh hoặc cảnh báo nhẹ trước khi hết hạn phiên |
| **4. Session Management** | `/auth/logout` tăng `token_version` trong D1 (`worker/src/index.js` L841) thu hồi token cũ tức thì | Thấp | Lưu token trong `localStorage` nên cần đi kèm bảo vệ XSS chặt |
| **5. Authorization (RBAC)** | Mọi route `/admin/*` và header `X-Admin-Scope: 1` đều gọi `requireAdmin`; User bị chặn HTTP `403` | Thấp (Tốt) | Không phát hiện lỗ hổng leo thang đặc quyền trực tiếp |
| **6. Input Validation** | Kiểm tra regex `username`, giới hạn payload `<= 128 KB` AI / `<= 256 KB` sync, giới hạn `/tts` 200 ký tự | Thấp–TB | Bổ sung schema validation chặt hơn cho payload CMS & JSON import |
| **7. XSS (Cross-Site Scripting)** | Có **69 vị trí gán `.innerHTML`** (`43` ở `app.js`, `26` ở `platform-ui.js`), sử dụng `escapeHtml` (`188` lần) & `esc` (`90` lần); `0` inline `on*`, `0` `eval` | **Trung bình (P1)** | Rà soát từng điểm `.innerHTML` cho dữ liệu CMS/JSON import; bổ sung `Content-Security-Policy` |
| **8. SQL Injection** | **52/52 truy vấn D1** dùng `.prepare().bind(...)`, `0` nội suy biến trong SQL (`SELECT/INSERT/UPDATE/DELETE`) | Thấp (Tốt) | Tiếp tục bắt buộc `.bind()` ở mọi migration và route mới |
| **9. CORS** | Whitelist `DEFAULT_ALLOWED_ORIGINS = ['https://tntfelix.github.io']` + `localhost/127.0.0.1` + `env.ALLOWED_ORIGINS`; chặn Origin lạ bằng HTTP `403` | Thấp (Tốt) | Khóa chặt cấu hình `ALLOWED_ORIGINS` trên môi trường production |
| **10. Rate Limiting** | `rateLimitStore = new Map()` (15 req/phút Auth, 60 req/phút TTS, 30 req/phút AI) **chỉ tồn tại trong RAM từng Worker isolate**, tự reset khi cold start | **Cao (P0)** | Bổ sung kiểm tra hạn mức bền vững trên D1 / Cloudflare Rate Limiting |
| **11. AI API Security** | Có xác thực JWT trước khi gọi Gemini & log vào `ai_usage_logs`, nhưng **chưa có quota ngày/tháng theo từng user** và chưa có guardrail độ tuổi/prompt injection | **Cao (P0)** | Áp đặt Daily AI Quota per-user trên D1 + lớp lọc prompt sư phạm |
| **12. User Data Privacy & Supply Chain** | Script `hanzi-writer@3.5` tải từ `cdn.jsdelivr.net` **chưa có SRI `integrity=`** (`index.html` L26); thiếu nút **tự xóa tài khoản** cho học viên; thiếu `CSP` meta | **Trung bình (P1–P2)** | Thêm SRI hash + CSP meta + tính năng tự xuất & xóa vĩnh viễn tài khoản |

---

## 6. Performance Audit (10 Hạng mục)

| Hạng mục | Thực trạng đo được | Đánh giá & Đề xuất |
| :--- | :--- | :--- |
| **1. Initial Loading** | Tải đồng bộ qua `<script defer>` tổng **~865 KB** tài nguyên JS/CSS/HTML chưa nén (riêng `data/hsk-data.js` chiếm **357,5 KB** chứa toàn bộ 6 cấp độ HSK cùng lúc) | **P2:** Nếu mở rộng lên 5.456 từ HSK 3.0, tải 1 file tĩnh sẽ vượt 2–3 MB -> cần tách tải lười (lazy-load) dữ liệu theo cấp độ HSK 1..6 |
| **2. Page Navigation** | Chuyển tab bằng ẩn/hiện DOM (`.hidden`) diễn ra tức thì trên client; không reload trang | Tốt, nhưng toàn bộ 69 vùng DOM tồn tại cùng lúc làm phình cây DOM khi phiên học kéo dài |
| **3. Database Query** | Có đủ 9 index trên D1 (`001` & `002`); `/user/analytics` tổng hợp trực tiếp trên các bảng đã đánh index | Cần giới hạn khung thời gian truy vấn (`7d`/`30d`) khi dữ liệu `ai_usage_logs` và `srs_reviews` tăng cao |
| **4. API Response** | Worker chạy edge Cloudflare (`gcp:us-east4`); payload `user_progress` tự cắt dưới `< 220 KB` (`prepareCloudSyncPayload`) | Chưa có bảng cache câu trả lời AI tĩnh -> lặp chi phí & độ trễ 1–3 giây cho các câu hỏi từ vựng giống nhau |
| **5. Asset Loading** | Tải 2 font Google Fonts + `hanzi-writer@3.5` CDN; icon PWA có đủ 3 kích thước chuẩn | Cần `font-display: swap` kiểm chứng và fallback cục bộ nếu người dùng offline hoàn toàn |
| **6. Audio Loading** | `audio-service.js` chia đoạn tối đa 150 ký tự, có fallback `/tts` cache 24h cho WebView | Đạt ổn định trên WebView; thiếu preload audio câu kế tiếp trong Listening Lab |
| **7. Animation Performance** | Có **9 rule CSS chuyển động thuộc tính gây reflow/layout** (`transition: all`, `width`, `height`) tại `style.css` (L575, L667, L712, L1282, L1340, L1823, L2026, L3892, L4227) | **P2:** Thay thế bằng `transform: scaleX/translate/scale` và `opacity` để chạy trên GPU compositor |
| **8. Mobile Performance** | Đã kiểm chứng `0px` tràn ngang trên viewport `390x844`; chưa đo Lighthouse Mobile thực địa (`Not Verified`) | Cần đo LCP/INP/CLS trên thiết bị thật sau Phase 1 |
| **9. Memory Usage** | `state` lưu cả lịch sử chat, srs, mistakes trong bộ nhớ và `localStorage`; đã có cơ chế trim chat < 220 KB | Khi `readingHistory` & `writingHistory` lớn dần sau nhiều tháng, cần cơ chế archival hoặc phân trang |
| **10. Error Recovery** | Có offline PWA cache `hsk-hub-shell-v11` + hợp nhất đa thiết bị chống mất dữ liệu; chưa có banner retry tự động khi rớt đồng bộ ngầm | Bổ sung hàng đợi đồng bộ lại (*sync retry queue*) khi mạng chập chờn |

---

## 7. Tổng hợp Vấn đề theo Mức độ Ưu tiên (P0 – P3)

| ID | Mức độ | Vấn đề phát hiện | Nguyên nhân & Bằng chứng | Phương án xử lý đề xuất |
| :--- | :---: | :--- | :--- | :--- |
| **P0-1** | **P0** | Chưa có Quota AI bền vững theo người dùng & Rate Limit chỉ nằm trong RAM | `rateLimitStore = new Map()` (`worker/src/index.js` L44) mất khi Worker isolate khởi động lại; chưa giới hạn lượt/ngày trên D1 | Bổ sung bảng/cơ chế đếm quota ngày theo `user_id` trên D1 + bảng hiển thị hạn mức còn lại trên UI |
| **P0-2** | **P0** | Chặn đăng nhập bắt buộc ngay lần đầu truy cập (`auth-locked`) | `index.html` L36 (`<body class="auth-locked">`) ẩn toàn bộ app khiến khách mới không thể xem thử hoặc làm Placement Test trước | Cho phép chế độ **Khách trải nghiệm (Guest Trial / Placement Preview)** lưu tạm ở session/localStorage trước khi mời tạo tài khoản đồng bộ |
| **P1-1** | **P1** | Thiếu hoàn toàn phân hệ **Pinyin & 4 Thanh điệu** cho người bắt đầu | Không có dữ liệu/UI dạy bảng thanh mẫu, vận mẫu, luyện nghe phân biệt 4 thanh điệu và biến điệu trong `app.js` / `data/hsk-data.js` | Xây dựng module **Pinyin & Phát âm nền tảng (Cấp 0)** nối trực tiếp trước Unit 1 |
| **P1-2** | **P1** | Thiếu hụt lớn học liệu theo chuẩn **HSK 3.0 (GF0025-2021)** & chưa có trường `source` cho từ vựng | Mới có `686/5.456` từ (`12,6%`), `30/424` ngữ pháp (`7,1%`), `35` từ trùng chéo cấp độ, `0/686` từ có `source` | Chuẩn hóa schema thêm `source`, loại bỏ trùng lặp chéo ngoài chủ ý, chia gói dữ liệu lazy-load và mở rộng dần qua CMS 6 bước |
| **P1-3** | **P1** | Lệch hệ biến CSS (**Token Drift**) ở các thành phần V2 mới | `style.css` L4042–4345 dùng biến `--card-bg`, `--surface-alt`, `--border-color`, `--text-primary`, `--accent` không có trong `:root` | Hợp nhất 100% về biến gốc (`--surface`, `--surface-subtle`, `--border`, `--text`, `--red`, `--teal`) |
| **P1-4** | **P1** | Chưa có `Content-Security-Policy`, thiếu SRI trên CDN `hanzi-writer` và 69 điểm `.innerHTML` | `index.html` không có thẻ `<meta http-equiv="Content-Security-Policy">` và L26 thiếu `integrity="sha384-..."` | Thêm SRI hash cho `hanzi-writer@3.5`, thiết lập CSP an toàn và rà soát whitelist mọi điểm render HTML |
| **P2-1** | **P2** | Thiếu **Knowledge Library** (Văn hóa Trung Quốc, Thành ngữ, Đồng/Trái nghĩa) | Mới có 9 bài đọc và 19 cặp dễ nhầm; chưa có kiến trúc thư viện tra cứu & liên kết chéo | Xây dựng Knowledge Library tại Phase 2 gắn tags chủ đề/trình độ và nguồn trích dẫn |
| **P2-2** | **P2** | Thiếu nhóm **Commitment & Discipline** (Learning Contract, Journal, Recovery Plan) | Hệ thống vẫn dùng logic `streak` làm chỉ số chính trên dashboard/hồ sơ thay vì mục tiêu tự chủ & phục hồi | Triển khai Learning Contract, Learning Journal, Weakness Tracker và Recovery Plan trong Phase 4 |
| **P2-3** | **P2** | Motion System chưa đồng bộ & còn 9 transition kích hoạt layout reflow | Thiếu token `delay/distance/scale/opacity`, thiếu hiệu ứng ở Listening/Speaking/Reading/Analytics; `:focus-visible` chỉ có 6 rule, thiếu skip-link | Refactor theo `HSK_HUB_UI_UX_MOTION_SYSTEM.md` trong Phase 5 |
| **P2-4** | **P2** | Chưa có tính năng người dùng **tự xóa tài khoản / dữ liệu đám mây** & AI Cache | Hiện chỉ Admin mới gọi `/admin/users/delete`; mỗi câu hỏi AI lặp lại đều tốn token gọi Gemini | Thêm `POST /auth/delete-account` có xác nhận mật khẩu và bảng cache câu giải thích tĩnh |
| **P3-1** | **P3** | Thiếu chia gói dữ liệu theo cấp độ (Lazy-Loading HSK 1..6) & chia sẻ cộng đồng kiểm duyệt | `data/hsk-data.js` nặng 357 KB tải ngay lúc đầu dù người dùng chỉ học HSK 1 | Tách `data/hsk-level-1..6.js` và tính năng chia sẻ bộ từ vựng ở Phase 6 |
