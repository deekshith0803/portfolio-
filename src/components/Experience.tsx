import { Briefcase } from "lucide-react";
import { experiences } from "@/data/portfolio";

export default function Experience() {
  return (
    <section id="experience" className="bg-transparent py-6 scroll-mt-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="mb-4">
          <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-slate-500 dark:text-zinc-400">
            Training &amp; Practice
          </p>
          <h2 className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-white mt-0.5">
            Experience
          </h2>
        </div>

        <div className="space-y-4">
          {experiences.map((item) => (
            <article
              key={item.id}
              className="rounded-xl bg-white/75 dark:bg-zinc-950/65 backdrop-blur-md border border-slate-200/80 dark:border-white/10 p-5 sm:p-6 shadow-sm dark:shadow-none"
            >
              <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-white/[0.05] border border-slate-200 dark:border-white/10 flex items-center justify-center shrink-0">
                    <Briefcase
                      className="w-4 h-4 text-slate-700 dark:text-zinc-200"
                      aria-hidden="true"
                    />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                      {item.role}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-zinc-400">
                      {item.organization}
                    </p>
                  </div>
                </div>

                <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300">
                  {item.period}
                </span>
              </div>

              <ul className="space-y-1.5 text-sm text-slate-600 dark:text-zinc-400 list-disc list-inside">
                {item.bullets.map((bullet) => (
                  <li key={bullet} className="leading-relaxed">
                    {bullet}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
