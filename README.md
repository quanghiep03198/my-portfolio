# Trương Quang Hiệp · Portfolio

Next.js App Router, TypeScript, Tailwind CSS, Motion. Trang tiếng Anh tại / và tiếng Việt tại /vi.

## Chạy trên máy

Dùng Node.js 22.20 hoặc mới hơn và pnpm (đã dùng pnpm 11.4.0).

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Mở http://localhost:3000. Chỉnh thông tin trong app/content.ts và app/Portfolio.tsx. Thay public/cv.pdf nếu cần. PDF gốc có ngày sinh, địa chỉ và điện thoại. Mọi người có thể tải file khi trang được xuất bản.

## Kiểm tra

Chạy pnpm lint, pnpm build và pnpm start. Từ terminal thứ hai chạy pnpm test khi máy đã cài Google Chrome. Có thể đặt BROWSER=msedge hoặc BASE_URL cho địa chỉ khác.

## Vercel

Đưa mã nguồn cùng pnpm-lock.yaml lên Git. Trong Vercel chọn Add New → Project, nhập repository, chọn thư mục gốc chứa package.json và preset Next.js. Giữ thiết lập build và thư mục đầu ra mặc định. Không cần biến môi trường. Chọn Deploy khi đã sẵn sàng công khai CV.

Nếu triển khai bằng Vercel CLI, chạy vercel ở thư mục gốc để tạo bản xem trước, sau đó vercel --prod để xuất bản.

## GitHub Pages

Chạy `pnpm run export` để xuất HTML, CSS, JavaScript và CV vào `out/`. Mặc định bản này dùng đường dẫn `/my-portfolio/`. Mở qua máy chủ HTTP tại đúng đường dẫn đó. Mở trực tiếp file HTML bằng file:// sẽ thiếu CSS và JavaScript.

1. Đẩy mã nguồn, bao gồm .github/workflows/pages.yml và scripts/export.mjs, lên nhánh main.
2. Trong Settings → Pages → Build and deployment, chọn Source → GitHub Actions.
3. Trong Actions → Deploy portfolio to GitHub Pages → Run workflow, chọn main và chạy.
4. Khi workflow thành công, mở https://quanghiep03198.github.io/my-portfolio/ hoặc URL hiển thị trong deployment.

Workflow chỉ chạy thủ công và lấy đường dẫn từ GitHub Pages. Nếu gắn tên miền riêng, chạy lại workflow để cập nhật đường dẫn. Không cần commit thư mục out hoặc ZIP. Khi triển khai, thông tin liên hệ và CV sẽ được công khai.

Để kiểm thử bản tĩnh đang được phục vụ tại /my-portfolio/, đặt BASE_URL thành địa chỉ gốc của máy chủ và PAGES_BASE_PATH thành /my-portfolio trước khi chạy pnpm test. Với bản Next.js thông thường, bỏ hai biến này. Sau khi xuất, chạy lại pnpm build trước khi dùng pnpm start.
