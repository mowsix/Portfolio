import React from "react";
import { useLanguage } from "../../context/LanguageContext";
import { content, socialLinks } from "../../data/content";
import { GitHubIcon, LinkedInIcon, MailIcon } from "../Icons/Icons";
import "./Sections.css";

const Contact: React.FC = () => {
  const { lang } = useLanguage();
  const t = content[lang];

  return (
    <section id="contact" className="section contact">
      <h2 className="section__title">{t.contact.title}</h2>
      <div className="section__rule" style={{ margin: "0 auto 1.5rem" }} />
      <p className="contact__text">{t.contact.text}</p>
      <div className="contact__actions">
        <a className="hero__btn hero__btn--primary" href={socialLinks.email}>
          <MailIcon />
          {t.contact.email}
        </a>
        <a
          className="hero__btn hero__btn--ghost"
          href={socialLinks.linkedin}
          target="_blank"
          rel="noreferrer noopener"
        >
          <LinkedInIcon />
          LinkedIn
        </a>
        <a
          className="hero__btn hero__btn--ghost"
          href={socialLinks.github}
          target="_blank"
          rel="noreferrer noopener"
        >
          <GitHubIcon />
          GitHub
        </a>
      </div>
    </section>
  );
};

export default Contact;
