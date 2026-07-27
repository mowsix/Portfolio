import React, { useState } from "react";
import { useLanguage } from "../../context/LanguageContext";
import { content, socialLinks } from "../../data/content";
import { GitHubIcon, LinkedInIcon, MailIcon } from "../Icons/Icons";
import "./Navbar.css";

const sections = [
  { id: "about", key: "about" as const },
  { id: "experience", key: "experience" as const },
  { id: "education", key: "education" as const },
  { id: "skills", key: "skills" as const },
  { id: "projects", key: "projects" as const },
  { id: "contact", key: "contact" as const },
];

const Navbar: React.FC = () => {
  const { lang, setLang } = useLanguage();
  const t = content[lang];
  const [open, setOpen] = useState(false);

  const scrollTo = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header className="navbar">
      <a
        className="navbar__brand"
        href="#top"
        onClick={(e) => {
          e.preventDefault();
          scrollTo("top");
        }}
      >
        Santiago <span>Gallego </span> Henao
      </a>

      <nav className={`navbar__links ${open ? "open" : ""}`}>
        {sections.map((s) => (
          <button key={s.id} onClick={() => scrollTo(s.id)}>
            {t.nav[s.key]}
          </button>
        ))}

        {/* Redes visibles dentro del menú desplegable solo en móvil */}
        <div className="navbar__social-mobile">
          <a href={socialLinks.linkedin} target="_blank" rel="noreferrer noopener" aria-label="LinkedIn">
            <LinkedInIcon />
          </a>
          <a href={socialLinks.github} target="_blank" rel="noreferrer noopener" aria-label="GitHub">
            <GitHubIcon />
          </a>
          <a href={socialLinks.email} aria-label="Email">
            <MailIcon />
          </a>
        </div>
      </nav>

      <div className="navbar__actions">
        <div className="navbar__lang" role="group" aria-label="Language switch">
          <button className={lang === "es" ? "active" : ""} onClick={() => setLang("es")}>
            ES
          </button>
          <button className={lang === "en" ? "active" : ""} onClick={() => setLang("en")}>
            EN
          </button>
        </div>

        {/* Redes en la barra principal (escritorio) */}
        <div className="navbar__social">
          <a href={socialLinks.linkedin} target="_blank" rel="noreferrer noopener" aria-label="LinkedIn">
            <LinkedInIcon />
          </a>
          <a href={socialLinks.github} target="_blank" rel="noreferrer noopener" aria-label="GitHub">
            <GitHubIcon />
          </a>
          <a href={socialLinks.email} aria-label="Email">
            <MailIcon />
          </a>
        </div>

        <button
          className="navbar__burger"
          aria-label="Menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>
    </header>
  );
};

export default Navbar;