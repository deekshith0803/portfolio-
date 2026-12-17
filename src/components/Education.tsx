import { GraduationCap } from "lucide-react";
import { educationList } from "@/data/portfolio";

export default function Education() {
  return (
    <section id="education" className="bg-transparent py-6 scroll-mt-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="mb-4">
          <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-slate-500 dark:text-zinc-400">
            Academic Background
          </p>
          <h2 className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-white mt-0.5">
            Education
          </h2>
        </div>

        <div className="flex flex-col gap-5">
          {educationList.map((edu) => (
            <article
              key={edu.id}
              className="rounded-xl bg-white/75 dark:bg-zinc-950/65 backdrop-blur-md border border-slate-200/80 dark:border-white/10 p-5 flex flex-col justify-between gap-3 shadow-sm dark:shadow-none"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-white/[0.05] border border-slate-200 dark:border-white/10 flex items-center justify-center shrink-0">
                    <GraduationCap
                      className="w-4 h-4 text-slate-700 dark:text-zinc-200"
                      aria-hidden="true"
                    />
                  </div>
                  <span className="text-xs font-mono text-slate-500 dark:text-zinc-400">
                    {edu.period}
                  </span>
                </div>

                <h3 className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white leading-snug mb-1">
                  {edu.degree}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
                  {edu.institution}
                </p>
              </div>

              {edu.detail && (
                <p className="text-xs font-mono text-slate-500 dark:text-zinc-400 pt-2 border-t border-slate-200/80 dark:border-white/10">
                  {edu.detail}
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
