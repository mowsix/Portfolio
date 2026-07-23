import React from "react";
import Navbar from "../../components/Navbar/Navbar";
import Hero from "../../components/Hero/Hero";
import About from "../../components/sections/About";
import Experience from "../../components/sections/Experience";
import Education from "../../components/sections/Education";
import Skills from "../../components/sections/Skills";
import Projects from "../../components/sections/Projects";
import Contact from "../../components/sections/Contact";
import Footer from "../../components/Footer/Footer";

const Landing: React.FC = () => {
  return (
    <div className="landing" style={{ position: "relative" }}>
      <div className="ambient-glow" aria-hidden="true">
        <span className="ambient-glow__blob ambient-glow__blob--1" />
        <span className="ambient-glow__blob ambient-glow__blob--2" />
        <span className="ambient-glow__blob ambient-glow__blob--3" />
      </div>
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Education />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
};

export default Landing;
