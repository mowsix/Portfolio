import React from "react";
import { useLanguage } from "../../context/LanguageContext";
import { content } from "../../data/content";
import { ExternalLinkIcon } from "../Icons/Icons";
import "./Sections.css";

const Projects: React.FC = () => {
  const { lang } = useLanguage();
  const t = content[lang];

  return (
    <section id="projects" className="section">
      <h2 className="section__title">{t.projects.title}</h2>
      <div className="section__rule" />
      <p className="projects__subtitle">{t.projects.subtitle}</p>

      <div className="projects-grid">
        {t.projects.items.map((project) => {
          const hasLink = Boolean(project.link) && project.link.trim() !== "" && project.link !== "#";
          
          const cardBody = (
            <>
              <div className="project-card__head">
                <h3>{project.title}</h3>
                
                {hasLink && (
                  <span className="project-card__icon">
                    <ExternalLinkIcon />
                  </span>
                )}
              </div>
              <p>{project.description}</p>
              <div className="tag-row">
                {project.tags.map((tag) => (
                  <span className="tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </>
          );

          return hasLink ? (
            <a
              key={project.title}
              className="project-card"
              href={project.link}
              target="_blank"
              rel="noreferrer noopener"
            >
              {cardBody}
            </a>
          ) : (
            <div key={project.title} className="project-card">
              {cardBody}
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Projects;