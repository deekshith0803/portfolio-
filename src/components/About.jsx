import React from "react";
import { motion } from "framer-motion";
import { capabilities, profile } from "../data/portfolio";

const About = () => {
  return (
    <section
      id="about"
      className="relative z-10 py-28 lg:py-36 border-t border-white/[0.08] bg-transparent"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          {/* Left Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5"
          >
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#D6C795] block mb-3">
              About
            </span>

            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#F5F5F7] mb-6 leading-[1.08]">
              Precision in{" "}
              <span className="font-serif italic font-normal text-[#D6C795]">
                architecture
              </span>
              , calm in design.
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-[#9CA0AC] leading-relaxed">
              <p>
                I’m {profile.name}, a full-stack engineer focused on structured
                Node.js &amp; MongoDB backends paired with responsive React
                interfaces.
              </p>
              <p>
                Every project is built with clean API boundaries, thoughtful motion,
                and long-term maintainability in mind.
              </p>
            </div>
          </motion.div>

          {/* Right Open Editorial Hairline Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-7 divide-y divide-white/[0.1] border-y border-white/[0.1]"
          >
            {capabilities.map((cap, idx) => (
              <div
                key={cap.title}
                className="py-7 sm:py-8 grid grid-cols-1 sm:grid-cols-12 gap-4 items-baseline group"
              >
                <div className="sm:col-span-4 flex items-baseline gap-3">
                  <span className="font-serif italic text-xl text-[#D6C795]">
                    0{idx + 1}
                  </span>
                  <h3 className="text-base sm:text-lg font-medium text-[#F5F5F7] group-hover:text-[#D6C795] transition-colors">
                    {cap.title}
                  </h3>
                </div>

                <div className="sm:col-span-8">
                  <p className="text-sm text-[#9CA0AC] leading-relaxed mb-3">
                    {cap.description}
                  </p>
                  <p className="font-mono text-xs text-[#656872]">
                    {cap.skills.join("  ·  ")}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
