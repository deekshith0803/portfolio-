import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Cloud,
  Code2,
  GraduationCap,
  Layers,
  MapPin,
  Snowflake,
  Terminal,
} from "lucide-react";
import SupportCard from "@/components/SupportCard";
import { coreConcepts, profile } from "@/data/portfolio";
import { getTechIcon } from "@/utils/techIcons";

const ABOUT_DESCRIPTION =
  "BCA graduate from Kerala, India and former Futura Labs MERN Stack intern sharing my self-learning journey building real-world apps like LearnHub, Task Manager App, and CineTrack.";

export const metadata: Metadata = {
  title: "About",
  description: ABOUT_DESCRIPTION,
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    url: "/about",
    title: "About | Deekshith M",
    description: ABOUT_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: "About | Deekshith M",
    description: ABOUT_DESCRIPTION,
  },
};

interface SkillGroup {
  title: string;
  description: string;
  items: readonly string[];
  icon: typeof Code2;
  iconBg: string;
  iconColor: string;
}

const SKILL_GROUPS: readonly SkillGroup[] = [
  {
    title: "Frontend & State",
    description:
      "Building responsive, accessible interfaces with component modularity and predictable state.",
    items: [
      "React.js",
      "TypeScript",
      "Next.js",
      "Redux Toolkit",
      "Zustand",
      "Tailwind CSS",
      "Formik",
      "Bootstrap",
    ],
    icon: Layers,
    iconBg: "bg-sky-500/10 border-sky-500/25",
    iconColor: "text-sky-600 dark:text-sky-400",
  },
  {
    title: "Backend, Realtime & Auth",
    description:
      "Designing RESTful APIs, real-time sockets, webhooks, secure auth flows, and schema models.",
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "Socket.IO",
      "Webhooks",
      "JWT",
      "Clerk",
      "MongoDB",
      "PostgreSQL",
    ],
    icon: Terminal,
    iconBg: "bg-emerald-500/10 border-emerald-500/25",
    iconColor: "text-emerald-600 dark:text-emerald-400",
  },
  {
    title: "Cloud, Media, DevOps & AI Tools",
    description:
      "Exploring containerization, cloud hosting, media delivery, deployments, and practical AI-assisted workflows.",
    items: [
      "AWS EC2",
      "Docker",
      "Linux",
      "Vercel",
      "ImageKit",
      "Git & GitHub",
      "Postman",
      "Python",
      "Antigravity",
      "ChatGPT",
    ],
    icon: Cloud,
    iconBg: "bg-amber-500/10 border-amber-500/25",
    iconColor: "text-amber-600 dark:text-amber-400",
  },
];

const JOURNEY_HIGHLIGHTS = [
  {
    title: "MERN Stack Intern — Futura Labs",
    period: "2026",
    detail:
      "Completed MERN stack internship focused on React.js, Node.js, Express.js, MongoDB, JavaScript, and building practical full-stack applications.",
    icon: Briefcase,
    iconBg: "bg-emerald-500/10 border-emerald-500/25",
    iconColor: "text-emerald-600 dark:text-emerald-400",
  },
  {
    title: "Bachelor of Computer Applications (BCA) — Kannur University",
    period: "2026 · Kerala, India",
    detail:
      "Completed BCA coursework at Pilathara Co-operative Arts & Science College, building a strong foundation in algorithms, DBMS, OS, networking, and web technology.",
    icon: GraduationCap,
    iconBg: "bg-indigo-500/10 border-indigo-500/25",
    iconColor: "text-indigo-600 dark:text-indigo-400",
  },
] as const;

export default function AboutPage() {
  return (
    <div className="bg-transparent pt-24 sm:pt-28 pb-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-6">
        {/* Intro Card */}
        <section className="rounded-2xl bg-white/75 dark:bg-zinc-950/65 backdrop-blur-md border border-slate-200/80 dark:border-white/10 p-6 sm:p-8 shadow-sm dark:shadow-none">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 dark:bg-white/[0.05] border border-slate-200 dark:border-white/15 text-xs font-mono text-slate-700 dark:text-zinc-300 mb-4">
            <Snowflake
              className="w-3.5 h-3.5 text-sky-500 dark:text-sky-200"
              aria-hidden="true"
            />
            <span>About Deekshith M</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">
            Full-Stack Builder Focused on Clean Code &amp; Practical Systems
          </h1>

          <div className="space-y-4 text-sm sm:text-[15px] text-slate-700 dark:text-zinc-300 leading-relaxed">
            <p>
              I&apos;m{" "}
              <strong className="text-slate-900 dark:text-white">
                {profile.name}
              </strong>
              , a MERN Stack and TypeScript developer based in{" "}
              <strong className="text-slate-900 dark:text-white">
                {profile.location}
              </strong>
              . Having completed my BCA coursework in Kerala, I enjoy turning
              product ideas into responsive, deployed web applications.
            </p>
            <p>
              My core formal internship was as a{" "}
              <strong className="text-slate-900 dark:text-white">
                MERN Stack Intern at Futura Labs
              </strong>
              . Everything else I work with—including TypeScript, PostgreSQL,
              Docker, AWS EC2, and AI/LLM integrations—is self-taught through
              hands-on projects and personal repositories on GitHub.
            </p>
          </div>

          <div className="mt-6 pt-5 border-t border-slate-200/80 dark:border-white/10 flex flex-wrap items-center justify-between gap-4">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-zinc-400">
              <MapPin
                className="w-3.5 h-3.5 text-rose-500 dark:text-rose-400"
                aria-hidden="true"
              />
              <span>
                Kannur, Kerala, India · Open to Remote &amp; On-site roles
              </span>
            </div>

            <Link
              href="/hire-me"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 text-white dark:bg-white dark:text-[#060608] text-xs font-semibold hover:bg-slate-800 dark:hover:bg-zinc-200 transition-colors"
            >
              <span>Hire Me</span>
              <ArrowRight
                className="w-3.5 h-3.5 text-emerald-300 dark:text-emerald-600"
                aria-hidden="true"
              />
            </Link>
          </div>
        </section>

        {/* Journey & Experience Breakdown */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-white">
            Experience &amp; Academic Background
          </h2>

          <div className="space-y-4">
            {JOURNEY_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="rounded-xl bg-white/75 dark:bg-zinc-950/65 backdrop-blur-md border border-slate-200/80 dark:border-white/10 p-5 sm:p-6 shadow-sm dark:shadow-none"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                    <div className="flex items-center gap-2.5">
                      <div
                        className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 ${item.iconBg}`}
                      >
                        <Icon
                          className={`w-4 h-4 ${item.iconColor}`}
                          aria-hidden="true"
                        />
                      </div>
                      <h3 className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white">
                        {item.title}
                      </h3>
                    </div>
                    <span className="text-xs font-mono text-slate-500 dark:text-zinc-400">
                      {item.period}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
                    {item.detail}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        {/* Expanded Skills & Workflow */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-white">
            Skills, Tools &amp; Workflow
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {SKILL_GROUPS.map((group) => {
              const Icon = group.icon;
              return (
                <article
                  key={group.title}
                  className="rounded-xl bg-white/75 dark:bg-zinc-950/65 backdrop-blur-md border border-slate-200/80 dark:border-white/10 p-5 flex flex-col justify-between gap-4 shadow-sm dark:shadow-none"
                >
                  <div>
                    <div
                      className={`w-8 h-8 rounded-lg border flex items-center justify-center mb-3 ${group.iconBg}`}
                    >
                      <Icon
                        className={`w-4 h-4 ${group.iconColor}`}
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-1.5">
                      {group.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed mb-4">
                      {group.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-200/80 dark:border-white/10">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] text-slate-700 dark:text-zinc-300"
                      >
                        {getTechIcon(skill, "w-3.5 h-3.5")}
                        <span>{skill}</span>
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>

          <div className="rounded-xl bg-white/75 dark:bg-zinc-950/65 backdrop-blur-md border border-slate-200/80 dark:border-white/10 p-5 flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-zinc-400 mr-1">
              Engineering Focus:
            </span>
            {coreConcepts.map((concept) => (
              <span
                key={concept}
                className="px-2.5 py-1 rounded-md text-xs font-mono bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-slate-700 dark:text-zinc-300"
              >
                {concept}
              </span>
            ))}
          </div>
        </section>

        <SupportCard embedded />
      </div>
    </div>
  );
}
