import React from "react";
import { useLanguage } from "../../context/LanguageContext";
import { content } from "../../data/content";
import "./Sections.css";

const About: React.FC = () => {
  const { lang } = useLanguage();
  const t = content[lang];

  return (
    <section id="about" className="section">
      <h2 className="section__title">{t.about.title}</h2>
      <div className="section__rule" />
      <p className="about__text">{t.about.summary}</p>
    </section>
  );
};

export default About;
