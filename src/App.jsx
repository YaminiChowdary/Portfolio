import React from "react";
import Header from "./components/Header";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="bg-gray-100 text-gray-900 font-sans">
      {/* Skip link for keyboard users */}
      <a href="#main-content" className="skip-link">Skip to content</a>

      <Header />

      <main id="main-content" tabIndex={-1}>
        <About />
        <Skills />
        <Experience />
        <Education />
        <Projects />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}