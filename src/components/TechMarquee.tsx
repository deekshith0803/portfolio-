"use client";

import type { IconType } from "react-icons";
import { FaAws } from "react-icons/fa6";
import {
  SiDocker,
  SiExpress,
  SiFastapi,
  SiGit,
  SiJavascript,
  SiMongodb,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiTypescript,
} from "react-icons/si";
import { useTheme } from "@/context/ThemeContext";

interface MarqueeItem {
  label: string;
  icon: IconType;
  darkColor: string;
  lightColor?: string;
}

const MARQUEE_ITEMS: readonly MarqueeItem[] = [
  { label: "JavaScript", icon: SiJavascript, darkColor: "#F7DF1E", lightColor: "#CA8A04" },
  { label: "TypeScript", icon: SiTypescript, darkColor: "#3178C6" },
  { label: "React", icon: SiReact, darkColor: "#61DAFB", lightColor: "#0284C7" },
  { label: "Node.js", icon: SiNodedotjs, darkColor: "#339933" },
  { label: "Express", icon: SiExpress, darkColor: "#E4E4E7", lightColor: "#1E293B" },
  { label: "MongoDB", icon: SiMongodb, darkColor: "#47A248" },
  { label: "PostgreSQL", icon: SiPostgresql, darkColor: "#4169E1" },
  { label: "Python", icon: SiPython, darkColor: "#3776AB" },
  { label: "FastAPI", icon: SiFastapi, darkColor: "#009688" },
  { label: "Docker", icon: SiDocker, darkColor: "#2496ED" },
  { label: "AWS EC2", icon: FaAws, darkColor: "#FF9900", lightColor: "#D97706" },
  { label: "Git", icon: SiGit, darkColor: "#F05032" },
];

export default function TechMarquee() {
  const { theme } = useTheme();

  const renderTrack = (copyKey: string, hidden: boolean) => (
    <div
      key={copyKey}
      aria-hidden={hidden}
      className="flex shrink-0 items-center gap-6 pr-6"
    >
      {MARQUEE_ITEMS.map((item) => {
        const Icon = item.icon;
        const color =
          theme === "light" && item.lightColor
            ? item.lightColor
            : item.darkColor;

        return (
          <div
            key={`${copyKey}-${item.label}`}
            className="inline-flex items-center gap-2 text-xs font-mono text-slate-700 dark:text-zinc-300 whitespace-nowrap"
          >
            <Icon
              aria-hidden="true"
              size={14}
              style={{ color }}
              className="shrink-0"
            />
            <span>{item.label}</span>
            <span className="text-slate-300 dark:text-zinc-700 ml-3">·</span>
          </div>
        );
      })}
    </div>
  );

  return (
    <section aria-label="Technology marquee" className="bg-transparent py-3">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="group relative overflow-hidden rounded-xl bg-white/75 dark:bg-zinc-950/65 backdrop-blur-md border border-slate-200/80 dark:border-white/10 py-3 shadow-sm dark:shadow-none">
          {/* Soft side fades */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-10 z-10 bg-gradient-to-r from-white/90 dark:from-zinc-950/90 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-10 z-10 bg-gradient-to-l from-white/90 dark:from-zinc-950/90 to-transparent"
          />

          <div className="flex w-max animate-[marquee-scroll_26s_linear_infinite] group-hover:[animation-play-state:paused] motion-reduce:animate-none">
            {renderTrack("a", false)}
            {renderTrack("b", true)}
          </div>
        </div>
      </div>
    </section>
  );
}
