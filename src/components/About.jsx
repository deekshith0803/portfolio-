import React from "react";
import { motion } from "framer-motion";

const techCategories = [
  {
    title: "Frontend Engineering",
    description: "Developing responsive, performant user interfaces with clean component architectures.",
    skills: ["React", "JavaScript (ES6+)", "Tailwind CSS", "HTML5 & CSS3"],
  },
  {
    title: "Backend & Systems",
    description: "Designing RESTful APIs, secure authentication systems, and database schemas.",
    skills: ["Node.js", "Express.js", "MongoDB", "REST APIs", "JWT Auth"],
  },
  {
    title: "Workflow & Tooling",
    description: "Version control, build automation, and industry-standard developer toolchains.",
    skills: ["Git & GitHub", "Vite", "Postman", "Responsive Layouts"],
  },
];

const About = () => {
  return (
    <section id="about" className="py-24 lg:py-32 border-t border-white/[0.08] bg-[#0E1013]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column: Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="lg:col-span-5 flex flex-col justify-between"
          >
            <div>
              <div className="inline-flex items-center gap-2 mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D6C795]" />
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D6C795]">
                  About
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#F5F5F7] mb-6 leading-tight">
                Engineering with clarity, precision, and purpose.
              </h2>
              <div className="space-y-4 text-base text-[#9CA0AC] leading-relaxed">
                <p>
                  I’m Deekshith M, a developer focused on modern web engineering.
                  I enjoy solving practical problems through structured software architecture
                  and intuitive, responsive user experiences.
                </p>
                <p>
                  My experience covers full-stack web development — building scalable backend
                  services with Node.js and MongoDB, alongside crafted user interfaces with
                  React and Tailwind CSS.
                </p>
                <p>
                  I value clean, maintainable code, disciplined spacing, and software that
                  feels effortless to use.
                </p>
              </div>
            </div>

            {/* Quick highlight callout */}
            <div className="mt-8 pt-6 border-t border-white/[0.08] flex items-center justify-between text-xs font-mono text-[#9CA0AC]">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#D6C795]" />
                Open to full-time roles & projects
              </span>
              <span className="text-[#F5F5F7] font-medium">2026</span>
            </div>
          </motion.div>

          {/* Right Column: Technical Capabilities */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="lg:col-span-7 flex flex-col gap-5"
          >
            {techCategories.map((cat) => (
              <div
                key={cat.title}
                className="bg-[#15171C] rounded-2xl border border-white/[0.08] p-6 sm:p-7 hover:border-[#D6C795]/50 transition-colors shadow-sm"
              >
                <div className="flex items-start justify-between gap-4 mb-2">
                  <h3 className="text-lg font-semibold text-[#F5F5F7]">
                    {cat.title}
                  </h3>
                </div>
                <p className="text-sm text-[#9CA0AC] mb-5 leading-relaxed">
                  {cat.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 rounded-md bg-white/[0.05] border border-white/[0.08] text-xs font-mono text-[#F5F5F7]"
                    >
                      {skill}
                    </span>
                  ))}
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
