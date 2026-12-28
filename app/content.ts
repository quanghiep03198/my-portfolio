export type Lang = "en" | "vi";
export const labels = {
  en: ["Work", "Experience", "Skills", "Contact"],
  vi: ["Dự án", "Kinh nghiệm", "Kỹ năng", "Liên hệ"],
};
export const sections = ["work", "experience", "skills", "contact"];
export const projects = [
  {
    name: "I-WMS",
    date: "07.2024 — 12.2026",
    role: "Full-stack Software Engineer",
    team: 3,
    stack: ["React", "TypeScript", "NestJS", "Redis", "MQTT", "Socket.IO"],
    en: [
      "Real-time warehouse management",
      "I built inventory tracking across warehouse locations. RFID scans flow through MQTT and a Redis-backed queue to update the React dashboard via Socket.IO. I also built a shared component library and set up monitoring with Grafana.",
    ],
    vi: [
      "Quản lý kho theo thời gian thực",
      "Tôi xây dựng chức năng theo dõi tồn kho tại nhiều vị trí. Dữ liệu quét RFID đi qua MQTT và hàng đợi Redis để cập nhật giao diện React qua Socket.IO. Tôi cũng phát triển thư viện giao diện dùng chung và thiết lập giám sát bằng Grafana.",
    ],
  },
  {
    name: "RFID Agent",
    date: "07.2025 — 08.2025",
    role: "Python Developer",
    team: 1,
    stack: ["Python", "MQTT", "PyTest", "Inno Setup"],
    en: [
      "RFID reader integration",
      "I built a Python bridge that streams UHF tag reads to a web app and lets operators control readers remotely. I tested device workflows with PyTest and automated installer builds with GitHub Actions.",
    ],
    vi: [
      "Kết nối đầu đọc RFID",
      "Tôi viết ứng dụng Python chuyển dữ liệu thẻ UHF lên web và cho phép điều khiển đầu đọc từ xa. Tôi kiểm thử bằng PyTest và tự động hóa việc đóng gói bộ cài bằng GitHub Actions.",
    ],
  },
  {
    name: "I-MES",
    date: "03.2024 — 12.2026",
    role: "PHP Developer",
    team: 8,
    stack: ["Laravel", "Alpine.js", "SQL Server", "Docker"],
    en: [
      "Manufacturing execution system",
      "I developed APIs for footwear factories to track output by line and shift. I built reports with filters, charts and data exports for production staff and managers.",
    ],
    vi: [
      "Quản lý sản xuất tại nhà máy",
      "Tôi phát triển API theo dõi sản lượng theo chuyền và ca tại nhà máy giày dép. Tôi xây dựng báo cáo có bộ lọc, biểu đồ và chức năng xuất dữ liệu cho nhân viên và quản lý.",
    ],
  },
  {
    name: "EPC Combiner",
    date: "08.2024 — 12.2024",
    role: "Python Developer",
    team: 1,
    stack: ["Python", "PyQt6", "SQL Server", "GitHub Actions"],
    en: [
      "Desktop tool for product tracking",
      "I built a desktop app to capture and combine electronic product codes from RFID tags. I trained factory operators on site and used their feedback to refine the data entry workflow.",
    ],
    vi: [
      "Ứng dụng theo dõi mã sản phẩm",
      "Tôi phát triển phần mềm máy tính để đọc và kết hợp mã sản phẩm điện tử từ thẻ RFID. Tôi hướng dẫn công nhân tại nhà máy và cải tiến quy trình nhập liệu theo phản hồi của họ.",
    ],
  },
  {
    name: "Yanmar ERP",
    date: "07.2023 — 10.2023",
    role: "Software Engineer",
    stack: ["Java Core", "JSP", "SQL Server", "jQuery", "DevExtreme"],
    en: [
      "Spare parts lookup and inventory management",
      "Yanmar manufactures agricultural machinery, construction equipment and energy systems. I developed ERP features that let staff look up part numbers and manage spare parts inventory.",
    ],
    vi: [
      "Tra cứu mã phụ tùng và quản lý kho",
      "Yanmar là tập đoàn sản xuất máy nông nghiệp, thiết bị xây dựng và hệ thống năng lượng. Tôi phát triển các chức năng tra cứu mã phụ tùng và quản lý kho phụ tùng trên hệ thống ERP của Yanmar.",
    ],
  },
];
