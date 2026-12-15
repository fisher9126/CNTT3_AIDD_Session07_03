# Spec: Giới hạn thời lượng một lịch

## Vấn đề
Có người giữ phòng cả ngày rồi chỉ dùng một tiếng, trong khi Phòng Mai hay dùng cho đào tạo cần thời lượng dài hơn.

## Phạm vi
- Làm: mỗi lịch dài tối thiểu 15 phút; **Phòng Mai** tối đa **4 giờ** (240 phút), các phòng còn lại (**Phòng Sen**, **Phòng Trúc**) tối đa **2 giờ** (120 phút), áp dụng khi **đặt mới** và khi **đổi giờ**.
- Không làm: hạn mức theo người; xóa hay sửa các lịch đã đặt trước khi đổi quy tắc.

## Quy ước chốt thêm (các trường hợp tin nhắn chưa nói)
1. **Đổi giờ trên lịch cũ**: Mọi lịch đã có từ trước không bị tự động đụng vào, nhưng nếu người dùng bấm **đổi giờ** thì giờ mới vẫn phải tuân theo giới hạn của phòng đó; nếu vượt quá thì từ chối và giữ nguyên lịch cũ.
2. **Thông báo lỗi theo phòng**: Khi quá giới hạn, lời báo lỗi nêu rõ giới hạn của phòng đang chọn (2 giờ với Phòng Sen / Phòng Trúc, 4 giờ với Phòng Mai).

## Hành vi
Lịch quá ngắn (`< 15 phút`) hoặc quá dài (`> 4 giờ` với Phòng Mai, `> 2 giờ` với hai phòng còn lại) khi đặt mới hoặc đổi giờ thì không lưu, giữ nguyên dữ liệu cũ và hiện lời báo nói rõ giới hạn.

## Tiêu chí nghiệm thu
1. Đặt mới `Phòng Mai` `08:00–12:00` (4 giờ) thì thành công; đặt `08:00–12:01` (4 giờ 1 phút) thì bị từ chối.
2. Đặt mới `Phòng Sen` `09:00–11:00` (2 giờ) thì thành công; đặt `09:00–11:01` (2 giờ 1 phút) thì bị từ chối.
3. Đặt mới `Phòng Sen` `09:00–09:15` (15 phút) thì thành công; đặt `09:00–09:14` (14 phút) thì bị từ chối.
4. Đổi giờ lịch ở `Phòng Sen` thành `09:00–11:01` (2 giờ 1 phút) thì bị từ chối, lịch cũ giữ nguyên.
5. Đổi giờ lịch ở `Phòng Mai` thành `13:00–17:00` (4 giờ) thì thành công; đổi thành `13:00–17:01` (4 giờ 1 phút) thì bị từ chối, lịch cũ giữ nguyên.
6. Các lịch đã đặt trước đó không bị xóa hay sửa khi áp dụng quy tắc mới.
