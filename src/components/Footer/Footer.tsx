import React from "react";
import { useLanguage } from "../../context/LanguageContext";
import { content } from "../../data/content";
import "./Footer.css";

const Footer: React.FC = () => {
  const { lang } = useLanguage();
  const t = content[lang];
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <span>© {year} Santiago Gallego Henao — {t.footer.rights}</span>
      <span>{t.footer.builtWith}</span>
    </footer>
  );
};

export default Footer;
