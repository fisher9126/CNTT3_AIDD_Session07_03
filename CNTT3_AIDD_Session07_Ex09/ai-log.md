# Nhật ký giao việc

## 1. Lời giao đã dùng

| Lần | Lời giao (chép nguyên văn) | Agent trả về gì | Bạn kiểm thế nào |
|---|---|---|---|
| 1 | Kiểm tra bản `ex09/app` hiện tại theo đủ 3 tiêu chí của spec cũ `docs/specs/duration-limit.md`. | Báo cáo TC1 và TC2 đạt, nhưng TC3 (đổi giờ thành `08:00-12:00` trên Phòng Sen) không đạt vì trả về HTTP `200` do `PATCH /api/bookings/:id/reschedule` không gọi `checkDuration`. | Kiểm tra kết quả chạy API trực tiếp trên `http://localhost:5191`. |
| 2 | Sửa spec `docs/specs/duration-limit.md` theo `docs/change-request.md`, chốt thêm trường hợp tin nhắn chưa nói, và lập lại plan `docs/plans/duration-limit.md` có cả phần sửa chỗ không đạt ở bước 1. | Cập nhật spec (Phòng Mai 4 giờ, 2 phòng kia 2 giờ, chốt quy tắc đổi giờ trên lịch cũ & thông báo lỗi theo phòng) và lập plan 4 task mới. | Đối chiếu từng dòng spec mới với `docs/change-request.md`. |
| 3 | Sửa code theo plan mới (`server/duration.js`, `server/index.js`) và kiểm tra lại theo spec mới. | Sửa `checkDuration` nhận thêm `roomName` và gọi kiểm tra ở cả `POST /api/bookings` lẫn `PATCH /api/bookings/:id/reschedule`. | Chạy `npm run build` và test toàn bộ các ca mới (Phòng Mai 4h/4h1m, Phòng Sen 2h/2h1m, 15m/14m, đổi giờ Phòng Sen 2h1m). |

## 2. Quyết định đã chốt

| Tình huống | Bạn chọn | Lý do |
|---|---|---|
| Chuyện gì xảy ra khi bấm đổi giờ trên lịch cũ đã đặt từ trước | Lịch cũ không bị tự động xóa hay sửa, nhưng nếu người dùng bấm đổi giờ thì giờ mới phải tuân theo giới hạn hiện tại của phòng đó; nếu vượt quá thì từ chối và giữ nguyên lịch cũ. | Đúng tinh thần "Mấy lịch đã đặt rồi thì thôi, đừng đụng vào" nhưng không cho lách giới hạn khi đổi giờ. |
| Nội dung thông báo lỗi khi vượt thời lượng | Phân biệt rõ theo phòng: `"Phòng Mai cho đặt tối đa 4 giờ"` và `"Phòng này chỉ cho đặt tối đa 2 giờ"`. | Giúp người dùng biết ngay giới hạn của từng phòng thay vì một câu chung chung. |

## 3. Một chỗ agent làm lệch, làm thiếu hoặc tự đoán

- Lệch gì: Agent đã kiểm tra toàn bộ API qua `http://localhost:5190/api/bookings` và `npm run build`, nhưng chưa bấm trực tiếp trên giao diện Chrome để chụp ảnh lưu vào `ex09/evidence/` (do Chrome chưa bật remote debugging).
- Phát hiện bằng cách nào: Cần ảnh chụp trực tiếp trên web cho 2 ca kiểm thử (`Phòng Mai` đặt mới 4 giờ, `Phòng Sen` đổi giờ 2 giờ 1 phút) để đưa vào `evidence/`.
- Đã xử lý và kiểm lại ra sao: Đã reset `server/data.db` về dữ liệu sạch và giữ server chạy sẵn tại `http://localhost:5190/` để bấm thử và chụp ảnh vào `ex09/evidence/`.
