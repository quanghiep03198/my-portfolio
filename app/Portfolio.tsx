import Navigation from "./Navigation";
import Illustration from "./Illustration";
import {
  ArrowUpRight,
  Download,
  MapPin,
  Plus,
  Warehouse,
  Radio,
  Factory,
  Tags,
  Cog,
  Mail,
  Phone,
  ArrowUp,
} from "lucide-react";
import {
  SiReact,
  SiGithub,
  SiNodedotjs,
  SiPython,
  SiDocker,
  SiMongodb,
} from "react-icons/si";
import { labels, projects, type Lang } from "./content";

const icons = [Warehouse, Radio, Factory, Tags, Cog];
const skills = [
  [
    SiReact,
    "Frontend",
    "React, TypeScript, Next.js, TanStack, Tailwind CSS, Storybook",
  ],
  [
    SiNodedotjs,
    "Backend",
    "Node.js, NestJS, Fastify, Laravel, FastAPI, MQTT, Socket.IO",
  ],
  [SiMongodb, "Databases", "SQL Server, MySQL, MongoDB, Redis"],
  [SiPython, "Desktop", "Python, PyQt6, Inno Setup"],
  [
    SiDocker,
    "DevOps",
    "Docker, GitHub Actions, Prometheus, Grafana, Loki, Sentry",
  ],
] as const;
export default function Portfolio({ lang }: { lang: Lang }) {
  const vi = lang === "vi";
  const [, experience, skillsLabel, contact] = labels[lang];
  return (
    <main id="top">
      <Navigation lang={lang} />
      <div className="hero">
        <div className="intro">
          <div className="location">
            <MapPin size={16} />
            {vi ? "Hải Phòng, Việt Nam" : "Hai Phong, Vietnam"}
          </div>
          <h1>{vi ? "Trương Quang Hiệp" : "Truong Quang Hiep"}</h1>
          <p className="role">{vi ? "Kỹ sư phần mềm" : "Software Engineer"}</p>
          <p className="bio">
            {vi
              ? "Tôi phát triển ứng dụng web từ năm 2022. Hiện tôi kết nối đầu đọc RFID với phần mềm quản lý kho và nhà máy để theo dõi tồn kho và sản xuất theo thời gian thực."
              : "I’ve built web applications since 2022. Today I connect RFID readers to warehouse and factory software so teams can track inventory and production in real time."}
          </p>
          <div className="actions">
            <a
              download="Truong-Quang-Hiep-CV.pdf"
              href={`${process.env.NEXT_PUBLIC_BASE_PATH}/cv.pdf`}
            >
              <Download size={18} />
              {vi ? "Tải CV" : "Download CV"}
            </a>
            <a href="#contact">
              {vi ? "Liên hệ" : "Contact me"}
              <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
        <Illustration />
      </div>
      <section id="work">
        <h2>{vi ? "Dự án tiêu biểu" : "Selected work"}</h2>
        {projects.map((p, i) => {
          const Icon = icons[i];
          return (
            <details key={p.name}>
              <summary>
                <span className="symbol">
                  <Icon size={25} strokeWidth={1.6} />
                </span>
                <span className="project">
                  <strong>{p.name}</strong>
                  <span>{p[lang][0]}</span>
                </span>
                <span className="meta">
                  {p.role}
                  <small>{p.date}</small>
                </span>
                <Plus className="plus" size={22} />
              </summary>
              <div className="description">
                <p>{p[lang][1]}</p>
                {p.team && (
                  <b>
                    {vi ? "Quy mô nhóm" : "Team size"} · {p.team}
                  </b>
                )}
                {p.stack && (
                  <div className="flex flex-wrap gap-2">
                    {p.stack.map((s) => (
                      <span key={s}>{s}</span>
                    ))}
                  </div>
                )}
              </div>
            </details>
          );
        })}
      </section>
      <section id="experience">
        <h2>{experience}</h2>
        <article>
          <small>03.2024 — 12.2026</small>
          <div>
            <h3>Greenland International</h3>
            <b>Software Engineer</b>
            <p>
              {vi
                ? "Phát triển hệ thống quản lý kho và sản xuất, từ giao diện React và API NestJS đến ứng dụng Python kết nối đầu đọc RFID. Thiết lập quy trình triển khai và giám sát hệ thống."
                : "Developed warehouse and production software, from React interfaces and NestJS APIs to Python apps for RFID readers. Set up deployment pipelines and application monitoring."}
            </p>
          </div>
        </article>
        <article>
          <small>05.2022 — 11.2023</small>
          <div>
            <h3>
              {vi
                ? "Kỹ sư phần mềm theo hợp đồng"
                : "Contract Software Engineer"}
            </h3>
            <b>HanbiSoft <small>(06.2023 — 11.2023)</small></b>
            <b>NTT Data Vietnam</b>
            <p>
              {vi
                ? "Phát triển ứng dụng ERP, giao diện web và ứng dụng di động đa nền tảng. Tối ưu API Express.js và tích hợp hệ thống máy tính lớn."
                : "Worked with project partners on ERP software, responsive websites and cross-platform mobile apps. Optimized Express.js APIs and integrated mainframe systems."}
            </p>
          </div>
        </article>
      </section>
      <section id="skills">
        <h2>{skillsLabel}</h2>
        {skills.map(([Icon, name, list]) => (
          <article key={name}>
            <h4>
              <Icon />
              {name}
            </h4>
            <p>{list}</p>
          </article>
        ))}
      </section>
      <section id="education">
        <h2>{vi ? "Học vấn" : "Education"}</h2>
        <article>
          <small>2024 — 2026</small>
          <div>
            <h3>
              {vi ? "Đại học Hàng hải Việt Nam" : "Vietnam Maritime University"}
            </h3>
            {vi ? "Công nghệ thông tin" : "Information Technology"} · GPA 3.2/4
          </div>
        </article>
        <article>
          <small>2021 — 2023</small>
          <div>
            <h3>FPT Polytechnic</h3>
            {vi ? "Phát triển web" : "Web Development"} · GPA 8.9/10
          </div>
        </article>
        <article>
          <small>{vi ? "Tiếng Anh" : "English"}</small>
          <b>TOEIC 650</b>
        </article>
      </section>
      <section id="contact">
        <h2>{contact}</h2>
        <div className="flex flex-wrap gap-x-10">
          <a href="mailto:quanghiep03198@gmail.com">
            <Mail size={18} /> quanghiep03198@gmail.com
          </a>
          <a href="tel:+84336089988">
            <Phone size={18} /> 033 608 9988
          </a>
          <a
            href="https://github.com/quanghiep03198"
            target="_blank"
            rel="noopener noreferrer"
          >
            <SiGithub size={18} aria-hidden="true" /> GitHub · quanghiep03198
          </a>
        </div>
      </section>
      <footer>
        © 2026 Truong Quang Hiep
        <a href="#top">
          {vi ? "Đầu trang" : "Back to top"}
          <ArrowUp size={16} />
        </a>
      </footer>
    </main>
  );
}

