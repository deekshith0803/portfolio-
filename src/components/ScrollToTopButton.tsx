"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export default function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 360);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Scroll to top"
      title="Scroll to top"
      className="fixed bottom-20 md:bottom-6 right-6 z-40 w-10 h-10 rounded-full backdrop-blur-md bg-white/85 dark:bg-zinc-950/75 border border-slate-200/90 dark:border-white/15 text-slate-700 dark:text-zinc-200 hover:bg-white dark:hover:bg-white/15 hover:text-slate-900 dark:hover:text-white flex items-center justify-center shadow-[0_6px_24px_rgba(0,0,0,0.12)] dark:shadow-[0_6px_24px_rgba(0,0,0,0.45)] transition-all duration-200 hover:-translate-y-0.5"
    >
      <ArrowUp
        className="w-4 h-4 text-sky-600 dark:text-sky-400"
        aria-hidden="true"
      />
    </button>
  );
}
