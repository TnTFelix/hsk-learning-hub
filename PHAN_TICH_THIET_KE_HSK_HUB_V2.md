# TÀI LIỆU PHÂN TÍCH VÀ THIẾT KẾ HỆ THỐNG WEB (PHIÊN BẢN V2)

**Tên hệ thống:** HSK Learning & Practice Hub (HSK 1–6 · Chuẩn HSK 3.0 GF0025-2021)  
**Địa chỉ triển khai Frontend:** `https://tntfelix.github.io/hsk-learning-hub/` (commit `803bdb6`, Service Worker `hsk-hub-shell-v11`)  
**Địa chỉ API Gateway (Backend):** `https://hsk-gemini-proxy.ngcthnh-trn1628.workers.dev` (`schemaVersion: 3`, Cloudflare D1 `hsk-users-db`)  
**Tài liệu nền tham chiếu:** [PHAN_TICH_THIET_KE_WEB.md](file:///d:/h%E1%BB%8Dc%20HSK/PHAN_TICH_THIET_KE_WEB.md) (bản v1) & [HSK_HUB_DE_XUAT_PHAT_TRIEN_TOAN_DIEN.md](file:///d:/h%E1%BB%8Dc%20HSK/HSK_HUB_DE_XUAT_PHAT_TRIEN_TOAN_DIEN.md)  
**Ngày lập tài liệu:** 02/12/2026

---

## 1. Tổng quan hệ thống & So sánh tiến hóa kiến trúc (v1 -> v2)

### 1.1. Mục tiêu nâng cấp
Phiên bản **HSK Hub V2** chuyển đổi ứng dụng từ dạng nguyên khối (*monolith* chỉ có Flashcard/Viết nét/Ngữ pháp/Thi thử cơ bản) thành một **nền tảng học tiếng Trung toàn diện theo chuẩn HSK 3.0 (GF0025-2021)** từ HSK 1 đến HSK 6:
- Bổ sung hệ thống **Dashboard định hướng theo ngày**, **Kiểm tra đầu vào (Placement Test)**, **Lộ trình học theo Unit (Learning Path)**, **Phòng luyện Nghe (4 chế độ)**, **Phòng luyện Viết (3 chế độ & chấm AI 2 lớp)**, **Phân tích tiến độ (Analytics)** và **Thông báo mục tiêu tuần**.
- Chuẩn hóa toàn bộ khung cấp độ theo tiêu chuẩn **HSK 3.0 (`HSK30_STANDARDS`)**: HSK 1–3 thuộc giai đoạn **Sơ cấp** (`初等`), HSK 4–6 thuộc giai đoạn **Trung cấp** (`中等`), kèm chỉ tiêu từ vựng/chữ Hán/ngữ pháp và tuyên bố miễn trừ chứng chỉ chính thức.
- Tách mã nguồn thành các module độc lập (`data/`, `core/`, `services/`, `modules/`) hỗ trợ song song trình duyệt và Node.js để kiểm thử tự động (`22/22` unit tests).
- Mở rộng cơ sở dữ liệu Cloudflare D1 từ **2 bảng** lên **12 bảng** (qua 2 lượt migration `001` và `002`), bổ sung hệ thống **CMS học liệu HSK 3.0 động** cho Admin và xóa hoàn toàn việc nhập/lưu Gemini API Key ở trình duyệt.

### 1.2. Bảng so sánh tổng quan v1 vs v2

| Tiêu chí | Phiên bản v1 (Monolith) | Phiên bản v2 (Hiện tại) |
| :--- | :--- | :--- |
| Kiến trúc JS Frontend | 1 file `app.js` đơn (9.326 dòng) | Tách 6 module độc lập + `app.js` điều phối (5.967 dòng) |
| Phân chuẩn học liệu | Dán nhãn HSK 1–6 hỗn hợp | Chuẩn hóa **HSK 3.0 (GF0025-2021)** + `HSK30_STANDARDS` |
| Số bảng Cloudflare D1 | 2 bảng (`users`, `user_progress`) | 12 bảng (`users`, `user_progress` + 8 bảng `001` + 2 bảng CMS `002`) |
| API Endpoint Worker | 13 route | 24 route có xác thực + Gemini AI Proxy + `/tts` + `/content/published` |
| Bảo mật Gemini API Key | Có ô `#input-gemini-key` lưu ở `localStorage` | Loại bỏ khỏi frontend, 100% qua Cloudflare Worker Secrets |
| Lộ trình & Kỹ năng | 6 tab ngang cố định | 2 tầng điều hướng: 6 tab chính + `#skills-subnav` 6 kỹ năng chuyên sâu |
| Ngữ pháp & Từ vựng | Ngữ pháp text thuần, chỉ bộ từ sẵn | Sơ đồ cấu trúc, lỗi thường gặp, bài drill + bộ từ cá nhân `custom` |
| Service Worker Cache | `hsk-hub-shell-v6` | `hsk-hub-shell-v11` (cache đầy đủ `data/`, `core/`, `services/`, `modules/`) |
| Kiểm thử tự động | Chưa có bộ unit test | 5 test suite Node (`22/22 PASS`) + E2E Browser QA Desktop & Mobile |

### 1.3. Quy mô mã nguồn đã kiểm chứng thực tế

| Tệp / Module | Vai trò trong kiến trúc v2 | Số dòng | Dung lượng (bytes) |
| :--- | :--- | ---: | ---: |
| [index.html](file:///d:/h%E1%BB%8Dc%20HSK/index.html) | Giao diện HTML5 PWA Shell, 6 tab chính, 6 skill panel, 7 modal, auth gate | 1.140 | 49.520 |
| [style.css](file:///d:/h%E1%BB%8Dc%20HSK/style.css) | Hệ thống thiết kế Modern Minimal, responsive (`900px`, `600px`), Motion Design | 4.345 | 81.133 |
| [app.js](file:///d:/h%E1%BB%8Dc%20HSK/app.js) | Bộ điều phối trung tâm, trạng thái, SRS Flashcards, Grammar, Reading, Mock Test | 5.967 | 229.892 |
| [data/hsk-data.js](file:///d:/h%E1%BB%8Dc%20HSK/data/hsk-data.js) | Kho từ vựng (686 từ), ánh xạ ID cũ (582), 30 ngữ pháp, `HSK30_STANDARDS` | 3.833 | 357.587 |
| [modules/platform-ui.js](file:///d:/h%E1%BB%8Dc%20HSK/modules/platform-ui.js) | Render Dashboard, Learning Path, Listening/Writing Lab, Analytics, Admin Console | 2.113 | 89.580 |
| [core/srs-engine.js](file:///d:/h%E1%BB%8Dc%20HSK/core/srs-engine.js) | Thuật toán SRS đa khía cạnh, hợp nhất đa thiết bị, thống kê & thông báo | 880 | 35.082 |
| [core/curriculum-engine.js](file:///d:/h%E1%BB%8Dc%20HSK/core/curriculum-engine.js) | Ngân hàng 12 câu Placement Test & sinh Unit/Mini-Quiz cho HSK 1–6 | 443 | 16.067 |
| [services/audio-service.js](file:///d:/h%E1%BB%8Dc%20HSK/services/audio-service.js) | Lọc chữ Hán đọc chuẩn, cắt đoạn 150 ký tự, nhận diện WebView & fallback `/tts` | 242 | 7.419 |
| [services/ai-service.js](file:///d:/h%E1%BB%8Dc%20HSK/services/ai-service.js) | Bóc tách JSON an toàn, validate schema AI, prompt chấm viết HSK 3.0 2 lớp | 207 | 8.586 |
| [sw.js](file:///d:/h%E1%BB%8Dc%20HSK/sw.js) | Service Worker PWA (`CACHE_NAME = 'hsk-hub-shell-v11'`), chiến lược Network-First | 66 | 1.796 |
| [manifest.webmanifest](file:///d:/h%E1%BB%8Dc%20HSK/manifest.webmanifest) | Cấu hình PWA (`standalone`, icon `192`, `512`, `maskable`) | 32 | 795 |
| [worker/src/index.js](file:///d:/h%E1%BB%8Dc%20HSK/worker/src/index.js) | Cloudflare Worker API Gateway v3 (Auth, D1, CMS, Analytics, Gemini Proxy, TTS) | 1.933 | 74.044 |
| [worker/cloudflare.config.ts](file:///d:/h%E1%BB%8Dc%20HSK/worker/cloudflare.config.ts) | Cấu hình Cloudflare Worker & binding D1 `DB` (`hsk-users-db`) | 25 | 503 |
| [worker/migrations/001_learning_platform.sql](file:///d:/h%E1%BB%8Dc%20HSK/worker/migrations/001_learning_platform.sql) | Migration đợt 1 mở rộng 8 bảng nền tảng học tập & phân tích | 100 | 3.192 |
| [worker/migrations/002_cms_content_tables.sql](file:///d:/h%E1%BB%8Dc%20HSK/worker/migrations/002_cms_content_tables.sql) | Migration đợt 2 tạo `cms_items` và `content_versions` chuẩn HSK 3.0 | 28 | 960 |

---

## 2. Phân tích yêu cầu chức năng & Ma trận phân quyền (RBAC)

### 2.1. Ma trận phân quyền theo 3 tác nhân
Hệ thống vẫn giữ chốt chặn `<body class="auth-locked">` hiển thị toàn màn hình `#auth-gate-screen` khi chưa có phiên hợp lệ, nhưng mở rộng quyền chủ động dữ liệu cá nhân cho Học viên và tách riêng Console quản trị cho Admin:

| Nhóm chức năng | Khách chưa đăng nhập | Học viên (`User`) | Quản trị viên (`Admin`) |
| :--- | :---: | :---: | :---: |
| Xem cổng Đăng nhập / Đăng ký (`#auth-gate-screen`) | Có | Không (đã mở khóa) | Không (đã mở khóa) |
| Đăng ký tài khoản mới (`POST /auth/register`) | Có | Không | Không |
| Học 6 tab chính & 6 phân hệ kỹ năng HSK 1–6 | Không | Có | Có |
| Làm bài đánh giá đầu vào (`#modal-placement`) & lưu lịch sử | Không | Có | Có |
| Thêm từ vào **Bộ từ cá nhân** (`custom`) & lưu SRS | Không | Có | Có |
| Xuất / Nhập dữ liệu cá nhân JSON (`#btn-user-export-json`, `#btn-user-import-json`) | Không | Có | Có |
| Đồng bộ đám mây đa thiết bị (`GET/PUT /user/progress`) & đổi mật khẩu | Không | Có | Ẩn (`admin` dùng console riêng) |
| Chọn Model AI & Grounding (`#modal-api`, không chứa ô nhập API Key) | Không | Ẩn (`.admin-only`) | Có |
| Quản lý người dùng D1 (`#modal-admin-users`: tìm kiếm, đặt lại MK, xóa) | Không | Ẩn (`.admin-only`) | Có |
| Quản trị nâng cao (`#modal-admin-console`: duyệt AI, CMS HSK 3.0, audit log, thống kê AI) | Không | Ẩn (`.admin-only`) | Có |

### 2.2. Bản đồ cấu trúc giao diện 2 tầng & 7 Modal

1. **6 Tab chính (`#main-tabs`):**
   - `dashboard` (`#panel-dashboard`): Trung tâm hành động theo ngày (mục tiêu phút/thẻ, số thẻ SRS đến hạn, gợi ý bước tiếp theo, thông báo mục tiêu tuần).
   - `learn` (`#panel-learn`): Lộ trình học tuần tự theo từng Unit (`curriculum-engine.js`), mở khóa Unit kế tiếp sau khi hoàn thành Mini-Quiz.
   - `flashcards` (`#panel-flashcards`): Học từ vựng & SRS đa khía cạnh (`due`, `all`, `hard`, `mastered`, `custom`), lọc chủ đề, `#custom-vocab-box` thêm từ cá nhân (`#btn-add-custom-vocab`), lật thẻ 3D kèm lịch sử mặt sau (`#fc-back-histories`).
   - `skills` (kích hoạt thanh phụ `#skills-subnav` gồm 6 kỹ năng):
     - `listening` (`#panel-listening`): 4 chế độ **Nghe & Chọn đáp án (`mcq`)**, **Nghe điền từ còn thiếu (`cloze`)**, **Nghe & Sắp xếp câu (`reorder`)**, **Nghe & Chép chính tả (`dictation`)**; tự ghi câu sai vào Sổ lỗi sai.
     - `chat` (`#panel-chat`): Hội thoại AI 1-1 theo 8 kịch bản (`CHAT_SCENARIOS`) hoặc chủ đề tùy chỉnh, thu âm giọng nói, gợi ý trả lời mẫu và tổng kết sửa lỗi.
     - `news` (`#panel-news`): Đọc bài theo trình độ & chủ đề, bấm trực tiếp từ `.lookup-word` để mở popover tra nghĩa/nghe/lưu SRS (`#news-lookup-popover`), bộ đếm thời gian đọc (`#news-read-timer`) và ô tự tóm tắt (`#btn-news-save-summary`).
     - `writinglab` (`#panel-writinglab`): 3 chế độ **Viết câu (`sentence`)**, **Sắp xếp từ (`reorder`)**, **Điền từ (`fill_blank`)**; AI chấm điểm tách biệt **Lỗi sai chắc chắn (`definiteErrors`)** và **Gợi ý diễn đạt tự nhiên (`styleSuggestions`)**.
     - `writing` (`#panel-writing`): Luyện viết chữ Hán bằng **Hanzi Writer**, bổ sung chế độ **Viết theo trí nhớ ẩn nét mờ (`#btn-hw-memory-quiz`)** và huy hiệu lịch sử nét viết (`#hw-history-badge`).
     - `grammar` (`#panel-grammar`): Hiển thị sơ đồ khối cấu trúc (`.grammar-diagram`), hộp đối chiếu lỗi sai thường gặp (`.grammar-mistake-box`), bài tập thực hành chấm trực tiếp (`.grammar-drill`) và bảng cặp từ dễ nhầm lẫn.
   - `mocktest` (`#panel-mocktest`): Phòng thi thử hỗ trợ cả bấm giờ chuẩn và chế độ **luyện tập không giới hạn thời gian (`untimed`)**, tuyên bố chuẩn HSK 3.0 (`.hsk30-note`), biểu đồ lịch sử điểm (`#mock-score-history`) và Sổ lỗi sai.
   - `analytics` (`#panel-analytics`): 4 thẻ KPI tổng quan (`.analytics-kpi-grid`), đồng bộ số liệu 7 ngày / 30 ngày từ D1 `/user/analytics` và bảng tiến độ đối chiếu mục tiêu **HSK 3.0 (`HSK30_STANDARDS`)**.

2. **7 Modal hệ thống:**
   - `#modal-user-auth`: Hồ sơ học viên, trạng thái đồng bộ D1, nút Xuất/Nhập JSON cá nhân, đổi mật khẩu và đăng xuất.
   - `#modal-placement`: Bài đánh giá năng lực 12 câu, disclaimer HSK 3.0 và lịch sử các lần kiểm tra (`.placement-history-box`).
   - `#modal-unit-lesson`: Không gian học chi tiết từng Unit trong Lộ trình & Mini-Quiz mở khóa.
   - `#modal-notifications`: Trung tâm thông báo ôn tập SRS, chuỗi ngày học và mục tiêu tuần.
   - `#modal-api`: Cấu hình Proxy URL, chọn model Gemini và Grounding (Admin-only, không có ô nhập API Key).
   - `#modal-admin-users`: Danh sách học viên D1, bộ lọc tìm kiếm, 6 chỉ số tiến độ, đặt lại mật khẩu và xóa tài khoản.
   - `#modal-admin-console`: Bảng quản trị 4 tab (`reviews` duyệt học liệu AI, `cms` quản trị học liệu HSK 3.0 trên D1, `audit` nhật ký Admin, `aiusage` thống kê sử dụng AI).

---

## 3. Kiến trúc tổng thể hệ thống

### 3.1. Sơ đồ kiến trúc 3 tầng (Client PWA — Edge Gateway — Data & AI)

```mermaid
flowchart TD
    U["Nguoi hoc / Quan tri vien"] --> PWA["Client PWA Zero-Build (GitHub Pages)"]
    PWA -->|"Cache Network-First (hsk-hub-shell-v11)"| SW["sw.js & manifest.webmanifest"]
    PWA -->|"Kho du lieu & Thuat toan"| CORE["hsk-data.js + srs-engine.js + curriculum-engine.js"]
    PWA -->|"Giao dien & Dich vu"| UI["app.js + platform-ui.js + audio-service.js + ai-service.js"]
    UI -->|"HTTPS REST + Bearer HMAC Token"| GW["Cloudflare Worker v3 (hsk-gemini-proxy)"]
    GW -->|"Auth, Progress, Analytics, CMS"| D1["Cloudflare D1 (hsk-users-db: 12 bang)"]
    GW -->|"Secrets: GEMINI_API_KEY"| GEM["Google Gemini API v1beta"]
    GW -->|"GET /tts proxy audio/mpeg"| TTS["Google TTS & Youdao TTS"]
```

### 3.2. Kiến trúc module hóa phía Frontend (Dual-Target UMD-like Pattern)
Mọi module trong `data/`, `core/`, `services/`, `modules/` đều dùng IIFE xuất đồng thời cho Node.js (`module.exports`) và trình duyệt (`window.*`), giúp 100% logic nghiệp vụ có thể chạy kiểm thử bằng `node --test` mà không cần bundler:

| Module | Biến toàn cục trên Browser | Trách nhiệm cốt lõi |
| :--- | :--- | :--- |
| [data/hsk-data.js](file:///d:/học%20HSK/data/hsk-data.js) | `HSK_DEFAULT_DATA`, `HSK30_STANDARDS`, `HSK_LEGACY_VOCAB_ID_MAP` | Cung cấp seed HSK 1–6, ngưỡng chuẩn GF0025-2021, bảng ánh xạ ID cũ và hàm `makeStableExtraVocabId` |
| [core/srs-engine.js](file:///d:/học%20HSK/core/srs-engine.js) | `window.HSKCore` | Quản lý cấu trúc `state`, thuật toán SRS đa khía cạnh, hợp nhất thiết bị (`mergeLearningStates`), tính analytics & thông báo |
| [core/curriculum-engine.js](file:///d:/học%20HSK/core/curriculum-engine.js) | `window.HSKCurriculum` | Chứa 12 câu Placement Test, đánh giá trình độ khuyến nghị và sinh danh sách Unit theo từng cấp độ HSK |
| [services/audio-service.js](file:///d:/học%20HSK/services/audio-service.js) | `window.HSKAudio` | Tách chuỗi tiếng Trung, chia đoạn tối đa 150 ký tự, phát Web Speech hoặc fallback `/tts` trên Zalo/Messenger WebView |
| [services/ai-service.js](file:///d:/học%20HSK/services/ai-service.js) | `window.HSKAiService` | Bóc JSON từ text/markdown fence, chuẩn hóa đầu ra AI (`validateAiOutput`) và sinh prompt chuẩn HSK 3.0 |
| [modules/platform-ui.js](file:///d:/học%20HSK/modules/platform-ui.js) | `window.HSKPlatformUI` | Render Dashboard, Lộ trình, Listening/Writing Lab, Analytics, Placement Modal, Notifications và Admin Console 4 tab |
| [app.js](file:///d:/học%20HSK/app.js) | IIFE nội bộ (`HSKHub`) | Gắn kết DOM, điều phối auth/sync, nạp CMS `/content/published`, xử lý Flashcards/HanziWriter/Grammar/Reading/Chat/Mock Test |

---

## 4. Thiết kế Cơ sở dữ liệu & Mô hình dữ liệu

### 4.1. Lược đồ Cơ sở dữ liệu Cloudflare D1 (`hsk-users-db` — 12 bảng)

Hệ thống giữ nguyên 2 bảng gốc (`users`, `user_progress`) và mở rộng thêm 8 bảng ở [001_learning_platform.sql](file:///d:/học%20HSK/worker/migrations/001_learning_platform.sql) cùng 2 bảng CMS ở [002_cms_content_tables.sql](file:///d:/học%20HSK/worker/migrations/002_cms_content_tables.sql):

```mermaid
erDiagram
    USERS ||--o| USER_PROGRESS : "1-to-0..1 state_json"
    USERS ||--o| USER_PROFILES : "1-to-0..1 muc tieu"
    USERS ||--o{ PLACEMENT_ATTEMPTS : "lich su dau vao"
    USERS ||--o{ STUDY_SESSIONS : "phien hoc theo ky nang"
    USERS ||--o{ SRS_REVIEWS : "nhat ky on tap SRS"
    USERS ||--o{ USER_MISTAKES : "so loi sai dong bo"

    USERS {
        TEXT id PK
        TEXT username UK
        TEXT display_name
        TEXT password_hash
        TEXT password_salt
        TEXT role
        INTEGER created_at
        INTEGER updated_at
    }
    USER_PROGRESS {
        TEXT user_id PK
        TEXT state_json
        INTEGER updated_at
    }
    USER_PROFILES {
        TEXT user_id PK
        INTEGER current_level
        INTEGER target_level
        INTEGER daily_goal_minutes
        INTEGER daily_goal_cards
        INTEGER weekly_goal_days
        TEXT learning_focus
        INTEGER onboarding_completed
        INTEGER updated_at
    }
    PLACEMENT_ATTEMPTS {
        TEXT id PK
        TEXT user_id FK
        INTEGER recommended_level
        INTEGER score
        INTEGER total
        TEXT breakdown_json
        INTEGER created_at
    }
    STUDY_SESSIONS {
        TEXT id PK
        TEXT user_id FK
        TEXT skill
        INTEGER level
        INTEGER duration_sec
        INTEGER items_count
        REAL accuracy
        INTEGER created_at
    }
    SRS_REVIEWS {
        TEXT id PK
        TEXT user_id FK
        TEXT vocab_id
        TEXT facet
        TEXT rating
        REAL interval_days
        INTEGER created_at
    }
    USER_MISTAKES {
        TEXT id PK
        TEXT user_id FK
        TEXT category
        TEXT skill
        INTEGER level
        TEXT prompt
        TEXT correct_answer
        TEXT user_answer
        INTEGER resolved
        INTEGER created_at
        INTEGER updated_at
    }
    CMS_ITEMS {
        TEXT id PK
        INTEGER level
        TEXT item_type
        TEXT topic
        TEXT title
        TEXT payload_json
        TEXT source_label
        TEXT status
        INTEGER version
        TEXT updated_by
        INTEGER created_at
        INTEGER updated_at
    }
    CONTENT_VERSIONS {
        TEXT id PK
        INTEGER level
        TEXT version_tag
        TEXT summary
        TEXT published_by
        INTEGER created_at
    }
    CONTENT_REVIEWS {
        TEXT id PK
        INTEGER level
        TEXT content_type
        TEXT title
        TEXT payload_json
        TEXT status
        TEXT created_by
        TEXT reviewed_by
        INTEGER created_at
        INTEGER updated_at
    }
    AI_USAGE_LOGS {
        TEXT id PK
        TEXT actor_id
        TEXT actor_role
        TEXT feature
        TEXT model
        INTEGER status_code
        INTEGER latency_ms
        INTEGER created_at
    }
    ADMIN_AUDIT_LOGS {
        TEXT id PK
        TEXT admin_actor
        TEXT action
        TEXT target_type
        TEXT target_id
        TEXT detail_json
        INTEGER created_at
    }
```

Các chỉ mục (index) tối ưu truy vấn theo thời gian và cấp độ trên D1:
- `idx_placement_user_time` trên `placement_attempts (user_id, created_at DESC)`
- `idx_sessions_user_time` trên `study_sessions (user_id, created_at DESC)`
- `idx_srs_reviews_user_time` trên `srs_reviews (user_id, created_at DESC)`
- `idx_user_mistakes_user_time` trên `user_mistakes (user_id, updated_at DESC)`
- `idx_ai_usage_time` trên `ai_usage_logs (created_at DESC)`
- `idx_content_reviews_status_time` trên `content_reviews (status, updated_at DESC)`
- `idx_admin_audit_time` trên `admin_audit_logs (created_at DESC)`
- `idx_cms_items_lvl_status` trên `cms_items (level, status, updated_at DESC)`
- `idx_content_versions_lvl_time` trên `content_versions (level, created_at DESC)`

### 4.2. Chuẩn dữ liệu HSK 3.0 (`GF0025-2021`) & Kho học liệu Offline

Bảng chuẩn hóa đối chiếu giữa chỉ tiêu chính thức **HSK 3.0 (`HSK30_STANDARDS`)** và dữ liệu seed tích hợp sẵn trong [data/hsk-data.js](file:///d:/h%E1%BB%8Dc%20HSK/data/hsk-data.js):

| Cấp độ | Giai đoạn HSK 3.0 (`band`) | Mục tiêu từ (`targetVocab`) | Mục tiêu chữ Hán (`targetHanzi`) | Mục tiêu ngữ pháp (`targetGrammar`) | Từ vựng seed sẵn | Ngữ pháp seed | Cặp dễ nhầm | Câu thi thử | Bài đọc mẫu |
| :---: | :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| HSK 1 | Sơ cấp – Cấp 1 (HSK 3.0) | 500 | 300 | 48 | 259 | 6 | 3 | 10 | 2 |
| HSK 2 | Sơ cấp – Cấp 2 (HSK 3.0) | 1.272 | 600 | 102 | 151 | 6 | 4 | 10 | 2 |
| HSK 3 | Sơ cấp – Cấp 3 (HSK 3.0) | 2.245 | 900 | 210 | 106 | 6 | 3 | 10 | 2 |
| HSK 4 | Trung cấp – Cấp 4 (HSK 3.0) | 3.245 | 1.200 | 286 | 62 | 4 | 3 | 6 | 1 |
| HSK 5 | Trung cấp – Cấp 5 (HSK 3.0) | 4.316 | 1.500 | 357 | 54 | 4 | 3 | 6 | 1 |
| HSK 6 | Trung cấp – Cấp 6 (HSK 3.0) | 5.456 | 1.800 | 424 | 54 | 4 | 3 | 6 | 1 |
| **Tổng** | **6 cấp độ** | **5.456** | **1.800** | **424** | **686** | **30** | **19** | **48** | **9** |

- Mỗi điểm ngữ pháp trong 30 mục seed đều được chuẩn hóa thêm `structureDiagram` (mảng khối công thức), `commonMistake` (`wrong`, `right`, giải thích) và `drill` (câu hỏi trắc nghiệm kiểm tra ngay).
- 582 từ mở rộng legacy được ánh xạ an toàn sang ID băm FNV-1a ổn định qua `HSK_LEGACY_VOCAB_ID_MAP`.
- Dữ liệu CMS được Admin tạo trên D1 (`/admin/cms/items`) sẽ được client tải tự động từ `GET /content/published` và hợp nhất vào kho học liệu khi chạy.

### 4.3. Mô hình lưu trữ Client (`localStorage`)
- **Trạng thái học theo từng tài khoản:** khóa `hsk_hub_state_user_<username>` (hoặc `hsk_hub_state_v1` cho phiên mặc định/Admin).
- **Cấu trúc `state` v2 chuẩn hóa bởi `normalizeStateObject` trong [core/srs-engine.js](file:///d:/học%20HSK/core/srs-engine.js):**
  - `activeLevel`, `activeTopic`, `hidePinyin`, `hideMeaning`, `updatedAt`.
  - `streak`: `{ count, lastStudyDate }`.
  - `profile`: `{ currentLevel, targetLevel, dailyGoalMinutes, dailyGoalCards, weeklyGoalDays, learningFocus, onboardingCompleted }`.
  - `placementHistory`: danh sách tối đa 20 lượt kiểm tra đầu vào gần nhất.
  - `writingHistory`: map theo chữ Hán `{ count, lastPracticed }`.
  - `readingHistory`: map theo mã bài đọc `{ summary, readSec, count, completedAt }`.
  - `completedLessons`, `studyLog`, `notifications: { readIds, dismissedIds }`.
  - `srs`, `masteredGrammar`, `mockScores`, `mistakes`, `deletedMistakeIds`, `customContent`, `chatSessions`.
- **Khóa phiên & cấu hình:** `hsk_hub_user_session_v1`, `hsk_hub_admin_session_v1`, `hsk_hub_api_config_v1` (chỉ lưu `proxyUrl`, `model`, `useGrounding` — không lưu `apiKey`), `hsk_install_banner_dismissed_v1`.

---

## 5. Thiết kế API Backend (Cloudflare Worker v3)

### 5.1. Danh mục 24 Endpoint HTTP trong [worker/src/index.js](file:///d:/học%20HSK/worker/src/index.js)

| Nhóm | Phương thức & Đường dẫn | Quyền truy cập | Chức năng chính |
| :--- | :--- | :--- | :--- |
| Hệ thống | `GET /`, `GET /health` | Công khai | Trả `schemaVersion: 3`, trạng thái Secret/D1 và danh sách `allowedModels` |
| Âm thanh | `GET /tts` | Công khai | Proxy tải `audio/mpeg` (Google TTS -> Youdao TTS) chống lỗi WebView |
| Xác thực | `POST /auth/admin`, `GET /auth/verify` | Công khai / Bearer | Đăng nhập Admin nhanh và kiểm tra tính hợp lệ của token Admin |
| Xác thực | `POST /auth/register`, `POST /auth/login`, `GET /auth/me`, `POST /auth/logout`, `POST /auth/change-password` | Công khai / Bearer | Đăng ký tài khoản D1, đăng nhập hợp nhất User/Admin, kiểm tra phiên & đổi MK |
| Học viên | `GET/PUT /user/progress` | Bearer User | Tải và lưu đồng bộ `state_json` (kiểm tra dung lượng hợp lệ) |
| Học viên | `GET/PUT /user/profile` | Bearer User | Đọc & cập nhật mục tiêu học tập trong `user_profiles` |
| Học viên | `GET/POST /user/placement` | Bearer User | Lưu và tra cứu lịch sử `placement_attempts` |
| Học viên | `POST /user/sessions` | Bearer User | Ghi nhật ký phiên học kỹ năng vào `study_sessions` |
| Học viên | `POST /user/srs-review` | Bearer User | Ghi log từng lượt đánh giá SRS vào `srs_reviews` |
| Học viên | `GET/POST /user/mistakes`, `PUT/DELETE /user/mistakes/:id` | Bearer User | CRUD sổ lỗi sai trong bảng `user_mistakes` |
| Học viên | `GET /user/analytics` | Bearer User | Tổng hợp chỉ số 7 ngày / 30 ngày (`retentionRate7d`, `totalReviews7d`, `totalStudyMinutes30d`) |
| Học liệu | `GET /content/published` | Công khai | Trả danh sách học liệu CMS đã xuất bản từ `cms_items` để client nạp động |
| Quản trị | `GET /admin/users`, `POST /admin/users/delete`, `POST /admin/users/reset-password` | Bearer Admin | Quản lý học viên trên D1 kèm số liệu tổng hợp |
| Quản trị | `GET/POST /admin/content-reviews`, `PUT/DELETE /admin/content-reviews/:id` | Bearer Admin | Quy trình duyệt học liệu do AI sinh ra trước khi dùng |
| Quản trị | `GET /admin/audit-logs`, `GET /admin/ai-usage` | Bearer Admin | Truy vết thao tác quản trị (`admin_audit_logs`) & thống kê AI (`ai_usage_logs`) |
| Quản trị | `GET/POST /admin/cms/items`, `PUT/DELETE /admin/cms/items/:id` | Bearer Admin | Thêm, sửa, xóa học liệu CMS chuẩn HSK 3.0 trực tiếp trên D1 |
| Quản trị | `GET/POST /admin/cms/versions`, `DELETE /admin/cms/versions/:id` | Bearer Admin | Quản lý phiên bản xuất bản học liệu theo cấp độ HSK |
| AI Proxy | `POST /*` (Proxy mặc định) | Bearer User / Admin | Chuyển tiếp prompt tới Gemini `v1beta` dùng `GEMINI_API_KEY`, ghi log `ai_usage_logs` |

### 5.2. Luồng tương tác đồng bộ tiến độ & xuất bản học liệu CMS

```mermaid
sequenceDiagram
    actor HV as Hoc vien (Browser)
    actor AD as Quan tri vien
    participant APP as HSK Hub Client
    participant WK as Cloudflare Worker v3
    participant DB as D1 Database

    HV->>APP: Dang nhap & hoc Flashcards / Nghe / Doc
    APP->>WK: PUT /user/progress + POST /user/srs-review
    WK->>DB: Cap nhat user_progress va ghi srs_reviews
    APP->>WK: GET /user/analytics
    WK->>DB: Tong hop 7 ngay va 30 ngay
    DB-->>APP: retentionRate7d, totalStudyMinutes30d

    AD->>APP: Mo Admin Console -> Tab CMS (HSK 3.0)
    AD->>APP: Tao / sua hoc lieu moi
    APP->>WK: POST /admin/cms/items (Bearer Admin)
    WK->>DB: INSERT cms_items + admin_audit_logs
    DB-->>APP: HTTP 201 OK
    APP->>WK: GET /content/published
    WK-->>APP: Tra danh sach hoc lieu HSK 3.0 moi cap nhat
```

---

## 6. Thiết kế Giao diện (UI/UX), Motion Design, Responsive & PWA

### 6.1. Nguyên tắc giao diện & Phân cấp thông tin
- Phong cách **Modern Minimal** nền sáng tập trung vào khả năng đọc chữ Hán rõ nét, dùng biến CSS tập trung và hiển thị đồng bộ trên tất cả phân hệ mới (`.grammar-diagram`, `.grammar-mistake-box`, `.grammar-drill`, `.news-lookup-popover`, `.score-history-bars`, `.analytics-kpi-grid`, `.cms-form-card`, `.hsk30-note`).
- Đầy đủ trạng thái giao diện: loading, rỗng (empty state), thông báo thành công/lỗi và banner cảnh báo chuẩn HSK 3.0.

### 6.2. Responsive & Hỗ trợ di động
- Media queries chuẩn tại `@media (max-width: 900px)` (tablet) và `@media (max-width: 600px)` (điện thoại): thu gọn lưới KPI thành 2 cột, co dãn linh hoạt sơ đồ ngữ pháp, cuộn ngang gọn biểu đồ điểm thi thử.
- Đã kiểm chứng thực tế trên viewport Mobile `390x844` across 5 màn hình chính (`overview`, `flashcards`, `skills`, `mocktest`, `analytics`) với `0px` tràn ngang (*horizontal overflow*).

### 6.3. Motion Design & PWA Offline
- Hiệu ứng lật thẻ 3D mượt mà, thanh tiến độ và xuất hiện hộp tra từ tôn trọng cài đặt hệ điều hành thông qua `@media (prefers-reduced-motion: reduce)`.
- Service Worker [sw.js](file:///d:/h%E1%BB%8Dc%20HSK/sw.js) dùng `CACHE_NAME = 'hsk-hub-shell-v11'`, cache trước toàn bộ tệp shell (`index.html`, `style.css`, `app.js`, `data/hsk-data.js`, `core/*`, `services/*`, `modules/*`, `manifest.webmanifest`, `icons/*`) theo chiến lược **Network-First** (ưu tiên bản mới khi có mạng, fallback cache khi mất mạng).

---

## 7. Thiết kế Thuật toán & Cơ chế Xử lý Trọng tâm

### 7.1. Thuật toán SRS đa khía cạnh (`core/srs-engine.js`)
- Hàm `computeSrsRating(prev, rating, now, facet)` theo dõi cả tổng thể lẫn từng khía cạnh ghi nhớ (`meaning`, `listening`, `reading`, `writing` qua `facets`):
  - `forgot`: đặt `intervalDays = 0.007` (~10 phút), tăng `lapses`, đưa thẻ vào danh sách cần ôn gấp.
  - `vague`: bắt đầu `1` ngày hoặc nhân `1.5` (`Math.round(prevInterval * 1.5)`).
  - `mastered`: bắt đầu `3` ngày hoặc nhân `2.5` (`Math.round(prevInterval * 2.5)`).
- Hàm `computeDailyPlan` và `computeSkillAnalytics` tính tỷ lệ duy trì trí nhớ (`retentionRate`), tỷ lệ ôn đúng hạn (`onTimeRate`), tổng số phút học (`totalStudyMinutes`) và số chữ Hán đã luyện viết (`writtenCharsCount`).

### 7.2. Thuật toán hợp nhất dữ liệu đa thiết bị (`mergeLearningStates`)
- **SRS & Ánh xạ ID cũ:** tự động chuyển đổi 582 ID cũ qua `migrateSrsRecords`, khi xung đột giữa 2 thiết bị sẽ chọn bản ghi có `lastRated` mới hơn.
- **Tombstone sổ lỗi sai:** dùng `deletedMistakeIds` để đảm bảo lỗi đã xóa trên thiết bị A không bị hồi sinh khi đồng bộ với thiết bị B, trừ khi người dùng làm sai lại sau thời điểm xóa (`wrongAt > deletedAt`).
- **Lịch sử viết nét & đọc hiểu (`mergeHist`):** hợp nhất `writingHistory` (theo `lastPracticed`) và `readingHistory` (theo `completedAt`), đồng thời giữ `count = Math.max(...)`.
- **Giới hạn payload đồng bộ (`prepareCloudSyncPayload`):** tự động cắt bớt lịch sử hội thoại AI quá dài để đảm bảo JSON đồng bộ luôn `< 220 KB` (dưới ngưỡng 256 KB của D1 `user_progress`), không làm rơi dữ liệu SRS/Ngữ pháp/Điểm thi.

### 7.3. Chuẩn hóa đầu ra AI & Chấm viết 2 lớp (`services/ai-service.js`)
- Hàm `extractJsonFromText` xử lý sạch phản hồi AI có markdown code fence hoặc văn bản thừa xung quanh JSON.
- Hàm `buildWritingGradingPrompt` yêu cầu Gemini chấm theo chuẩn **HSK 3.0 (GF0025-2021)** và bắt buộc tách phản hồi qua `validateAiOutput('writingFeedback', ...)` thành 2 mảng độc lập:
  - `definiteErrors`: lỗi sai ngữ pháp/trật tự từ/dùng từ sai chắc chắn.
  - `styleSuggestions`: gợi ý nâng cao giúp câu tự nhiên hơn (không tính là lỗi sai).

### 7.4. Phát âm đa nền tảng & WebView Fallback (`services/audio-service.js`)
- Hàm `extractChineseForSpeech` lọc bỏ Pinyin/nghĩa tiếng Việt để giọng đọc chỉ phát phần chữ Hán; tự động tách câu dài thành từng đoạn tối đa `150` ký tự.
- Khi phát hiện môi trường WebView nhúng (Zalo/Messenger) hoặc `SpeechSynthesis` thiếu/lỗi, hệ thống tự chuyển mượt sang phát `<audio>` qua endpoint `GET /tts` của Cloudflare Worker.

---

## 8. Thiết kế Bảo mật & Kiểm soát Truy cập

- **Loại bỏ hoàn toàn API Key ở Frontend:** trường `#input-gemini-key` đã bị gỡ khỏi `#modal-api` và logic `app.js` không còn đọc/lưu `apiKey` ở `localStorage`. Mọi truy vấn Gemini AI đều đi qua Worker sử dụng `env.GEMINI_API_KEY`.
- **Xác thực mật khẩu an toàn:** băm mật khẩu học viên bằng **PBKDF2-SHA256** kết hợp muối ngẫu nhiên **16 byte** cho từng tài khoản trong D1 `users`.
- **Phiên làm việc ký HMAC:** token người dùng (7 ngày) và Admin (24 giờ) được ký bằng `AUTH_SECRET` lưu trong Cloudflare Secrets.
- **Kiểm toán & Chống lạm dụng:** mọi thao tác nhạy cảm của Admin ghi vào `admin_audit_logs`; mọi lượt gọi Gemini API ghi vào `ai_usage_logs`.
- **Tách sạch tài nguyên triển khai Public:** quy trình đồng bộ lên nhánh `main` GitHub Pages chỉ đẩy mã nguồn runtime (`index.html`, `style.css`, `app.js`, `sw.js`, `manifest.webmanifest`, `icons/`, `data/`, `core/`, `services/`, `modules/`), loại trừ hoàn toàn `.bak`, `tests/`, `worker/` và tệp `.md`.

---

## 9. Kiểm thử, Triển khai & Bảo trì

### 9.1. Kết quả kiểm thử tự động & E2E đã xác nhận
- **Kiểm tra cú pháp (`node --check`):** 9/9 tệp JS (`app.js`, `sw.js`, `data/hsk-data.js`, `core/srs-engine.js`, `core/curriculum-engine.js`, `services/audio-service.js`, `services/ai-service.js`, `modules/platform-ui.js`, `worker/src/index.js`) đạt 0 lỗi.
- **Unit Tests (`node --test tests/*.test.mjs`):** **22/22 test pass** trên **5 suites** (`ai-service.test.mjs`, `audio-service.test.mjs`, `curriculum-engine.test.mjs`, `hsk-data.test.mjs`, `srs-engine.test.mjs`).
- **E2E Browser QA (Desktop `1280x800` & Mobile `390x844`):** **15/15 hạng mục đạt PASS**, 0 lỗi console/page error, 0 request HTTP `>= 400`, 0 tràn ngang trên màn hình điện thoại; đã kiểm thử tạo/xóa học liệu CMS trên D1 (`HTTP 201` / `HTTP 204`) và dọn sạch user test.

### 9.2. Quy trình triển khai & bảo trì chuẩn
1. **Chỉnh sửa dữ liệu/logic cục bộ:** luôn kiểm tra bằng `node --check` và `node --test "d:\học HSK\tests\*.test.mjs"`.
2. **Thay đổi Backend / Schema D1:** viết migration tăng tiến mới (`003_*.sql`), tuyệt đối không chạy lại migration cũ hay ghi đè bảng hiện có; triển khai Worker qua `wrangler`.
3. **Cập nhật học liệu nhanh:** đăng nhập Admin -> **Bảng điều khiển nâng cao -> Học liệu CMS (HSK 3.0)** để thêm/xuất bản học liệu trực tiếp vào D1 mà không cần chỉnh code Frontend.
4. **Phát hành Frontend lên GitHub Pages:** nâng phiên bản `CACHE_NAME` trong [sw.js](file:///d:/h%E1%BB%8Dc%20HSK/sw.js), chỉ sao chép tệp runtime sang repo triển khai và đẩy lên `main`.
