import React from "react";
import Ambient3DCanvas from "./components/Ambient3DCanvas";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import TechTriangle from "./components/TechTriangle";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-[#090A0E] text-[#F5F5F7] relative">
      <Ambient3DCanvas />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <Projects />
        <TechTriangle />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
