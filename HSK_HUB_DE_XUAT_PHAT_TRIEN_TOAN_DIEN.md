# ĐỀ XUẤT PHÁT TRIỂN HSK LEARNING & PRACTICE HUB
## Tài liệu định hướng sản phẩm, phân tích chức năng, thiết kế kỹ thuật và lộ trình phát triển

**Tên dự án:** HSK Learning & Practice Hub (HSK 1–6)  
**Phiên bản tài liệu:** 2.0 – Đề xuất mở rộng  
**Ngày lập:** 01/12/2026  
**Định hướng:** Nền tảng học tiếng Trung toàn diện, ưu tiên hiệu quả học tập và khả năng cá nhân hóa.

---

# 1. TÓM TẮT ĐỊNH HƯỚNG

## 1.1. Định hướng sản phẩm

HSK Hub nên phát triển từ một website cung cấp nhiều công cụ học tiếng Trung thành một **nền tảng hướng dẫn và theo dõi toàn bộ quá trình học tập** từ HSK 1 đến HSK 6.

Ứng dụng không chỉ giúp người học tra từ, lật flashcard, luyện viết hoặc làm đề thi, mà cần trả lời được bốn câu hỏi:

1. Người học đang ở trình độ nào?
2. Hôm nay nên học nội dung gì?
3. Người học đang yếu kỹ năng hoặc kiến thức nào?
4. Sau mỗi buổi học, hệ thống cần đề xuất bước tiếp theo ra sao?

## 1.2. Nguyên tắc phát triển

- **Learning-first:** hiệu quả học tập quan trọng hơn số lượng tính năng.
- **Cá nhân hóa:** nội dung và lịch ôn tập dựa trên năng lực, mục tiêu và lịch sử học.
- **Học có hệ thống:** kết nối từ vựng, ngữ pháp, chữ Hán, nghe, nói, đọc, viết và kiểm tra.
- **Đo lường được:** mọi hoạt động quan trọng cần có dữ liệu tiến độ và kết quả.
- **Phát triển từng bước:** tận dụng hệ thống hiện tại, không viết lại toàn bộ ngay từ đầu.
- **Offline-friendly:** tiếp tục tận dụng PWA và khả năng học khi mạng không ổn định.
- **AI có kiểm soát:** AI hỗ trợ giải thích, tạo bài tập và phản hồi; nội dung học liệu cần được kiểm duyệt.

## 1.3. Phạm vi mục tiêu

- Bao phủ lộ trình HSK 1–6.
- Phát triển đủ bốn kỹ năng Nghe – Nói – Đọc – Viết.
- Có hệ thống từ vựng, ngữ pháp và chữ Hán.
- Có kiểm tra đầu vào, lộ trình học cá nhân và ôn tập SRS.
- Có bài kiểm tra định kỳ, sổ lỗi sai và phân tích tiến độ.
- Có trợ lý AI phục vụ việc học.
- Có tài khoản, đồng bộ dữ liệu và quản trị nội dung.

---

# 2. ĐÁNH GIÁ HIỆN TRẠNG VÀ CÁC KHOẢNG TRỐNG

## 2.1. Nền tảng hiện có theo tài liệu phân tích

Tài liệu hiện trạng mô tả hệ thống đang sử dụng:

- **Frontend:** HTML5, CSS3, JavaScript ES2022+ thuần, tổ chức theo IIFE.
- **Backend:** Cloudflare Workers.
- **Database:** Cloudflare D1 (SQLite).
- **AI:** Google Gemini thông qua Worker.
- **PWA:** Web App Manifest và Service Worker.
- **Hosting:** GitHub Pages cho frontend, Cloudflare Workers cho backend.
- **Thư viện đáng chú ý:** Hanzi Writer 3.5, Web Speech API, HTML Audio.
- **Giao diện:** Light Academic Theme, hỗ trợ Desktop, Tablet và Mobile.

Các tệp chính được mô tả gồm `index.html`, `style.css`, `app.js`, `manifest.webmanifest`, `sw.js`, mã nguồn Worker và cấu hình Cloudflare.

## 2.2. Các chức năng đã có

| Nhóm | Hiện trạng được mô tả |
|---|---|
| Tài khoản | Đăng ký, đăng nhập, đổi mật khẩu, đăng xuất |
| Từ vựng | Flashcard, lọc chủ đề, tìm kiếm, ẩn/hiện Pinyin và nghĩa |
| Ôn tập | SRS với các mức Quên, Mơ hồ, Đã thuộc |
| Viết chữ Hán | Mô phỏng thứ tự nét bằng Hanzi Writer |
| Ngữ pháp | Cấu trúc, ví dụ và cặp từ dễ nhầm |
| Kiểm tra | Thi thử, đếm giờ, chấm điểm và lưu lỗi sai |
| Đọc | Bài đọc theo cấp độ, phát âm và câu hỏi đọc hiểu |
| Giao tiếp | Hội thoại AI theo kịch bản, nhận diện giọng nói trên trình duyệt hỗ trợ |
| AI | Tạo bài đọc, đề thi, giải thích và hỗ trợ hội thoại |
| Đồng bộ | Lưu trạng thái học tập lên D1 |
| Quản trị | Quản lý người dùng, cấu hình AI và dữ liệu |

Tài liệu hiện trạng ghi nhận kho từ vựng ngoại tuyến có 686 mục, 30 điểm ngữ pháp, 19 cặp từ dễ nhầm, 48 câu thi thử, 9 bài đọc mẫu và 8 kịch bản hội thoại. Đây là số liệu được ghi trong tài liệu phân tích, cần đối chiếu lại với dữ liệu thực tế khi bắt đầu triển khai.

## 2.3. Những vấn đề cần giải quyết

### A. Thiếu lộ trình học xuyên suốt

Các công cụ học đã có nhưng người học có thể phải tự quyết định nên học phần nào trước, học bao nhiêu và khi nào chuyển cấp độ.

**Đề xuất:** bổ sung Learning Path và Daily Learning Plan để hệ thống đề xuất nhiệm vụ học tập mỗi ngày.

### B. Chưa đánh giá năng lực đầu vào một cách có hệ thống

Nếu chỉ cho người học chọn cấp HSK thủ công, hệ thống chưa chắc phản ánh đúng năng lực thực tế.

**Đề xuất:** Placement Test đánh giá kiến thức từ vựng, ngữ pháp, đọc và nghe; kết quả dùng để đề xuất cấp độ bắt đầu. Không nên coi một bài kiểm tra ngắn là chứng nhận trình độ chính thức.

### C. SRS cần theo dõi nhiều hơn trạng thái thuộc từ

Việc nhận ra mặt chữ không đồng nghĩa với nghe hiểu hoặc tự sử dụng được từ.

**Đề xuất:** tách các trạng thái ghi nhớ theo khả năng nhận diện, nghe hiểu và chủ động sử dụng; ghi lại lịch sử ôn tập và độ chính xác.

### D. Phân tích lỗi chưa đủ sâu

Sổ lỗi sai là nền tảng tốt, nhưng cần phân loại để biến lỗi thành nội dung ôn tập.

**Đề xuất:** phân loại lỗi theo từ vựng, ngữ pháp, nghe, đọc, viết, trật tự câu và hiểu sai đề; sau đó tự tạo nhiệm vụ ôn lại.

### E. Thiếu bảng điều khiển học tập định hướng hành động

Dashboard không nên chỉ hiển thị số liệu. Nó cần giúp người học biết nên làm gì tiếp theo.

**Đề xuất:** hiển thị nhiệm vụ hôm nay, từ cần ôn, tiến độ mục tiêu, kỹ năng cần cải thiện và đề xuất buổi học tiếp theo.

### F. Chưa có hệ thống đánh giá tiến bộ theo kỹ năng

Điểm thi tổng hợp có thể che khuất việc người học rất tốt ở đọc nhưng yếu ở nghe.

**Đề xuất:** tách chỉ số Nghe, Nói, Đọc, Viết; thể hiện xu hướng theo thời gian và số lần đánh giá.

### G. Nội dung học liệu cần được quản lý và kiểm chứng

AI có thể tạo nội dung sai hoặc không đúng cấp độ.

**Đề xuất:** quản lý phiên bản học liệu, trạng thái nháp/đã duyệt, nguồn tham khảo, người duyệt và ngày cập nhật.

---

# 3. KIẾN TRÚC TRẢI NGHIỆM HỌC TẬP ĐỀ XUẤT

## 3.1. Chu trình học tập chính

```mermaid
flowchart TD
    A["Đăng ký / Đăng nhập"] --> B["Thi đánh giá đầu vào"]
    B --> C["Đề xuất cấp độ và mục tiêu"]
    C --> D["Tạo lộ trình học cá nhân"]
    D --> E["Kế hoạch học hôm nay"]
    E --> F["Học từ vựng và ngữ pháp"]
    F --> G["Luyện nghe, nói, đọc, viết"]
    G --> H["Bài kiểm tra ngắn"]
    H --> I["Phân tích câu sai và điểm yếu"]
    I --> J["Cập nhật lịch ôn SRS"]
    J --> K["Điều chỉnh lộ trình"]
    K --> E
```

## 3.2. Hành trình người dùng

1. Người học tạo tài khoản và chọn mục tiêu.
2. Người học làm bài đánh giá đầu vào hoặc tự chọn cấp độ tạm thời.
3. Hệ thống đề xuất cấp độ và giải thích cơ sở đề xuất.
4. Người học chọn mục tiêu, ví dụ học để giao tiếp hoặc chuẩn bị thi HSK.
5. Hệ thống xây dựng kế hoạch học theo ngày/tuần.
6. Người học hoàn thành bài học và bài luyện tập.
7. Hệ thống lưu kết quả, cập nhật SRS và sổ lỗi sai.
8. Dashboard cập nhật điểm mạnh, điểm cần cải thiện.
9. Hệ thống đề xuất nhiệm vụ tiếp theo.

## 3.3. Các chế độ học

- **Học theo lộ trình:** học tuần tự theo cấp độ và chủ đề.
- **Học theo kỹ năng:** tập trung nghe, nói, đọc hoặc viết.
- **Ôn tập:** xử lý từ và kiến thức đến hạn.
- **Luyện thi:** làm bài theo cấu trúc và thời gian.
- **Học tự do:** tự chọn từ vựng, ngữ pháp hoặc chủ đề.
- **Luyện cùng AI:** hội thoại, giải thích và phản hồi.

---

# 4. DANH MỤC CHỨC NĂNG PHÁT TRIỂN

## 4.1. Dashboard – Trung tâm học tập

**Mục tiêu:** cho người học biết tình hình hiện tại và hành động tiếp theo.

Nội dung đề xuất:
- Lời chào và mục tiêu học tập.
- Nhiệm vụ học hôm nay.
- Thời lượng học trong ngày/tuần.
- Số từ đến hạn ôn.
- Tiến độ lộ trình HSK.
- Điểm kỹ năng Nghe – Nói – Đọc – Viết.
- Chuỗi ngày học.
- Lịch sử hoạt động gần đây.
- Gợi ý bài học tiếp theo.

**Ưu tiên:** Rất cao.

## 4.2. Placement Test – Đánh giá đầu vào

Nội dung:
- Câu hỏi từ vựng.
- Câu hỏi ngữ pháp.
- Đọc hiểu.
- Nghe hiểu nếu thiết bị hỗ trợ phát audio.
- Mức độ câu hỏi tăng dần.
- Lưu lịch sử các lần đánh giá.
- Đề xuất cấp độ và các chủ đề nên ôn.

Yêu cầu:
- Không chỉ dựa vào một điểm tổng.
- Có giải thích vì sao đề xuất cấp độ.
- Cho phép người học tự chọn cấp độ khác.
- Có thể làm lại sau một khoảng thời gian.
- Phân biệt kết quả đánh giá nội bộ với chứng chỉ HSK chính thức.

**Ưu tiên:** Cao.

## 4.3. Learning Path – Lộ trình học cá nhân

Mỗi lộ trình gồm:
- Cấp độ HSK.
- Chủ đề.
- Bài học.
- Mục tiêu kiến thức.
- Điều kiện hoàn thành.
- Bài kiểm tra ngắn.
- Trạng thái: chưa học, đang học, hoàn thành, cần ôn lại.

Ví dụ:

```text
HSK 1
 ├── Chủ đề 1: Chào hỏi
 │    ├── Từ vựng
 │    ├── Ngữ pháp
 │    ├── Nghe hiểu
 │    └── Bài kiểm tra
 ├── Chủ đề 2: Gia đình
 └── Chủ đề 3: Thời gian
```

Hệ thống nên hỗ trợ:
- Lộ trình mặc định theo HSK.
- Lộ trình tùy chỉnh theo mục tiêu.
- Điều chỉnh khi người học thường xuyên sai một chủ đề.
- Không khóa cứng người học; cho phép học lại hoặc bỏ qua có cảnh báo.

**Ưu tiên:** Rất cao.

## 4.4. Vocabulary & SRS – Từ vựng và ôn tập

Giữ flashcard hiện tại và mở rộng:
- Pinyin, thanh điệu, nghĩa tiếng Việt.
- Từ loại, cấp độ, chủ đề.
- Ví dụ và audio.
- Thành phần chữ Hán nếu có dữ liệu đáng tin cậy.
- Từ đồng nghĩa/trái nghĩa hoặc từ liên quan khi phù hợp.
- Trạng thái nhận diện, nghe hiểu và sử dụng.
- Lịch sử trả lời và số lần quên.
- Bộ từ cá nhân.
- Ôn theo chủ đề hoặc lỗi sai.

### Hướng nâng cấp thuật toán

Hiện trạng tài liệu mô tả SRS với ba mức Quên, Mơ hồ, Đã thuộc. Có thể giữ giao diện đơn giản này trong giai đoạn đầu, nhưng nâng cấp logic bên trong.

- Lưu thời điểm ôn gần nhất.
- Lưu khoảng cách ôn hiện tại.
- Lưu số lần quên.
- Lưu lịch ôn tiếp theo.
- Theo dõi độ chính xác theo từng loại bài.
- Nghiên cứu FSRS hoặc cải tiến SM-2 sau khi có dữ liệu sử dụng đủ lớn.

Không nên thay thuật toán ngay nếu chưa có bộ dữ liệu kiểm thử và tiêu chí đánh giá.

**Ưu tiên:** Rất cao.

## 4.5. Grammar – Ngữ pháp

Mỗi điểm ngữ pháp nên có:
- Cấu trúc.
- Ý nghĩa và cách dùng.
- Vị trí trong câu.
- Ví dụ đúng.
- Ví dụ sai thường gặp.
- So sánh với cấu trúc gần nghĩa.
- Bài tập chọn đáp án hoặc sắp xếp câu.
- Trạng thái đã học/chưa nắm.

Có thể thêm sơ đồ cấu trúc câu và bộ lọc theo HSK/chủ đề.

**Ưu tiên:** Cao.

## 4.6. Chinese Characters & Writing – Chữ Hán và luyện viết

Giữ Hanzi Writer và phát triển:
- Thứ tự nét.
- Nhận diện bộ thủ.
- Cấu tạo chữ.
- Luyện nhớ mặt chữ.
- Luyện viết theo trí nhớ.
- Phân biệt chữ gần giống.
- Lưu lịch sử luyện viết.
- Bài tập viết chữ trong từ và câu.

Cần phân biệt rõ mô phỏng thứ tự nét với khả năng nhận diện chữ viết tay thực tế. Không tuyên bố chấm chữ viết tay chính xác nếu chưa có mô hình nhận diện và kiểm thử.

**Ưu tiên:** Trung bình – Cao.

## 4.7. Listening Lab – Phòng luyện nghe

Đây là phân hệ nên bổ sung thành khu vực riêng, không chỉ là nút phát âm từ/câu.

Chức năng:
- Audio theo cấp độ và chủ đề.
- Nghe toàn bài hoặc từng câu.
- Điều chỉnh tốc độ.
- Hiện/ẩn transcript.
- Hiện/ẩn Pinyin và bản dịch.
- Nghe điền từ còn thiếu.
- Chọn đáp án theo nội dung nghe.
- Nghe và sắp xếp câu.
- Lưu câu nghe sai để luyện lại.

Nên xây dựng audio có nguồn, cấp độ, transcript đã kiểm tra và quyền sử dụng rõ ràng.

**Ưu tiên:** Cao.

## 4.8. Speaking & AI Chinese Tutor – Luyện nói

Phát triển từ module Chat AI hiện có:
- Hội thoại theo tình huống.
- Vai trò người học và nhân vật AI.
- Mức độ khó theo HSK.
- Gợi ý câu trả lời.
- Pinyin và nghĩa khi cần.
- Phản hồi ngữ pháp và cách diễn đạt.
- Tóm tắt lỗi sau hội thoại.
- Lưu cụm từ mới vào flashcard.
- Luyện nói tự do theo chủ đề.

Web Speech API có thể không được hỗ trợ đồng nhất trên mọi trình duyệt. Cần có phương án nhập câu trả lời bằng bàn phím khi nhận diện giọng nói không khả dụng.

Không nên chấm điểm phát âm quá chính xác nếu hệ thống chỉ có nhận diện giọng nói thông thường; cần phân biệt nhận diện nội dung với đánh giá thanh điệu/phát âm.

**Ưu tiên:** Cao.

## 4.9. Reading Lab – Luyện đọc

Nâng cấp module đọc hiện có:
- Bài đọc theo HSK và chủ đề.
- Tô sáng từ vựng trọng tâm.
- Tra nghĩa ngay trong bài.
- Nghe từng câu/đoạn.
- Câu hỏi đọc hiểu.
- Câu hỏi suy luận.
- Tóm tắt nội dung.
- Lưu từ mới vào SRS.
- Theo dõi thời gian đọc và độ chính xác.

**Ưu tiên:** Cao.

## 4.10. Writing Lab – Luyện viết câu và đoạn

Ngoài luyện nét chữ, cần có luyện viết ngôn ngữ:
- Sắp xếp từ thành câu.
- Điền từ.
- Viết câu theo mẫu.
- Viết đoạn ngắn theo chủ đề.
- Viết lại câu theo cấu trúc ngữ pháp.
- AI gợi ý lỗi và cách cải thiện.

Phản hồi AI cần tách lỗi chắc chắn (ví dụ sai trật tự từ rõ ràng) với gợi ý phong cách hoặc cách diễn đạt khác.

**Ưu tiên:** Trung bình – Cao.

## 4.11. Mock Test & Assessment – Thi thử và đánh giá

Mở rộng:
- Đề theo cấp độ.
- Đề theo kỹ năng.
- Đề tổng hợp.
- Chế độ luyện tập không giới hạn thời gian.
- Chế độ mô phỏng thời gian.
- Lưu lịch sử đề thi.
- Phân tích từng câu sai.
- So sánh kết quả giữa các lần làm.
- Đề xuất bài học để khắc phục điểm yếu.

Nội dung đề thi phải có nguồn và trạng thái kiểm duyệt; không gắn nhãn “đề chính thức” nếu không phải tài liệu được phép sử dụng.

**Ưu tiên:** Cao.

## 4.12. Learning Analytics – Phân tích tiến độ

Các chỉ số:
- Tổng thời gian học.
- Số ngày học.
- Số từ đã học/đã nhớ.
- Tỷ lệ nhớ lại từ.
- Điểm kiểm tra theo thời gian.
- Tỷ lệ chính xác theo kỹ năng.
- Chủ đề mạnh/yếu.
- Số lỗi lặp lại.
- Tỷ lệ hoàn thành lộ trình.
- Tần suất ôn đúng hạn.

Cần tránh chỉ dùng chuỗi ngày học để đánh giá hiệu quả. Một người học ít ngày nhưng học sâu vẫn có thể tiến bộ tốt.

**Ưu tiên:** Cao.

## 4.13. AI Learning Assistant – Trợ lý học tập

Nên chia AI thành các nhiệm vụ cụ thể:
1. **AI Tutor:** giải thích kiến thức theo trình độ.
2. **Exercise Generator:** tạo bài tập theo mục tiêu.
3. **Conversation Partner:** luyện hội thoại.
4. **Grammar Checker:** phản hồi câu và đoạn viết.
5. **Reading Generator:** tạo bài đọc theo cấp độ.
6. **Mistake Analyzer:** phân tích lỗi sai.
7. **Study Advisor:** gợi ý kế hoạch học.

Nguyên tắc:
- Yêu cầu AI trả dữ liệu theo schema rõ ràng.
- Kiểm tra dữ liệu đầu ra trước khi hiển thị/lưu.
- Giới hạn số lượt và độ dài đầu vào.
- Ghi log mức sử dụng và lỗi.
- Không để AI tự ý ghi đè tiến độ học.
- Nội dung sinh ra cần có bước kiểm tra trước khi đưa vào kho học liệu chính thức.

**Ưu tiên:** Cao, nhưng triển khai sau khi dữ liệu và luồng học cơ bản ổn định.

## 4.14. Các chức năng hỗ trợ

- Thông báo lịch ôn.
- Mục tiêu học theo tuần.
- Đồng bộ đa thiết bị.
- Xuất/nhập dữ liệu cá nhân.
- Quản lý nội dung và phiên bản học liệu.
- Quản trị người dùng.
- Quản trị câu hỏi, bài đọc, audio và dữ liệu từ vựng.
- Nhật ký thao tác quản trị.
- Cài đặt giao diện và quyền riêng tư.

---

# 5. CẤU TRÚC ĐIỀU HƯỚNG VÀ UI/UX

## 5.1. Điều hướng chính đề xuất

Có thể tổ chức thành sáu khu vực:

1. **Tổng quan:** Dashboard, nhiệm vụ hôm nay.
2. **Lộ trình:** cấp độ, chủ đề, bài học.
3. **Học tập:** từ vựng, ngữ pháp, chữ Hán.
4. **Luyện tập:** nghe, nói, đọc, viết.
5. **Kiểm tra:** bài kiểm tra ngắn, thi thử, sổ lỗi.
6. **Thống kê:** tiến độ, kỹ năng, lịch sử.

Các chức năng tài khoản và cài đặt đặt ở khu vực hồ sơ.

## 5.2. Các màn hình cần thiết

| Màn hình | Mục đích |
|---|---|
| Onboarding | Thu thập mục tiêu và thói quen học |
| Placement Test | Đánh giá đầu vào |
| Dashboard | Nhiệm vụ và tiến độ |
| Learning Path | Lộ trình học |
| Daily Lesson | Buổi học hằng ngày |
| Vocabulary | Từ vựng và SRS |
| Grammar | Ngữ pháp |
| Character | Chữ Hán và nét viết |
| Listening | Luyện nghe |
| Speaking | Luyện nói |
| Reading | Luyện đọc |
| Writing | Luyện viết câu/đoạn |
| Mock Test | Thi thử |
| Mistakes | Sổ lỗi sai |
| Analytics | Thống kê |
| Profile | Tài khoản |
| Admin | Quản trị học liệu và người dùng |

## 5.3. Nguyên tắc giao diện

- Giữ Light Academic Theme hiện có nếu người dùng vẫn thấy dễ đọc.
- Ưu tiên phân cấp thông tin rõ ràng.
- Không đặt quá nhiều biểu đồ lên Dashboard.
- Mỗi màn hình nên có một hành động chính.
- Hiển thị trạng thái tải, lỗi, rỗng và hoàn thành.
- Thiết kế mobile-first cho thao tác flashcard và nghe.
- Bảo đảm chữ Hán có font phù hợp và hiển thị đúng.
- Giữ khả năng truy cập bằng bàn phím và độ tương phản.

---

# 6. THIẾT KẾ KIẾN TRÚC KỸ THUẬT

## 6.1. Chiến lược tổng thể

**Khuyến nghị:** giữ HTML/CSS/Vanilla JavaScript, Cloudflare Workers và D1 ở giai đoạn đầu. Không chuyển framework chỉ vì muốn mở rộng tính năng.

Vấn đề cần xử lý trước là chia module, quản lý trạng thái, ranh giới dữ liệu và kiểm thử.

## 6.2. Kiến trúc logic

```mermaid
flowchart TB
    U["Người học / Quản trị viên"]
    FE["Frontend PWA"]
    CORE["Core: Router, State, Auth, UI"]
    MOD["Modules: Learning, SRS, Skills, Tests, Analytics, AI"]
    API["API Client"]
    W["Cloudflare Worker API"]
    AUTH["Auth & Authorization"]
    LEARN["Learning / Content / Assessment"]
    AI["AI Service"]
    SYNC["Sync Service"]
    DB[("Cloudflare D1")]
    ASSET["Static Learning Assets / Audio"]

    U --> FE
    FE --> CORE
    CORE --> MOD
    MOD --> API
    API --> W
    W --> AUTH
    W --> LEARN
    W --> AI
    W --> SYNC
    AUTH --> DB
    LEARN --> DB
    SYNC --> DB
    LEARN --> ASSET
```

## 6.3. Cấu trúc thư mục frontend tham khảo

```text
src/
  core/
    app.js
    router.js
    store.js
    event-bus.js
    auth.js
  components/
    button/
    modal/
    flashcard/
    progress/
    audio-player/
  modules/
    dashboard/
    onboarding/
    placement/
    learning-path/
    vocabulary/
    grammar/
    characters/
    listening/
    speaking/
    reading/
    writing/
    assessment/
    mistakes/
    analytics/
    admin/
  services/
    api-client.js
    auth-service.js
    sync-service.js
    ai-service.js
    audio-service.js
  data/
    hsk/
    exercises/
    grammar/
    reading/
    listening/
  utils/
    validation.js
    date.js
    storage.js
  styles/
    tokens.css
    layout.css
    components.css
    responsive.css
```

Đây là cấu trúc mục tiêu tham khảo. Có thể chuyển dần từng phần từ `app.js` hiện tại sang module riêng; không cần tạo toàn bộ thư mục ngay trong một lần.

## 6.4. Cấu trúc backend tham khảo

```text
worker/
  src/
    index.js
    routes/
      auth.js
      users.js
      learning.js
      content.js
      assessment.js
      analytics.js
      ai.js
      sync.js
    services/
      auth-service.js
      learning-service.js
      srs-service.js
      assessment-service.js
      ai-service.js
      sync-service.js
    repositories/
      user-repository.js
      progress-repository.js
      content-repository.js
    middleware/
      auth-middleware.js
      rate-limit.js
      validation.js
  migrations/
  tests/
```

## 6.5. Nguyên tắc API

- Tách route theo nghiệp vụ.
- Kiểm tra xác thực và phân quyền ở backend.
- Validate dữ liệu đầu vào.
- Chuẩn hóa định dạng lỗi.
- Giới hạn kích thước payload.
- Có phân trang cho danh sách lớn.
- Có version API khi thay đổi cấu trúc.
- Không để frontend quyết định quyền Admin.
- Có rate limit cho AI và các endpoint công khai.

---

# 7. THIẾT KẾ DỮ LIỆU

## 7.1. Hiện trạng

Tài liệu hiện tại mô tả hai bảng D1 chính:
- `users`: tài khoản, username, thông tin xác thực và vai trò.
- `user_progress`: trạng thái học tập dạng `state_json` gắn với tài khoản.

Mô hình JSON hiện tại thuận tiện cho giai đoạn đầu, nhưng khi cần thống kê chi tiết, phân tích lỗi và lộ trình cá nhân, dữ liệu quan trọng nên dần được chuẩn hóa thành các bảng riêng.

## 7.2. Nhóm bảng đề xuất

| Nhóm | Bảng gợi ý | Mục đích |
|---|---|---|
| Tài khoản | `users`, `user_profiles`, `user_preferences` | Người dùng và cài đặt |
| Học liệu | `vocabulary`, `grammar`, `characters`, `reading_items`, `listening_items` | Nội dung học |
| Bài tập | `exercises`, `questions`, `question_options` | Ngân hàng bài tập |
| Lộ trình | `learning_paths`, `learning_units`, `learning_tasks` | Kế hoạch học |
| Tiến độ | `user_lesson_progress`, `study_sessions` | Theo dõi hoạt động |
| SRS | `user_vocabulary`, `srs_reviews` | Trạng thái và lịch ôn |
| Đánh giá | `placement_attempts`, `quiz_attempts`, `quiz_answers` | Kết quả kiểm tra |
| Lỗi sai | `user_mistakes` | Phân loại lỗi |
| Kỹ năng | `skill_assessments` | Kết quả theo kỹ năng |
| AI | `chat_sessions`, `chat_messages`, `ai_usage_logs` | Hội thoại và mức sử dụng |
| Quản trị | `admin_audit_logs`, `content_versions` | Kiểm soát thay đổi |
| Đồng bộ | `sync_metadata` | Theo dõi đồng bộ |

Đây là mô hình đề xuất, không phải khẳng định rằng các bảng này đã tồn tại.

## 7.3. Trường dữ liệu từ vựng tham khảo

```json
{
  "id": "hsk1_nihao",
  "hanzi": "你好",
  "pinyin": "nǐ hǎo",
  "level": 1,
  "partOfSpeech": "phrase",
  "meaningVi": "xin chào",
  "hanViet": null,
  "examples": [],
  "audio": null,
  "topics": ["greeting"],
  "relatedWords": [],
  "contentVersion": 1
}
```

Mỗi mục từ cần có ID ổn định để không mất lịch sử SRS khi nội dung được chỉnh sửa.

## 7.4. Chiến lược chuyển đổi dữ liệu

Không xóa `user_progress.state_json` ngay lập tức.

Thực hiện theo giai đoạn:
1. Xác định dữ liệu nào đang được lưu trong JSON.
2. Thiết kế schema mới cho các dữ liệu cần truy vấn.
3. Viết migration và script chuyển đổi.
4. Đối chiếu số lượng bản ghi trước/sau.
5. Chạy song song đọc dữ liệu cũ và mới trong thời gian thử nghiệm nếu cần.
6. Chỉ ngừng dùng trường cũ khi đã xác nhận dữ liệu mới đầy đủ và có bản sao lưu.

---

# 8. THIẾT KẾ SRS, LEARNING PATH VÀ PHÂN TÍCH HỌC TẬP

## 8.1. Phân loại trạng thái ghi nhớ

Nên phân biệt:
- **Recognition:** nhìn chữ và nhận ra nghĩa.
- **Listening recognition:** nghe âm và nhận ra từ.
- **Production:** tự nhớ và sử dụng từ trong câu.

Một từ có thể được nhận diện tốt nhưng người học vẫn chưa sử dụng được trong hội thoại. Vì vậy, không nên gộp tất cả thành một nhãn “đã thuộc”.

## 8.2. Luồng ôn tập

```mermaid
flowchart TD
    A["Từ đến hạn ôn"] --> B["Chọn dạng luyện: nhìn / nghe / sử dụng"]
    B --> C["Người học trả lời"]
    C --> D["Đánh giá kết quả"]
    D --> E["Cập nhật lịch SRS"]
    E --> F["Lưu lịch sử ôn"]
    F --> G["Cập nhật thống kê"]
```

## 8.3. Learning Path rule-based trước

Không cần dùng AI để quyết định toàn bộ lộ trình ngay từ đầu.

Có thể bắt đầu với quy tắc:
- Chưa hoàn thành kiến thức tiên quyết: đề xuất học lại.
- Từ đến hạn: đưa vào nhiệm vụ ôn.
- Tỷ lệ sai cao ở một chủ đề: tăng bài tập chủ đề đó.
- Kỹ năng thiếu dữ liệu: đề xuất bài đánh giá ngắn.
- Hoàn thành bài học và đạt tiêu chí: mở nhiệm vụ tiếp theo.

Khi đã có dữ liệu sử dụng đủ tốt, mới cân nhắc mô hình cá nhân hóa phức tạp hơn.

## 8.4. Phân loại lỗi sai

Các nhóm lỗi gợi ý:
- Nhầm nghĩa từ.
- Nhầm Pinyin/thanh điệu.
- Nhầm chữ Hán.
- Sai cấu trúc ngữ pháp.
- Sai trật tự từ.
- Nghe nhầm thông tin.
- Hiểu sai nội dung đọc.
- Viết thiếu hoặc dùng sai từ.
- Không hoàn thành câu hỏi trong thời gian.

Mỗi lỗi nên gắn với kiến thức liên quan và nhiệm vụ ôn tập cụ thể.

---

# 9. AI VÀ QUẢN LÝ HỌC LIỆU

## 9.1. Tách nhiệm vụ AI

Không nên xây dựng một prompt lớn xử lý mọi tác vụ. Tách thành các dịch vụ có đầu vào/đầu ra rõ ràng.

| Dịch vụ | Đầu vào | Đầu ra |
|---|---|---|
| AI Tutor | Câu hỏi, trình độ | Giải thích phù hợp cấp độ |
| Exercise Generator | Chủ đề, kỹ năng, độ khó | Bộ câu hỏi theo schema |
| Conversation | Kịch bản, lịch sử hội thoại | Lượt hội thoại tiếp theo |
| Grammar Checker | Câu/đoạn viết | Lỗi và gợi ý sửa |
| Reading Generator | HSK, chủ đề, độ dài | Bài đọc và câu hỏi |
| Mistake Analyzer | Các lỗi đã ghi nhận | Nhóm lỗi và nội dung cần ôn |
| Study Advisor | Mục tiêu, tiến độ | Gợi ý kế hoạch học |

## 9.2. Kiểm soát đầu ra AI

- Dùng JSON schema hoặc cấu trúc dữ liệu xác định.
- Kiểm tra kiểu dữ liệu và trường bắt buộc.
- Kiểm tra cấp độ, độ dài và nội dung không phù hợp.
- Không tự động đưa nội dung AI vào kho chính thức.
- Có trạng thái `draft`, `reviewed`, `published`, `rejected`.
- Ghi nhận model, thời gian, phiên bản prompt và lỗi.
- Giới hạn số lượt gọi và ngân sách sử dụng.

## 9.3. Quy trình duyệt học liệu

```mermaid
flowchart TD
    A["Tạo học liệu thủ công hoặc bằng AI"] --> B["Lưu trạng thái nháp"]
    B --> C["Kiểm tra cấu trúc và dữ liệu"]
    C --> D["Người quản trị / biên tập duyệt"]
    D --> E{"Đạt yêu cầu?"}
    E -->|Có| F["Xuất bản phiên bản"]
    E -->|Không| G["Chỉnh sửa hoặc từ chối"]
    G --> B
```

---

# 10. BẢO MẬT, QUYỀN RIÊNG TƯ VÀ ĐỘ TIN CẬY

## 10.1. Các nguyên tắc bắt buộc

- Secret AI và mật khẩu quản trị chỉ lưu ở môi trường backend.
- Không đưa API key vào JavaScript phía trình duyệt.
- Kiểm tra quyền ở Worker cho mọi thao tác nhạy cảm.
- Không tin cậy role do client gửi lên.
- Giới hạn tốc độ gọi AI.
- Kiểm tra kích thước và định dạng dữ liệu.
- Chống XSS khi hiển thị dữ liệu người dùng hoặc AI.
- Có cơ chế hết hạn và thu hồi phiên đăng nhập.
- Có sao lưu và kiểm tra khả năng khôi phục dữ liệu.
- Hạn chế thu thập dữ liệu cá nhân không cần thiết.

## 10.2. Việc cần kiểm tra trong hệ thống hiện tại

Tài liệu hiện trạng ghi cấu hình `hsk_hub_api_config_v1` trong localStorage có trường `apiKey`, đồng thời mô tả khóa Gemini được bảo vệ ở Worker Secrets. Cần kiểm tra code thực tế để xác định trường `apiKey` này còn được sử dụng hay chỉ là cấu hình cũ. Nếu khóa thật được lưu ở trình duyệt, cần chuyển việc gọi AI qua backend và loại bỏ khóa khỏi client.

Cần kiểm tra thêm:
- Logout có vô hiệu hóa token hay chỉ xóa token ở trình duyệt?
- Token có thể bị dùng lại sau khi đổi mật khẩu không?
- Endpoint Admin có kiểm tra quyền ở backend trên mọi request không?
- Endpoint AI có rate limit và giới hạn chi phí không?
- Dữ liệu xuất JSON có bao gồm thông tin nhạy cảm không?
- Có kiểm tra nguồn gốc và quyền sử dụng audio/học liệu không?

Đây là các hạng mục cần audit, không phải kết luận rằng hệ thống hiện tại chắc chắn có lỗ hổng.

---

# 11. KIỂM THỬ VÀ ĐẢM BẢO CHẤT LƯỢNG

## 11.1. Kiểm thử chức năng

- Đăng ký, đăng nhập, đăng xuất.
- Phân quyền User/Admin.
- Lưu và tải tiến độ.
- SRS và lịch ôn.
- Lộ trình và điều kiện hoàn thành.
- Làm bài, chấm điểm và lưu lỗi.
- Audio và phát âm.
- AI timeout, lỗi quota, dữ liệu sai schema.
- Xuất/nhập dữ liệu.
- Đồng bộ đa thiết bị.

## 11.2. Kiểm thử tương thích

- Desktop Chrome/Edge.
- Android Chrome/PWA.
- iOS Safari/PWA.
- Trình duyệt nhúng nếu vẫn nằm trong phạm vi hỗ trợ.
- Màn hình nhỏ và bàn phím ảo.
- Mất mạng, mạng yếu và khôi phục kết nối.

## 11.3. Kiểm thử dữ liệu

- Không trùng ID học liệu.
- Không mất tiến độ sau khi cập nhật nội dung.
- Không tạo lịch SRS không hợp lệ.
- Kết quả thống kê khớp dữ liệu gốc.
- Migration có thể chạy lặp an toàn hoặc có cơ chế kiểm soát.
- Có thể khôi phục từ bản sao lưu.

## 11.4. Chỉ số đánh giá sản phẩm

| Chỉ số | Ý nghĩa |
|---|---|
| Tỷ lệ hoàn thành nhiệm vụ học | Người học có thực hiện kế hoạch |
| Tỷ lệ quay lại học | Mức độ duy trì |
| Tỷ lệ nhớ lại từ sau ôn | Hiệu quả SRS |
| Điểm theo từng kỹ năng | Tiến bộ nghe/nói/đọc/viết |
| Tỷ lệ lỗi lặp lại | Khả năng khắc phục lỗi |
| Tỷ lệ hoàn thành lộ trình | Tiến độ học tổng thể |
| Tỷ lệ lỗi ứng dụng | Độ ổn định kỹ thuật |
| Chi phí AI trên người dùng hoạt động | Kiểm soát vận hành |

Không nên đặt mục tiêu số liệu tùy ý trước khi có dữ liệu baseline. Hãy đo hiện trạng trước, sau đó mới đặt ngưỡng cải thiện.

---

# 12. LỘ TRÌNH TRIỂN KHAI ĐỀ XUẤT

Lộ trình dưới đây là ước lượng cho một người phát triển chính, cần điều chỉnh theo thời gian thực tế, chất lượng học liệu và độ phức tạp khi tích hợp.

## Giai đoạn 1 – Nền tảng dữ liệu và cấu trúc (Tuần 1–3)

**Mục tiêu:** chuẩn hóa nền tảng trước khi thêm nhiều tính năng.

Công việc:
- Kiểm kê toàn bộ chức năng hiện có.
- Vẽ sơ đồ luồng dữ liệu.
- Xác định cấu trúc state hiện tại.
- Tách các phần dễ độc lập khỏi `app.js`.
- Chuẩn hóa ID học liệu.
- Thiết kế schema cho tiến độ, SRS, bài học và lịch sử.
- Kiểm tra bảo mật API key và phiên đăng nhập.
- Thiết lập kiểm thử cơ bản.

**Kết quả:** cấu trúc rõ ràng, có tài liệu dữ liệu và quy trình phát triển an toàn.

## Giai đoạn 2 – Learning Core (Tuần 4–6)

**Mục tiêu:** biến các công cụ hiện tại thành một luồng học có định hướng.

Công việc:
- Xây dựng Dashboard mới.
- Xây dựng Learning Path bản đầu.
- Tạo nhiệm vụ học hôm nay.
- Nâng cấp lưu tiến độ bài học.
- Tích hợp từ vựng, ngữ pháp và SRS vào bài học.
- Xây dựng Placement Test bản đầu.

**Kết quả:** người học có thể bắt đầu, học theo lộ trình và theo dõi tiến độ.

## Giai đoạn 3 – Phát triển bốn kỹ năng (Tuần 7–10)

**Mục tiêu:** tăng chất lượng luyện tập.

Công việc:
- Xây dựng Listening Lab.
- Nâng cấp Speaking.
- Nâng cấp Reading Lab.
- Xây dựng Writing Lab.
- Liên kết từ mới với SRS.
- Lưu kết quả theo kỹ năng.

**Kết quả:** bốn kỹ năng có khu vực luyện tập và dữ liệu tiến bộ riêng.

## Giai đoạn 4 – Đánh giá và sổ lỗi sai (Tuần 11–12)

**Mục tiêu:** đo lường năng lực và chuyển lỗi thành kế hoạch ôn.

Công việc:
- Chuẩn hóa ngân hàng câu hỏi.
- Nâng cấp Mock Test.
- Phân loại lỗi sai.
- Lưu lịch sử kiểm tra.
- Xây dựng phân tích theo kỹ năng.
- Gợi ý bài học khắc phục.

**Kết quả:** người học biết mình sai ở đâu và cần học lại gì.

## Giai đoạn 5 – AI cá nhân hóa (Tuần 13–15)

**Mục tiêu:** dùng AI để hỗ trợ học tập có kiểm soát.

Công việc:
- Tách AI thành các dịch vụ.
- Chuẩn hóa schema đầu ra.
- Xây dựng AI Tutor.
- Nâng cấp AI Conversation.
- Tạo bài tập theo điểm yếu.
- Thêm kiểm duyệt học liệu AI.
- Theo dõi mức sử dụng và chi phí.

**Kết quả:** AI hỗ trợ đúng nhiệm vụ, không làm rối kiến trúc học tập.

## Giai đoạn 6 – Hoàn thiện và phát hành (Tuần 16–18)

**Mục tiêu:** ổn định và chuẩn bị mở rộng.

Công việc:
- Kiểm thử end-to-end.
- Kiểm thử responsive và PWA.
- Kiểm tra đồng bộ đa thiết bị.
- Audit bảo mật.
- Kiểm tra backup/restore.
- Tối ưu hiệu năng.
- Viết hướng dẫn người dùng và quản trị.
- Triển khai theo từng đợt.

**Kết quả:** phiên bản ổn định, có tài liệu và quy trình vận hành.

---

# 13. THỨ TỰ ƯU TIÊN PHÁT TRIỂN

## 13.1. Nên làm trước

1. Kiểm tra bảo mật và cấu trúc dữ liệu hiện tại.
2. Chuẩn hóa tiến độ học.
3. Dashboard định hướng hành động.
4. Learning Path.
5. Daily Learning Plan.
6. SRS và lịch sử ôn.
7. Placement Test.
8. Phân tích lỗi sai.

Đây là phần lõi giúp ứng dụng có giá trị học tập rõ rệt.

## 13.2. Làm sau khi Learning Core ổn định

1. Listening Lab.
2. Reading Lab nâng cao.
3. Speaking nâng cao.
4. Writing Lab.
5. Analytics theo kỹ năng.
6. Mock Test nâng cao.

## 13.3. Làm ở giai đoạn sau

1. AI cá nhân hóa sâu.
2. Bảng xếp hạng hoặc nhóm học tập.
3. Thông báo nâng cao.
4. Khôi phục mật khẩu qua email/OTP.
5. Đóng gói ứng dụng Android/iOS gốc qua TWA hoặc Capacitor nếu có nhu cầu.

Không nên ưu tiên bảng xếp hạng hoặc hiệu ứng giao diện trước khi luồng học, SRS và dữ liệu tiến độ hoạt động tốt.

---

# 14. RỦI RO VÀ PHƯƠNG ÁN GIẢM THIỂU

| Rủi ro | Ảnh hưởng | Hướng xử lý |
|---|---|---|
| `app.js` quá lớn | Khó bảo trì, dễ lỗi dây chuyền | Tách module từng phần |
| Thay đổi schema gây mất tiến độ | Mất dữ liệu người học | Migration, backup, đối chiếu |
| AI tạo nội dung sai | Ảnh hưởng chất lượng học | Duyệt nội dung, lưu nguồn và phiên bản |
| Chi phí AI tăng | Khó vận hành | Rate limit, quota, cache và theo dõi |
| Audio không tương thích | Gián đoạn luyện nghe | Fallback audio và kiểm thử thiết bị |
| Speech API không hỗ trợ | Không luyện nói được | Cho phép nhập văn bản |
| Đồng bộ ghi đè dữ liệu | Mất tiến độ giữa thiết bị | Version, timestamp và chiến lược merge |
| Học liệu không đồng nhất | Sai cấp độ hoặc lặp nội dung | ID ổn định và quy trình quản lý nội dung |
| Mở rộng quá nhiều tính năng | Dự án kéo dài, khó hoàn thành | Ưu tiên Learning Core |

---

# 15. TÀI LIỆU PHÂN TÍCH CẦN BỔ SUNG

Tài liệu phân tích hiện tại đã có tổng quan, yêu cầu chức năng, kiến trúc, database hiện trạng, API, UI/UX, thuật toán, bảo mật và hướng phát triển. Để đủ cơ sở triển khai phiên bản tiếp theo, nên bổ sung các phần sau vào cùng bộ tài liệu dự án:

1. **Product Requirements:** mục tiêu người dùng, persona, user journey, phạm vi MVP và tiêu chí chấp nhận.
2. **Use Case:** sơ đồ và đặc tả use case cho User/Admin.
3. **ERD chi tiết:** bảng, trường, khóa chính, khóa ngoại, index và quan hệ.
4. **API Specification:** endpoint, request, response, lỗi, quyền và giới hạn.
5. **Learning Content Specification:** chuẩn dữ liệu từ vựng, ngữ pháp, bài nghe, bài đọc và câu hỏi.
6. **SRS Specification:** trạng thái, cách tính lịch ôn, dữ liệu lịch sử và tiêu chí đánh giá.
7. **Learning Path Rules:** quy tắc đề xuất bài học và điều kiện hoàn thành.
8. **AI Specification:** prompt version, JSON schema, validation, quota và kiểm duyệt.
9. **Test Plan:** test case, dữ liệu kiểm thử và tiêu chí pass/fail.
10. **Deployment & Backup:** quy trình deploy, rollback, backup và restore.

---

# 16. KẾT LUẬN VÀ KẾ HOẠCH HÀNH ĐỘNG

HSK Hub đã có nền tảng kỹ thuật và nhiều công cụ học tập quan trọng. Hướng phát triển phù hợp không phải là thêm thật nhiều tính năng độc lập, mà là kết nối các tính năng thành một hành trình học tập có mục tiêu, có đánh giá và có điều chỉnh.

**Trọng tâm của phiên bản tiếp theo nên là:**

- Người học biết bắt đầu từ đâu.
- Mỗi ngày biết cần học gì.
- Kiến thức được ôn đúng thời điểm.
- Bốn kỹ năng được luyện tập và theo dõi riêng.
- Lỗi sai dẫn đến nhiệm vụ ôn tập cụ thể.
- AI hỗ trợ có kiểm soát.
- Dữ liệu học tập được lưu trữ an toàn và không bị mất khi nâng cấp.

## Việc nên bắt đầu ngay

**Bước 1:** kiểm kê code hiện tại và xác nhận những chức năng thực sự đang hoạt động.

**Bước 2:** thiết kế mô hình dữ liệu cho `learning_path`, `learning_tasks`, `user_lesson_progress`, `srs_reviews`, `user_mistakes` và `skill_assessments`.

**Bước 3:** xây dựng Dashboard và Learning Path bản đầu dựa trên dữ liệu thật.

**Bước 4:** kết nối các module từ vựng, ngữ pháp và kiểm tra vào cùng một luồng học.

**Bước 5:** sau khi luồng học ổn định, mới mở rộng bốn kỹ năng và AI cá nhân hóa.

> **Định hướng cuối cùng:** HSK Hub không chỉ là nơi người học tìm thấy công cụ học tiếng Trung, mà là nơi giúp họ biết mình đang ở đâu, cần học gì tiếp theo và có thể nhìn thấy sự tiến bộ của bản thân qua thời gian.


---

# 17. MOTION DESIGN & ANIMATION GUIDELINES

## 17.1. Mục tiêu sử dụng animation

Animation phù hợp với HSK Hub nếu được dùng để làm rõ phản hồi của hệ thống, hướng sự chú ý và giúp người học hiểu trạng thái của hoạt động. Không nên thêm chuyển động chỉ để giao diện trông sinh động.

Các mục tiêu chính:

- **Phản hồi tương tác:** người học nhận biết nút hoặc thành phần đã được thao tác.
- **Thể hiện tiến trình:** giúp người học nhìn thấy tiến độ bài học, mục tiêu và kết quả.
- **Hỗ trợ ghi nhớ:** minh họa quá trình lật flashcard, viết nét chữ Hán hoặc chuyển trạng thái câu hỏi.
- **Tạo sự liền mạch:** giúp chuyển đổi giữa các màn hình và trạng thái tự nhiên hơn.
- **Giảm cảm giác chờ:** dùng loading hoặc skeleton phù hợp khi dữ liệu đang được tải.

Định hướng phong cách đề xuất: **Modern Minimal Motion** – chuyển động ngắn, nhẹ, nhất quán, không gây mất tập trung; phù hợp với Light Academic Theme.

## 17.2. Nguyên tắc thiết kế chuyển động

1. **Purposeful – Có mục đích:** mỗi animation phải truyền tải trạng thái hoặc hỗ trợ thao tác cụ thể.
2. **Subtle – Vừa phải:** ưu tiên chuyển động nhỏ, không phóng đại hoặc rung lắc liên tục.
3. **Consistent – Nhất quán:** cùng một loại thao tác nên dùng cách chuyển động và thời lượng tương tự.
4. **Fast – Nhanh gọn:** không bắt người học chờ animation mới được tiếp tục.
5. **Responsive – Thích ứng:** hoạt động tốt trên Desktop, Tablet và Mobile.
6. **Accessible – Dễ tiếp cận:** hỗ trợ người dùng chọn giảm chuyển động; không dùng animation hoặc màu sắc làm tín hiệu duy nhất.

## 17.3. Danh mục animation theo khu vực

| Khu vực | Animation đề xuất | Mục đích |
|---|---|---|
| Dashboard | Thanh tiến độ tăng nhẹ; số liệu xuất hiện; thẻ nâng nhẹ khi hover | Làm rõ tiến độ và khu vực có thể tương tác |
| Learning Path | Đường tiến trình hoặc trạng thái nhiệm vụ chuyển đổi nhẹ | Giúp người học nhận biết bài đã hoàn thành, đang học và sắp học |
| Flashcard | Lật thẻ; chuyển thẻ bằng fade hoặc slide ngắn | Mô phỏng thao tác ghi nhớ mà không gây rối |
| SRS Review | Phản hồi trực quan khi chọn mức độ nhớ; chuyển sang thẻ tiếp theo | Xác nhận lựa chọn và duy trì nhịp ôn tập |
| Chinese Writing | Nét chữ được mô phỏng theo thứ tự; làm nổi bật nét đang luyện | Hỗ trợ quan sát thứ tự nét |
| Quiz / Mock Test | Đánh dấu đáp án; hiện giải thích; chuyển câu nhẹ | Giúp nhận biết đúng/sai và trạng thái câu hỏi |
| Listening / Speaking | Hiển thị trạng thái đang phát, đang ghi âm hoặc đang xử lý | Làm rõ trạng thái hoạt động của công cụ |
| Navigation | Chuyển trạng thái active; mở/đóng menu nhẹ | Giúp định hướng vị trí hiện tại |
| Modal / Dropdown | Fade kết hợp dịch chuyển khoảng cách ngắn | Làm rõ thành phần vừa xuất hiện |
| Loading | Skeleton hoặc spinner đơn giản | Báo hiệu dữ liệu đang tải |
| Success / Completion | Biểu tượng hoặc thông báo hoàn thành xuất hiện ngắn | Xác nhận kết quả mà không làm gián đoạn |

Không cần triển khai tất cả cùng lúc. Nên bắt đầu với phản hồi nút, Dashboard, Flashcard, Quiz và trạng thái loading; sau đó mới mở rộng sang các module khác.

## 17.4. Thời lượng và chuyển động tham khảo

| Loại tương tác | Thời lượng tham khảo |
|---|---:|
| Hover / Focus / Pressed | 150–200 ms |
| Chuyển trạng thái nhỏ | 150–250 ms |
| Modal / Dropdown | 200–250 ms |
| Chuyển màn hình hoặc nội dung | 200–300 ms |
| Lật Flashcard | 400–500 ms |
| Thanh tiến độ | 500–800 ms |
| Thông báo hoàn thành | 500–700 ms |

Đây là giá trị khởi đầu để thử nghiệm, không phải quy định cứng. Cần kiểm tra cảm giác thực tế trên thiết bị mục tiêu và điều chỉnh nếu chuyển động gây chậm thao tác.

## 17.5. Công nghệ phù hợp với stack hiện tại

Vì frontend hiện tại sử dụng HTML, CSS và JavaScript thuần, có thể triển khai theo từng mức:

- **CSS Transition:** hover, focus, pressed, thay đổi màu, độ mờ và vị trí nhẹ.
- **CSS Keyframes:** loading, hiệu ứng xuất hiện ngắn và các chuyển động lặp đơn giản.
- **Web Animations API:** các animation cần điều khiển bằng JavaScript theo sự kiện hoặc trạng thái học tập.
- **Lottie:** chỉ cân nhắc khi cần minh họa phức tạp; cần kiểm tra kích thước tệp và hiệu năng.

Không cần đưa một thư viện animation lớn vào dự án ngay từ đầu. Nên ưu tiên CSS và API có sẵn của trình duyệt để giữ hệ thống nhẹ, dễ bảo trì.

## 17.6. Design tokens đề xuất

Tập trung thời lượng và easing thành biến dùng chung để giao diện nhất quán. Có thể bắt đầu với các token sau:

```css
:root {
  --motion-fast: 160ms;
  --motion-normal: 240ms;
  --motion-slow: 420ms;

  --motion-ease: cubic-bezier(0.2, 0, 0, 1);
  --motion-ease-out: cubic-bezier(0, 0, 0.2, 1);

  --motion-distance-sm: 4px;
  --motion-distance-md: 8px;
}
```

Ví dụ phản hồi thẻ và nút:

```css
.interactive-card,
.button {
  transition:
    transform var(--motion-fast) var(--motion-ease),
    box-shadow var(--motion-fast) var(--motion-ease),
    background-color var(--motion-fast) var(--motion-ease);
}

.interactive-card:hover {
  transform: translateY(-2px);
}

.button:active {
  transform: scale(0.98);
}
```

Ví dụ hiệu ứng xuất hiện ngắn:

```css
@keyframes fade-up {
  from {
    opacity: 0;
    transform: translateY(var(--motion-distance-sm));
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.fade-up {
  animation: fade-up var(--motion-normal) var(--motion-ease-out) both;
}
```

## 17.7. Hỗ trợ người dùng giảm chuyển động

Cần tôn trọng thiết lập giảm chuyển động của hệ điều hành/trình duyệt. Với người dùng bật `prefers-reduced-motion`, nên tắt hoặc giảm các chuyển động không thiết yếu nhưng vẫn giữ phản hồi trạng thái bằng nội dung, biểu tượng hoặc thay đổi giao diện phù hợp.

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

Cần kiểm tra các thành phần JavaScript animation riêng, vì CSS trên không tự động xử lý mọi animation được khởi chạy bằng JavaScript.

## 17.8. Hiệu năng và các lỗi cần tránh

- Ưu tiên animate `transform` và `opacity` khi phù hợp.
- Hạn chế animation làm thay đổi liên tục kích thước, vị trí bố cục hoặc gây reflow.
- Tránh lạm dụng blur, filter và shadow nặng trên nhiều phần tử cùng lúc.
- Không chạy animation dài hoặc lặp liên tục khi người học đang đọc, nghe hoặc làm bài.
- Không tự động phát âm thanh đi kèm animation.
- Không để animation chặn thao tác tiếp theo hoặc làm mất dữ liệu đang nhập.
- Kiểm tra trên điện thoại cấu hình phổ thông, không chỉ trên máy phát triển.
- Dừng hoặc giảm animation khi thành phần không còn hiển thị nếu việc tiếp tục chạy gây lãng phí tài nguyên.

## 17.9. Tiêu chí nghiệm thu

Một animation được xem là đạt yêu cầu khi:

- Có mục đích rõ ràng và giúp hiểu trạng thái hoặc thao tác.
- Thời lượng ngắn, không làm chậm luồng học.
- Hiển thị ổn định trên Desktop, Tablet và Mobile.
- Không che nội dung, nút bấm hoặc thông tin quan trọng.
- Không gây giật, nhấp nháy hoặc chuyển động quá mức.
- Có phương án tương thích với `prefers-reduced-motion`.
- Trạng thái đúng, sai, đang tải và hoàn thành vẫn nhận biết được khi tắt animation.
- Không làm phát sinh lỗi trong các luồng học: mở bài, ôn SRS, làm quiz, nghe, luyện viết và lưu tiến độ.

## 17.10. Lộ trình triển khai animation

**Giai đoạn 1 – Cơ bản**
- Chuẩn hóa design tokens.
- Thêm hover, focus, pressed cho nút và thẻ.
- Bổ sung hiệu ứng loading/skeleton.
- Hoàn thiện hỗ trợ `prefers-reduced-motion`.

**Giai đoạn 2 – Tương tác học tập**
- Lật Flashcard.
- Phản hồi khi chọn đáp án Quiz.
- Chuyển trạng thái nhiệm vụ Learning Path.
- Hiển thị tiến độ Dashboard.

**Giai đoạn 3 – Minh họa chuyên biệt**
- Tối ưu animation luyện viết chữ Hán.
- Hiển thị trạng thái nghe/nói.
- Bổ sung hiệu ứng hoàn thành bài học ở mức vừa phải.

**Khuyến nghị:** triển khai animation sau khi luồng chức năng chính đã ổn định. Ưu tiên khả năng học tập, độ rõ ràng và hiệu năng hơn hiệu ứng trang trí.
