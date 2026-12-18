"use client";

import type { IconType } from "react-icons";
import { FaGlobe } from "react-icons/fa6";
import {
  SiBootstrap,
  SiCss,
  SiExpress,
  SiFormik,
  SiGit,
  SiGithub,
  SiGooglechrome,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiNpm,
  SiPostgresql,
  SiPostman,
  SiPython,
  SiReact,
  SiRedux,
  SiTailwindcss,
  SiTypescript,
  SiVite,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { useTheme } from "@/context/ThemeContext";
import { coreConcepts, techStack } from "@/data/portfolio";

interface BrandIconConfig {
  icon: IconType;
  darkColor: string;
  lightColor?: string;
}

const BRAND_ICON_MAP: Record<string, BrandIconConfig> = {
  JavaScript: { icon: SiJavascript, darkColor: "#F7DF1E", lightColor: "#CA8A04" },
  TypeScript: { icon: SiTypescript, darkColor: "#3178C6" },
  Python: { icon: SiPython, darkColor: "#3776AB" },
  HTML5: { icon: SiHtml5, darkColor: "#E34F26" },
  CSS3: { icon: SiCss, darkColor: "#1572B6" },
  "React.js": { icon: SiReact, darkColor: "#61DAFB", lightColor: "#0284C7" },
  "Next.js": { icon: SiNextdotjs, darkColor: "#FFFFFF", lightColor: "#0F172A" },
  "Redux Toolkit": { icon: SiRedux, darkColor: "#764ABC" },
  Formik: { icon: SiFormik, darkColor: "#60A5FA", lightColor: "#1D4ED8" },
  "Tailwind CSS": { icon: SiTailwindcss, darkColor: "#06B6D4" },
  Bootstrap: { icon: SiBootstrap, darkColor: "#7952B3" },
  "Node.js": { icon: SiNodedotjs, darkColor: "#339933" },
  "Express.js": { icon: SiExpress, darkColor: "#E4E4E7", lightColor: "#1E293B" },
  "REST APIs": { icon: FaGlobe, darkColor: "#38BDF8", lightColor: "#0284C7" },
  MongoDB: { icon: SiMongodb, darkColor: "#47A248" },
  PostgreSQL: { icon: SiPostgresql, darkColor: "#4169E1" },
  Git: { icon: SiGit, darkColor: "#F05032" },
  GitHub: { icon: SiGithub, darkColor: "#FFFFFF", lightColor: "#0F172A" },
  "VS Code": { icon: VscVscode, darkColor: "#007ACC" },
  Postman: { icon: SiPostman, darkColor: "#FF6C37" },
  npm: { icon: SiNpm, darkColor: "#CB3837" },
  Vite: { icon: SiVite, darkColor: "#646CFF" },
  "Chrome DevTools": { icon: SiGooglechrome, darkColor: "#4285F4" },
};

export default function TechStack() {
  const { theme } = useTheme();

  return (
    <section id="skills" className="bg-transparent py-6 scroll-mt-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="rounded-xl bg-white/75 dark:bg-zinc-950/65 backdrop-blur-md border border-slate-200/80 dark:border-white/10 p-5 sm:p-6 shadow-sm dark:shadow-none">
          <div className="flex items-center justify-between gap-4 mb-4">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-slate-500 dark:text-zinc-400">
                Tech Stack
              </p>
              <h2 className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-white mt-0.5">
                Technical Skills
              </h2>
            </div>
            <span className="text-xs font-mono text-slate-500 dark:text-zinc-500">
              {techStack.length} tools
            </span>
          </div>

          <ul
            aria-label="Technical skills"
            className="flex flex-wrap gap-2.5"
          >
            {techStack.map((skill) => {
              const config = BRAND_ICON_MAP[skill.name];
              const Icon = config?.icon;
              const iconColor =
                theme === "light" && config?.lightColor
                  ? config.lightColor
                  : config?.darkColor;

              return (
                <li key={skill.name}>
                  <span
                    title={skill.category}
                    className="inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-xs sm:text-sm font-medium text-slate-800 dark:text-zinc-200 bg-slate-100/85 dark:bg-zinc-950/75 border border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/25 hover:bg-white dark:hover:bg-white/[0.06] transition-all duration-200 hover:-translate-y-0.5"
                  >
                    {Icon && (
                      <Icon
                        aria-hidden="true"
                        size={15}
                        style={{ color: iconColor }}
                        className="shrink-0"
                      />
                    )}
                    <span>{skill.name}</span>
                  </span>
                </li>
              );
            })}
          </ul>

          <div className="mt-4 pt-4 border-t border-slate-200/80 dark:border-white/10 flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-zinc-500 mr-1">
              Concepts:
            </span>
            {coreConcepts.map((concept) => (
              <span
                key={concept}
                className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-slate-100 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.08] text-slate-600 dark:text-zinc-400"
              >
                {concept}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
