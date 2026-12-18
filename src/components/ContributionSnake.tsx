"use client";

import { useState } from "react";
import { useTheme } from "@/context/ThemeContext";

const DARK_PACMAN_SVG =
  "https://raw.githubusercontent.com/RikuSato0/RikuSato0/output/pacman-contribution-graph-dark.svg";
const LIGHT_PACMAN_SVG =
  "https://raw.githubusercontent.com/RikuSato0/RikuSato0/output/pacman-contribution-graph.svg";

export default function ContributionSnake() {
  const { theme } = useTheme();
  const [failed, setFailed] = useState(false);

  const src = theme === "dark" ? DARK_PACMAN_SVG : LIGHT_PACMAN_SVG;

  return (
    <section
      aria-label="Animated contribution graph visualization"
      className="bg-transparent py-6"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="rounded-xl bg-white/75 dark:bg-zinc-950/65 backdrop-blur-md border border-slate-200/80 dark:border-white/10 p-5 sm:p-6 shadow-sm dark:shadow-none">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-slate-500 dark:text-zinc-400">
                Interactive Visual
              </p>
            </div>

            <span className="text-xs font-mono text-slate-500 dark:text-zinc-400">
              Pac-Man Graph
            </span>
          </div>

          {!failed ? (
            <div className="overflow-hidden rounded-lg border border-slate-200/80 dark:border-white/10 bg-slate-100/60 dark:bg-black/30 p-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                key={theme}
                src={src}
                alt="Animated Pac-Man GitHub contribution graph visualization"
                loading="lazy"
                onError={() => setFailed(true)}
                className="w-full h-auto rounded-lg"
              />
            </div>
          ) : (
            <p className="text-xs font-mono text-slate-500 dark:text-zinc-400 py-6 text-center rounded-lg border border-dashed border-slate-300 dark:border-white/10">
              Animated contribution graph preview unavailable offline.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
