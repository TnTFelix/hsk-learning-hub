# TÀI LIỆU PHÂN TÍCH VÀ THIẾT KẾ HỆ THỐNG WEB

**Tên hệ thống:** HSK Learning & Practice Hub (HSK 1–6)  
**Địa chỉ triển khai Frontend:** `https://tntfelix.github.io/hsk-learning-hub/`  
**Địa chỉ API Gateway (Backend):** `https://hsk-gemini-proxy.ngcthnh-trn1628.workers.dev`  
**Ngày lập tài liệu:** 01/12/2026  

---

## 1. Tổng quan hệ thống & Mục tiêu dự án

### 1.1. Đặt vấn đề & Mục tiêu
**HSK Learning & Practice Hub (HSK 1–6)** là ứng dụng web học và luyện thi tiếng Trung theo chuẩn HSK 3.0 từ cấp độ HSK 1 đến HSK 6. Hệ thống giải quyết 4 bài toán thực tiễn của người tự học:
- **Thiếu tính liên tục & ghi nhớ dài hạn:** kết hợp thẻ ghi nhớ Flashcard với thuật toán lặp lại ngắt quãng SRS (*Spaced Repetition System*) để nhắc ôn đúng thời điểm sắp quên.
- **Khó luyện viết và phát âm đúng chuẩn:** tích hợp mô phỏng thứ tự nét chữ Hán tương tác bằng thư viện **Hanzi Writer 3.5**, đồng thời hỗ trợ phát âm tiếng Trung ổn định trên cả trình duyệt chuẩn (Chrome/Safari) lẫn trình duyệt nhúng chat trên di động (Zalo/Messenger WebView).
- **Bảo mật API AI khi chia sẻ công khai:** giấu hoàn toàn khóa `GEMINI_API_KEY` và mật khẩu quản trị phía máy chủ Cloudflare Worker thay vì đặt ở mã nguồn Frontend.
- **Đồng bộ tiến độ & quản lý học viên tập trung:** tách biệt hoàn toàn vai trò **Học viên (User)** và **Quản trị viên (Admin)**; lưu tài khoản và tiến độ học trên **Cloudflare D1** để học viên chuyển đổi thiết bị không mất dữ liệu.

### 1.2. Quy mô mã nguồn hiện tại
| Thành phần / Tệp | Vai trò | Số dòng | Dung lượng | Ghi chú kỹ thuật |
| :--- | :--- | ---: | ---: | :--- |
| `index.html` | Giao diện HTML5 & PWA Shell | 1.052 | 42.676 bytes | 190 DOM ID duy nhất, 6 tab học tập, 4 modal + 1 cổng đăng nhập |
| `style.css` | Light Theme & Responsive CSS | 3.434 | 63.669 bytes | Biến CSS tập trung, hỗ trợ Desktop/Tablet/Mobile (`<= 900px`, `<= 600px`) |
| `app.js` | Kho dữ liệu HSK 1–6 & Logic ứng dụng | 9.326 | 560.969 bytes | 132 hàm xử lý IIFE, 0 bước build, chạy thuần trên trình duyệt |
| `manifest.webmanifest` | Cấu hình cài đặt PWA | 33 | 795 bytes | Chế độ `standalone`, 3 kích thước icon (`192`, `512`, `maskable`) |
| `sw.js` | Service Worker offline & cache | 61 | 1.619 bytes | Chiến lược **Network-First** (`hsk-hub-shell-v6`) |
| `worker/src/index.js` | Backend API Gateway & Auth/D1/TTS | 1.105 | 36.675 bytes | 13 route HTTP API, chạy trên Cloudflare Workers |
| `worker/cloudflare.config.ts` | Cấu hình triển khai Cloudflare | 26 | 503 bytes | Placement `gcp:us-east4`, gắn binding D1 `DB` (`hsk-users-db`) |

---

## 2. Phân tích yêu cầu chức năng & phi chức năng

### 2.1. Tác nhân & Ma trận phân quyền (RBAC)
Hệ thống áp dụng cơ chế khóa cổng trước khi học (`<body class="auth-locked">`). Người dùng chưa xác thực chỉ thấy trang đăng nhập/đăng ký toàn màn hình (`#auth-gate-screen`), không truy cập trực tiếp không gian làm bài.

| Nhóm chức năng | Khách chưa đăng nhập | Học viên (`User`) | Quản trị viên (`Admin`) |
| :--- | :---: | :---: | :---: |
| Xem trang Đăng nhập / Đăng ký (`#auth-gate-screen`) | Có | Không (đã mở khóa) | Không (đã mở khóa) |
| Đăng ký tài khoản học viên (`POST /auth/register`) | Có | Không | Không |
| Học 6 phân hệ HSK 1–6 (Flashcard, Viết nét, Ngữ pháp, Thi thử, Đọc tin, Chat AI 1-1) | Không | Có | Có |
| Gọi Gemini AI cho luyện thi / tạo bài đọc / phản xạ 1-1 | Không | Có | Có |
| Xem hồ sơ cá nhân, đồng bộ D1, đổi mật khẩu (`#modal-user-auth`) | Không | Có | Ẩn (dùng bảng Admin) |
| Xem & sử dụng nút `Xuất JSON` / `Nhập JSON` | Không | Ẩn (`.admin-only`) | Có |
| Cấu hình Gemini AI, Proxy URL, chọn Model & Grounding (`#modal-api`) | Không | Ẩn (`.admin-only`) | Có |
| Cập nhật tài liệu HSK mới trực tuyến (`X-Admin-Scope: 1`) | Không | Ẩn (`.admin-only`) | Có |
| Quản lý người dùng D1 (`#modal-admin-users`: xem, tìm kiếm, đổi MK, xóa) | Không | Ẩn (`.admin-only`) | Có |

### 2.2. Các phân hệ chức năng chi tiết

#### A. Phân hệ Xác thực & Cổng vào (`#auth-gate-screen` & `#modal-user-auth`)
- **Trang cổng riêng (`#auth-gate-screen`):** hiển thị toàn màn hình với 2 tab **Đăng nhập** (`#tab-auth-login`) và **Đăng ký tài khoản** (`#tab-auth-register`).
- **Đăng ký tài khoản mới:** nhập tên hiển thị (1–40 ký tự), tên đăng nhập (`^[a-z0-9_]{3,24}$`), mật khẩu (6–128 ký tự) và xác nhận mật khẩu; tự động đăng nhập và đồng bộ trạng thái ban đầu lên D1.
- **Đăng nhập thống nhất:** form đăng nhập chung phân biệt tự động giữa tài khoản học viên trong D1 và tài khoản quản trị (`ADMIN_USERNAME` qua `ADMIN_PASSWORD`).
- **Hồ sơ học viên (`#modal-user-auth`):** hiển thị tên, `@username`, thời gian đồng bộ gần nhất, nút **Đồng bộ ngay**, **Đổi mật khẩu** và **Đăng xuất**.

#### B. 6 Phân hệ học tập chính
- **1. Từ vựng & SRS (`flashcards`):**
  - Lọc theo chủ đề (`#topic-filter-bar`), chế độ thẻ (`Tất cả`, `Cần ôn hôm nay`, `Đã thuộc`, `Chưa thuộc`), tìm kiếm theo Hanzi/Pinyin/nghĩa, bật/tắt Pinyin & nghĩa tiếng Việt trên toàn trang, lật thẻ 3D, nghe phát âm từ và câu ví dụ với tốc độ `1.0x` / `0.75x`.
  - Đánh giá mức độ ghi nhớ với 3 mức `Quên (10 phút)`, `Mơ hồ`, `Đã thuộc (Giãn lịch)`.
- **2. Luyện viết nét (`writing`):**
  - Danh sách từ vựng theo cấp độ HSK + ô nhập chữ Hán tùy chỉnh (`#input-custom-hanzi`).
  - Dùng `HanziWriter` vẽ từng nét trong khung điền tự (*Tianzige*), hỗ trợ phát hoạt ảnh mẫu (`animateCharacter`), tự tô viết kiểm tra nét (`quiz`), ẩn/hiện khung nét mờ.
- **3. Ngữ pháp & Cặp từ dễ nhầm lẫn (`grammar`):**
  - Trình bày cấu trúc, cách dùng, câu ví dụ kèm phát âm và nút đánh dấu *Đã nắm* cho từng điểm ngữ pháp.
  - Bảng so sánh đối chiếu các cặp từ dễ nhầm lẫn (Hán tự, Pinyin, nghĩa, lưu ý phân biệt, ví dụ) với bộ lọc `extractChineseForSpeech()` chỉ đọc phần tiếng Trung khi bấm loa.
- **4. Phòng thi thử & Sổ lỗi sai (`mocktest`):**
  - 3 khu vực: Sảnh chọn bài (`lobby` theo cấp độ HSK, kỹ năng Nghe/Đọc/Viết/Tổng hợp, thời gian thi hoặc luyện tập), Giao diện làm bài (`exam` với đồng hồ đếm ngược, thẻ chọn đáp án, ghép câu sắp xếp từ, tự luận kiểm tra từ khóa), Màn hình chấm điểm & giải thích AI (`result`).
  - Hỗ trợ **AI tạo đề thi mới** theo cấp độ/kỹ năng và tự động lưu các câu làm sai vào **Sổ lỗi sai** (`state.mistakes`) để làm lại hoặc nhờ AI giải thích chi tiết.
- **5. Đọc thực tế (`news`):**
  - Đọc bài theo cấp độ HSK và chủ đề, hiển thị từng đoạn kèm nút nghe từng đoạn hoặc nghe toàn bài (`0.75x` / `1.0x`), lưu từ vựng trọng tâm trực tiếp vào bộ thẻ Flashcards/SRS, và làm trắc nghiệm đọc hiểu ngay dưới bài.
  - Tính năng **AI tạo bài đọc theo trình độ** (`handleAiGenNews`) sinh bài đọc mới đúng cấp độ HSK đang chọn.
- **6. Giao tiếp phản xạ AI 1-1 (`chat`):**
  - Gồm 8 kịch bản hội thoại thực tế (nhà hàng, mua sắm, hỏi đường, làm quen, phỏng vấn công sở, khám bệnh, du lịch, công nghệ) hoặc nhập chủ đề tùy chỉnh.
  - Hỗ trợ đồng hồ phản xạ mỗi lượt, nhận diện giọng nói tiếng Trung qua Web Speech API (`SpeechRecognition` / `webkitSpeechRecognition`), gợi ý 2–3 câu trả lời mẫu có Pinyin & nghĩa, và tính năng **Tổng kết & Sửa lỗi hội thoại**.

#### C. Phân hệ Quản trị (`#admin-banner` & `#modal-admin-users`)
- **Quản lý người dùng (`#modal-admin-users`):** tải toàn bộ danh sách học viên từ D1, hiển thị số lượng tổng/lọc, tìm kiếm tức thì theo tên hoặc `@username`, xem ngày tạo, thời điểm đồng bộ gần nhất và 6 chỉ số tiến độ (`HSK`, `chuỗi ngày`, `từ đã thuộc`, `ngữ pháp`, `đề thi`, `lỗi sai`), đặt lại mật khẩu trực tiếp trên thẻ và xóa vĩnh viễn tài khoản kèm xác nhận 2 bước.
- **Quản trị AI & Dữ liệu:** mở hộp thoại cấu hình Proxy/API/Model (`#modal-api`), kiểm tra kết nối, xuất/nhập toàn bộ dữ liệu học ra tệp JSON, và gọi AI tạo thêm học liệu HSK mới (`handleUpdateHskLive`).

### 2.3. Yêu cầu phi chức năng
- **Hiệu năng & Tính di động:** ứng dụng Frontend hoàn toàn tĩnh (HTML/CSS/JS thuần, không phụ thuộc framework đóng gói), tải toàn bộ 686 từ vựng ngoại tuyến ngay lần đầu.
- **Tương thích đa nền tảng:** hỗ trợ tốt Desktop (`>= 901px`), Tablet (`<= 900px`), Mobile (`<= 600px`), cài đặt PWA trên Chrome Android/Safari iOS, và tự động chuyển phát âm MP3 trên Zalo/Messenger WebView.
- **Tính sẵn sàng & Bền bỉ:** Service Worker dùng chiến lược ưu tiên mạng (*Network-First*) cho mã nguồn nội bộ để Desktop và Mobile luôn nhận bản mới nhất khi có mạng, đồng thời vẫn mở được trang khi mất kết nối.

---

## 3. Kiến trúc tổng thể hệ thống

### 3.1. Sơ đồ kiến trúc tổng quan
```mermaid
flowchart TD
    UserBrowser["Client: Desktop / Android PWA / iOS Safari / Zalo WebView"]
    GitHubPages["GitHub Pages Static Host (index.html, style.css, app.js, sw.js, icons)"]
    ExternalCDN["CDN Ngoài (Google Fonts, Hanzi Writer 3.5)"]
    Worker["Cloudflare Worker Gateway (hsk-gemini-proxy, gcp:us-east4)"]
    D1["Cloudflare D1 SQLite (hsk-users-db, APAC)"]
    Gemini["Google Gemini API (generativelanguage.googleapis.com)"]
    TTSUpstream["Upstream TTS MP3 (Google Translate TTS -> Fallback Youdao TTS)"]

    UserBrowser -->|"1. Tai giao dien tinh & PWA (HTTPS)"| GitHubPages
    UserBrowser -->|"2. Tai font & du lieu net chu"| ExternalCDN
    UserBrowser -->|"3. Dang nhap, Dang ky, Dong bo, Quan tri, AI, TTS"| Worker
    Worker -->|"4a. Truyen van / Luu users & user_progress"| D1
    Worker -->|"4b. Chuyen tiep prompt kem x-goog-api-key"| Gemini
    Worker -->|"4c. Lay luong audio/mpeg khi trinh duyet thieu SpeechSynthesis"| TTSUpstream
```

### 3.2. Ngăn xếp công nghệ (Technology Stack)
- **Frontend:** HTML5, CSS3 (Flexbox, Grid, CSS Variables, 3D Transform), JavaScript ES2022+ (Vanilla IIFE), Web Speech API (`speechSynthesis`, `SpeechRecognition`), HTML5 `<audio>`, `localStorage`, Service Worker API, Web App Manifest.
- **Thư viện & Tài nguyên ngoài:** `hanzi-writer@3.5` (CDN jsDelivr), `Be Vietnam Pro` & `Noto Sans SC` (Google Fonts).
- **Backend Serverless:** Cloudflare Workers (ES Modules), Web Crypto API (`PBKDF2`, `HMAC`, `SHA-256`, `randomUUID`).
- **Cơ sở dữ liệu:** Cloudflare D1 (SQLite phân tán, đặt tại vùng APAC).
- **AI Engine:** Google Gemini (`gemini-3.5-flash-lite` mặc định; danh sách cho phép gồm `gemini-3.8-flash`, `gemini-3.7-flash`, `gemini-3.6-flash`, `gemini-3.5-flash-lite`, `gemini-3.1-pro-preview`, `gemini-2.5-flash`, `gemini-2.5-pro`).
- **CI/CD & Hosting:** GitHub (`TnTFelix/hsk-learning-hub`) -> GitHub Pages cho Frontend; Cloudflare CLI (`cf deploy --prebuilt`) cho Worker Backend.

### 3.3. Cấu trúc thư mục dự án
- `d:\học HSK\index.html`: Cấu trúc DOM toàn trang (cổng xác thực, header, dashboard, 6 panel nội dung, các modal).
- `d:\học HSK\style.css`: Toàn bộ hệ thống giao diện Light Theme và breakpoint responsive.
- `d:\học HSK\app.js`: Kho dữ liệu HSK 1–6 ngoại tuyến (`HSK_DEFAULT_DATA`, `HSK_EXTRA_VOCAB`) và toàn bộ engine điều khiển trạng thái, học tập, AI, TTS, đồng bộ D1.
- `d:\học HSK\manifest.webmanifest` & `d:\học HSK\icons\`: Tệp kê khai PWA và 4 biểu tượng PNG (`icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png`).
- `d:\học HSK\sw.js`: Service Worker quản lý bộ nhớ đệm ngoại tuyến.
- `d:\học HSK\worker\src\index.js` & `d:\học HSK\worker\cloudflare.config.ts`: Mã nguồn Cloudflare Worker và cấu hình binding D1.

---

## 4. Thiết kế Cơ sở dữ liệu & Mô hình dữ liệu

### 4.1. Lược đồ Cơ sở dữ liệu Cloudflare D1 (`hsk-users-db`)
```mermaid
erDiagram
    USERS ||--o| USER_PROGRESS : "1-0..1 dong bo tien do"
    USERS {
        TEXT id PK "UUID v4"
        TEXT username UK "UNIQUE COLLATE NOCASE"
        TEXT display_name "Ten hien thi 1-40 ky tu"
        TEXT password_hash "PBKDF2-SHA256 Base64URL"
        TEXT password_salt "16-byte random salt Base64URL"
        TEXT role "Mac dinh 'user'"
        INTEGER created_at "Unix ms"
        INTEGER updated_at "Unix ms"
    }
    USER_PROGRESS {
        TEXT user_id PK,FK "Tham chieu users.id ON DELETE CASCADE"
        TEXT state_json "JSON trang thai hoc <= 256 KB"
        INTEGER updated_at "Unix ms lan dong bo cuoi"
    }
```

- **Bảng `users`:** lưu danh tính và thông tin xác thực học viên. Ràng buộc `UNIQUE COLLATE NOCASE` trên `username` ngăn chặn việc tạo 2 tài khoản chỉ khác chữ hoa/thường.
- **Bảng `user_progress`:** lưu toàn bộ trạng thái học tập dạng JSON (`state_json`) gắn 1-1 với `user_id`. Khóa ngoại `ON DELETE CASCADE` đảm bảo khi xóa tài khoản thì dữ liệu tiến độ đi kèm cũng bị dọn sạch.

### 4.2. Kho dữ liệu học tập ngoại tuyến trong `app.js`
Dữ liệu gốc `HSK_DEFAULT_DATA` kết hợp danh sách từ mở rộng `HSK_EXTRA_VOCAB` (nạp tự động lúc khởi chạy bằng IIFE tự khử trùng theo chữ Hán) đạt quy mô chính xác như sau:

| Cấp độ | Phân hạng (HSK 3.0) | Mục tiêu từ vựng | Thời gian thi (phút) | Từ vựng sẵn | Ngữ pháp | Cặp dễ nhầm | Câu thi thử | Bài đọc mẫu | Số chủ đề |
| :--- | :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| HSK 1 | Sơ cấp | 500 | 35 | 259 | 6 | 3 | 10 | 2 | 6 |
| HSK 2 | Sơ cấp | 1.272 | 50 | 151 | 6 | 4 | 10 | 2 | 8 |
| HSK 3 | Trung cấp | 2.245 | 85 | 106 | 6 | 3 | 10 | 2 | 6 |
| HSK 4 | Trung cấp | 3.245 | 100 | 62 | 4 | 3 | 6 | 1 | 4 |
| HSK 5 | Cao cấp | 4.316 | 120 | 54 | 4 | 3 | 6 | 1 | 6 |
| HSK 6 | Cao cấp | 5.456 | 135 | 54 | 4 | 3 | 6 | 1 | 4 |
| **Tổng cộng** | **HSK 1–6** | — | — | **686** | **30** | **19** | **48** | **9** | — |

Ngoài ra, phân hệ Giao tiếp AI 1-1 tích hợp sẵn **8 kịch bản hội thoại** (`CHAT_SCENARIOS`).

### 4.3. Mô hình lưu trữ phía Client (`localStorage`)
- **Trạng thái học theo từng tài khoản:**
  - Học viên đã đăng nhập: khóa `hsk_hub_state_user_<username>` giúp nhiều tài khoản dùng chung một thiết bị không bị ghi đè tiến độ của nhau.
  - Phiên mặc định/Admin: khóa `hsk_hub_state_v1`.
  - Cấu trúc `state`: `{ activeLevel, activeTopic, hidePinyin, hideMeaning, streak: { count, lastStudyDate }, srs, masteredGrammar, mockScores, mistakes, customContent, chatSessions }`.
- **Phiên & Cấu hình:**
  - `hsk_hub_user_session_v1`: token người dùng, thời điểm hết hạn (`7 ngày`), thông tin `user` (`id`, `username`, `displayName`, `role`).
  - `hsk_hub_admin_session_v1`: token Admin (`24 giờ`).
  - `hsk_hub_api_config_v1`: `{ apiKey, proxyUrl, model, useGrounding }`.
  - `hsk_install_banner_dismissed_v1`: ghi nhận người dùng di động đã chủ động đóng thanh gợi ý cài App.

---

## 5. Thiết kế API Backend (Cloudflare Worker)

### 5.1. Danh mục 13 Endpoint trên `hsk-gemini-proxy`
| Phương thức & Đường dẫn | Quyền yêu cầu | Chức năng & Phản hồi chính |
| :--- | :--- | :--- |
| `GET /` hoặc `GET /health` | Công khai (CORS) | Kiểm tra trạng thái sống (`ok`, `configured`, `adminConfigured`, `dbConfigured`, `allowedModels`) |
| `GET /tts?lang=...&text=...` | Công khai (CORS) | Proxy tải `audio/mpeg` (Google TTS -> fallback Youdao TTS), giới hạn `text <= 200` ký tự, cache 24h |
| `POST /auth/register` | Công khai (CORS) | Tạo tài khoản mới vào D1, trả token `7 ngày` (`201`) hoặc `409` nếu trùng `username` |
| `POST /auth/login` | Công khai (CORS) | Đăng nhập học viên hoặc Admin (`ADMIN_USERNAME` + `ADMIN_PASSWORD`), trả JWT-like HMAC token |
| `GET /auth/me` | Bearer User / Admin | Xác thực token còn hiệu lực và đối chiếu user tồn tại trong D1 |
| `POST /auth/change-password` | Bearer User | Kiểm tra `currentPassword`, cập nhật `password_hash` và `password_salt` mới |
| `POST /auth/admin` | Công khai (CORS) | Endpoint tương thích cho modal Admin cũ (`password` -> token Admin 24h) |
| `GET /auth/verify` | Bearer Admin | Kiểm tra token Admin còn hạn và hợp lệ |
| `GET /user/progress` | Bearer User | Lấy `state_json` và `updated_at` từ bảng `user_progress` |
| `PUT /user/progress` | Bearer User | Lưu/cập nhật (`UPSERT`) `state_json` vào D1, giới hạn payload `256 KB` |
| `GET /admin/users` | Bearer Admin | Trả danh sách học viên + tóm tắt 6 chỉ số học tập (ẩn hoàn toàn hash/salt) |
| `POST /admin/users/:id/reset-password` | Bearer Admin | Đặt lại mật khẩu mới cho học viên theo `id` |
| `DELETE /admin/users/:id` | Bearer Admin | Xóa bản ghi tiến độ và tài khoản học viên khỏi D1 |
| `POST /v1beta/models/:model:generateContent` | CORS (bắt buộc Bearer Admin nếu `X-Admin-Scope: 1`) | Chuyển tiếp yêu cầu tới Gemini API kèm `x-goog-api-key`, giới hạn `128 KB`, kiểm tra `ALLOWED_MODELS` |

### 5.2. Sơ đồ tuần tự các luồng nghiệp vụ trọng tâm

#### Luồng A: Đăng nhập & Đồng bộ tiến độ học tập
```mermaid
sequenceDiagram
    participant U as "Trinh duyet (app.js)"
    participant W as "Worker (hsk-gemini-proxy)"
    participant D as "Cloudflare D1 (hsk-users-db)"

    U->>W: "POST /auth/login {username, password}"
    W->>D: "SELECT user FROM users WHERE username = ?"
    D-->>W: "Ban ghi user (hash, salt)"
    W->>W: "verifyPassword (PBKDF2 100k) + signUserToken"
    W-->>U: "200 OK {token, user, role}"
    U->>U: "Mo khoa #auth-gate-screen -> Tai local state"
    U->>W: "GET /user/progress (Bearer token)"
    W->>D: "SELECT state_json FROM user_progress WHERE user_id = ?"
    D-->>W: "state_json"
    W-->>U: "200 OK {state, updatedAt}"
    U->>U: "Cap nhat dashboard & giao dien hoc"
    Note over U,W: "Khi hoc (saveState), debounce 1.8s -> PUT /user/progress"
```

#### Luồng B: Phát âm tiếng Trung lai (tương thích Zalo / Android WebView)
```mermaid
sequenceDiagram
    participant B as "Nguoi dung bam nut loa"
    participant A as "app.js (speakChinese)"
    participant S as "Web SpeechSynthesis"
    participant W as "Worker GET /tts"
    participant T as "Google TTS / Youdao TTS"

    B->>A: "speakChinese(text, rate)"
    A->>A: "Loc bo Pinyin/tieng Viet, goi stopSpeaking()"
    alt "Co SpeechSynthesis va khong phai In-App WebView thieu giong zh"
        A->>S: "speechSynthesis.speak(utter)"
        S-->>B: "Phat am truc tiep"
    else "Thieu SpeechSynthesis (Zalo/Messenger) hoac utter.onerror"
        A->>A: "splitTextForAudioTts (chia doan <= 150 ky tu)"
        A->>W: "<audio src='.../tts?lang=zh-CN&text=...'>"
        W->>T: "Fetch audio/mpeg (thu Google, loi chuyen Youdao)"
        T-->>W: "Luong MP3"
        W-->>A: "200 audio/mpeg + Cache-Control 24h"
        A-->>B: "Phat lan luot tung doan MP3 theo playbackRate"
    end
```

---

## 6. Thiết kế Giao diện (UI/UX), Responsive & PWA

### 6.1. Hệ thống thiết kế giao diện (Design System)
- **Phong cách:** *Light Academic Theme* sáng sủa, độ tương phản cao, giảm mỏi mắt khi đọc chữ Hán lâu.
- **Bảng màu cốt lõi (`:root` trong `style.css`):**
  - Nền tổng thể `--bg: #f8fafc`, bề mặt thẻ `--surface: #ffffff`, nền phụ `--surface-subtle: #f1f5f9`.
  - Màu chủ đạo Đỏ son `--red: #dc2626` (gợi sắc thái văn hóa Trung Hoa, nút hành động chính, nhãn nhấn) và Xanh ngọc `--teal: #0d9488` (trạng thái hoàn thành, nút AI & Admin).
- **Hệ thống chữ viết (Typography):**
  - Tiếng Việt / UI: `'Be Vietnam Pro', system-ui, sans-serif`.
  - Chữ Hán: `'Noto Sans SC', 'KaiTi', 'STKaiti', 'PingFang SC', 'Microsoft YaHei', sans-serif`.

### 6.2. Chiến lược Responsive đa thiết bị
- **Desktop (`>= 901px`):**
  - Header cố định gọn một hàng (`position: sticky`), bố cục lưới 2 cột cho phần Luyện viết, Đọc tin và Giao tiếp AI 1-1; thẻ Flashcard 3D rộng rãi.
  - Thanh hướng dẫn cài App di động (`.mobile-install-banner`) ẩn hoàn toàn bằng cả CSS (`display: none`) và logic JS (`!info.isMobile`).
- **Tablet & Điện thoại (`<= 900px` và `<= 600px`):**
  - Chuyển layout 2 cột thành 1 cột dọc; thanh chuyển cấp độ chia lưới 3 cột (`repeat(3, minmax(0, 1fr))`), thanh tab học cuộn ngang mượt (`-webkit-overflow-scrolling: touch`).
  - Header chuyển `position: static` để không chiếm diện tích dọc khi bàn phím ảo bật lên.
  - Mọi ô nhập `.form-input`, `.chat-input` ép cỡ chữ `16px` dưới `600px` để chặn trình duyệt iOS Safari tự phóng to trang khi bấm vào ô nhập liệu.
  - Nút thao tác SRS và modal quản lý tài khoản tự xếp dọc (`width: 100%`, `min-height: 40–42px`) giúp chạm bằng ngón tay chính xác, không tràn ngang.

### 6.3. Kiến trúc PWA & Hướng dẫn cài đặt thông minh
- **`manifest.webmanifest`:** khai báo tên `HSK Learning & Practice Hub (HSK 1-6)`, `short_name: "HSK Hub"`, `display: "standalone"`, `orientation: "any"`, dùng bộ icon PNG (`icons/icon-192.png`, `icons/icon-512.png`, `icons/icon-maskable-512.png`, `icons/apple-touch-icon.png`).
- **Service Worker (`sw.js`):**
  - Chỉ can thiệp request `GET` cùng origin (`url.origin === self.location.origin`), **không bao giờ** chặn hoặc cache các request API sang `workers.dev` hay Google Fonts.
  - Chiến lược **Network-First:** luôn tải bản mới từ mạng khi có internet rồi cập nhật cache `hsk-hub-shell-v6`; chỉ trả bản cache khi mất mạng (hỗ trợ mở app offline trên điện thoại).
- **Thanh trợ lý cài đặt (`#mobile-install-banner`):** chỉ hiển thị trên thiết bị di động chưa chạy ở chế độ `standalone`, tự phân loại ngữ cảnh (trình duyệt nhúng Zalo/Messenger/Facebook có nút **Chép link**, Android Chrome có nút **Cài App ngay** qua sự kiện `beforeinstallprompt`, iPhone Safari/Chrome iOS chỉ đúng biểu tượng **Chia sẻ ↑**).

---

## 7. Thiết kế Thuật toán & Cơ chế Xử lý Trọng tâm

### 7.1. Thuật toán ôn tập ngắt quãng SRS (`rateCurrentCard`)
Mỗi từ vựng `vocab.id` lưu trong `state.srs[id]` gồm `{ level, intervalDays, nextReview, lapses, lastRated }`:
- **`forgot` (Quên):** đặt `intervalDays = 0.007` (~10 phút), tăng biến đếm quên `lapses = prevLapses + 1`, hẹn ôn lại gần như tức thì.
- **`vague` (Mơ hồ):** nếu `prevInterval >= 1` thì `intervalDays = Math.max(1, Math.round(prevInterval * 1.5))`, ngược lại đặt `1` ngày.
- **`mastered` (Đã thuộc):** nếu `prevInterval >= 1` thì `intervalDays = Math.max(3, Math.round(prevInterval * 2.5))`, ngược lại đặt `3` ngày.
- Bộ đếm `dueCount` trên Dashboard đếm các thẻ chưa từng học hoặc có `nextReview <= Date.now()`.

### 7.2. Cơ chế gọi Gemini AI chịu lỗi (`postGemini` & `callGeminiJSON`)
- **Mặc định an toàn:** `useGrounding` được đặt mặc định là `false` để không tiêu hao hạn mức riêng của công cụ `google_search` trên gói miễn phí Gemini API.
- **Tự động hạ tải khi gặp lỗi công cụ:** trong `callGeminiJSON()`, nếu request có bật `tools: [{ google_search: {} }]` và nhận mã `429`, `403`, `400`, `404` hoặc thông báo chứa `tool`/`grounding`/`google_search`/`unsupported`/`quota`, hàm lập tức thử lại không kèm `tools`.
- **Chuyển model dự phòng (`FALLBACK_GEMINI_MODELS`):** trong `postGemini()`, khi nhận mã `503`, `429` hoặc `404`, hệ thống tự động thử lần lượt qua các model trong chuỗi `gemini-3.5-flash-lite` -> `gemini-3.6-flash` -> `gemini-3.7-flash` -> `gemini-3.8-flash`.
- **Chuẩn hóa JSON trả về:** bóc lớp vỏ Markdown (`stripMarkdownFences`) và fallback tách khối `{...}` hoặc `[...]` nếu mô hình chèn lời dẫn thừa.

### 7.3. Chuẩn hóa phát âm & Dọn dữ liệu đầu vào
- **`extractChineseForSpeech()`:** ở phần Cặp từ dễ nhầm lẫn, tự động tách bỏ phần chú thích/dịch nghĩa tiếng Việt trong ngoặc đơn và chỉ giữ lại ký tự Hán (`\u4e00-\u9fff`) cùng dấu câu tiếng Trung để bộ đọc phát âm tự nhiên, không đọc lẫn tiếng Việt.
- **`splitTextForAudioTts()`:** cắt đoạn văn dài theo dấu kết thúc câu (`。`, `！`, `？`, `;`) thành các đoạn `<= 150` ký tự để phát nối tiếp mượt mà qua `/tts` (giới hạn `200` ký tự mỗi request).

---

## 8. Thiết kế Bảo mật & Kiểm soát Truy cập

- **Bảo vệ khóa bí mật phía máy chủ:** `GEMINI_API_KEY` và `ADMIN_PASSWORD` được lưu hoàn toàn bằng Cloudflare Worker Secrets, không xuất hiện trong mã nguồn tải về trình duyệt người dùng.
- **Mã hóa mật khẩu người dùng:** sử dụng `PBKDF2` kết hợp `SHA-256` với `100.000` vòng lặp (ngưỡng tối đa cho phép trên Cloudflare Workers) và muối ngẫu nhiên 16 byte riêng cho mỗi người dùng (`crypto.getRandomValues`). Khi đăng nhập đối chiếu bằng hàm so sánh hằng thời gian `timingSafeEqual`.
- **Xác thực bằng Token ký HMAC-SHA256:** payload chứa định danh, vai trò (`user` hoặc `admin`) và hạn sử dụng (`7 ngày` cho User, `24 giờ` cho Admin); mọi thay đổi nhỏ ở token đều làm chữ ký không hợp lệ. Khóa ký User lấy từ `AUTH_SECRET` (hoặc dẫn xuất từ `ADMIN_PASSWORD`).
- **Bảo lưu tên tài khoản hệ thống:** `RESERVED_USERNAMES` (`admin`, `administrator`, `root`, `system`, `mod`, `moderator`, `guest`, `khach` và `DEFAULT_ADMIN_USERNAME`) bị chặn ở endpoint `/auth/register`.
- **Chống tấn công CORS & Lạm dụng tài nguyên:**
  - `isOriginAllowed()` chỉ chấp nhận `https://tntfelix.github.io`, `http://localhost:*`, `http://127.0.0.1:*` hoặc các domain khai báo trong `ALLOWED_ORIGINS`.
  - Giới hạn kích thước payload (`MAX_BODY_BYTES = 128 KB` cho API AI/Auth, `MAX_PROGRESS_BYTES = 256 KB` cho đồng bộ tiến độ).
  - Kiểm tra `ALLOWED_MODELS` ngăn người dùng ngoài gọi model tùy tiện; chặn các hành vi giả mạo quyền Admin bằng header `X-Admin-Scope: 1` (Worker bắt buộc xác minh Bearer Token Admin).
- **Chống XSS ở Frontend:** toàn bộ dữ liệu động (tên hiển thị, username, câu trả lời AI, dữ liệu người dùng nhập) đều đi qua hàm `escapeHtml()` trước khi chèn vào DOM.

---

## 9. Kiến trúc Triển khai & Hướng Phát triển

### 9.1. Quy trình triển khai hệ thống
- **Frontend (GitHub Pages):**
  - Chỉnh sửa và kiểm tra cú pháp (`node --check app.js`, `node --check sw.js`) + kiểm thử trình duyệt Desktop & Mobile.
  - Commit và push lên nhánh `main` của repository `TnTFelix/hsk-learning-hub`; GitHub Pages tự động build và phát hành tại `https://tntfelix.github.io/hsk-learning-hub/`.
- **Backend (Cloudflare Workers & D1):**
  - Cập nhật `worker/src/index.js` và đồng bộ vào `.cloudflare/output/v1/workers/default/bundle/index.js`.
  - Deploy bằng lệnh `cf deploy --prebuilt` tại thư mục `worker/`.
  - Quản lý secret bằng `npx wrangler secret put <TEN_SECRET> --name hsk-gemini-proxy` và truy vấn trực tiếp dữ liệu bằng `cf d1 query <DATABASE_ID> --sql "..."`.

### 9.2. Hướng phát triển mở rộng
- **Khôi phục mật khẩu tự động:** tích hợp gửi mã OTP qua email (Cloudflare Email Sending) để học viên tự lấy lại mật khẩu mà không cần Admin đặt lại thủ công.
- **Đồng bộ đa thiết bị nâng cao (Merge theo mốc thời gian):** hiện tại đăng nhập trên máy mới tải nguyên trạng bản lưu trên D1; có thể nâng cấp gộp thông minh theo `lastRated` từng thẻ SRS tương tự cơ chế `importLearningData()`.
- **Thống kê & Bảng xếp hạng nhóm học tập:** bổ sung trang tổng hợp chuỗi ngày học (`streak`) và số từ đã thuộc cho nhóm bạn cùng ôn thi.
- **Đóng gói ứng dụng Android/iOS gốc:** sử dụng `TWA` (Bubblewrap) hoặc `Capacitor` bọc PWA hiện có nếu có nhu cầu đưa lên cửa hàng ứng dụng và dùng nhận diện giọng nói native.
