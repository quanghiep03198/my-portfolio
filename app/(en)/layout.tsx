import "@fontsource-variable/manrope";
import "../globals.css";

export const metadata = {
  title: "Truong Quang Hiep | Software Engineer",
  description:
    "Full-stack engineering for warehouses and factories in Hai Phong, Vietnam. Explore RFID, inventory and manufacturing projects.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
