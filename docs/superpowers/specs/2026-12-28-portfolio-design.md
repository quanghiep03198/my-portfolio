# Trương Quang Hiệp · Portfolio

## Mục tiêu

Nhà tuyển dụng có thể nhận ra ngay chuyên môn của Hiệp, xem một dự án tiêu biểu và liên hệ hoặc tải CV ngay trên điện thoại. Dùng nội dung từ CV tiếng Anh do Hiệp cung cấp tại D:/OneDrive/Desktop/CV/TRUONG_QUANG_HIEP_-_SOFTWARE_ENGINEER.pdf. Không suy đoán số liệu hiệu quả, tình trạng tìm việc hay tài khoản mạng xã hội.

## Các hướng đã cân nhắc

Hiệp chọn B, Premium Minimalist. Nền sáng và bố cục thoáng giúp đọc nhanh các dự án nhiều chi tiết kỹ thuật. Hướng A dùng nền tối và đồ họa 3D tạo ấn tượng mạnh nhưng dễ lấn át phần kinh nghiệm. Hướng C dùng lưới Bento giúp quét nhiều mục cùng lúc nhưng chia nhỏ câu chuyện từng dự án.

## Thiết kế đề xuất

Nền trắng ấm, chữ than, xanh cobalt cho liên kết và chi tiết minh họa. Dùng chữ sans serif lớn cho tên và chữ đơn cách nhỏ cho mốc thời gian. Giới hạn chiều rộng nội dung khoảng 1160 px. Đường kẻ mảnh phân cách các phần.

    QH.             Work    Experience    Skills    Contact    EN / VI

    Truong Quang Hiep                 Minh họa nét mảnh
    Software Engineer                 kho hàng, đầu đọc RFID
    Giới thiệu ngắn                   và luồng dữ liệu
    [Download CV]   Contact me ↗

    Selected work
    01   I-WMS                       Full-stack Software Engineer   +

Phần giới thiệu nêu kinh nghiệm từ năm 2022, thế mạnh xây dựng ứng dụng web, kết nối thiết bị RFID và xử lý dữ liệu thời gian thực tại nhà máy. Dùng minh họa SVG tự tạo. Trên di động, đặt các nút trước hình, thu gọn điều hướng.

1. Ưu tiên I-WMS, tiếp theo là RFID Agent, I-MES và EPC Combiner. Mỗi hàng ghi nhiệm vụ chính, vai trò và thời gian. Bấm để mở chi tiết về bài toán, đóng góp cá nhân, quy mô nhóm và công nghệ. Cho phép mở nhiều hàng và dùng bàn phím.
2. Timeline gồm Greenland International và giai đoạn làm theo hợp đồng với đối tác NTT Data Vietnam, Hanbisoft. Giữ đúng mốc tháng và năm trong CV.
3. Nhóm kỹ năng theo frontend, backend, dữ liệu, desktop và vận hành. Dùng logo kèm tên cho công nghệ chính. Ghi hai trường, GPA và TOEIC 650.
4. Đặt email có liên kết mailto ở cuối trang. Nút Contact me dẫn tới mục này. Nút tải CV trỏ tới bản PDF gốc, đồng nghĩa số điện thoại, ngày sinh và địa chỉ trong PDF sẽ công khai khi triển khai. Không hiển thị riêng các thông tin này trên trang hoặc đưa liên kết Drive vào trang.

## Triển khai và kiểm tra

Next.js App Router, TypeScript, Tailwind CSS và Motion cho hiệu ứng nhẹ, tôn trọng tùy chọn giảm chuyển động. Tạo trang tĩnh tiếng Anh tại / và tiếng Việt tại /vi, dùng chung dữ liệu có cấu trúc. Chuyển ngôn ngữ giữ mục đang xem. Tạo tiêu đề, mô tả và thuộc tính ngôn ngữ tương ứng. Không cần cơ sở dữ liệu, CMS hay dịch vụ gửi thư.

Kiểm tra lint, build production, liên kết nội bộ, chuyển ngôn ngữ, tải đúng PDF, mở chi tiết bằng bàn phím và bố cục ở 375 px và 1440 px. Cấu hình dự án theo preset Next.js của Vercel, có lockfile và README hướng dẫn chạy và deploy. Phạm vi dừng ở cấu hình, chưa xuất bản lên tài khoản Vercel.

Người triển khai quyết định font, thư viện biểu tượng, chi tiết SVG, khoảng cách và tổ chức component.
