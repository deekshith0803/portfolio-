import { SocialIcon } from "@/components/SocialIcon";
import { profile } from "@/data/portfolio";

interface SupportCardProps {
  embedded?: boolean;
}

export default function SupportCard({ embedded = false }: SupportCardProps) {
  const card = (
    <div className="rounded-xl bg-white/75 dark:bg-zinc-950/65 backdrop-blur-md border border-slate-200/80 dark:border-white/10 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm dark:shadow-none">
      <p className="font-handwriting text-base sm:text-lg text-slate-700 dark:text-zinc-300 leading-relaxed">
        Enjoying my projects or technical notes? You can support my work with a
        coffee.
      </p>

      <a
        href={profile.buyMeACoffeeUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Buy Me a Coffee"
        className="group self-start sm:self-center shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100/85 dark:bg-white/[0.05] border border-slate-200 dark:border-white/15 text-xs font-medium text-slate-800 dark:text-zinc-200 hover:border-amber-400/60 dark:hover:border-[#FFDD00]/50 hover:bg-[#FFDD00]/15 dark:hover:bg-[#FFDD00]/10 hover:text-slate-900 dark:hover:text-white transition-colors"
      >
        <SocialIcon kind="buymeacoffee" className="w-4 h-4" />
        <span>Buy me a coffee</span>
      </a>
    </div>
  );

  if (embedded) {
    return card;
  }

  return (
    <section aria-label="Support my work" className="bg-transparent py-3">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">{card}</div>
    </section>
  );
}
