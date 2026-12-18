import type { ReactNode } from "react";
import type { IconType } from "react-icons";
import { FaAws, FaGlobe } from "react-icons/fa6";
import {
  SiDocker,
  SiExpress,
  SiFastapi,
  SiJavascript,
  SiJsonwebtokens,
  SiMongodb,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiRedux,
  SiTailwindcss,
  SiThemoviedatabase,
  SiTypescript,
  SiVercel,
  SiVite,
} from "react-icons/si";

interface TechIconEntry {
  icon: IconType;
  color?: string;
  className?: string;
}

const REACT_ENTRY: TechIconEntry = { icon: SiReact, color: "#61DAFB" };
const EXPRESS_ENTRY: TechIconEntry = {
  icon: SiExpress,
  className: "text-zinc-900 dark:text-white",
};
const AWS_ENTRY: TechIconEntry = { icon: FaAws, color: "#FF9900" };
const REST_ENTRY: TechIconEntry = { icon: FaGlobe, color: "#38BDF8" };

const TECH_ICON_MAP: Record<string, TechIconEntry> = {
  react: REACT_ENTRY,
  "react.js": REACT_ENTRY,
  typescript: { icon: SiTypescript, color: "#3178C6" },
  javascript: { icon: SiJavascript, color: "#F7DF1E" },
  "redux toolkit": { icon: SiRedux, color: "#764ABC" },
  "tailwind css": { icon: SiTailwindcss, color: "#06B6D4" },
  "node.js": { icon: SiNodedotjs, color: "#339933" },
  express: EXPRESS_ENTRY,
  "express.js": EXPRESS_ENTRY,
  mongodb: { icon: SiMongodb, color: "#47A248" },
  postgresql: { icon: SiPostgresql, color: "#4169E1" },
  docker: { icon: SiDocker, color: "#2496ED" },
  aws: AWS_ENTRY,
  "aws ec2": AWS_ENTRY,
  python: { icon: SiPython, color: "#3776AB" },
  fastapi: { icon: SiFastapi, color: "#009688" },
  jwt: { icon: SiJsonwebtokens, color: "#d63aff" },
  vercel: {
    icon: SiVercel,
    className: "text-zinc-900 dark:text-white",
  },
  vite: { icon: SiVite, color: "#646CFF" },
  "tmdb api": { icon: SiThemoviedatabase, color: "#01B4E4" },
  "rest api": REST_ENTRY,
  "rest apis": REST_ENTRY,
};

export function getTechIcon(tag: string): ReactNode {
  const entry = TECH_ICON_MAP[tag.trim().toLowerCase()];
  if (!entry) return null;

  const Icon = entry.icon;
  return (
    <Icon
      aria-hidden="true"
      style={entry.color ? { color: entry.color } : undefined}
      className={`w-3.5 h-3.5 shrink-0 ${entry.className ?? ""}`}
    />
  );
}
