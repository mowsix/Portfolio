import React from "react";
import { useLanguage } from "../../context/LanguageContext";
import { content } from "../../data/content";
import "./Sections.css";

const Education: React.FC = () => {
  const { lang } = useLanguage();
  const t = content[lang];

  return (
    <section id="education" className="section">
      <h2 className="section__title">{t.education.title}</h2>
      <div className="section__rule" />

      <div className="edu-grid">
        {t.education.studies.map((s) => (
          <div className="edu-card" key={s.degree}>
            <h3>{s.degree}</h3>
            <p>{s.school}</p>
            <p>{s.period}</p>
            <span className="status">{s.status}</span>
          </div>
        ))}
      </div>

      <h3 className="section__title" style={{ fontSize: "1.3rem" }}>
        {t.education.languagesTitle}
      </h3>
      <div className="section__rule" />
      <div className="lang-grid">
        {t.education.languages.map((l) => (
          <div className="lang-card" key={l.name}>
            <strong>{l.name}</strong>
            <span>{l.level}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
