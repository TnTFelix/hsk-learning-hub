# HSK HUB — UI/UX & MOTION DESIGN SYSTEM

**Phong cách chủ đạo:** *Modern Academic + Friendly Learning Experience*  
**Tệp tham chiếu thực tế:** [style.css](file:///d:/h%E1%BB%8Dc%20HSK/style.css) (4.345 dòng) & [index.html](file:///d:/h%E1%BB%8Dc%20HSK/index.html) (1.140 dòng)  
**Ngày lập:** 02/12/2026

---

## 1. Đánh giá hiện trạng UI/UX & CSS thực tế

Qua kiểm tra tĩnh [style.css](file:///d:/h%E1%BB%8Dc%20HSK/style.css) và [index.html](file:///d:/h%E1%BB%8Dc%20HSK/index.html), hệ thống hiện có nền tảng sáng sủa, sạch sẽ, không tràn ngang trên Mobile `390x844`, nhưng tồn tại 5 vấn đề cần chuẩn hóa ở các Phase triển khai tiếp theo:
1. **Token Drift (`style.css` L4042–4345):** Phần CSS mới thêm dùng các biến chưa được định nghĩa trong `:root` (`--card-bg`, `--surface-alt`, `--border-color`, `--text-primary`, `--accent` với fallback `#2563eb`), gây lệch màu nhấn xanh dương so với hệ màu học thuật Đỏ Chu Sa (`--red: #dc2626`) và Xanh Ngọc (`--teal: #0d9488`).
2. **Trùng lặp khối `:root` và `!important`:** Có `2` khối `:root`, `13` lần dùng `!important` và `25` rule `transition` phân tán.
3. **Transition gây reflow/layout:** Có `9` vị trí dùng `transition: all`, `width` hoặc `height` (`L575`, `L667`, `L712`, `L1282`, `L1340`, `L1823`, `L2026`, `L3892`, `L4227`).
4. **Khoảng trống Accessibility:** Có `59` thuộc tính `aria-*` và `47` `role=`, `2` block `prefers-reduced-motion`, nhưng chỉ có **6 rule `:focus-visible`** và **chưa có liên kết "Bỏ qua tới nội dung chính" (*Skip-to-content*)**.
5. **Rào cản First-time UX:** Thuộc tính `<body class="auth-locked">` khóa toàn bộ trải nghiệm trước khi người học kịp hiểu giá trị sản phẩm.

---

## 2. UX Principles & Onboarding Flow

### 2.1. 5 Nguyên tắc trải nghiệm người học
- **Rõ ràng trước khi phong phú:** Mỗi màn hình chỉ có tối đa 1 hành động chính (*Primary CTA*) và câu giải thích ngắn bằng ngôn ngữ tự nhiên, giúp người mới bắt đầu biết ngay bước tiếp theo mà không cần đọc hướng dẫn dài.
- **Ưu tiên đọc chữ Hán thoải mái:** Mọi vùng hiển thị Hán tự dùng `var(--font-hanzi)` với chiều cao dòng `>= 1.5`, tương phản chữ/nền `>= 4.5:1` (WCAG AA) và có nút bật/tắt Pinyin & nghĩa tiếng Việt.
- **Không phán xét, không áp lực:** Phản hồi sai luôn đi kèm giải thích ngắn gọn (*tại sao sai* và *câu đúng là gì*), tránh dùng màu đỏ gắt diện rộng hoặc thông điệp mang tính trách móc khi quay lại sau thời gian nghỉ.
- **Tôn trọng nhịp thiết bị & bàn phím:** Hỗ trợ điều hướng bằng `Tab` / phím tắt Flashcard (`Space`, `1/2/3`) trên Desktop và vùng chạm tối thiểu `44x44px` trên Mobile.
- **Minh bạch trạng thái hệ thống:** Mọi tác vụ mạng/AI đều có đủ 4 trạng thái chuẩn: **Loading (Skeleton/Spinner)**, **Empty (hướng dẫn hành động)**, **Success** và **Error (nút thử lại)**.

### 2.2. Luồng First-time Experience (Thiết kế mục tiêu)
```mermaid
flowchart LR
    A["Khach moi vao HSK Hub"] --> B["Man hinh Chao mung & Chon muc tieu"]
    B --> C["Chon: Tu so 0 / Da biet co ban / Luyen thi HSK"]
    C --> D["Lam Placement Test 12 cau hoac Hoc thu 1 bai Pinyin/HSK 1"]
    D --> E["Nhan Lo trinh Unit goi y ngay"]
    E --> F["Moi dang ky tai khoan de dong bo dam may (tuy chon bo qua tam thoi)"]
```

---

## 3. Unified Design System

### 3.1. Color System (Thống nhất 1 bảng token duy nhất)
Giữ bản sắc **Modern Academic** của dự án, loại bỏ hoàn toàn các fallback màu rời rạc:

| Token | Giá trị chuẩn | Vai trò & Ngữ cảnh sử dụng |
| :--- | :--- | :--- |
| `--bg` | `#f8fafc` | Nền trang tổng thể (trắng xám dịu mắt khi đọc lâu) |
| `--surface` | `#ffffff` | Nền thẻ bài học, modal, popover tra từ |
| `--surface-subtle` | `#f1f5f9` | Nền khối phụ (sơ đồ ngữ pháp, thẻ KPI, vùng nhập xếp từ) |
| `--text` | `#0f172a` | Chữ chính & chữ Hán cỡ lớn |
| `--muted` | `#64748b` | Pinyin phụ, chú thích thời gian, nhãn phụ |
| `--border` | `#e2e8f0` | Viền mảnh card, bảng, phân tách khu vực |
| `--border-strong` | `#cbd5e1` | Viền ô nhập liệu, trạng thái hover nút viền |
| `--red` / `--red-soft` | `#dc2626` / `#fef2f2` | Nhận diện thương hiệu HSK Hub, CTA chính, lỗi cần chú ý |
| `--teal` / `--teal-soft` | `#0d9488` / `#f0fdfa` | Màu nhấn học thuật cho phân hệ kỹ năng, ngữ pháp, AI đồng hành |
| `--success` / `--success-soft` | `#16a34a` / `#f0fdf4` | Đáp án đúng, đã thuộc SRS, hoàn thành Unit |
| `--warning` / `--warning-soft` | `#d97706` / `#fffbeb` | Trạng thái mơ hồ, nhắc nhở nhẹ nhàng, cảnh báo quota AI |

*Lưu ý tương lai:* Hỗ trợ thêm lớp `[data-theme="dark"]` ở Phase 5 bằng cách chỉ ghi đè lại đúng 12 token màu ở trên, không viết selector trùng lặp.

### 3.2. Typography, Spacing, Radius & Shadow
- **Typography:**
  - Giao diện tiếng Việt: `'Be Vietnam Pro', system-ui, -apple-system, sans-serif`.
  - Hiển thị chữ Hán: `'Noto Sans SC', 'KaiTi', 'STKaiti', 'PingFang SC', 'Microsoft YaHei', sans-serif`.
  - Thang cỡ chữ chuẩn: Display `1.5rem–1.75rem`, Section Heading `1.125rem–1.25rem`, Body `1rem (16px)`, Meta `0.875rem`, Hanzi Hero Card `2.5rem–3.5rem`.
- **Spacing Scale (bội số `4px`):** `--space-1: 4px`, `--space-2: 8px`, `--space-3: 12px`, `--space-4: 16px`, `--space-5: 24px`, `--space-6: 32px`.
- **Border Radius & Shadow:** Giữ `--radius: 12px`, `--radius-sm: 8px`, `--radius-pill: 999px` và 3 tầng bóng `--shadow-sm`, `--shadow-md`, `--shadow-lg`.

### 3.3. Component System & Trạng thái tương tác chuẩn
Tất cả 11 nhóm component tái sử dụng (`Button`, `Input/Textarea`, `Card`, `Modal`, `Dropdown`, `Tooltip/Popover`, `Toast`, `Loading Skeleton`, `Empty State`, `Error Banner`, `Success Badge`) phải triển khai đủ 4 trạng thái tương tác:
- `:hover` (nâng nhẹ hoặc đổi nền sắc độ `var(--motion-fast)`).
- `:active` (`transform: scale(0.98)` tức thì).
- `:focus-visible` (viền `2px solid var(--teal)` với `outline-offset: 2px` thống nhất trên mọi nút, thẻ có thể click như `.lookup-word`, tab và link).
- `:disabled` (`opacity: 0.55`, `cursor: not-allowed`, không nhận hover/scale).

### 3.4. Responsive Layout
- **Desktop (`>= 901px`):** Thanh điều hướng ngang đầy đủ, lưới Dashboard/Analytics 2–4 cột, khoảng lề thoải mái (`max-width: 1120px`).
- **Tablet (`601px–900px`):** Chuyển lưới 4 cột sang 2 cột, giữ thanh kỹ năng cuộn ngang mượt.
- **Mobile (`<= 600px`):** Nút hành động chính full-width hoặc 2 cột gọn, bảng đối chiếu co dãn không tràn ngang (`overflow-x: hidden`), đảm bảo vùng chạm `>= 44px`.

---

## 4. Motion Design System & Animation Tokens

### 4.1. 6 Motion Principles
1. **Purposeful:** Mọi chuyển động phải trả lời 1 mục đích sư phạm (đánh dấu thẻ vừa lật, chỉ ra vị trí lỗi, xác nhận hoàn thành bài).
2. **Consistent:** Dùng chung bảng Motion Tokens cho toàn bộ 12 khu vực trong ứng dụng.
3. **Meaningful:** Hướng chuyển động khớp logic không gian (lật thẻ theo trục Y 3D, mở drawer/popover từ phần tử neo).
4. **Responsive:** Phản hồi bấm nút dưới `100–200ms`, không khóa thao tác người học chờ animation chạy hết.
5. **Accessible:** Tắt/rút gọn tức thì khi người dùng bật `prefers-reduced-motion: reduce`.
6. **Performance-focused:** Chỉ animate `transform` và `opacity` trên GPU compositor; loại bỏ hoàn toàn `transition: all`, `width`, `height`.

### 4.2. Hệ thống Motion Tokens đầy đủ (Chuẩn hóa Phase 5)

| Nhóm Token | Tên biến đề xuất | Giá trị chuẩn | Ngữ cảnh áp dụng |
| :--- | :--- | :--- | :--- |
| **Duration** | `--motion-button` | `140ms` | Nhấn nút (`100–200ms`) |
| **Duration** | `--motion-hover` | `170ms` | Hover card, chip, từ tra cứu (`150–200ms`) |
| **Duration** | `--motion-tab` | `240ms` | Chuyển tab chính / kỹ năng (`200–300ms`) |
| **Duration** | `--motion-modal` | `220ms` | Đóng/mở modal, popover (`200–250ms`) |
| **Duration** | `--motion-flip` | `450ms` | Lật Flashcard 3D (`400–500ms`) |
| **Duration** | `--motion-progress` | `650ms` | Chạy thanh tiến độ KPI, biểu đồ (`500–800ms`) |
| **Duration** | `--motion-complete` | `600ms` | Xác nhận hoàn thành Unit / Mini-Quiz (`500–700ms`) |
| **Easing** | `--ease-standard` | `cubic-bezier(0.2, 0, 0, 1)` | Chuyển trạng thái qua lại giữa 2 điểm |
| **Easing** | `--ease-decelerate` | `cubic-bezier(0, 0, 0.2, 1)` | Phần tử xuất hiện vào khung nhìn |
| **Easing** | `--ease-accelerate` | `cubic-bezier(0.4, 0, 1, 1)` | Đóng modal, toast rời khỏi khung |
| **Delay** | `--delay-stagger` | `40ms` | Nhịp xuất hiện lần lượt tối đa 4 thẻ KPI (tổng <= 160ms) |
| **Distance** | `--dist-sm` / `--dist-md` | `6px` / `14px` | Dịch chuyển `translateY` khi hiện popover / panel |
| **Scale** | `--scale-press` / `--scale-pop` | `0.98` / `1.02` | Độ nhấn nút & độ bật nhẹ modal |
| **Opacity** | `--opacity-muted` / `--opacity-hidden` | `0.6` / `0` | Trạng thái phụ & ẩn mượt |

**Transition Presets chuẩn:**
- `--tr-interactive: transform var(--motion-hover) var(--ease-standard), opacity var(--motion-hover) var(--ease-standard), background-color var(--motion-hover) var(--ease-standard), border-color var(--motion-hover) var(--ease-standard);`
- Thay thế thanh tiến độ `width` bằng `transform: scaleX(var(--progress-ratio))` với `transform-origin: left center` và `--motion-progress`.

### 4.3. Animation Mapping trên toàn bộ 12 khu vực sản phẩm

| Module / Khu vực | Trạng thái hiện có | Thiết kế chuẩn Phase 5 (Dùng `transform` & `opacity`) |
| :--- | :--- | :--- |
| **1. Dashboard** | Đã có `fadeInUp` cơ bản | Stagger reveal thẻ hành động hôm nay (`--delay-stagger`), progress bar dùng `scaleX` (`--motion-progress`), biểu đồ hiện mượt |
| **2. Navigation** | Đã có `hskPanelFadeIn` | Tab indicator trượt mượt (`transform: translateX`), panel chuyển cảnh `240ms` |
| **3. Vocabulary** | Đã có lật thẻ 3D cơ bản | Chuẩn hóa lật thẻ `450ms`, reveal nghĩa/ví dụ bằng opacity, rung nhẹ (`translateX ±4px`) khi chọn sai / viền sáng khi chọn đúng |
| **4. Chinese Characters** | Hanzi Writer vẽ nét | Giữ nét vẽ Hanzi Writer mượt, thêm vòng phản hồi nhẹ `600ms` khi hoàn thành 100% nét chữ theo trí nhớ |
| **5. Grammar** | Hiện trực tiếp chưa animation | Mở/thu gọn ví dụ & hộp lỗi thường gặp mượt không giật, hiện phản hồi drill ngay khi bấm đáp án |
| **6. Listening** | **Chưa có animation** | Thêm **thanh sóng âm (waveform CSS `scaleY`)** khi audio đang phát, highlight tiến độ đoạn đang nghe |
| **7. Speaking** | Đã có `micPulse` | Chuẩn hóa vòng sóng micro khi ghi âm, chuyển sang skeleton xử lý AI và hiện khối góp ý có thứ tự |
| **8. Reading / Writing** | **Chưa có hiệu ứng highlight/feedback** | Nhấp `.lookup-word` hiện `#news-lookup-popover` trượt lên `6px` trong `220ms`; khối `definiteErrors` / `styleSuggestions` trượt vào mượt |
| **9. Quiz / Mock Test** | Đã có `timerPulse` | Chuyển câu hỏi mượt (`opacity + translateX`), phản hồi đáp án `170ms`, tổng kết điểm `600ms` |
| **10. Analytics** | Đã có bar chiều cao CSS (`height`) | Chuyển sang `transform: scaleY` (`--motion-progress`) để không gây reflow khi chuyển cấp độ |
| **11. AI Companion** | Mới có loading text đơn giản | Chỉ báo AI đang suy nghĩ (3 chấm `opacity/scale`), tin nhắn mới trồi lên `6px` (`--ease-decelerate`) |
| **12. System UI** | Đã có `modalPop`, `toastSlideIn`, `hskShimmer` | Thống nhất duration modal `220ms`, tooltip/popover, skeleton loading cho mọi danh sách bất đồng bộ |

### 4.4. Kiến trúc Animation & Accessibility
- **Công nghệ ưu tiên:** 100% CSS Transitions & CSS Keyframes cho các tương tác định sẵn; dùng **Web Animations API (WAAPI)** cho hoạt ảnh động phụ thuộc dữ liệu (ví dụ chạy kim điểm Placement Test hoặc ghép từ xếp câu). Chỉ xem xét Lottie nếu thực sự cần minh họa thanh điệu/lịch sử chữ tượng hình mà SVG/CSS không đáp ứng tốt.
- **Accessibility bắt buộc:** Quy tắc `@media (prefers-reduced-motion: reduce)` rút mọi thời lượng chuyển động về `0.01ms`, giữ nguyên trạng thái cuối rõ ràng; mọi modal mở lên phải quản lý focus (`Focus Trap` + trả focus về nút mở khi đóng bằng `Esc`).

### 4.5. Bảng Nghiệm thu Motion QA theo từng Module (Áp dụng trước khi chốt Phase 5)

| Module | Tiêu chí kiểm tra bắt buộc | Cách xác minh | Trạng thái mục tiêu |
| :--- | :--- | :--- | :---: |
| Dashboard & Analytics | Thanh tiến độ & biểu đồ chạy bằng `scaleX`/`scaleY`, không reflow | Chrome DevTools Performance trace (0 Layout Shifts) | Đạt |
| Navigation & Modals | Đóng mở modal mượt `220ms`, nhấn `Esc` đóng và trả focus | Keyboard-only test Desktop | Đạt |
| Vocabulary (Flashcards) | Lật 3D `450ms` không nhòe chữ Hán trên Safari/Chrome Mobile | Browser QA `1280x800` & `390x844` | Đạt |
| Listening & Speaking | Waveform phát âm & trạng thái ghi âm hoạt động không giật | Kiểm tra thực tế trong `#panel-listening` & `#panel-chat` | Đạt |
| Reading, Writing & Grammar | Popover tra từ, khối sửa lỗi AI và đáp án drill chuyển động dịu | E2E flow trên Bài đọc & Viết câu | Đạt |
| Reduced Motion | Toàn bộ 12 khu vực tắt hoạt ảnh tức thì khi bật OS Reduced Motion | Giả lập `prefers-reduced-motion: reduce` trong Playwright/Chrome | Đạt |
