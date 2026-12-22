import Link from "next/link";
import { ArrowLeft, Snowflake } from "lucide-react";

export default function NotFound() {
  return (
    <div className="bg-transparent pt-28 sm:pt-32 pb-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <section className="rounded-2xl bg-white/75 dark:bg-zinc-950/65 backdrop-blur-md border border-slate-200/80 dark:border-white/10 p-8 sm:p-12 text-center shadow-sm dark:shadow-none">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 dark:bg-white/[0.05] border border-slate-200 dark:border-white/15 text-xs font-mono text-slate-700 dark:text-zinc-300 mb-4">
            <Snowflake
              className="w-3.5 h-3.5 text-sky-500 dark:text-sky-200"
              aria-hidden="true"
            />
            <span>404 · Route Not Found</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white mb-3">
            Page Not Found
          </h1>

          <p className="text-sm sm:text-base text-slate-600 dark:text-zinc-400 max-w-md mx-auto leading-relaxed mb-7">
            The page you&apos;re looking for doesn&apos;t exist or may have been
            moved. Head back home to explore my projects and background.
          </p>

          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-slate-900 text-white dark:bg-white dark:text-[#060608] text-xs font-semibold hover:bg-slate-800 dark:hover:bg-zinc-200 transition-colors"
          >
            <ArrowLeft
              className="w-3.5 h-3.5 text-sky-300 dark:text-sky-600"
              aria-hidden="true"
            />
            <span>Back to Home</span>
          </Link>
        </section>
      </div>
    </div>
  );
}
