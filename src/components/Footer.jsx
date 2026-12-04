import React from "react";
import { profile } from "../data/portfolio";

const Footer = () => {
  return (
    <footer className="relative z-10 py-10 border-t border-white/[0.08] bg-transparent">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#656872]">
        <div className="flex items-center gap-2">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="font-semibold text-[#F5F5F7]"
          >
            {profile.monogram}
          </a>
          <span className="text-white/15">—</span>
          <span>{profile.name}</span>
        </div>

        <div>
          <span>&copy; {profile.year} · Designed with clarity &amp; depth.</span>
        </div>

        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="hover:text-[#D6C795] transition-colors inline-flex items-center gap-1 font-mono text-[11px]"
        >
          <span>Back to top</span>
          <span>↑</span>
        </button>
      </div>
    </footer>
  );
};

export default Footer;
