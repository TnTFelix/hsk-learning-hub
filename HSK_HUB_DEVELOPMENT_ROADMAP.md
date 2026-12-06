# HSK HUB — DEVELOPMENT ROADMAP (PHASE 0 -> PHASE 6)

**Cơ sở lập kế hoạch:** Kết quả kiểm toán thực tế [HSK_HUB_SYSTEM_AUDIT.md](file:///d:/h%E1%BB%8Dc%20HSK/HSK_HUB_SYSTEM_AUDIT.md) và tầm nhìn [HSK_HUB_PRODUCT_VISION.md](file:///d:/h%E1%BB%8Dc%20HSK/HSK_HUB_PRODUCT_VISION.md)  
**Nguyên tắc sắp xếp:** Giải quyết lỗi **P0 (Bảo mật / Quota AI / Trải nghiệm mở đầu)** và **P1 (Cốt lõi học tập & Dữ liệu HSK 3.0)** trước, hoàn thiện hệ thống tri thức & kỷ luật tự chủ trước khi làm đẹp Motion Design, và luôn triển khai theo từng bước kiểm chứng.

---

## 1. Bức tranh lộ trình 7 giai đoạn (Phụ thuộc kỹ thuật)

```mermaid
flowchart LR
    P0["Phase 0: Audit & Foundation (Hoan tat)"] --> P1["Phase 1: Core Learning & P0-P1 Security"]
    P1 --> P2["Phase 2: Knowledge Library & Content Pipeline"]
    P1 --> P3["Phase 3: AI Learning Companion & Cost Control"]
    P2 --> P4["Phase 4: Commitment, Journal & Recovery"]
    P3 --> P4
    P4 --> P5["Phase 5: Unified UI/UX & Motion System"]
    P5 --> P6["Phase 6: Performance, Lazy-Load Data & Expansion"]
```

---

## 2. Kế hoạch chi tiết từng Phase (ID · Priority · Dependencies · Acceptance Criteria)

### Phase 0 — Audit & Foundation *(Đang hoàn thành bước tài liệu — chờ duyệt)*
- **Mục tiêu:** Kiểm toán toàn bộ source code, đối chiếu tài liệu V2, chốt tầm nhìn, Design/Motion System, Roadmap và kiến trúc V3.
- **Sản phẩm:** 5 tài liệu Markdown chuẩn hóa; chưa thay đổi source code hay D1.

### Phase 1 — Core Learning & P0/P1 Fixes *(Ưu tiên thực hiện ngay sau khi được duyệt)*

| ID | Nhiệm vụ | Priority | Dependencies | Module / File liên quan | Acceptance Criteria |
| :---: | :--- | :---: | :--- | :--- | :--- |
| **P1-A** | Áp đặt **Daily AI Quota bền vững trên D1** + giới hạn theo vai trò | **P0** | Phase 0 | `worker/src/index.js`, D1 migration `003` (`ai_daily_quotas`), `app.js` | User có hạn mức AI/ngày lưu D1 (không mất khi Worker cold start); UI hiển thị rõ số lượt còn lại; vượt hạn mức trả HTTP `429` kèm thông báo thân thiện |
| **P1-B** | Gỡ rào cản bắt buộc đăng nhập cho trải nghiệm đầu (**Guest Trial & Placement Preview**) | **P0** | Phase 0 | `index.html`, `app.js`, `modules/platform-ui.js` | Khách mới vào thấy màn hình chào mừng, làm được Placement Test & học thử Unit mở đầu (lưu tạm ở client); chỉ mời đăng ký khi muốn lưu đồng bộ đám mây |
| **P1-C** | Hardening bảo mật Frontend: **CSP, SRI cho `hanzi-writer@3.5` & kiểm toán 69 `.innerHTML`** | **P1** | Phase 0 | `index.html`, `app.js`, `modules/platform-ui.js` | Có thẻ SRI `integrity=` cho CDN, `<meta Content-Security-Policy>`, 100% dữ liệu người dùng/CMS/JSON import đi qua escape an toàn |
| **P1-D** | Xây dựng phân hệ **Pinyin & 4 Thanh điệu (Cấp 0)** cho người mới từ số 0 | **P1** | P1-B | `data/hsk-data.js` (hoặc `data/pinyin-data.js`), `index.html`, `app.js`, `services/audio-service.js` | Có bảng 21 thanh mẫu, 36 vận mẫu, quy tắc biến điệu (`一`, `不`, 2 thanh 3), bài nghe phân biệt 4 thanh điệu + chấm điểm ngay |
| **P1-E** | Sửa **CSS Token Drift** (`L4042–4345`) & chuẩn hóa schema dữ liệu (`source`, tách/gắn nhãn 35 từ trùng cấp độ) | **P1** | Phase 0 | `style.css`, `data/hsk-data.js`, `tests/hsk-data.test.mjs` | Zero biến CSS không xác định; mọi bản ghi từ vựng/ngữ pháp mới có trường `source`; unit test kiểm chứng 100% |

### Phase 2 — Knowledge Library & Content Management

| ID | Nhiệm vụ | Priority | Dependencies | Module / File liên quan | Acceptance Criteria |
| :---: | :--- | :---: | :--- | :--- | :--- |
| **P2-A** | Triển khai **Knowledge Library** (Ngôn ngữ học sâu: Thành ngữ, Đồng/Trái nghĩa; HSK Strategy; Văn hóa Trung Quốc; Tài nguyên học) | **P1** | P1-E | `modules/knowledge-ui.js`, `index.html`, `worker/src/index.js` | Học viên tìm kiếm, lọc theo chủ đề/cấp HSK, đánh dấu yêu thích/đã đọc, bấm tra cứu từ nối trực tiếp vào SRS |
| **P2-B** | Chuẩn hóa **Quy trình Content CMS 6 bước** & công cụ validate trùng lặp/Pinyin khi Admin đăng bài | **P2** | P1-E | `modules/platform-ui.js` (CMS tab), `worker/src/index.js` | Mọi mục CMS lưu vào D1 đều qua bước kiểm tra thiếu trường, Pinyin, nguồn trích dẫn (`source_label`) và audit log |
| **P2-C** | Mở rộng dần kho học liệu HSK 3.0 từ 686 từ / 30 ngữ pháp hướng tới bao phủ đủ Cấp 1–3 trước (2.245 từ / 210 ngữ pháp) | **P1** | P2-B, P6-A | CMS D1 + tách gói dữ liệu | Mỗi gói học liệu mở rộng đi kèm nguồn biên soạn rõ ràng và unit test kiểm định |

### Phase 3 — AI Learning Companion & Cost Control

| ID | Nhiệm vụ | Priority | Dependencies | Module / File liên quan | Acceptance Criteria |
| :---: | :--- | :---: | :--- | :--- | :--- |
| **P3-A** | Xây dựng **AI Response Cache** trên D1 cho giải thích từ vựng/ngữ pháp tĩnh lặp lại | **P1** | P1-A | `worker/src/index.js`, D1 (`ai_response_cache`), `services/ai-service.js` | Câu hỏi tra cứu lặp lại trên cùng từ/cấp độ trả từ cache D1 (giảm chi phí token & thời gian phản hồi < 300ms) |
| **P3-B** | Nâng cấp 4 vai trò **AI Companion** (Tutor giải thích theo trình độ, Speaking Partner, Learning Advisor đọc Weakness Tracker, Companion phục hồi) | **P1** | P1-A, P2-A | `services/ai-service.js`, `app.js`, `modules/platform-ui.js` | Giao diện AI tách rõ chế độ vai trò; Advisor tự đọc điểm yếu thực tế để gợi ý Unit/từ cần ôn |
| **P3-C** | Chính sách **Minh bạch AI, Quyền riêng tư & An toàn độ tuổi** | **P2** | P3-B | `services/ai-service.js`, `index.html`, `worker/src/index.js` | System prompt & UI nêu rõ AI là trợ lý kỹ thuật số (không giả làm người), lọc chủ đề an toàn nhiều độ tuổi |

### Phase 4 — Commitment, Discipline & Learning Analytics

| ID | Nhiệm vụ | Priority | Dependencies | Module / File liên quan | Acceptance Criteria |
| :---: | :--- | :---: | :--- | :--- | :--- |
| **P4-A** | Chuyển trọng tâm từ *Streak* sang **Learning Contract, Weekly Goals & Recovery Plan** | **P1** | P1-B, P3-B | `core/srs-engine.js`, `modules/platform-ui.js`, `worker/migrations/003_*.sql` | Người học đặt cam kết tuần linh hoạt; khi nghỉ > 3 ngày không bị phê bình/mất tiến độ mà nhận lộ trình ôn phục hồi 10–15 mục nhẹ nhàng |
| **P4-B** | Triển khai **Learning Journal** & **Weakness Tracker** theo dõi xu hướng giảm lỗi sai | **P2** | P4-A | `core/srs-engine.js`, `modules/platform-ui.js`, `worker/src/index.js` | Học viên viết ghi chú sau bài học, xem đồ thị giảm lỗi theo kỹ năng (Nghe / Từ dễ nhầm / Ngữ pháp / Thứ tự từ) |

### Phase 5 — Unified UI/UX & Motion Design System

| ID | Nhiệm vụ | Priority | Dependencies | Module / File liên quan | Acceptance Criteria |
| :---: | :--- | :---: | :--- | :--- | :--- |
| **P5-A** | Hợp nhất **Design System & Motion Tokens** trong `style.css`, thay toàn bộ 9 transition gây reflow | **P2** | P1-E | `style.css` | 1 khối `:root` chuẩn, không còn `transition: all`/`width`/`height`, có biến duration/easing/delay/scale |
| **P5-B** | Phủ **Animation Mapping** cho toàn bộ 12 khu vực (thêm waveform Nghe, hiệu ứng Đọc/Viết/Analytics) + Accessibility (`Skip-link`, `:focus-visible`, `Focus Trap`, Dark Mode tùy chọn) | **P2** | P5-A | `style.css`, `index.html`, `app.js`, `modules/platform-ui.js` | Vượt qua 100% **Bảng Nghiệm thu Motion QA** trên Desktop & Mobile, cả chế độ thường và `prefers-reduced-motion` |

### Phase 6 — Optimization, Privacy & Expansion

| ID | Nhiệm vụ | Priority | Dependencies | Module / File liên quan | Acceptance Criteria |
| :---: | :--- | :---: | :--- | :--- | :--- |
| **P6-A** | Chia tách **Lazy-Loading dữ liệu HSK 1–6** (`data/hsk-level-1..6.js`) + tối ưu `sw.js` | **P2** | P2-C | `data/`, `app.js`, `sw.js` | Tải trang ban đầu chỉ tải cấp độ đang học (giảm payload khởi tạo thay vì 357+ KB cố định) |
| **P6-B** | Bổ sung **User Self-Service Delete Account** (`POST /auth/delete-account`) + đo Lighthouse Mobile | **P2** | P1-C | `worker/src/index.js`, `index.html`, `app.js` | Người dùng tự xuất JSON và xóa toàn bộ dữ liệu D1 của mình; đo kiểm Lighthouse & tải thực tế |
| **P6-C** | Mở rộng dài hạn (Chia sẻ bộ thẻ đã kiểm duyệt, audio bản ngữ, tích hợp tương lai) | **P3** | P6-A, P6-B | Kiến trúc mở rộng V3 | Đáp ứng quy trình kiểm duyệt trước khi công khai |

---

## 3. Kế hoạch kiểm soát chi phí vận hành (Free Core + Sustainable AI)
- **Lớp miễn phí 100% (Chi phí máy chủ ~ 0đ):** Tra cứu từ vựng, Flashcards/SRS, Pinyin/Thanh điệu, Hanzi Writer (chạy client/CDN), Ngữ pháp + Drill, Đọc bài sẵn, Thi thử offline, Nhật ký học tập và Đồng bộ D1 cơ bản.
- **Lớp AI có kiểm soát chi phí:** Áp hạn mức lượt gọi AI miễn phí hợp lý theo ngày (ví dụ hiển thị minh bạch trên UI), ưu tiên trả lời từ bảng cache D1 đối với các câu giải thích từ vựng/ngữ pháp chuẩn, nén lịch sử chat trước khi gửi Gemini và cung cấp chế độ chấm/phản hồi cục bộ (*rule-based fallback*) khi người dùng dùng hết quota AI trong ngày.
