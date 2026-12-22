import { coreConcepts, techStack } from "@/data/portfolio";
import { getTechIcon } from "@/utils/techIcons";

export default function TechStack() {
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
            {techStack.map((skill) => (
              <li key={skill.name}>
                <span
                  title={skill.category}
                  className="inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-xs sm:text-sm font-medium text-slate-800 dark:text-zinc-200 bg-slate-100/85 dark:bg-zinc-950/75 border border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/25 hover:bg-white dark:hover:bg-white/[0.06] transition-all duration-200 hover:-translate-y-0.5"
                >
                  {getTechIcon(skill.name, "w-[15px] h-[15px]")}
                  <span>{skill.name}</span>
                </span>
              </li>
            ))}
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
