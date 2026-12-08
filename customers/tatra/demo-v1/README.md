# TATRA — Demo V1

Website demo tĩnh được thiết kế để trình bày khách hàng, dựa trên dữ liệu TATRA trong repository nguồn tại commit `a2fdbd67544bbb6cb1e3ca3bb415af69512d1794`.

## Giao diện

- Giao diện responsive desktop, tablet, mobile; HTML/CSS/JavaScript thuần, không dùng framework.
- Bố cục tham khảo ảnh mẫu: header trắng gọn, nhóm danh mục, sản phẩm nổi bật dạng thẻ có thể cuộn, phần giới thiệu, 4 số liệu, tin tức và footer 5 cột.
- Slider giữ nguyên 3 banner TATRA từ snapshot nguồn, hiển thị đầy đủ không phủ mờ và không chỉnh sửa nội dung bên trong ảnh. Tự chuyển, vuốt ngang, điều hướng bằng phím và nút chấm.
- Phần giới thiệu sử dụng hình ghép sản phẩm TATRA gốc, thay cho ảnh tòa nhà minh họa không có trong dữ liệu nguồn.
- Font Roboto và Yeseva One lấy từ nguồn, đã sao chép 4 tệp WOFF2 vào local.
- 34 ảnh WebP nhị phân được lưu trong `assets/images/`, bao gồm 33 ảnh ban đầu và `tatra-brand-products.webp`; không hotlink ảnh.
- Danh sách 22 sản phẩm trong 5 nhóm, xem nhanh sản phẩm, tìm kiếm sản phẩm nội bộ, 5 bài viết lưu trữ, 6 chính sách và form liên hệ mailto.

## Chạy thử cục bộ

Trong `customers/tatra/demo-v1/`:

```sh
python3 -m http.server 8000
```

Mở `http://localhost:8000/`. Có thể mở trực tiếp với hosting tĩnh hoặc GitHub Pages.

## Nguồn và phạm vi an toàn

- Đã đối chiếu Git blob SHA của `tatra-brand-products.webp` với file gốc từ repository nguồn.
- Thay đổi giao diện thuộc `customers/tatra/demo-v1/`; workflow riêng `.github/workflows/deploy-tatra-demo.yml` chỉ kiểm tra và xuất bản thư mục này.
- Không sửa `kieukhanhi/Website-UI-Cloner` hoặc dữ liệu khách hàng khác.
- Giao diện nhằm **tiệm cận 80–85% bố cục/phong cách của ảnh mẫu**, không phải cam kết tương đồng pixel 1:1: banner và nội dung gốc TATRA phải được ưu tiên hơn các hình ảnh/khẳng định minh họa.
- Bản demo không có backend thanh toán, đặt hàng, đăng nhập hay xử lý gửi form. Liên hệ mở ứng dụng email.
- Các bài viết, chính sách và thông tin liên hệ phản ánh snapshot nguồn. Cần xác minh tính hiệu lực khi công bố chính thức.
- Ảnh và font gốc được sao chép cho bản demo; quyền sử dụng và thương hiệu vẫn thuộc chủ thể sở hữu.
- Thống kê kiểm thử ở các commit trước không được xem là kết quả kiểm thử cho commit hiện tại. Kiểm tra thực tế dựa trên kết quả workflow và các bước QA được báo riêng khi triển khai.

## Cấu trúc chính

- `index.html` — header, tìm kiếm, điều hướng, footer, chính sách CSP
- `app.js` — slider, sản phẩm, tin tức, chính sách, nội dung các trang và tương tác
- `styles.css` — thiết kế responsive, font, thành phần
- `source-content.js` — văn bản chính sách nguồn
- `assets/images/`, `assets/fonts/` — tài nguyên địa phương

Đây là bản demo trình bày, không phải website thương mại chính thức của TATRA.
