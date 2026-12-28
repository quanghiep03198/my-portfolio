import "@fontsource-variable/manrope";
import "../globals.css";

export const metadata = {
  title: "Truong Quang Hiep | Kỹ sư phần mềm",
  description:
    "Dự án phần mềm quản lý kho, kết nối RFID và quản lý sản xuất của Trương Quang Hiệp tại Hải Phòng.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
