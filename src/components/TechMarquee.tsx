import { getTechIcon } from "@/utils/techIcons";

const MARQUEE_ITEMS: readonly string[] = [
  "JavaScript",
  "TypeScript",
  "React.js",
  "Next.js",
  "Node.js",
  "Express.js",
  "Socket.IO",
  "Webhooks",
  "MongoDB",
  "PostgreSQL",
  "JWT",
  "Clerk",
  "Zustand",
  "Docker",
  "AWS EC2",
  "Linux",
  "Vercel",
  "ImageKit",
  "Python",
  "FastAPI",
  "Git",
  "Antigravity",
  "ChatGPT",
];

export default function TechMarquee() {
  const renderTrack = (copyKey: string, hidden: boolean) => (
    <div
      key={copyKey}
      aria-hidden={hidden}
      className="flex shrink-0 items-center gap-6 pr-6"
    >
      {MARQUEE_ITEMS.map((label) => (
        <div
          key={`${copyKey}-${label}`}
          className="inline-flex items-center gap-2 text-xs font-mono text-slate-700 dark:text-zinc-300 whitespace-nowrap"
        >
          {getTechIcon(label, "w-3.5 h-3.5")}
          <span>{label}</span>
          <span className="text-slate-300 dark:text-zinc-700 ml-3">·</span>
        </div>
      ))}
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

          <div className="flex w-max animate-[marquee-scroll_34s_linear_infinite] group-hover:[animation-play-state:paused] motion-reduce:animate-none">
            {renderTrack("a", false)}
            {renderTrack("b", true)}
          </div>
        </div>
      </div>
    </section>
  );
}
