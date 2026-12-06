# TÀI LIỆU PHÂN TÍCH VÀ THIẾT KẾ HỆ THỐNG WEB — HSK HUB V3 (BẢN HOÀN THIỆN SAU CHỈNH SỬA)

- **Tên hệ thống:** HSK Hub — *Learn with Purpose* (HSK 1–6 · Chuẩn HSK 3.0 `GF0025-2021`)
- **Phiên bản triển khai thực tế:** Frontend PWA **`hsk-hub-shell-v15`** (`commit 03930be`, bao gồm bản vá Dark Mode tương phản cao & HanziWriter theo theme) · Backend Cloudflare Worker **v5** (`schemaVersion: 5`) · Cloudflare D1 **17 bảng**
- **Địa chỉ vận hành:**
  - Web App (GitHub Pages): https://tntfelix.github.io/hsk-learning-hub/
  - API & AI Proxy (Cloudflare Worker): https://hsk-gemini-proxy.ngcthnh-trn1628.workers.dev
- **Tài liệu tiền nhiệm & lưu vết:**
  - Bản V1 gốc (Monolith): [PHAN_TICH_THIET_KE_WEB.md](file:///d:/h%E1%BB%8Dc%20HSK/PHAN_TICH_THIET_KE_WEB.md)
  - Bản V2 (Module hóa + HSK 3.0 Gói A/B): [PHAN_TICH_THIET_KE_HSK_HUB_V2.md](file:///d:/h%E1%BB%8Dc%20HSK/PHAN_TICH_THIET_KE_HSK_HUB_V2.md)
  - Bản đề cương Phase 0 trước khi code (đã sao lưu): [PHAN_TICH_THIET_KE_HSK_HUB_V3.md.bak](file:///d:/h%E1%BB%8Dc%20HSK/PHAN_TICH_THIET_KE_HSK_HUB_V3.md.bak)
- **Ngày cập nhật:** 02/12/2026

> Toàn bộ 6 pha nâng cấp (**Phase 1 -> Phase 6**) cùng bản vá giao diện **Dark Mode `v15`** đã được lập trình, kiểm thử đơn vị (`29/29 PASS`), kiểm thử trình duyệt Desktop & Mobile và triển khai chạy thật trên Production.

---

## 1. Tầm nhìn sản phẩm & 6 Trụ cột đã hiện thực hóa

HSK Hub V3 chuyển dịch từ mô hình web luyện thi flashcard truyền thống sang nền tảng học tiếng Trung bền vững (*Learning over Gamification*, *Progress over Streaks*, *Understanding over Memorization*, *Consistency over Intensity*).

| Trụ cột | Trạng thái | Thành phần thực tế đã triển khai |
| :--- | :---: | :--- |
| **1. Learning Core & Cấp 0 Pinyin** | `[ĐÃ TRIỂN KHAI – V3 LIVE]` | Cẩm nang Pinyin & 4 thanh điệu + 12 bài nghe (`#panel-pinyin`, Unit 0); 651 từ vựng sạch trùng lặp theo HSK 3.0; 30 điểm ngữ pháp kèm sơ đồ/lỗi sai/drill; 4 chế độ Nghe; Đọc hiểu tra từ tại chỗ; Viết nét `HanziWriter` theo theme; Viết câu chấm 2 lớp; SRS đa khía cạnh; Placement Test 12 câu & Mock Test (`timed`/`untimed`). |
| **2. Knowledge Library (`📚 Thư viện`)** | `[ĐÃ TRIỂN KHAI – V3 LIVE]` | Kho 29 bài viết chọn lọc theo 4 mảng (`language`: 10, `hsk`: 6, `culture`: 8, `resources`: 5), lọc theo cấp độ/từ khóa, đánh dấu đã đọc/bookmark và nút lưu thẳng từ vựng về kho SRS cá nhân; hỗ trợ xuất bản động qua `GET /knowledge/published`. |
| **3. AI Learning Companion** | `[ĐÃ TRIỂN KHAI – V3 LIVE]` | 4 vai trò chuyên biệt (*AI Tutor*, *AI Speaking Partner*, *AI Learning Advisor*, *AI Learning Companion*), khung cảnh báo minh bạch AI (`.ai-ethics-note`), kiểm soát chi phí bằng Daily Quota 20 lượt/ngày (UTC+7) trên D1 và Cache 7 ngày `ai_response_cache` (`X-AI-Cache: HIT` tốn 0 lượt). |
| **4. Commitment & Discipline** | `[ĐÃ TRIỂN KHAI – V3 LIVE]` | Cam kết học tập (*Learning Contract* đồng bộ `PUT /user/contract`), Nhật ký học tập (*Learning Journal* đồng bộ `POST/DELETE /user/journals`), Bản đồ điểm yếu (`computeWeaknessSummary`) và Kế hoạch phục hồi nhẹ nhàng không áp lực streak (`computeRecoveryPlan` khi nghỉ >= 3 ngày hoặc dồn >= 25 thẻ). |
| **5. UI/UX, Dark Mode `v15` & Motion** | `[ĐÃ TRIỂN KHAI – V3 LIVE]` | Hợp nhất 1 block `:root` + `[data-theme='dark']` (`color-scheme: dark`), thay thế 100% bề mặt/viền/chữ sáng gắn cứng sang token ngữ nghĩa (khắc phục lỗi trắng Header & Hero ở bản v14), bảng `田字格` `HanziWriter` đổi nét theo theme, Motion Tokens `140ms–650ms` (0 layout reflow), sóng âm Nghe, Skip-to-content và `:focus-visible`. |
| **6. Free, Guest Trial & Tự chủ dữ liệu** | `[ĐÃ TRIỂN KHAI – V3 LIVE]` | Cho phép dùng thử không cần đăng nhập (`#btn-guest-trial`, tự gộp tiến độ tạm khi đăng ký mới), 100% lõi học offline hoạt động không cần AI qua PWA `hsk-hub-shell-v15`, Export/Import JSON cá nhân và tự xóa vĩnh viễn tài khoản trên D1 (`POST /auth/delete-account`). |

---

## 2. Phân tích tác nhân, Trải nghiệm 3 chặng & Ma trận phân quyền (RBAC)

### 2.1. Dòng chảy trải nghiệm 3 chặng
- **Chặng làm quen (First-time & Guest Trial):** Khách lần đầu truy cập không bị khóa cứng tuyệt đối nữa — có thể chọn **Dùng thử không cần tài khoản (`body.mode-guest`)**, làm bài Kiểm tra đầu vào 12 câu, xem Unit 0 Pinyin, Thư viện và lưu tiến độ tạm tại `localStorage` (`GUEST_STATE_KEY`); khi đăng ký tài khoản chính thức, hệ thống tự gộp toàn bộ dữ liệu thử vào hồ sơ mới.
- **Chặng học hằng ngày (Daily Learning):** Tab *Tổng quan* (`Dashboard Action Center`) gợi ý đúng 1 hành động ưu tiên dựa theo trình độ hiện tại và lịch sử gần nhất (tự ẩn nút trùng lặp nếu gợi ý chính đã là Kiểm tra đầu vào), đi kèm thanh tiến độ ngày, cam kết tuần và nhật ký ngắn.
- **Chặng dài hạn (Long-term & Recovery):** Phân tích đa kỹ năng trên tab *Tiến độ*, đánh giá điểm yếu theo 6 nhóm kỹ năng, điều chỉnh lô ôn giảm tải qua *Recovery Plan* thay vì phạt người học khi lỡ ngắt quãng.

### 2.2. Ma trận phân quyền thực tế

| Nhóm chức năng | Khách (`Guest Trial`) | Học viên (`User`) | Quản trị viên (`Admin`) |
| :--- | :---: | :---: | :---: |
| Học thử HSK 1, Pinyin Cấp 0, Placement Test 12 câu, Thư viện Kiến thức | Có (lưu tạm Local) | Có (đồng bộ D1) | Có |
| Học đủ 6 cấp độ HSK 3.0, bộ từ `custom`, SRS, Nghe 4 chế độ, Viết nét, Mock Test | Giới hạn trải nghiệm | Có | Có |
| Đồng bộ đám mây D1, Xuất/Nhập JSON cá nhân, Đổi mật khẩu | Không | Có | Console riêng |
| Gọi Gemini AI (`AI Companion` 4 vai trò, Chấm viết 2 lớp, Sinh bài đọc) | Khóa (mời đăng ký) | **20 lượt/ngày** (UTC+7) | Không giới hạn hợp lý |
| Lưu Cam kết học tập (`Contract`), Nhật ký (`Journal`), Kế hoạch phục hồi | Lưu Local tạm | Đồng bộ D1 | Có |
| Tự xóa vĩnh viễn tài khoản & toàn bộ dữ liệu trên D1 | Không áp dụng | Có (xác thực mật khẩu) | Không tự xóa qua UI User |
| Admin Console 4 tab (`reviews`, `cms`, `audit`, `aiusage`) & Quản lý User | Không | Không | Có |

---

## 3. Kiến trúc tổng thể & Danh mục tệp mã nguồn thực tế

Hệ thống giữ kiến trúc **Zero-build Modular Frontend** (HTML5/CSS3/Vanilla JS UMD-ESM chạy trực tiếp trên trình duyệt và Node.js test runner) kết nối tới **Cloudflare Worker Gateway** và **Cloudflare D1**.

```mermaid
flowchart TD
    U["Nguoi hoc / Quan tri vien"] --> PWA["Client PWA Zero-Build (GitHub Pages - v15)"]
    PWA --> UI["UI & Theme Layer: index.html, style.css, app.js, platform-ui.js"]
    UI --> DATA["Data Layer: hsk-data.js, pinyin-data.js, knowledge-data.js"]
    UI --> CORE["Core Engines: srs-engine.js, curriculum-engine.js"]
    UI --> SVC["Client Services: audio-service.js, ai-service.js"]
    UI -->|"Cache-First / Network-First"| SW["Service Worker: sw.js (hsk-hub-shell-v15)"]
    UI -->|"HTTPS REST + Bearer HMAC"| GW["Cloudflare Worker v5 (hsk-gemini-proxy)"]
    GW --> DB["Cloudflare D1 (hsk-users-db - 17 bang, schemaVersion 5)"]
    GW -->|"Env Secret GEMINI_API_KEY + Cache 7 ngay"| GEM["Google Gemini API v1beta"]
    GW -->|"GET /tts fallback"| TTS["Google TTS / Youdao TTS"]
```

### Danh mục 13 tệp mã nguồn cốt lõi (đo đạc trực tiếp trên workspace)

| Tệp mã nguồn | Dòng | Kích thước | Vai trò kiến trúc |
| :--- | ---: | ---: | :--- |
| [index.html](file:///d:/h%E1%BB%8Dc%20HSK/index.html) | 1.240 | 55.238 B | Khung DOM PWA, CSP `<meta>`, SHA-384 SRI cho `hanzi-writer@3.5`, Skip-to-content, 6 tab chính + `#panel-library` + 7 modal + Auth Gate. |
| [style.css](file:///d:/h%E1%BB%8Dc%20HSK/style.css) | 5.005 | 96.078 B | Hệ thống Design System 1 block `:root` + `[data-theme='dark']`, token màu ngữ nghĩa, Motion Tokens (`140ms–650ms`), Responsive & Print/Accessibility. |
| [sw.js](file:///d:/h%E1%BB%8Dc%20HSK/sw.js) | 69 | 1.903 B | Service Worker `hsk-hub-shell-v15` quản lý danh sách `CORE_ASSETS` gắn query `?v=15` chống kẹt cache cũ. |
| [app.js](file:///d:/h%E1%BB%8Dc%20HSK/app.js) | 6.362 | 243.970 B | Bộ điều phối trung tâm: Auth/Guest Trial, Sync D1, Flashcards/SRS, Writing `HanziWriter` theo theme, Mock Test, Grammar, News, AI Chat 4 vai trò, Self-Delete UI. |
| [modules/platform-ui.js](file:///d:/h%E1%BB%8Dc%20HSK/modules/platform-ui.js) | 2.829 | 123.428 B | Giao diện mở rộng: Dashboard Action Center, Lộ trình Unit + Unit 0 Pinyin, Listening Lab 4 chế độ + Waveform, Writing Lab 2 lớp, Thư viện Kiến thức, Analytics/Contract/Journal/Recovery, Admin Console 4 tab. |
| [data/hsk-data.js](file:///d:/h%E1%BB%8Dc%20HSK/data/hsk-data.js) | 3.909 | 360.365 B | `HSK30_STANDARDS`, 651 từ vựng duy nhất chuẩn HSK 3.0 (đã khử 35 chữ trùng), `HSK_LEGACY_VOCAB_ID_MAP` (617 ánh xạ), 30 ngữ pháp phong phú, 19 cặp dễ nhầm, 48 câu thi thử, 9 bài đọc. |
| [data/pinyin-data.js](file:///d:/h%E1%BB%8Dc%20HSK/data/pinyin-data.js) | 352 | 19.678 B | Dữ liệu Cấp 0: 5 thanh điệu, 21 thanh mẫu, 36 vận mẫu, 4 quy tắc biến điệu & viết tắt (`y/w`), 12 bài tập nghe phân biệt. |
| [data/knowledge-data.js](file:///d:/h%E1%BB%8Dc%20HSK/data/knowledge-data.js) | 509 | 33.515 B | Kho 29 bài viết kiến thức sạch bản quyền trên 4 mảng (`language`, `hsk`, `culture`, `resources`), 100% có `source` và từ vựng đính kèm. |
| [core/srs-engine.js](file:///d:/h%E1%BB%8Dc%20HSK/core/srs-engine.js) | 1.023 | 41.130 B | Động cơ SRS đa khía cạnh, gộp đồng bộ đa thiết bị kèm tombstone lỗi sai, nén payload `< 220 KB`, `computeRecoveryPlan`, `computeWeaknessSummary`, chuẩn hóa Contract & Journal. |
| [core/curriculum-engine.js](file:///d:/h%E1%BB%8Dc%20HSK/core/curriculum-engine.js) | 444 | 16.067 B | Động cơ Placement Test 12 câu đánh giá HSK 1–6 và bộ tạo Unit/Mini-Quiz tuần tự theo từng cấp độ. |
| [services/audio-service.js](file:///d:/h%E1%BB%8Dc%20HSK/services/audio-service.js) | 243 | 7.419 B | Chuỗi trích xuất chữ Hán, chia đoạn `<= 150` ký tự, nhận diện in-app WebView (Zalo/Facebook Android) và tự fallback sang Worker `/tts`. |
| [services/ai-service.js](file:///d:/h%E1%BB%8Dc%20HSK/services/ai-service.js) | 284 | 12.063 B | Trình phân tích JSON an toàn từ Markdown, validator chấm bài viết 2 lớp/sinh bài đọc, `AI_ETHICS_POLICY`, 4 `AI_COMPANION_ROLES`, `buildAiCompanionPrompt()`, `computeAiCacheKey()`. |
| [worker/src/index.js](file:///d:/h%E1%BB%8Dc%20HSK/worker/src/index.js) | 2.319 | 90.619 B | API Gateway Edge: Auth PBKDF2/HMAC, 17 bảng D1 (`schemaVersion: 5`), kiểm soát Quota AI/ngày, AI Response Cache 7 ngày, CMS kiểm duyệt 6 bước, TTS Proxy & Self-Delete. |

---

## 4. Thiết kế Cơ sở dữ liệu Cloudflare D1 & Dữ liệu Học thuật

### 4.1. Lược đồ Cơ sở dữ liệu (`hsk-users-db`: 17 bảng qua 4 đợt migration)

```mermaid
erDiagram
    USERS ||--o| USER_PROGRESS : "state_json"
    USERS ||--o| USER_PROFILES : "profile & target"
    USERS ||--o{ PLACEMENT_ATTEMPTS : "dau vao"
    USERS ||--o{ STUDY_SESSIONS : "phien hoc"
    USERS ||--o{ SRS_REVIEWS : "on tap SRS"
    USERS ||--o{ USER_MISTAKES : "so loi sai"
    USERS ||--o{ AI_USAGE_LOGS : "lich su goi AI"
    USERS ||--o{ AI_DAILY_QUOTAS : "han muc 20/ngay"
    USERS ||--o| LEARNING_CONTRACTS : "cam ket tuan"
    USERS ||--o{ LEARNING_JOURNALS : "nhat ky hoc"

    CMS_ITEMS ||--o{ CONTENT_VERSIONS : "lich su phien ban"
    CMS_ITEMS {
        TEXT id PK
        INTEGER level
        TEXT item_type
        TEXT status
        INTEGER version
    }
    KNOWLEDGE_ARTICLES {
        TEXT id PK
        TEXT category
        INTEGER level
        TEXT source_label
        TEXT status
    }
    AI_RESPONSE_CACHE {
        TEXT cache_key PK
        TEXT feature
        INTEGER level
        TEXT response_json
        INTEGER expires_at
    }
```

Tổng cộng **17 bảng D1** được tổ chức qua bảng gốc + 4 file migration trong `worker/migrations/`:
- **Bảng lõi khởi tạo (2 bảng):** `users` (tài khoản, PBKDF2 salt+hash, `token_version`), `user_progress` (`state_json` tổng hợp đồng bộ đa thiết bị).
- **`001_learning_platform.sql` (8 bảng):** `user_profiles`, `placement_attempts`, `study_sessions`, `srs_reviews`, `user_mistakes`, `ai_usage_logs`, `content_reviews`, `admin_audit_logs`.
- **`002_cms_content_tables.sql` (2 bảng):** `cms_items` (trạng thái xuất bản 6 bước), `content_versions` (lịch sử phiên bản biên tập).
- **`003_ai_daily_quotas.sql` (1 bảng):** `ai_daily_quotas` (`user_id`, `date_key` theo múi giờ UTC+7, `used_count`, `daily_limit`).
- **`004_v3_platform_tables.sql` (4 bảng):** `ai_response_cache` (TTL 7 ngày dùng chung), `learning_contracts` (cam kết phút/ngày/tuần), `learning_journals` (ghi chú chiêm nghiệm), `knowledge_articles` (bài viết thư viện xuất bản từ CMS).

### 4.2. Chuẩn hóa dữ liệu HSK 3.0 (`GF0025-2021`)
- **Từ vựng sạch trùng lặp:** Gộp và loại bỏ toàn bộ **35 chữ Hán trùng chéo cấp độ**, đưa từ điển chính thức về **651 từ duy nhất** (`HSK 1: 256`, `HSK 2: 135`, `HSK 3: 101`, `HSK 4: 54`, `HSK 5: 52`, `HSK 6: 53`; `0` trùng lặp chéo cấp).
- **Bảo toàn tiến độ người dùng cũ:** Toàn bộ ID cũ và 35 ID trùng đã xóa được ánh xạ 1-hop qua `HSK_LEGACY_VOCAB_ID_MAP` (**617 ánh xạ hợp lệ**, `0` target gãy), `migrateVocabState()` tự động chuyển đổi trạng thái SRS khi người học tải dữ liệu.
- **Truy xuất nguồn gốc 100%:** Gắn trường `source` đầy đủ trên **100%** từ vựng, 30 điểm ngữ pháp, 19 cặp dễ nhầm, 48 câu thi thử, 9 bài đọc, Cấp 0 Pinyin (`pinyin-data.js`) và 29 bài viết Thư viện Kiến thức (`knowledge-data.js`).

---

## 5. Thiết kế API Backend (Cloudflare Worker v5 — `schemaVersion: 5`)

Tất cả truy vấn D1 dùng câu lệnh tham số hóa `.prepare().bind()`, xác thực người dùng bằng Bearer HMAC kết hợp kiểm tra `token_version` trong DB:

| Nhóm API | Các Endpoint đang hoạt động | Ghi chú thiết kế |
| :--- | :--- | :--- |
| **Hệ thống & TTS** | `GET /` · `GET /health` · `GET /tts` | `/health` trả `schemaVersion: 5`, `aiDailyLimit: 20` và danh sách `features`; `/tts` proxy âm thanh cho WebView di động. |
| **Xác thực & Tài khoản** | `POST /auth/admin` · `GET /auth/verify` · `POST /auth/register` · `POST /auth/login` · `GET /auth/me` · `POST /auth/logout` · `POST /auth/change-password` · `POST /auth/delete-account` | `/auth/delete-account` yêu cầu nhập đúng mật khẩu hiện tại, thực thi xóa dây chuyền dữ liệu User trên **10 bảng D1** (`learning_journals`, `learning_contracts`, `ai_daily_quotas`, `user_mistakes`, `srs_reviews`, `study_sessions`, `placement_attempts`, `user_profiles`, `user_progress`, `users`). |
| **Dữ liệu học tập & Đồng bộ** | `GET/PUT /user/progress` · `GET/PUT /user/profile` · `GET/POST /user/placement` · `POST /user/sessions` · `POST /user/srs-review` · `GET/POST /user/mistakes` · `DELETE /user/mistakes/:id` · `GET /user/analytics` · `GET /user/ai-quota` · `GET/PUT /user/contract` · `GET/POST /user/journals` · `DELETE /user/journals/:id` | Đồng bộ tiến độ 2 chiều kèm conflict-free merge; `/user/ai-quota` cấp dữ liệu trực tiếp cho badge quota trên Header. |
| **Nội dung công khai** | `GET /content/published` · `GET /knowledge/published` | Phục vụ học liệu CMS và bài viết Thư viện đã phê duyệt xuất bản. |
| **Quản trị & CMS** | `GET/POST /admin/users` · `PATCH/DELETE /admin/users/:id` · `POST /admin/users/:id/reset-password` · `GET/POST /admin/content-reviews` · `PATCH/DELETE /admin/content-reviews/:id` · `GET /admin/audit-logs` · `GET /admin/ai-usage` · `GET/POST /admin/cms/items` · `PATCH/DELETE /admin/cms/items/:id` · `GET /admin/cms/versions` | Kiểm duyệt CMS 6 bước chặt chẽ trên `POST /admin/cms/items`; ghi vết toàn bộ thao tác vào `admin_audit_logs`. |
| **Gemini AI Proxy** | `POST /v1beta/models/:model:generateContent` | Kiểm tra `ai_response_cache` (trúng cache 7 ngày trả `X-AI-Cache: HIT`, **0 trừ quota**); nếu miss mới trừ `ai_daily_quotas` (`X-AI-Quota-Limit`, `X-AI-Quota-Used`, `X-AI-Quota-Remaining`), vượt `20/ngày` trả HTTP `429` (Admin được miễn). |

---

## 6. Thiết kế UI/UX, Dark Mode (`v15`), Motion & Accessibility

### 6.1. Hệ thống Token Light/Dark thống nhất (bản vá `v15`)
- **Kiến trúc CSS chuẩn hóa:** Toàn bộ [style.css](file:///d:/h%E1%BB%8Dc%20HSK/style.css) chỉ giữ đúng **1 block `:root`** duy nhất và **1 block `[data-theme='dark']`**.
- **Loại bỏ triệt để Token Drift & màu sáng gắn cứng:** Toàn bộ các bề mặt từng bị trắng xóa khi bật Dark Mode ở `v14` (`.app-header`, `.action-hero`, `.exam-sticky-bar`, `.ai-tutor-box`, `.auth-gate-screen`, `.mobile-install-banner`, `.unit-card.unit-completed`, `.notif-item.is-unread`, `.skeleton-line`, `.tianzige-box`) cùng toàn bộ chữ/viền/toast pastel (`#b45309`, `#92400e`, `#15803d`, `#14532d`, `#7f1d1d`, `#134e4a`, `#78350f`, `#fecaca`, `#99f6e4`, `#fde68a`, `#bbf7d0`, `var(--teal-hover)`) đều đã được thay bằng cặp biến ngữ nghĩa (`--header-bg`, `--hero-bg`, `--sticky-bg`, `--tianzige-bg`, `--red-ink`, `--teal-ink`, `--warning-ink`, `--success-ink`, `--toast-*-bg/ink`).
- **Tương tác & Thành phần động theo Theme:**
  - `loadWritingChar()` trong [app.js](file:///d:/h%E1%BB%8Dc%20HSK/app.js) tự chọn bảng nét sáng (`#f1f5f9` / `#f87171` / `#2dd4bf` trên nền `#0f172a`) trong Dark Mode và tự vẽ lại ngay khi bấm `#btn-toggle-theme`, đồng thời cập nhật `<meta name="theme-color">`.
  - Hero CTA trên [platform-ui.js](file:///d:/h%E1%BB%8Dc%20HSK/modules/platform-ui.js) loại bỏ nút *Kiểm tra đầu vào* bị trùng khi gợi ý chính đã trỏ tới `placement`.

### 6.2. Motion System & Accessibility
- **Motion Tokens (`140ms–650ms`):** Chuẩn hóa từ `--motion-fast` (`140ms`) đến `--motion-progress` (`650ms`) dùng `--ease-standard`; kiểm toán toàn bộ file có **`0` transition gây layout reflow** (`transition: all`/`width`/`height` đã thay bằng `transform`/`opacity`).
- **Accessibility & Mobile Responsive:** Có liên kết *Skip-to-content*, vòng focus bàn phím `:focus-visible`, hỗ trợ `prefers-reduced-motion`, sóng âm trực quan (`.audio-waveform`) ở Phòng luyện Nghe, và giữ `0px` tràn ngang trên viewport Mobile `390x844`.

---

## 7. Bảo mật, Quyền riêng tư & Kiểm soát Chi phí

- **Bảo mật Frontend:** `<meta http-equiv="Content-Security-Policy">` giới hạn rõ `script-src`, `connect-src`, `media-src`, `object-src 'none'`; script CDN `hanzi-writer@3.5` được khóa bằng **SHA-384 Subresource Integrity (`integrity=`)**; toàn bộ dữ liệu động render qua `escapeHtml()`/`esc()`; **không lưu bất kỳ API key nào phía trình duyệt**.
- **Bảo mật Backend & Dữ liệu:** `GEMINI_API_KEY`, `ADMIN_PASSWORD`, `AUTH_SECRET` lưu tại Cloudflare Worker Secrets; mật khẩu băm PBKDF2-SHA256 `100.000` vòng + salt ngẫu nhiên; mọi truy vấn D1 dùng bind tham số.
- **Minh bạch AI & An toàn độ tuổi:** `AI_ETHICS_POLICY` tự động gắn thông báo AI không phải người thật và hướng dẫn an toàn trong khung chat `#panel-chat` (`.ai-ethics-note`).
- **Kiểm soát chi phí bền vững:** Cache D1 7 ngày giảm trùng lặp lời giải thích ngữ pháp/từ vựng; Daily Quota `20` lượt/ngày bảo vệ ngân sách Gemini; toàn bộ tính năng học HSK cốt lõi chạy **100% miễn phí kể cả khi hết quota hoặc offline**.

---

## 8. Tổng kết tiến hóa (V1 -> V2 -> V3 Live) & Kết quả kiểm thử

### 8.1. Bảng so sánh tiến hóa 3 thế hệ

| Tiêu chí | Bản gốc V1 | Bản V2 | Bản V3 Live (`v15`) |
| :--- | :--- | :--- | :--- |
| **Cấu trúc mã** | 1 file `app.js` 9.326 dòng | Chia 7 module Frontend | 12 file Frontend module hóa + Worker v5 |
| **Cơ sở dữ liệu D1** | 2 bảng (`users`, `user_progress`) | 12 bảng (`schemaVersion: 3`) | **17 bảng (`schemaVersion: 5`)** |
| **Chuẩn từ vựng HSK 3.0** | 686 từ (trùng 35 chữ), không nguồn | 686 từ + `HSK30_STANDARDS` | **651 từ duy nhất** (0 trùng), 617 legacy map, **100% có `source`** |
| **Nền tảng Pinyin & Tri thức** | Không có | Không có | **Cấp 0 Pinyin** (21 thanh mẫu, 36 vận mẫu, 12 bài nghe) + **Thư viện 29 bài** |
| **AI & Kiểm soát chi phí** | 1 khung chat, lưu key ở Client, không quota | Key ẩn trên Worker, chưa giới hạn bền vững | **4 vai trò AI** + **Quota D1 20/ngày** + **Cache D1 7 ngày** + Ethics |
| **Động lực & Quyền riêng tư** | Đếm streak, không tự xóa tài khoản | Thêm KPI + Export JSON User | **Contract + Journal + Recovery Plan + Weakness + Tự xóa 10 bảng D1** |
| **Giao diện & Theme** | Chỉ Light Mode, Token Drift | Light Mode + Action Center | **Dark Mode v15** tương phản cao + HanziWriter theo theme + **0 layout transition** |
| **Kiểm thử tự động** | 0 unit test | 22/22 PASS (5 suites) | **29/29 PASS (7 suites)** + CSS Audit + E2E Desktop/Mobile Dark & Light |

### 8.2. Bằng chứng nghiệm thu sau bản sửa cuối (`v15`)
- **Kiểm tra cú pháp JS (`node --check`):** **11/11 tệp PASS** (`0` lỗi).
- **Kiểm toán CSS ([style.css](file:///d:/h%E1%BB%8Dc%20HSK/style.css)):** `:root = 1`, `layoutTransitions = 0`, `0` nền/chữ sáng gắn cứng gây chìm chữ trong Dark Mode.
- **Unit Test (`node --test "d:\học HSK\tests\*.test.mjs"`):** **29/29 bài test PASS trên 7 suites** (`ai-service`, `audio-service`, `curriculum-engine`, `hsk-data`, `knowledge-data`, `pinyin-data`, `srs-engine`).
- **Browser Visual QA (Desktop `1280x800` & Mobile `390x844`):** Kiểm tra trực tiếp trên trình duyệt qua Guest Trial, Dark Mode Dashboard, Luyện viết `HanziWriter` (đổi Light <-> Dark mượt mà), Thi thử (`.exam-sticky-bar` nền tối), Thư viện, AI Chat — đạt **0 lỗi console / 0 lỗi CSP / 0 request lỗi / `0px` tràn ngang Mobile**.
- **Trạng thái Live Production:** GitHub Pages `status: built` tại commit `03930be` (`sw.js` `hsk-hub-shell-v15`, `style.css?v=15` HTTP `200`, `index.html` HTTP `200`); Cloudflare Worker `/health` trả `schemaVersion: 5`.
