import type { ComponentType, ReactNode } from "react";
import { Image as ImageIcon, Rocket, Webhook } from "lucide-react";
import { FaAws, FaGlobe } from "react-icons/fa6";
import { RiBearSmileFill, RiOpenaiFill } from "react-icons/ri";
import {
  SiBootstrap,
  SiClerk,
  SiCss,
  SiDocker,
  SiExpress,
  SiFastapi,
  SiFormik,
  SiGit,
  SiGithub,
  SiGooglechrome,
  SiHtml5,
  SiJavascript,
  SiJsonwebtokens,
  SiLinux,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiNpm,
  SiPostgresql,
  SiPostman,
  SiPython,
  SiReact,
  SiRedux,
  SiSocketdotio,
  SiTailwindcss,
  SiThemoviedatabase,
  SiTypescript,
  SiVercel,
  SiVite,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";

type BrandIconComponent = ComponentType<{
  className?: string;
  "aria-hidden"?: boolean | "true" | "false";
}>;

interface TechIconEntry {
  icon: BrandIconComponent;
  className: string;
}

const REACT_ENTRY: TechIconEntry = {
  icon: SiReact,
  className: "text-[#0284C7] dark:text-[#61DAFB]",
};
const EXPRESS_ENTRY: TechIconEntry = {
  icon: SiExpress,
  className: "text-zinc-900 dark:text-white",
};
const AWS_ENTRY: TechIconEntry = {
  icon: FaAws,
  className: "text-[#D97706] dark:text-[#FF9900]",
};
const REST_ENTRY: TechIconEntry = {
  icon: FaGlobe,
  className: "text-[#0284C7] dark:text-[#38BDF8]",
};
const GITHUB_ENTRY: TechIconEntry = {
  icon: SiGithub,
  className: "text-zinc-900 dark:text-white",
};
const OPENAI_ENTRY: TechIconEntry = {
  icon: RiOpenaiFill,
  className: "text-[#10A37F]",
};

const TECH_ICON_MAP: Record<string, TechIconEntry> = {
  // Languages
  javascript: {
    icon: SiJavascript,
    className: "text-[#CA8A04] dark:text-[#F7DF1E]",
  },
  typescript: { icon: SiTypescript, className: "text-[#3178C6]" },
  python: { icon: SiPython, className: "text-[#3776AB]" },
  html5: { icon: SiHtml5, className: "text-[#E34F26]" },
  css3: { icon: SiCss, className: "text-[#1572B6]" },

  // Frontend
  react: REACT_ENTRY,
  "react.js": REACT_ENTRY,
  "next.js": { icon: SiNextdotjs, className: "text-zinc-900 dark:text-white" },
  formik: { icon: SiFormik, className: "text-[#1D4ED8] dark:text-[#60A5FA]" },
  "tailwind css": { icon: SiTailwindcss, className: "text-[#06B6D4]" },
  bootstrap: { icon: SiBootstrap, className: "text-[#7952B3]" },

  // Backend & Realtime
  "node.js": { icon: SiNodedotjs, className: "text-[#339933]" },
  express: EXPRESS_ENTRY,
  "express.js": EXPRESS_ENTRY,
  fastapi: { icon: SiFastapi, className: "text-[#009688]" },
  "rest api": REST_ENTRY,
  "rest apis": REST_ENTRY,
  "socket.io": {
    icon: SiSocketdotio,
    className: "text-zinc-900 dark:text-white",
  },
  webhooks: { icon: Webhook, className: "text-[#EC4899]" },

  // Database
  mongodb: { icon: SiMongodb, className: "text-[#47A248]" },
  postgresql: { icon: SiPostgresql, className: "text-[#4169E1]" },

  // Auth & State
  jwt: { icon: SiJsonwebtokens, className: "text-[#D63AFF]" },
  clerk: { icon: SiClerk, className: "text-[#6C47FF]" },
  "redux toolkit": { icon: SiRedux, className: "text-[#764ABC]" },
  zustand: {
    icon: RiBearSmileFill,
    className: "text-[#D97706] dark:text-[#F59E0B]",
  },

  // Cloud, Media & DevOps
  docker: { icon: SiDocker, className: "text-[#2496ED]" },
  aws: AWS_ENTRY,
  "aws ec2": AWS_ENTRY,
  linux: { icon: SiLinux, className: "text-[#CA8A04] dark:text-[#FCC624]" },
  vercel: { icon: SiVercel, className: "text-zinc-900 dark:text-white" },
  imagekit: {
    icon: ImageIcon,
    className: "text-[#0052CC] dark:text-[#2563EB]",
  },

  // AI & Tools
  git: { icon: SiGit, className: "text-[#F05032]" },
  github: GITHUB_ENTRY,
  "git & github": GITHUB_ENTRY,
  "vs code": { icon: VscVscode, className: "text-[#007ACC]" },
  postman: { icon: SiPostman, className: "text-[#FF6C37]" },
  npm: { icon: SiNpm, className: "text-[#CB3837]" },
  vite: { icon: SiVite, className: "text-[#646CFF]" },
  "chrome devtools": { icon: SiGooglechrome, className: "text-[#4285F4]" },
  antigravity: {
    icon: Rocket,
    className: "text-[#0284C7] dark:text-[#38BDF8]",
  },
  chatgpt: OPENAI_ENTRY,
  "ai / llm apis": OPENAI_ENTRY,
  "tmdb api": { icon: SiThemoviedatabase, className: "text-[#01B4E4]" },
};

export function getTechIcon(
  tag: string,
  sizeClassName = "w-3.5 h-3.5",
): ReactNode {
  const entry = TECH_ICON_MAP[tag.trim().toLowerCase()];
  if (!entry) return null;

  const Icon = entry.icon;
  return (
    <Icon
      aria-hidden="true"
      className={`${sizeClassName} shrink-0 ${entry.className}`}
    />
  );
}
