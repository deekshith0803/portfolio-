import React from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowDownRight } from "lucide-react";
import { profile } from "../data/portfolio";

const Hero = () => {
  const scrollToSection = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen pt-24 pb-12 flex flex-col justify-between items-center text-center overflow-hidden bg-transparent"
    >
      <div className="h-4" aria-hidden="true" />

      {/* Centered Editorial Stage Floating Over the 3D Spiral Galaxy */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 my-auto">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-[#D6C795]/25 bg-[#090A0E]/65 backdrop-blur-md text-xs font-mono text-[#EAE0BA] mb-8"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>{profile.availability}</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="text-5xl sm:text-7xl lg:text-[6.25rem] font-semibold tracking-[-0.035em] text-[#F5F5F7] leading-[0.98] mb-6"
        >
          Deekshith{" "}
          <span className="font-serif italic font-normal text-[#D6C795]">
            M.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.14 }}
          className="text-lg sm:text-2xl font-light text-[#F5F5F7]/90 leading-relaxed max-w-2xl mx-auto mb-4"
        >
          Full-Stack Developer —{" "}
          <span className="font-serif italic text-[#D6C795]">
            React, TypeScript &amp; Node.js
          </span>
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-sm sm:text-base text-[#9CA0AC] leading-relaxed max-w-lg mx-auto mb-10"
        >
          Designing clean interfaces and dependable backend architectures built
          for modern web products.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.26 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#projects"
            onClick={(e) => scrollToSection(e, "projects")}
            className="group inline-flex items-center gap-2.5 h-12 px-7 rounded-full bg-[#D6C795] text-[#090A0E] text-sm font-semibold hover:bg-[#EAE0BA] transition-all shadow-[0_0_36px_-8px_rgba(214,199,149,0.6)]"
          >
            <span>Selected Works</span>
            <ArrowDownRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
          </a>

          <a
            href="#contact"
            onClick={(e) => scrollToSection(e, "contact")}
            className="inline-flex items-center justify-center h-12 px-7 rounded-full border border-white/15 bg-[#090A0E]/55 backdrop-blur-md text-sm font-medium text-[#F5F5F7] hover:border-[#D6C795]/60 hover:text-[#D6C795] transition-colors"
          >
            Get in Touch
          </a>
        </motion.div>
      </div>

      {/* Minimal Bottom Scroll Cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.35 }}
        className="relative z-10 w-full max-w-6xl mx-auto px-6 flex items-center justify-between text-[11px] font-mono text-[#656872]"
      >
        <span>PORTFOLIO &apos;{profile.year.slice(-2)}</span>
        <a
          href="#projects"
          onClick={(e) => scrollToSection(e, "projects")}
          className="inline-flex items-center gap-1.5 hover:text-[#D6C795] transition-colors"
        >
          <span>Scroll</span>
          <ArrowDown className="w-3 h-3 animate-bounce text-[#D6C795]" />
        </a>
      </motion.div>
    </section>
  );
};

export default Hero;
