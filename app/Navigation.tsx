"use client";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { labels, sections, type Lang } from "./content";

export default function Navigation({ lang }: { lang: Lang }) {
  const [open, setOpen] = useState(false);
  const vi = lang === "vi";
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          e.currentTarget.querySelector("button")?.focus();
        }
      }}
    >
      <a className="logo" href="#top" onClick={() => setOpen(false)}>
        QH<span>.</span>
      </a>
      <button
        aria-controls="menu"
        aria-expanded={open}
        aria-label="Menu"
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
      <nav className={open ? "shown" : ""} id="menu">
        {sections.map((s, i) => (
          <a href={"#" + s} key={s} onClick={() => setOpen(false)}>
            {labels[lang][i]}
          </a>
        ))}
      </nav>
      <div className="languages">
        {["en", "vi"].map((l) =>
          l === lang ? (
            <b key={l}>{l}</b>
          ) : (
            <a
              key={l}
              href={`${process.env.NEXT_PUBLIC_BASE_PATH}${vi ? "/" : "/vi/"}`}
              hrefLang={l}
              onClick={(e) => {
                const y = window.scrollY + 120;
                const current = [...sections, "education"]
                  .filter(
                    (id) =>
                      (document.getElementById(id)?.offsetTop ?? Infinity) <= y,
                  )
                  .pop();
                const target = document.querySelector("section:target");
                const atBottom =
                  window.scrollY + innerHeight >=
                  document.documentElement.scrollHeight - 2;
                const section =
                  atBottom && target && target.getBoundingClientRect().top >= 70
                    ? target.id
                    : atBottom
                    ? "contact"
                    : current;
                e.currentTarget.hash = section || "";
              }}
            >
              {l}
            </a>
          ),
        )}
      </div>
    </header>
  );
}


