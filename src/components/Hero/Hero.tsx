import React, { useEffect, useState } from "react";
import { GridScan } from "../GridScan";
import NameLogo from "../Name/NameLogo";
import { useLanguage } from "../../context/LanguageContext";
import { content, cvFiles } from "../../data/content";
import { ChevronDownIcon, DownloadIcon, PinIcon } from "../Icons/Icons";
import "./Hero.css";

const Hero: React.FC = () => {
  const { lang } = useLanguage();
  const t = content[lang];
  const [roleIndex, setRoleIndex] = useState(0);
  const [photoFound, setPhotoFound] = useState(true);

  useEffect(() => {
    setRoleIndex(0);
  }, [lang]);

  useEffect(() => {
    const id = window.setInterval(() => {
      setRoleIndex((i) => (i + 1) % t.hero.roles.length);
    }, 2600);
    return () => window.clearInterval(id);
  }, [t.hero.roles.length]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="top" className="hero">
      <div className="hero__bg">
        <GridScan
          sensitivity={0.55}
          lineThickness={1}
          linesColor="#392e4e"
          lineJitter={0.1}
          gridScale={0.1}
          scanColor="#FF9FFC"
          scanOpacity={0.4}
          scanGlow={0.5}
          enablePost
          bloomIntensity={0.6}
          chromaticAberration={0.002}
          noiseIntensity={0.01}
        />
      </div>

      <div className="hero__content">
        <div className="hero__text">
          <span className="hero__kicker">{t.hero.kicker}</span>
          <NameLogo className="hero__logo" style={{ width: "min(520px, 100%)", height: "auto" }} />

          <p className="hero__role" key={roleIndex}>
            <span className="hero__role-fade">{t.hero.roles[roleIndex]}</span>
          </p>

          <div className="hero__location">
            <PinIcon />
            {t.hero.location}
          </div>

          <div className="hero__ctas">
            <a
              className="hero__btn hero__btn--primary"
              href={cvFiles[lang]}
              download
            >
              <DownloadIcon />
              {t.hero.ctaPrimary}
            </a>
            <button
              className="hero__btn hero__btn--ghost"
              onClick={() => scrollTo("experience")}
            >
              {t.hero.ctaSecondary}
            </button>
          </div>
        </div>

        <div className="hero__photo-wrap">
          <div className="hero__photo">
            <div className="hero__photo-inner">
              {photoFound ? (
                <img
                  className="hero__photo-img"
                  src="/profile.jpg"
                  alt={t.hero.photoAlt}
                  onError={() => setPhotoFound(false)}
                />
              ) : (
                <div className="hero__photo-placeholder">
                  <strong>SG</strong>
                  <span>
                    {lang === "es"
                      ? "Agrega tu foto en public/profile.jpg"
                      : "Add your photo at public/profile.jpg"}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <button className="hero__scroll" onClick={() => scrollTo("about")}>
        {t.hero.scrollHint}
        <ChevronDownIcon />
      </button>
    </section>
  );
};

export default Hero;
