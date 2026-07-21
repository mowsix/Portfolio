import React from "react";
import { useLanguage } from "../../context/LanguageContext";
import { content } from "../../data/content";
import "./Sections.css";

const Skills: React.FC = () => {
  const { lang } = useLanguage();
  const t = content[lang];

  return (
    <section id="skills" className="section">
      <h2 className="section__title">{t.skills.title}</h2>
      <div className="section__rule" />
      <div className="skills-grid">
        {t.skills.groups.map((group) => (
          <div className="skills-group" key={group.label}>
            <h3>{group.label}</h3>
            <div className="tag-row">
              {group.items.map((item) => (
                <span className="tag" key={item}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
