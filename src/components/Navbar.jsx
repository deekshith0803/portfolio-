import React, { useState, useEffect } from "react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileMenuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0E1013]/90 backdrop-blur-md border-b border-white/[0.08] py-3.5"
          : "bg-[#0E1013]/70 backdrop-blur-sm border-b border-transparent py-4 sm:py-5"
      }`}
    >
      <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-20 2xl:px-24 flex items-center justify-between">
        {/* Minimal DK. Wordmark */}
        <a
          href="#home"
          className="text-lg font-semibold tracking-tight text-[#F5F5F7] hover:text-[#D6C795] transition-colors focus-visible:rounded"
          aria-label="Deekshith M — Home"
        >
          DK.
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Main Navigation">
          <ul className="flex items-center gap-7">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="text-sm font-medium text-[#9CA0AC] hover:text-[#F5F5F7] transition-colors focus-visible:rounded"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          <div className="h-4 w-px bg-white/10" />

          {/* Understated Contact CTA */}
          <a
            href="#contact"
            className="text-xs font-medium px-4 py-1.5 rounded-full border border-white/15 bg-white/[0.05] text-[#F5F5F7] hover:border-[#D6C795] hover:text-[#D6C795] hover:bg-[#D6C795]/10 transition-all shadow-sm focus-visible:rounded-full"
          >
            Get in touch
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden flex flex-col justify-center items-center w-9 h-9 rounded-md border border-white/15 bg-[#15171C] text-[#F5F5F7] focus-visible:rounded"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
        >
          <span
            className={`w-4 h-[1.5px] bg-[#F5F5F7] transition-transform duration-200 ${
              mobileMenuOpen ? "rotate-45 translate-y-[3px]" : "-translate-y-[2px]"
            }`}
          />
          <span
            className={`w-4 h-[1.5px] bg-[#F5F5F7] transition-transform duration-200 ${
              mobileMenuOpen ? "-rotate-45 -translate-y-[1.5px]" : "translate-y-[2px]"
            }`}
          />
        </button>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`md:hidden fixed inset-x-0 top-full bg-[#0E1013]/98 border-b border-white/[0.08] px-6 py-6 shadow-2xl transition-all duration-200 ${
          mobileMenuOpen
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-2 pointer-events-none"
        }`}
      >
        <ul className="flex flex-col gap-4 mb-6">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block text-base font-medium text-[#F5F5F7] hover:text-[#D6C795] transition-colors py-1"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          onClick={() => setMobileMenuOpen(false)}
          className="inline-flex items-center justify-center w-full text-xs font-medium py-2.5 rounded-full border border-white/15 bg-white/[0.05] text-[#F5F5F7] hover:border-[#D6C795] hover:text-[#D6C795] hover:bg-[#D6C795]/10 transition-colors shadow-sm"
        >
          Get in touch
        </a>
      </div>
    </header>
  );
};

export default Navbar;
