import React from "react";
import Navbar from "../../components/Navbar/Navbar";
import Hero from "../../components/Hero/Hero";
import About from "../../components/sections/About";
import Experience from "../../components/sections/Experience";
import Education from "../../components/sections/Education";
import Skills from "../../components/sections/Skills";
import Contact from "../../components/sections/Contact";
import Footer from "../../components/Footer/Footer";

const Landing: React.FC = () => {
  return (
    <div style={{ position: "relative" }}>
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Education />
      <Skills />
      <Contact />
      <Footer />
    </div>
  );
};

export default Landing;
