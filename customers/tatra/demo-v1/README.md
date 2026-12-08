# TATRA — Demo V1

Bản giới thiệu giao diện responsive, HTML/CSS/JavaScript thuần, dành cho trình bày khách hàng.

## Dữ liệu và phạm vi
- Đọc từ repository `kieukhanhi/Website-UI-Cloner`, commit `a2fdbd67544bbb6cb1e3ca3bb415af69512d1794`, thư mục `customers/tatra/`.
- Không chỉnh sửa repository nguồn.
- Thư mục đích duy nhất: `customers/tatra/demo-v1/`.
- 33 ảnh WebP **nhị phân gốc** trong `assets/images/`, Git blob SHA trùng tệp nguồn.
- Trang chủ, giới thiệu, danh mục 22 sản phẩm thuộc 5 nhóm, bài viết, 6 chính sách, liên hệ.
- Không tải thư viện JavaScript bên ngoài, không hotlink ảnh. Dữ liệu chính sách trong `source-content.js`.

## Xem demo
Chạy web server tĩnh trong thư mục `demo-v1`; ví dụ:
```sh
python3 -m http.server 8000
```
Sau đó mở `http://localhost:8000`. Có thể triển khai trên GitHub Pages hoặc hosting tĩnh, giữ nguyên cấu trúc thư mục.

## Kiểm thử
1. **Quyền ghi:** quyền `push` của repo đích được xác nhận trước khi tạo bản demo; repo đích ban đầu trống, không có bản demo cần bảo toàn.
2. **Kiểm tra tệp thực tế trên GitHub:** 37 tệp (4 mã/nội dung + 33 ảnh); không có file ngoài `customers/tatra/demo-v1/`; không có tài nguyên HTML/JS nào bị thiếu theo đường dẫn; tất cả 33 ảnh có cùng SHA blob với nguồn.
3. **Trình duyệt Chromium (QA cục bộ):** đã chạy 24 lượt kiểm tra (8 route × 3 viewport: 1440×900, 820×1180, 390×844). Không phát hiện tràn ngang, JavaScript exception hoặc ảnh lỗi sau khi chờ image decode. Kiểm tra thao tác chuyển slide, mở/đóng modal sản phẩm, mở tìm kiếm và menu mobile/tablet đều đạt.
4. **Giới hạn của QA trình duyệt:** môi trường không cho Chromium truy cập localhost/file URL. Các bài kiểm tra thực hiện bằng `page.set_content` và **ảnh placeholder nội bộ chỉ phục vụ QA**, không phải bằng file ảnh gốc được triển khai. Không được tuyên bố đã kiểm thử trực quan bản triển khai trên hosting thật.

## Các giới hạn cần lưu ý
- Đây là **demo giao diện tĩnh**: không có backend đặt hàng, thanh toán, người dùng, tìm kiếm server hoặc API gửi liên hệ.
- Biểu mẫu liên hệ chỉ soạn email bằng `mailto:` và cần phần mềm email của người xem.
- Sản phẩm có các thẻ và xem nhanh; chưa tái tạo đầy đủ mô tả chi tiết và thông số cho từng sản phẩm của website nguồn. Danh mục thực phẩm BVSK không có sản phẩm trong bản nguồn đã lưu.
- Chỉ đưa các bài viết tiêu biểu, không tái tạo tất cả nội dung bài viết lịch sử. Sáu trang chính sách được trích văn bản từ bản lưu, cần xác nhận lại trước khi dùng trong giao dịch thật.
- Thông tin y tế và liên hệ phản ánh dữ liệu tại snapshot nguồn, không phải xác nhận hiện hành.
- Mọi hình ảnh thương hiệu đều sao chép từ bản lưu TATRA; quyền sở hữu vẫn thuộc các chủ thể liên quan. Cần xác nhận quyền sử dụng khi xuất bản công khai.

## Cấu trúc
- `index.html` — giao diện HTML và điều hướng.
- `styles.css` — hệ thiết kế responsive.
- `app.js` — dữ liệu sản phẩm/bài viết, lọc, tìm kiếm, slider, modal, menu.
- `source-content.js` — nội dung các chính sách đã lưu.
- `assets/images/*.webp` — ảnh được sao chép nhị phân, dùng đường dẫn tương đối.

Đây là bản demo trình bày, không phải website chính thức của TATRA.
