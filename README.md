# Kho Kiến Thức & Bách Khoa Toàn Thư Tarot (78 Lá — Chuẩn Rider-Waite-Smith)

Kho lưu trữ toàn diện kiến thức Tarot bằng **tiếng Việt** (kèm tên gốc tiếng Anh), bao gồm hệ thống tài liệu Markdown chuyên sâu, dữ liệu cấu trúc JSON đầy đủ 78 lá bài và ứng dụng web tra cứu – thực hành trải bài tương tác.

## Nội dung kho tài liệu (`docs/`)

1. [01. Tổng Quan, Lịch Sử & So Sánh 3 Trường Phái (RWS, Thoth, Marseille)](docs/01-tong-quan-va-lich-su.md)
2. [02. Bộ Ẩn Chính (Major Arcana — 22 Lá) & Hành Trình Của The Fool](docs/02-hanh-trinh-the-fool.md)
3. [03. Bốn Nguyên Tố, Số Học (Ace–10) & Hệ Thống Hoàng Gia (Court Cards)](docs/03-bon-nguyen-to-va-so-hoc.md)
4. [04. Bộ Gậy — Suit of Wands (14 Lá)](docs/04-bo-wands-gay.md)
5. [05. Bộ Cốc — Suit of Cups (14 Lá)](docs/05-bo-cups-coc.md)
6. [06. Bộ Kiếm — Suit of Swords (14 Lá)](docs/06-bo-swords-kiem.md)
7. [07. Bộ Tiền / Xu — Suit of Pentacles (14 Lá)](docs/07-bo-pentacles-xu.md)
8. [08. Hướng Dẫn Đặt Câu Hỏi, Đọc Bài Ngược, Các Trải Bài & Đạo Đức Xem Bài](docs/08-huong-dan-trai-bai-va-doc-bai.md)

## Dữ liệu cấu trúc (`data/`)

- `data/tarot-cards.json`: Tập dữ liệu JSON chuẩn hóa của toàn bộ **78 lá bài** (tên Việt/Anh, nguyên tố, chiêm tinh, nguyên mẫu, biểu tượng RWS, từ khóa và luận giải xuôi/ngược cho Tổng quan, Tình yêu, Công việc & Lời khuyên).
- `data/tarot-data.js`: Dữ liệu JS phục vụ ứng dụng web tĩnh không cần backend.

## Ứng dụng Web Bách Khoa & Trải Bài Tương Tác (`index.html`)

Ứng dụng web tĩnh (thuần HTML/CSS/JS, tương thích GitHub Pages) gồm 3 phân khu:
- **Bách Khoa 78 Lá:** Tìm kiếm tức thì, lọc theo bộ/nhóm, xem chi tiết hai chiều Xuôi (Upright) & Ngược (Reversed), biểu tượng RWS và chiêm tinh.
- **Nguyên Lý & Học Thuật:** Hành trình 3 tầng của The Fool, công cụ kiểm tra Tương tác Nguyên tố (*Elemental Dignities*), ma trận Số học & Hoàng gia.
- **Phòng Thực Hành Trải Bài:** Hỗ trợ 5 trải bài kinh điển (1 lá, 3 lá Thời gian, 3 lá Hành động, 5 lá Lựa chọn, 10 lá Celtic Cross) kèm phân tích tự động cân bằng Nguyên tố và tỷ lệ Ẩn Chính/Ẩn Phụ.
- **Bốc Bài Theo Nhu Cầu (`modules.html`):** Chia thành 8 module thực tế (Định hướng trong ngày, Tình yêu & Kết nối, Công việc & Sự nghiệp, Tài chính & Đầu tư, Ngã rẽ quyết định, Gỡ rối & Chữa lành, Học tập & Phát triển, Tổng quan 90 ngày) kèm bản **Phán Tổng Hợp 5 Bước**.
