# Website thiệp cưới Nhàn & Vy

Website tĩnh HTML/CSS/JavaScript, phù hợp đăng miễn phí bằng GitHub Pages.

## Thông tin hiện tại
- Chú rể: Nhàn
- Cô dâu: Vy
- Ngày cưới: 03/01/2027
- Địa điểm: Tiền Giang

## Xem thử trên máy
Mở `index.html` bằng trình duyệt. Có thể dùng VS Code và tiện ích Live Server để xem.

## Đưa website lên GitHub Pages
1. Đăng nhập GitHub.
2. Tạo repository tên `wedding-invitation`, chọn **Public**.
3. Upload toàn bộ file và thư mục trong gói này lên repository (đảm bảo `index.html` nằm ở thư mục gốc).
4. Mở **Settings → Pages**.
5. Trong **Build and deployment**, chọn **Deploy from a branch**.
6. Chọn branch `main`, folder `/ (root)`, bấm **Save**.
7. Chờ GitHub triển khai, địa chỉ thường có dạng:
   `https://TEN-GITHUB.github.io/wedding-invitation/`

## Cá nhân hóa trước khi công khai
- Trong `index.html`, thay phần khung “Ảnh của Nhàn & Vy” bằng ảnh cưới. Ví dụ:
  `<img class="couple-photo" src="assets/anh-cuoi.jpg" alt="Nhàn và Vy">`
- Đưa ảnh vào thư mục `assets/`. Nếu dùng ảnh như ví dụ trên, thêm CSS:
  `.couple-photo { width:100%; height:100%; object-fit:cover; }`
- Cập nhật địa chỉ cụ thể, giờ đón khách và giờ làm lễ trong `index.html`.
- Trong `script.js`, thay `YOUR-EMAIL@example.com` bằng email nhận phản hồi RSVP.
- Để bật nhạc: chép file nhạc bạn có quyền sử dụng vào `assets/music.mp3`, sau đó bỏ comment dòng `<source>` trong `index.html`.

## Lưu ý
- Website hiện là trang tĩnh; biểu mẫu RSVP mở ứng dụng email của khách, chưa lưu phản hồi vào cơ sở dữ liệu.
- Đường dẫn Google Maps hiện tìm khu vực Tiền Giang; hãy thay bằng địa chỉ tổ chức chính xác khi có.
- Google Fonts và ảnh nền mẫu cần kết nối Internet. Có thể thay ảnh nền bằng ảnh cưới riêng.
