import React from "react";
import { motion } from "framer-motion";
import {
  Css3Logo,
  ExpressLogo,
  GitHubLogo,
  GitLogo,
  Html5Logo,
  JsLogo,
  JwtLogo,
  MongoLogo,
  NodeLogo,
  PostmanLogo,
  ReactLogo,
  TailwindLogo,
  TsLogo,
  ViteLogo,
} from "./TechLogos";

// Inverted from funnel to upright 1 -> 4 -> 8 -> 10 -> 13 pyramid with JavaScript at the apex,
// zero text labels under logos, and only Deekshith's verified skills (no Figma).
const skillRows = [
  [
    { name: "JavaScript", Logo: JsLogo },
  ],
  [
    { name: "React", Logo: ReactLogo },
    { name: "Node.js", Logo: NodeLogo },
    { name: "Express.js", Logo: ExpressLogo },
    { name: "MongoDB", Logo: MongoLogo },
  ],
  [
    { name: "Node.js", Logo: NodeLogo },
    { name: "Express.js", Logo: ExpressLogo },
    { name: "MongoDB", Logo: MongoLogo },
    { name: "JWT", Logo: JwtLogo },
    { name: "JavaScript", Logo: JsLogo },
    { name: "TypeScript", Logo: TsLogo },
    { name: "React", Logo: ReactLogo },
    { name: "Tailwind CSS", Logo: TailwindLogo },
  ],
  [
    { name: "HTML5", Logo: Html5Logo },
    { name: "CSS3", Logo: Css3Logo },
    { name: "JavaScript", Logo: JsLogo },
    { name: "Tailwind CSS", Logo: TailwindLogo },
    { name: "React", Logo: ReactLogo },
    { name: "TypeScript", Logo: TsLogo },
    { name: "Vite", Logo: ViteLogo },
    { name: "Git", Logo: GitLogo },
    { name: "GitHub", Logo: GitHubLogo },
    { name: "Postman", Logo: PostmanLogo },
  ],
  [
    { name: "HTML5", Logo: Html5Logo },
    { name: "CSS3", Logo: Css3Logo },
    { name: "JavaScript", Logo: JsLogo },
    { name: "Tailwind CSS", Logo: TailwindLogo },
    { name: "React", Logo: ReactLogo },
    { name: "Vite", Logo: ViteLogo },
    { name: "JWT", Logo: JwtLogo },
    { name: "TypeScript", Logo: TsLogo },
    { name: "Node.js", Logo: NodeLogo },
    { name: "Express.js", Logo: ExpressLogo },
    { name: "MongoDB", Logo: MongoLogo },
    { name: "Postman", Logo: PostmanLogo },
    { name: "Git", Logo: GitLogo },
  ],
];

const TechTriangle = () => {
  let globalIndex = 0;

  return (
    <section
      id="stack"
      className="relative z-10 py-24 lg:py-32 border-t border-white/[0.08] bg-transparent overflow-hidden"
    >
      {/* Soft Champagne Center Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[58%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[420px] rounded-full opacity-20 blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, rgba(214,199,149,0.42) 0%, rgba(156,160,172,0.14) 48%, transparent 72%)",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-14 sm:mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#D6C795]/25 bg-[#D6C795]/[0.08] text-xs font-mono text-[#EAE0BA] mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D6C795]" />
            <span>Modern Full-Stack Engineering</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#F5F5F7] mb-3 leading-tight">
            Making apps with{" "}
            <span className="font-serif italic font-normal text-[#D6C795]">
              modern
            </span>{" "}
            technologies
          </h2>

          <p className="text-sm sm:text-base text-[#9CA0AC]">
            Built across clean frontend architectures, resilient APIs, and dependable tooling.
          </p>
        </motion.div>

        {/* Inverted 1 -> 4 -> 8 -> 10 -> 13 Logo Pyramid (No Text Labels, Single-Line Rows) */}
        <div className="flex flex-col items-center gap-3.5 sm:gap-6 lg:gap-7 w-full">
          {skillRows.map((row, rowIdx) => (
            <div
              key={`skill-row-${rowIdx + 1}`}
              className="flex flex-nowrap justify-center items-center gap-1 min-[430px]:gap-2 sm:gap-3 md:gap-4 lg:gap-5"
            >
              {row.map((tech, colIdx) => {
                const LogoComponent = tech.Logo;
                const delay = globalIndex * 0.03;
                globalIndex += 1;

                return (
                  <motion.div
                    key={`${rowIdx}-${colIdx}-${tech.name}`}
                    initial={{ opacity: 0, y: 16, scale: 0.88 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.4,
                      delay,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    whileHover={{ y: -5, scale: 1.12 }}
                    title={tech.name}
                    className="shrink-0 w-[22px] h-[22px] min-[430px]:w-7 min-[430px]:h-7 sm:w-10 sm:h-10 md:w-12 md:h-12 lg:w-14 lg:h-14 cursor-default drop-shadow-[0_10px_20px_rgba(0,0,0,0.6)]"
                  >
                    <LogoComponent className="w-full h-full" />
                  </motion.div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechTriangle;
