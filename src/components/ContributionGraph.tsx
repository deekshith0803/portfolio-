"use client";

import { ArrowUpRight } from "lucide-react";
import { GitHubCalendar } from "react-github-calendar";
import { SocialIcon } from "@/components/SocialIcon";
import { useTheme } from "@/context/ThemeContext";
import { profile } from "@/data/portfolio";

export default function ContributionGraph() {
  const { theme } = useTheme();

  return (
    <section
      aria-label="GitHub contribution activity"
      className="bg-transparent py-6"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="rounded-xl overflow-hidden bg-white/75 dark:bg-zinc-950/65 backdrop-blur-md border border-slate-200/80 dark:border-white/10 p-5 sm:p-6 shadow-sm dark:shadow-none">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-slate-500 dark:text-zinc-400">
                GitHub Activity
              </p>
              <h2 className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-white mt-0.5">
                Contribution Graph
              </h2>
            </div>

            <a
              href={profile.githubProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-xs font-mono text-slate-700 dark:text-zinc-300 hover:text-slate-900 dark:hover:text-white hover:border-slate-300 dark:hover:border-white/25 transition-colors"
            >
              <SocialIcon kind="github" className="w-3.5 h-3.5" />
              <span>@deekshith0803</span>
              <ArrowUpRight
                className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400"
                aria-hidden="true"
              />
            </a>
          </div>

          <div className="overflow-x-auto pb-1">
            <div className="min-w-[640px] flex justify-center text-slate-700 dark:text-zinc-300">
              <GitHubCalendar
                username="deekshith0803"
                colorScheme={theme}
                blockSize={11}
                blockMargin={4}
                fontSize={12}
                theme={{
                  light: ["#E2E8F0", "#9BE9A8", "#40C463", "#30A14E", "#216E39"],
                  dark: ["#161B22", "#0E4429", "#006D32", "#26A641", "#39D353"],
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
