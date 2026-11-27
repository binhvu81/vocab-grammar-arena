/**
 * ============================================================================
 * KHỞI TẠO DỮ LIỆU BÀI HỌC - VOCAB & GRAMMAR ARENA
 * ============================================================================
 * HƯỚNG DẪN DÀNH CHO GIÁO VIÊN:
 * - Dữ liệu 48 Unit của bộ sách Global Success 6–9 được tách gọn thành 4 tệp
 *   theo từng Khối lớp để thầy/cô dễ mở, dễ tìm và chỉnh sửa:
 *     • data-6.js : Khối 6 (12 Units — Global Success 6)
 *     • data-7.js : Khối 7 (12 Units — Global Success 7)
 *     • data-8.js : Khối 8 (12 Units — Global Success 8)
 *     • data-9.js : Khối 9 (12 Units — Global Success 9)
 * - Tệp data.js này chỉ làm nhiệm vụ khởi tạo khung chứa window.APP_DATA.
 * - Khi xuất mã từ "Chế độ Giáo viên", thầy/cô chỉ cần dán đè vào đúng tệp
 *   data-6.js / data-7.js / data-8.js / data-9.js tương ứng.
 * ============================================================================
 */

window.APP_DATA = window.APP_DATA || { grades: {} };
