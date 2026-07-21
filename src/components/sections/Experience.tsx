import React from "react";
import { useLanguage } from "../../context/LanguageContext";
import { content } from "../../data/content";
import "./Sections.css";

const Experience: React.FC = () => {
  const { lang } = useLanguage();
  const t = content[lang];

  return (
    <section id="experience" className="section">
      <h2 className="section__title">{t.experience.title}</h2>
      <div className="section__rule" />
      <div className="timeline">
        {t.experience.jobs.map((job) => (
          <article className="timeline__item" key={`${job.company}-${job.role}`}>
            <div className="timeline__head">
              <div>
                <p className="timeline__role">{job.role}</p>
                <span className="timeline__company">{job.company}</span>
              </div>
              <span className="timeline__period">
                {job.period} · {job.location}
              </span>
            </div>
            <ul className="timeline__bullets">
              {job.bullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
            <div className="tag-row">
              {job.tech.map((tech) => (
                <span className="tag" key={tech}>
                  {tech}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Experience;
