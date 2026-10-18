import React from "react";

const Footer = () => {
  return (
    <footer className="py-12 border-t border-white/[0.08] bg-[#0E1013]">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#656872]">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-[#F5F5F7]">DK.</span>
          <span className="text-white/10">—</span>
          <span>Deekshith M</span>
        </div>

        <div>
          <span>&copy; {new Date().getFullYear()} • Designed with precision & restraint.</span>
        </div>

        <div>
          <a
            href="#home"
            className="hover:text-[#D6C795] transition-colors inline-flex items-center gap-1 font-mono text-[11px]"
          >
            <span>Back to top</span>
            <span>↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
