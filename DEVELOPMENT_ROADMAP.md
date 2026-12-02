# DEVELOPMENT ROADMAP — LỘ TRÌNH PHÁT TRIỂN TOÀN DIỆN HSK HUB (R1 -> R6)

- **Trạng thái hiện tại:** **`CHỜ PHÊ DUYỆT TRIỂN KHAI R1 — CHƯA SỬA SOURCE CODE / CHƯA THAY ĐỔI PRODUCTION`**
- **Cơ sở lập kế hoạch:** [PRODUCT_GAP_ANALYSIS.md](file:///d:/h%E1%BB%8Dc%20HSK/PRODUCT_GAP_ANALYSIS.md) · [HSK_HUB_PRODUCT_VISION.md](file:///d:/h%E1%BB%8Dc%20HSK/HSK_HUB_PRODUCT_VISION.md) · [HSK_HUB_MASTER_PROMPT_ANTIGRAVITY.md](file:///d:/h%E1%BB%8Dc%20HSK/HSK_HUB_MASTER_PROMPT_ANTIGRAVITY.md)
- **Tài liệu lưu trữ tiền nhiệm (giữ nguyên):** [HSK_HUB_DEVELOPMENT_ROADMAP.md](file:///d:/h%E1%BB%8Dc%20HSK/HSK_HUB_DEVELOPMENT_ROADMAP.md) · [PHAN_TICH_THIET_KE_HSK_HUB_V2.md](file:///d:/h%E1%BB%8Dc%20HSK/PHAN_TICH_THIET_KE_HSK_HUB_V2.md) · [PHAN_TICH_THIET_KE_HSK_HUB_V3.md](file:///d:/h%E1%BB%8Dc%20HSK/PHAN_TICH_THIET_KE_HSK_HUB_V3.md)
- **Ngày lập:** 02/12/2026

> **Nguyên tắc điều hành:** Không chuyển sang giai đoạn kế tiếp hoặc tuyên bố hoàn thành một giai đoạn nếu giai đoạn hiện tại chưa vượt qua **100% Cổng Nghiệm thu chung (`Gate 1–3`)** và **Bảng Tiêu chí Nghiệm thu riêng** bằng kiểm chứng thực tế trên mã nguồn và trình duyệt.

---

## 1. BA CỔNG NGHIỆM THU BẮT BUỘC XUYÊN SUỐT (GLOBAL RELEASE GATES)

Mọi tính năng và gói dữ liệu từ **R1 -> R6** đều phải đi qua đủ 3 cổng khóa cứng sau:

### Gate 1 — Quality Gate 100% & Chu trình Kiểm duyệt · Phát hiện lỗi · Cập nhật Nội dung
- **Tiêu chuẩn đầu vào 100% (trước khi xuất bản):**
  - Mọi bản ghi trong `data/packs/*.json` và D1 (`cms_items`, `knowledge_articles`) phải vượt qua validator tự động (`tests/content-quality.test.mjs`): đúng schema, đúng Pinyin & dấu thanh, `0` trùng lặp chéo cấp, `segments` phân từ khớp chính xác chuỗi `hanzi` (tuyệt đối không cắt đôi từ ghép), đủ ví dụ ngữ cảnh (từ vựng `>= 2` ví dụ), có `source` + `sourceUrl` hợp pháp và tài nguyên audio đính kèm tồn tại (HTTP `200`).
  - Chất lượng luôn đứng trước số lượng: chỉ xuất bản theo từng lô đã kiểm duyệt (ví dụ lô 100–125 từ hoặc 10–15 bài đọc/nghe), hiển thị minh bạch `%` độ phủ thực tế của từng cấp trên UI.
- **Cơ chế kiểm duyệt 6 bước:** `draft -> validated -> in_review -> approved -> published -> archived`, ghi vết sửa đổi tại `content_versions` và `admin_audit_logs`.
- **Phát hiện lỗi sau phát hành & Kênh báo lỗi tại chỗ (`content_reports` D1/API):**
  - Gắn nút **"Báo lỗi nội dung"** trên mọi thẻ Từ vựng, Ngữ pháp, Bài nghe/đọc, Đề thi thử và Thư viện.
  - **Migration `worker/migrations/005_content_reports.sql` (`schemaVersion: 6` -> 18 bảng D1):** Bảng `content_reports (id TEXT PK, user_id TEXT, item_type TEXT, item_id TEXT, level INTEGER, error_type TEXT, note TEXT, content_version TEXT, status TEXT DEFAULT 'open', resolution_note TEXT, resolved_by TEXT, created_at INTEGER, updated_at INTEGER)` + index `(status, created_at DESC)` và `(item_id, status)`.
  - **Enum:** `item_type IN ('pinyin','vocab','grammar','listening','reading','mock','knowledge')`; `error_type IN ('pinyin_tone','meaning','example','segments','audio','answer_key','source','other')`; `status IN ('open','triaged','fixed','dismissed')`.
  - **API & Chống spam:** `POST /user/content-reports` (Authenticated User only; Guest lưu cục bộ hoặc gợi ý đăng nhập nhẹ tránh spam ẩn danh), `GET /admin/content-reports?status=open` và `PATCH /admin/content-reports/:id` (Admin-only, ghi `admin_audit_logs`). Giới hạn `<= 5` báo lỗi/User/ngày (vượt trả HTTP `429`), `note <= 300` ký tự, chặn trùng báo lỗi `open` cùng `(user_id, item_id)` (HTTP `409`), `100%` `.prepare().bind()` và `escapeHtml()`.
- **Cập nhật có phiên bản & Bảo toàn SRS:** Mỗi gói dữ liệu mang `contentVersion` và checksum; Client cập nhật IndexedDB/SW tự động khi tăng phiên bản nhưng **giữ nguyên 100% lịch sử SRS** thông qua ID ổn định & ánh xạ kế thừa (`HSK_LEGACY_VOCAB_ID_MAP`). Admin có thể hoàn tác phiên bản từ `content_versions`.

### Gate 2 — Kiểm thử Offline Thực tế cho 11 Chức năng Cốt lõi & Khôi phục Tiến độ (`O1–O3`)
- **Quy tắc Cache Audio & Dữ liệu nét thân thiện thiết bị:**
  - **Không đưa ~400 file audio Pinyin vào `sw.js` `CORE_ASSETS`** (lần cài SW chỉ tải `< 20` file shell để ổn định trên 3G yếu).
  - Tách 2 runtime cache có kiểm soát dung lượng: **`hsk-audio-v1`** (~400 file `.opus`/`.mp3` `24–32 kbps`, `~8–15 KB/file`, tổng `~4–6 MB`) và **`hsk-hanzi-strokes-v1`** (JSON nét `hanzi-writer-data@2.0`, giới hạn **`maxEntries: 600` LRU**, `~3–5 MB`).
  - Hỗ trợ tải Offline chủ động theo lô **`20` file/đợt** (*"📥 Tải gói Cấp 0 Offline (~5 MB)"* / *"📥 Tải gói HSK N"*, kiểm tra `navigator.storage.estimate()`) và nút **"🗑️ Xóa bộ nhớ đệm Offline"** giải phóng cache media mà **giữ nguyên `100%` tiến độ SRS/Nhật ký**.
- **Kiểm thử thực tế từng chức năng khi mất Internet (`Network: Offline`):**
  1. Cấp 0 Pinyin & Audio bản ngữ tĩnh
  2. Từ vựng, Flashcards SRS & Bộ từ `custom`
  3. Tập viết nét `HanziWriter` (cached + fallback khung mẫu tĩnh)
  4. Ngữ pháp, Cặp dễ nhầm & Drill
  5. Phòng luyện Nghe (`mcq`, `cloze`, `reorder`, `dictation` + Sổ lỗi sai)
  6. Đọc hiểu & Popover tra từ `.lookup-word` + Timer
  7. Phòng luyện Viết (`reorder`, `fill_blank`, `sentence` với rule-based fallback)
  8. Placement Test (chấm & gợi ý Unit cục bộ)
  9. Mock Test (`timed`/`untimed`, chấm điểm, giải thích & Sổ lỗi sai)
  10. Thư viện Kiến thức (lọc/tìm/bookmark/đã đọc/lưu SRS)
  11. Cam kết tuần (`Contract`), Nhật ký (`Journal`) & Kế hoạch phục hồi (`Recovery Plan`)
- **3 Kịch bản Lưu & Khôi phục Tiến độ bắt buộc:**
  - **`O1` (Lưu khi mất mạng):** Thao tác học -> ghi tức thì vào `localStorage`/`IndexedDB` + xếp hàng đợi `pendingSyncQueue`, hiển thị rõ trạng thái đang học Offline.
  - **`O2` (Reload / Mở lại tab khi vẫn mất mạng):** Nhấn `F5` hoặc đóng hẳn tab rồi mở lại ở trạng thái `Offline` -> giữ nguyên `100%` tiến độ SRS, điểm Mock, Nhật ký, Bookmark và Lỗi sai (`0` màn hình trắng).
  - **`O3` (Khôi phục đồng bộ khi có mạng lại):** Khi kết nối phục hồi (`online`) -> tự đồng bộ 2 chiều lên Cloudflare D1 qua `mergeLearningStates()`, không làm mất tiến độ thiết bị khác, không trùng bản ghi và tôn trọng tombstone lỗi sai.

### Gate 3 — Nghiệm thu Animation 4 Trục riêng cho Từng Module (`14/14 Module`)
Mỗi module trong Bảng [E.4 của PRODUCT_GAP_ANALYSIS.md](file:///d:/h%E1%BB%8Dc%20HSK/PRODUCT_GAP_ANALYSIS.md) phải được kiểm chứng riêng biệt trên cả **4 trục**:
1. **Chuyển động (*Motion*):** Đúng vai trò sư phạm của riêng module, dùng đúng Motion Tokens dùng chung (`--motion-*`, `--ease-*`, `--delay-stagger`, `--dist-*`, `--scale-*`).
2. **Hiệu năng (*Performance*):** `100%` dùng `transform` & `opacity` (GPU-only), `0` Layout Shift (`width`/`height` animate = `0`), ổn định 60fps trên Mobile tầm trung.
3. **Khả năng truy cập (*Accessibility*):** Hỗ trợ bàn phím đầy đủ, `:focus-visible` rõ nét, `trapFocus()` (`Tab`/`Shift+Tab`/`Esc`) trong 100% modal, `aria-live` cho phản hồi động, tương phản WCAG AA `>= 4.5:1` cả Light & Dark Mode.
4. **Reduced Motion (`prefers-reduced-motion: reduce`):** Rút thời lượng về tức thì (`<= 0.01ms`) hoặc chuyển trạng thái tĩnh rõ ràng mà không làm mất thông tin hay trạng thái phản hồi.

---

## 2. TỔNG QUAN LỘ TRÌNH R1 -> R6 & PHẠM VI MỞ RỘNG CAO CẤP

- **Phạm vi chính thức `R1–R6`:** Bao phủ từ **Cấp 0 Pinyin đến HSK 6** (nhóm Sơ cấp HSK 1–3 và Trung cấp HSK 4–6 theo `GF0025-2021`).
- **Phạm vi mở rộng riêng `Post-R6 / R7 (P3)`:** Nhóm trình độ **Cao cấp HSK 7–9** theo `GF0025-2021`, dùng thống nhất quy ước gói **`data/packs/level-7-9.json`**. Trong `R1–R6` chỉ thiết kế sẵn kiến trúc mở rộng, **không triển khai dữ liệu HSK 7–9 trong `R1–R6`**; không phát sinh thay đổi kiến trúc bắt buộc trong đợt hiệu chỉnh này.

```mermaid
flowchart LR
    R1["R1: Giai nen UX, Onboarding, Da do tuoi, Lazy-load"] --> R2a["R2a: Cap 0 Pinyin, Quality Gate, content_reports, HSK 1 (500 tu)"]
    R2a --> R2b["R2b: HSK 2 (+772 tu / >=54 ngu phap)"]
    R2b --> R2c["R2c: HSK 3 (+973 tu / >=50 ngu phap)"]
    R2a --> R3["R3: Nghe-Doc-Viet-Noi segments & De thi that (HSK 1 -> 3)"]
    R2a --> R4["R4: Knowledge Library Chieu sau & D1 CMS"]
    R3 --> R5["R5: Tach 4 Khong gian AI + Cache PII + Rule Fallback"]
    R4 --> R5
    R5 --> R6["R6: Motion 14 Module, A11y Focus Trap, HSK 4-6"]
    R6 -.->|"P3 Mo rong rieng"| R7["Post-R6 / R7 (P3): HSK 7-9 Cao cap (data/packs/level-7-9.json)"]
```

| Giai đoạn | Trọng tâm | Priority | Phụ thuộc | Cổng bắt buộc áp dụng |
| :--- | :--- | :---: | :--- | :--- |
| **R1** | Giải nén Header, bỏ streak khỏi Header, Onboarding 3 bước, Cỡ chữ/Đa độ tuổi, Lazy-load JSON + IndexedDB + `state_json` gọn | **P0** | Phê duyệt kế hoạch | Gate 2 (Offline vỏ & cấu hình) + Gate 3 (Onboarding & Header) |
| **R2a** | Cấp 0 Pinyin (audio thật + ~400 âm tiết + cache theo lô `20`), Quality Gate `100%`, `content_reports` (`005`) & **HSK 1 trọn vẹn (`500` từ / `48` ngữ pháp)** | **P0** | R1 | Gate 1 (`100%` + `content_reports`) + Gate 2 (`O1–O3` + cache thiết bị) + Gate 3 |
| **R2b** | **HSK 2 trọn vẹn (`+772` từ mới -> `1.272`, `>= 54` ngữ pháp, Unit 4 bước)** | **P1** | R2a | Gate 1 + Gate 2 (`O1–O3` HSK 2) + Gate 3 |
| **R2c** | **HSK 3 trọn vẹn (`+973` từ mới -> `2.245`, `>= 50` ngữ pháp, Unit 4 bước)** | **P1** | R2b | Gate 1 + Gate 2 (`O1–O3` HSK 3) + Gate 3 |
| **R3** | Phân từ `segments` chuẩn, Kho Nghe/Đọc chuyên biệt, sửa `#ls-waveform`, Placement 2 phần & Đề thi thật (cuốn chiếu từ HSK 1 -> 3) | **P1** | R2a *(HSK 1 mở ngay sau R2a)* | Gate 1 + Gate 2 (Offline 11/11 phần học) + Gate 3 (Nghe/Đọc/Viết/Thi) |
| **R4** | Knowledge Library chiều sâu (60+ bài chuyên khảo có `sourceUrl`) & CRUD D1 CMS `knowledge_articles` | **P1/P2** | R2a | Gate 1 (CMS 6 bước + rollback) + Gate 2 (Offline Thư viện) + Gate 3 (Thư viện/CMS) |
| **R5** | Tách 4 không gian AI độc lập + Allowlist Cache PII + Burst `5 req/phút` + Giới hạn STT + Fallback | **P1** | R3, R4 | Gate 2 (Offline/0-Quota fallback 4 role) + Gate 3 (4 không gian AI/Analytics) |
| **R6** | Motion Tokens 17/17 cho 14 Module, `trapFocus()` toàn bộ modal, test `reduced-motion`, Lighthouse & HSK 4–6 | **P2/P3** | R5 | Toàn bộ Gate 1 + Gate 2 + Gate 3 kiểm định tổng thể toàn hệ thống (Cấp 0–6) |
| **Post-R6 / R7 *(Mở rộng riêng)*** | Nhóm trình độ **Cao cấp HSK 7–9** (`GF0025-2021`) qua gói `data/packs/level-7-9.json` & cộng đồng học thuật | **P3** | Hoàn tất & chốt R6 | Áp dụng đầy đủ Gate 1–3 & lập dự toán chi phí biên soạn/lưu trữ/AI riêng |

---

## 3. KẾ HOẠCH TRIỂN KHAI CHI TIẾT & TIÊU CHÍ NGHIỆM THU TỪNG GIAI ĐOẠN

### Giai đoạn R1 — Tái cấu trúc UX, Onboarding, Đa độ tuổi & Tách gói Dữ liệu *(P0)*

#### Đầu việc R1
| ID | Đầu việc chi tiết | Priority | Phụ thuộc | Tệp / Module dự kiến |
| :--- | :--- | :---: | :--- | :--- |
| **R1.1** | Giải nén Header xuống `<= 5` nút chính; đưa Xuất/Nhập JSON, Cài đặt, Admin vào Menu; bỏ `#streak-badge` khỏi Header; bỏ khung thống kê khổng lồ khỏi đầu mọi tab. | **P0** | — | `index.html`, `style.css`, `app.js`, `modules/platform-ui.js` |
| **R1.2** | Xây Onboarding 3 bước không ép đăng nhập: Giới thiệu -> Nhóm tuổi & Mục tiêu + Trình độ (`Từ số 0` / `Placement` / `Đã biết`) -> vào bài học đầu; đồng bộ gộp dữ liệu thử khi đăng ký. | **P0** | R1.1 | `index.html`, `app.js`, `modules/platform-ui.js` |
| **R1.3** | Bổ sung Cài đặt Trợ năng Đa độ tuổi: **4 mức Cỡ chữ** & **Chế độ Đơn giản** (ẩn thuật ngữ kỹ thuật SRS/JSON/Cloze cho trẻ em & người lớn tuổi); lưu theo hồ sơ. | **P1** | R1.2 | `index.html`, `style.css`, `core/srs-engine.js`, `app.js` |
| **R1.4** | Tách dữ liệu nguyên khối `data/hsk-data.js` (`351,9 KB` raw; baseline JS lõi `433,7 KB` raw / `103,5 KB` gzip / `85,7 KB` brotli) sang `data/hsk-meta.json` + `data/packs/level-0-pinyin.json` & `level-1.json`..`level-6.json` nạp động vào **IndexedDB** theo cấp đang học (mở rộng sẵn cho `data/packs/level-7-9.json` ở `Post-R6 / R7`, không triển khai dữ liệu HSK 7–9 trong `R1–R6`); tách gọn `user_progress.state_json` (`< 150 KB` ở `2.500` từ đã ôn) + thêm `pendingSyncQueue`. | **P0** | — | `data/`, `core/data-loader.js` *(mới)*, `core/srs-engine.js`, `sw.js`, `app.js` |

#### Tiêu chí Nghiệm thu Thực tế R1
| Hạng mục | Tiêu chí đạt bắt buộc | Phương pháp kiểm chứng | Điều kiện CHẶN |
| :--- | :--- | :--- | :--- |
| **Onboarding & Header** | Vào bài đầu tiên `<= 2` bước không cần đăng nhập; Header `<= 5` nút chính; `0` `#streak-badge` trên Header; bài học hiện ngay *above the fold*. | E2E Browser Desktop (`1280x800`) & Mobile (`390x844`) sạch cache. | Vẫn khóa màn hình Auth Gate hoặc Header vẫn rối 8–10 nút. |
| **Đa độ tuổi & Cỡ chữ** | Đổi được 4 mức cỡ chữ & Chế độ Đơn giản; giữ trạng thái qua reload; `0px` tràn ngang khi tăng cỡ chữ lớn nhất. | Browser QA trên Desktop & Mobile `390x844`. | Cắt chữ/tràn ngang trên Mobile ở mức chữ lớn. |
| **Lazy-load (Raw / Gzip / Brotli) & Offline R1** | **Transfer Size JS khởi tạo:** **Gzip `<= 140 KB`** hoặc **Brotli `<= 120 KB`** (JS lõi + loader + `hsk-meta.json` + 1 gói cấp mở); **Raw JS lõi:** `<= 500 KB` Zero-build chưa minify (hoặc `<= 290 KB` nếu bật minify); **`0 KB`** tải trước 5 cấp chưa mở; `state_json < 150 KB` ở `2.500` SRS + `100` nhật ký; `Offline` + `F5` giữ nguyên cấu hình (`O1–O2`). | DevTools Network (Transfer & Uncompressed) + test payload `2.500` từ + Offline reload + Lighthouse Mobile (`Perf >= 85`, `A11y >= 90`). | Vượt ngưỡng Gzip/Brotli/Raw, tải trọn gói 6 cấp lúc khởi động, hoặc trang trắng khi reload offline. |
| **Animation 4 trục (R1)** | Onboarding trượt `--motion-tab`, chỉ báo tab mượt bằng `transform`, `0` CLS, `:focus-visible` chuẩn, `reduced-motion` tắt mượt tức thì. | Keyboard-only test + giả lập `prefers-reduced-motion: reduce`. | Thanh/nút còn animate `width`/`padding` hoặc thiếu vòng focus. |

---

### Giai đoạn R2 — Làm đầy Học liệu Cốt lõi theo Chuẩn Chất lượng *(Chia 3 đợt độc lập `R2a / R2b / R2c`)*

#### Đợt `R2a` *(P0 — Cấp 0 Pinyin + Quality Gate + `content_reports` + HSK 1 trọn vẹn `500` từ — Mở khóa `R3` & `R4`)*
| ID | Đầu việc chi tiết | Priority | Phụ thuộc | Tệp / Module dự kiến |
| :--- | :--- | :---: | :--- | :--- |
| **R2a.1** | Tích hợp **Audio bản ngữ mã nguồn mở** (CC0/CC-BY, nén `.opus`/`.mp3` `24–32 kbps`, `~4–6 MB`), bảng ghép ~400 âm tiết & `>= 40` drill cặp tối thiểu; cài `hsk-audio-v1` + `hsk-hanzi-strokes-v1` (`maxEntries: 600` LRU) **không đưa 400 audio vào `CORE_ASSETS`**; nút tải Offline lô `20` file (`navigator.storage.estimate()`) & nút xóa cache media giữ nguyên SRS. | **P0** | R1.4 | `assets/audio/pinyin/`, `data/packs/level-0-pinyin.json`, `core/data-loader.js`, `sw.js`, `modules/platform-ui.js` |
| **R2a.2** | Phủ **100% Từ vựng & Ngữ pháp HSK 1 (`500` từ + `48` ngữ pháp)** đạt chuẩn C.1 (`>= 2` ví dụ, `segments`, `radicalTip`, `source`, `0` trùng) + **Learning Path Unit 4 bước** cho HSK 1. | **P0** | R1.4 | `data/packs/level-1.json`, `data/hsk-meta.json`, `core/curriculum-engine.js` |
| **R2a.3** | Xây **Quality Gate 100%** (`tests/content-quality.test.mjs`), cập nhật `contentVersion` bảo toàn SRS & hệ thống **`content_reports`** (`worker/migrations/005_content_reports.sql`, `POST /user/content-reports`, `GET/PATCH /admin/content-reports`, chống spam `5/ngày` HTTP `429` & trùng `409`). | **P0** | R2a.2 | `tests/content-quality.test.mjs`, `worker/migrations/005_content_reports.sql`, `worker/src/index.js`, `app.js` |

**Tiêu chí Nghiệm thu Thực tế R2a:**
| Hạng mục | Tiêu chí đạt bắt buộc | Phương pháp kiểm chứng | Điều kiện CHẶN |
| :--- | :--- | :--- | :--- |
| **Quality Gate HSK 1 & `content_reports`** | `500` từ + `48` ngữ pháp HSK 1 qua `100%` `content-quality.test.mjs`; migration `005_content_reports.sql` chạy thật (`schemaVersion: 6`); báo lỗi HTTP `201`, lần 6 HTTP `429`, trùng HTTP `409`, Admin xử lý ghi `admin_audit_logs`. | Chạy validator trên `level-0-pinyin.json` & `level-1.json` + Live D1 API test `content_reports` & nâng `contentVersion`. | Còn 1 bản ghi thiếu ví dụ/`segments`/nguồn hoặc mất SRS khi nâng `contentVersion`. |
| **Audio Pinyin thật & Cache thiết bị** | `100%` thanh mẫu/vận mẫu/thanh điệu & `>= 40` cặp tối thiểu dùng audio thật; `sw.js` install `< 20` file; tải gói lô `20` file kiểm tra `navigator.storage.estimate()`; xóa cache giữ `100%` SRS/Nhật ký. | DevTools SW install log + tắt Web Speech phát audio Cấp 0 + Offline test tải/xóa `hsk-audio-v1` & `hsk-hanzi-strokes-v1`. | Nhét 400 audio vào `CORE_ASSETS` hoặc xóa cache làm mất tiến độ SRS. |
| **Offline R2a (`O1–O3`) & Animation 4 trục** | Offline hoàn chỉnh Pinyin, Flashcard SRS, `custom`, Ngữ pháp, Unit HSK 1 -> `F5` Offline giữ nguyên -> online đồng bộ D1; Flashcard 3D, Pinyin nhịp thanh điệu, `HanziWriter` Light/Dark đạt 4 trục (`reduced-motion`). | Browser E2E `Network: Offline` -> reload -> online + Keyboard `Space/1/2/3` + `prefers-reduced-motion: reduce`. | Mất thẻ `custom`/SRS khi reload offline hoặc lật thẻ nhòe/lỗi `reduced-motion`. |

#### Đợt `R2b` *(P1 — HSK 2 hoàn chỉnh 100%, thực hiện song song sau R2a)*
| ID | Đầu việc chi tiết | Priority | Phụ thuộc | Tệp / Module dự kiến |
| :--- | :--- | :---: | :--- | :--- |
| **R2b.1** | Phủ `+772` từ mới HSK 2 (lũy kế `1.272` từ) + `>= 54` ngữ pháp HSK 2 + Unit 4 bước vào `data/packs/level-2.json` đạt 100% chuẩn C.1. | **P1** | R2a.3 | `data/packs/level-2.json`, `tests/content-quality.test.mjs` |
- **Nghiệm thu thực tế R2b:** `tests/content-quality.test.mjs` đạt `100%` cho `level-2.json` (`0` trùng với `level-1`, đủ `>= 2` ví dụ, `segments`, `source`), nâng `contentVersion` không mất SRS, kiểm thử Offline `O1–O3` gói HSK 2 & cập nhật UI `HSK 2: 100%`.

#### Đợt `R2c` *(P1 — HSK 3 hoàn chỉnh 100%, hoàn tất dứt điểm Sơ cấp)*
| ID | Đầu việc chi tiết | Priority | Phụ thuộc | Tệp / Module dự kiến |
| :--- | :--- | :---: | :--- | :--- |
| **R2c.1** | Phủ `+973` từ mới HSK 3 (lũy kế `2.245` từ) + `>= 50` ngữ pháp HSK 3 (`>= 152` ngữ pháp HSK 1–3) + Unit 4 bước vào `data/packs/level-3.json` đạt 100% chuẩn C.1. | **P1** | R2b.1 | `data/packs/level-3.json`, `tests/content-quality.test.mjs` |
- **Nghiệm thu thực tế R2c:** `tests/content-quality.test.mjs` đạt `100%` cho toàn bộ Sơ cấp `level-1.json`..`level-3.json` (`2.245` từ, `0` trùng lặp), kiểm thử Offline `O1–O3` gói HSK 3 & hiển thị đúng `%` độ phủ từng cấp HSK 1–6 trên UI.

---

### Giai đoạn R3 — Nâng cấp Toàn diện Kỹ năng Nghe · Đọc · Viết · Nói & Đề thi Thật *(P1)*

#### Đầu việc R3
| ID | Đầu việc chi tiết | Priority | Phụ thuộc | Tệp / Module dự kiến |
| :--- | :--- | :---: | :--- | :--- |
| **R3.1** | Xóa bỏ thuật toán cắt chuỗi 2 ký tự ở `buildListeningCloze` / `buildListeningReorder` / Writing `reorder`; dùng mảng `segments` chuẩn & sửa `#ls-waveform` bằng callback `onStart`/`onEnd`/`onError`. | **P0** | R2a.2 | `services/audio-service.js`, `modules/platform-ui.js` |
| **R3.2** | Biên soạn cuốn chiếu theo `R2a -> R2b -> R2c`: **kho bài Nghe chuyên biệt (`>= 15` bài/cấp HSK 1–3 = `>= 45` bài)** và **kho bài Đọc thực tế (`>= 15` bài/cấp = `>= 45` bài)** có `segments` tra từ chuẩn & câu hỏi đọc hiểu. | **P1** | R3.1 | `data/packs/level-1.json`..`level-3.json`, `app.js` |
| **R3.3** | Nâng cấp **Placement Test 2 phần** (5 câu Nghe/Pinyin + 12–15 câu Đọc/Ngữ pháp định vị Cấp 0–6) & tạo **tối thiểu 2 đề Mock Test đầy đủ cấu trúc/cấp cho HSK 1–3** (`>= 6` đề chuẩn, cuốn chiếu từ HSK 1 ngay sau `R2a`). | **P1** | R3.2 | `core/curriculum-engine.js`, `data/packs/level-1.json`..`level-3.json` |

#### Tiêu chí Nghiệm thu Thực tế R3
| Hạng mục | Tiêu chí đạt bắt buộc | Phương pháp kiểm chứng | Điều kiện CHẶN |
| :--- | :--- | :--- | :--- |
| **Quality Gate Nghe–Đọc–Đề thi** | `>= 45` bài nghe riêng, `>= 45` bài đọc, `>= 6` đề Mock chuẩn HSK 1–3, Placement 2 phần; `0` câu Cloze/Reorder cắt đôi từ ghép; `100%` qua validator. | Unit test kiểm tra `segments` + hoàn thành 1 đề Mock Test chuẩn từ đầu đến cuối. | Còn dùng hàm cắt 2 ký tự cố định hoặc đề thi thử chỉ có 6–10 câu lẻ. |
| **Offline Kỹ năng (`O1–O3`)** | Trong chế độ `Offline`: làm đủ 4 chế độ Nghe, tra `.lookup-word` ở bài Đọc + timer, chấm cục bộ Writing Lab, làm Placement & Mock Test -> reload vẫn giữ điểm & Sổ lỗi sai -> online sync D1. | Browser E2E bật `Network: Offline` chạy xuyên suốt cả 5 phân hệ kỹ năng. | Treo màn hình chờ API khi Writing offline hoặc mất Sổ lỗi sai sau reload. |
| **Animation 4 trục (R3)** | `#ls-waveform` tự tắt `< 200ms` sau `onEnd`; Popover `.lookup-word` trượt `--dist-sm` & đóng bằng `Esc` trả focus; `definiteErrors`/`styleSuggestions` vào tuần tự; Mock Test chuyển câu & `timerPulse` mượt + `reduced-motion`. | DOM state check `is-playing` + Keyboard/Mobile E2E + `reduced-motion`. | Waveform không tự dừng khi hết audio hoặc Popover bị tràn mép màn hình Mobile. |

---

### Giai đoạn R4 — Knowledge Library Chiều sâu & Đồng bộ CMS 6 Bước trên D1 *(P1/P2)*

#### Đầu việc R4
| ID | Đầu việc chi tiết | Priority | Phụ thuộc | Tệp / Module dự kiến |
| :--- | :--- | :---: | :--- | :--- |
| **R4.1** | Mở rộng Thư viện Kiến thức lên **`>= 60` bài chuyên khảo (`800–2.000` ký tự/bài)** đủ 4 mảng (Ngôn ngữ/Thành ngữ, Chiến lược HSK, Văn hóa–Lịch sử–Ẩm thực, Tài nguyên tin cậy), 100% có `source` + `sourceUrl` & `relatedVocab`. | **P1** | R2a.3 | `data/knowledge-data.js` (hoặc `data/packs/knowledge.json`), `modules/platform-ui.js` |
| **R4.2** | Hoàn thiện vòng đời D1 `knowledge_articles`: bổ sung `POST/PATCH/DELETE /admin/knowledge`, duyệt 6 bước, tích hợp báo lỗi & rollback `content_versions`, Admin UI tab riêng. | **P2** | R4.1 | `worker/src/index.js`, `modules/platform-ui.js` |

#### Tiêu chí Nghiệm thu Thực tế R4
| Hạng mục | Tiêu chí đạt bắt buộc | Phương pháp kiểm chứng | Điều kiện CHẶN |
| :--- | :--- | :--- | :--- |
| **Quality Gate & D1 CMS Thư viện** | `>= 60` bài đạt `>= 800` ký tự có cấu trúc rõ + `source`/`sourceUrl`; Admin tạo/duyệt/xuất bản/sửa bài trên D1 `knowledge_articles` hiển thị ngay ở `#panel-library`. | Schema/length unit test + Live E2E Admin tạo/xuất bản/xóa bài test trên D1. | Bài viết vẫn ngắn ~245 ký tự hoặc `knowledge_articles` vẫn chưa có API ghi. |
| **Offline Thư viện (`O1–O3`)** | Khi mất Internet: tìm/lọc bài tĩnh & bài D1 đã cache, bookmark, đánh dấu đã đọc, bấm lưu từ về SRS `custom` -> reload offline giữ `100%` -> online sync D1. | Browser E2E bật `Network: Offline` trong `#panel-library` + reload tab. | Mất bookmark hoặc sập UI khi `GET /knowledge/published` không có mạng. |
| **Animation 4 trục (R4)** | Bookmark nảy `--scale-pop`, chi tiết bài & modal CMS dùng `--motion-modal`, điều hướng bàn phím + đóng `Esc` chuẩn, `reduced-motion` tắt mượt tức thì. | Keyboard-only E2E + `reduced-motion` verification. | Trượt layout khi mở chi tiết bài hoặc không dùng phím để lọc/bookmark được. |

---

### Giai đoạn R5 — Tách 4 Không gian AI Thực thụ, Bảo mật Cache & Cơ chế Fallback Miễn phí *(P1)*

#### Đầu việc R5
| ID | Đầu việc chi tiết | Priority | Phụ thuộc | Tệp / Module dự kiến |
| :--- | :--- | :---: | :--- | :--- |
| **R5.1** | Tách riêng **AI Tutor tại chỗ** (gắn nút *✨ Hỏi Gia sư* trên Flashcard, Ngữ pháp, Popover Đọc, câu sai Mock Test + 1-click lưu từ vào SRS); bật **Cache Allowlist `scope='global'` chỉ cho ID chuẩn** (`ai_tutor_vocab/grammar/mock`, tuyệt đối cấm text tự do/PII). | **P1** | R3.2, R4.1 | `services/ai-service.js`, `app.js`, `modules/platform-ui.js`, `worker/src/index.js` |
| **R5.2** | Tách riêng **AI Speaking Partner** (24–30 kịch bản phân tầng HSK 1–6 dùng **Text + Web Speech STT trình duyệt hỗ trợ + Shadowing nghe đối chiếu** — không hứa chấm thanh điệu AI vượt giới hạn công nghệ; *Hội thoại mẫu & Shadowing* miễn phí khi hết quota). | **P1** | R3.2 | `app.js`, `services/ai-service.js` |
| **R5.3** | Nâng cấp **AI Learning Advisor** (bảng riêng trong Tiến độ đọc đủ SRS/Weakness/Mock/Contract/Journal, cache cô lập theo tài khoản `u:{userIdHash}:advisor:...` 24h & xóa khi `/auth/delete-account`, có nút *Áp dụng vào Cam kết tuần*) & **AI Learning Companion** (check-in tiếng Việt tự nhiên + mở gói 5/10/15 phút + D1 `worker/migrations/006_recovery_plans.sql` nếu cần lưu dài ngày). | **P1** | R3.3 | `worker/migrations/006_recovery_plans.sql`, `worker/src/index.js`, `modules/platform-ui.js` |
| **R5.4** | Cài **Middleware Chống Prompt Injection + Burst Rate-Limit (`<= 5 req/phút/user`, input `<= 500/1.200` ký tự)** & **Rule-based Fallback** khi Offline hoặc Quota = `0` cho cả 4 vai trò + Writing Lab. | **P0** | R5.1–R5.3 | `worker/src/index.js`, `services/ai-service.js`, `core/srs-engine.js`, `app.js`, `modules/platform-ui.js` |

#### Tiêu chí Nghiệm thu Thực tế R5
| Hạng mục | Tiêu chí đạt bắt buộc | Phương pháp kiểm chứng | Điều kiện CHẶN |
| :--- | :--- | :--- | :--- |
| **4 Trải nghiệm AI tách biệt & Giới hạn STT** | 4 vai trò dùng 4 UI & schema/prompt riêng; bấm *Hỏi Gia sư* `0` dính bối cảnh nhà hàng; *Speaking Partner* chạy chuẩn Text + STT + Shadowing (không hứa chấm thanh điệu AI); *Advisor* áp dụng vào Contract; *Companion* mở gói 10 phút. | Unit test prompt/schema 4 role + E2E test bấm qua cả 4 điểm vào AI. | Bất kỳ vai trò nào ngoài Speaking Partner vẫn chạy chung prompt/JSON hội thoại. |
| **Bảo mật Cache (0 Rò rỉ PII), Burst `429` & `state_json`** | Text tự do/PII không bao giờ ghi `scope='global'`; Tài khoản B không đọc được cache của Tài khoản A; vượt `5 req/phút` trả HTTP `429`; `/auth/delete-account` xóa cả cache riêng theo `user_id`; `state_json < 150 KB` ở `2.500` SRS. | Live Worker / Unit test cách ly cache A vs B, test burst `429`, test delete-account & mô phỏng `2.500` SRS. | Cache dùng chung lưu nội dung tự do/PII của người dùng hoặc vượt trần `220 KB`. |
| **Cache, Offline & Hết Quota (`O1–O3`)** | Hỏi lặp lại *AI Tutor* ID chuẩn trúng `X-AI-Cache: HIT` (**0 trừ quota**); khi `Offline` hoặc quota = `0`: cả 4 điểm vào AI & Writing chuyển mượt sang rule-based fallback; Contract/Journal lưu offline & sync lại D1 khi có mạng. | Live Worker header audit + Browser E2E tắt mạng & test trạng thái hết quota. | Báo lỗi cụt khi hết quota/offline hoặc mất dữ liệu Contract/Journal khi reload offline. |
| **Animation 4 trục (R5)** | Typing indicator 3 chấm cho AI; tin nhắn mới trượt `--dist-sm`; biểu đồ Tiến độ chạy bằng **`scaleY()`** (`0` reflow); Speaking `micPulse`; thông báo `aria-live`; `reduced-motion` tắt chuyển động giữ rõ trạng thái xử lý. | DevTools Performance Trace (biểu đồ `0` Layout Shift) + Browser QA `reduced-motion`. | Biểu đồ Analytics còn dùng `height` animate hoặc thiếu `aria-live` cho câu trả lời AI. |

---

### Giai đoạn R6 — Hoàn thiện Motion System 14 Module, Accessibility Toàn diện & Mở rộng HSK 4–6 *(P2/P3)*

#### Đầu việc R6
| ID | Đầu việc chi tiết | Priority | Phụ thuộc | Tệp / Module dự kiến |
| :--- | :--- | :---: | :--- | :--- |
| **R6.1** | Gắn đủ **17/17 Motion Tokens** cho toàn bộ **14 Module**, kiểm toán CSS `0` transition layout, thanh tiến độ & biểu đồ `100%` `scaleX`/`scaleY`. | **P2** | R5 | `style.css`, `modules/platform-ui.js`, `app.js` |
| **R6.2** | Triển khai `trapFocus(modalEl)` dùng chung cho 100% modal (`Tab`/`Shift+Tab`/`Esc` + trả focus); viết test tự động `prefers-reduced-motion: reduce`, Keyboard-only E2E & đo Lighthouse Mobile. | **P1/P2** | R6.1 | `app.js`, `modules/platform-ui.js`, `tests/accessibility.test.mjs` *(mới)* |
| **R6.3** | Mở rộng dần **HSK 3.0 Cấp 4–6 (`3.211` từ mới, `>= 300` ngữ pháp, bài đọc/nghe & đề thi thật HSK 4–6)** theo các lô chất lượng `data/packs/level-4.json`..`level-6.json` đạt 100% Quality Gate C.1 (không triển khai HSK 7–9 trong R6). | **P2/P3** | R2.4, R6.1 | `data/packs/level-4.json`..`level-6.json`, `tests/content-quality.test.mjs` |

#### Tiêu chí Nghiệm thu Thực tế R6
| Hạng mục | Tiêu chí đạt bắt buộc | Phương pháp kiểm chứng | Điều kiện CHẶN |
| :--- | :--- | :--- | :--- |
| **Quality Gate Toàn bộ 6 Cấp** | `100%` gói HSK 1–6 (`5.456` từ, ngữ pháp, đọc, nghe, đề thi) vượt qua `tests/content-quality.test.mjs` (`0` trùng lặp, `100%` nguồn & `segments`); kênh báo lỗi & rollback CMS thông suốt. | Chạy full test suite + kiểm tra rollback 1 mục CMS D1. | Bất kỳ cấp nào chưa qua validator vẫn gắn nhãn "hoàn chỉnh". |
| **Full Offline Audit (11/11 + O1–O3)** | Toàn bộ **11/11 chức năng học cốt lõi** chạy ổn khi tắt Internet; thực hiện chu trình Học Offline -> Đóng/Mở lại trình duyệt Offline -> Online đồng bộ D1 không mất/trùng dữ liệu. | Full Offline E2E Runbook trên Desktop & Mobile (`390x844`). | Có dù chỉ 1 trong 11 chức năng lõi lỗi hoặc mất tiến độ khi mất mạng. |
| **Animation 4 Trục 14/14 Module & Lighthouse** | `17/17` Motion Tokens được dùng; `14/14` Module đạt đủ **4 trục** tại Bảng [E.4](file:///d:/h%E1%BB%8Dc%20HSK/PRODUCT_GAP_ANALYSIS.md); `100%` modal khóa Focus Trap; Lighthouse Mobile `Performance >= 85`, `Accessibility >= 95`. | CSS Audit + DevTools 0 CLS + Keyboard E2E + `prefers-reduced-motion: reduce` test + Lighthouse report. | Còn token chưa dùng, modal lọt `Tab` ra nền sau, hoặc chưa chạy Lighthouse & `reduced-motion`. |

---

### Phạm vi Mở rộng Hậu R6 — `Post-R6 / R7 (P3)`: Nhóm Trình độ Cao cấp HSK 7–9 (`GF0025-2021`)
- **Định vị rõ ràng:** HSK 7–9 là **nhóm trình độ Cao cấp theo chuẩn `GF0025-2021`**, tách thành giai đoạn mở rộng riêng **`Post-R6 / R7 (P3)`** để bảo vệ tiến độ và chất lượng của phạm vi chính thức `R1–R6` (Cấp 0 Pinyin đến HSK 6).
- **Quy ước gói dữ liệu thống nhất:** Sử dụng duy nhất tên gói **`data/packs/level-7-9.json`** cho toàn bộ học liệu HSK 7–9 (từ vựng nâng cao, ngữ pháp văn viết/học thuật, bài đọc/nghe chuyên sâu, đề thi Cao cấp).
- **Kiến trúc mở rộng trong `R1–R6`:** Chỉ bảo đảm cấu trúc khóa cấp độ trong `HSK30_STANDARDS`, `data/hsk-meta.json`, `core/data-loader.js` và D1 schema không giới hạn cứng ở cấp 6 — **tuyệt đối không biên soạn hay phát hành dữ liệu HSK 7–9 trong `R1–R6`**.
- **Tác động kiến trúc & chi phí:** Việc bổ sung định vị này **không làm phát sinh thay đổi kiến trúc bắt buộc** trong đợt hiệu chỉnh hiện tại; khi khởi động `Post-R6 / R7 (P3)` sẽ lập dự toán riêng cho chi phí biên soạn học liệu chuyên sâu, kiểm duyệt, audio và lưu trữ/AI.

---

## 4. NGUYÊN TẮC KIỂM SOÁT PHÁT HÀNH & CHỜ PHÊ DUYỆT

1. **Nguyên tắc Cuốn chiếu (*Gate-by-Gate*):** Chỉ được phép bắt đầu **R2** sau khi **R1** đã vượt qua đủ 100% bảng nghiệm thu thực tế với bằng chứng kiểm thử cụ thể (test log, asset check, kết quả Offline, ảnh chụp & Lighthouse). Tương tự cho `R2 -> R3/R4 -> R5 -> R6`.
2. **Trạng thái hiện tại:** Hai tài liệu [PRODUCT_GAP_ANALYSIS.md](file:///d:/h%E1%BB%8Dc%20HSK/PRODUCT_GAP_ANALYSIS.md) và [DEVELOPMENT_ROADMAP.md](file:///d:/h%E1%BB%8Dc%20HSK/DEVELOPMENT_ROADMAP.md) đã sẵn sàng; **chưa chỉnh sửa source code và chưa thay đổi Production**.
3. **Điểm dừng chờ xác nhận:** Chờ bạn xác nhận phê duyệt chính thức bằng tin nhắn riêng để khởi động **R1**.
