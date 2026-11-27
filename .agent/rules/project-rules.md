# QUY TẮC DỰ ÁN: VOCAB & GRAMMAR ARENA
- **Tech Stack:** HTML5, Tailwind CSS (CDN), Vanilla JavaScript (ES6+), Lucide Icons. Không dùng framework phức tạp (React/Vue) để đảm bảo chạy siêu nhẹ, không cần cài đặt môi trường phức tạp.
- **Thiết kế (UI/UX):** Phong cách Gamification (trò chơi giáo dục), tươi sáng, nút bấm lớn, tương thích hoàn hảo trên cả máy chiếu lớp học (16:9) và điện thoại học sinh (Mobile-first).
- **Âm thanh & Giọng nói:** Sử dụng Web Audio API (tạo tiếng ting/tút không cần file mp3 ngoài) và Web Speech API (`window.speechSynthesis` giọng `en-US` hoặc `en-GB`) để đọc từ vựng mẫu.
- **Dữ liệu:** Lưu trữ cấu trúc bài học trong file `data.js` tách biệt hoàn toàn với logic xử lý (`app.js`) để giáo viên dễ dàng thêm/sửa từ vựng. Lưu bảng xếp hạng vào `localStorage`.
