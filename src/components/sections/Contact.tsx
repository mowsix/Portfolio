import React from "react";
import { useLanguage } from "../../context/LanguageContext";
import { content, socialLinks } from "../../data/content";
import { GitHubIcon, LinkedInIcon, } from "../Icons/Icons";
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
        <a
          className="contact__btn contact__btn--primary" 
          href={socialLinks.email}
        >
         
          <span>{t.contact.email}</span>
        </a>

        <a
          className="contact__btn"
          href={socialLinks.linkedin}
          target="_blank"
          rel="noreferrer noopener"
        >
          <LinkedInIcon />
          <span>LinkedIn</span>
        </a>

        <a
          className="contact__btn"
          href={socialLinks.github}
          target="_blank"
          rel="noreferrer noopener"
        >
          <GitHubIcon />
          <span>GitHub</span>
        </a>
      </div>
    </section>
  );
};

export default Contact;