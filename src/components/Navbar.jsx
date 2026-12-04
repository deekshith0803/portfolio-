import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navItems = [
  { label: "Home", id: "home" },
  { label: "Projects", id: "projects" },
  { label: "Stack", id: "stack" },
  { label: "About", id: "about" },
  { label: "Contact", id: "contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);

      const offset = window.scrollY + window.innerHeight * 0.35;
      for (let i = navItems.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(navItems[i].id);
        if (el && el.offsetTop <= offset) {
          setActiveId(navItems[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#090A0E]/85 backdrop-blur-xl border-b border-white/[0.08] py-3.5"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        <a
          href="#home"
          onClick={(e) => scrollToSection(e, "home")}
          className="text-lg font-semibold tracking-tight text-[#F5F5F7] hover:text-[#D6C795] transition-colors"
          aria-label="Deekshith M — Home"
        >
          DK<span className="text-[#D6C795]">.</span>
        </a>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Primary Navigation">
          <ul className="flex items-center gap-7">
            {navItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => scrollToSection(e, item.id)}
                    className={`text-sm transition-colors ${
                      isActive
                        ? "text-[#F5F5F7] font-medium"
                        : "text-[#9CA0AC] hover:text-[#F5F5F7]"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <a
            href="#contact"
            onClick={(e) => scrollToSection(e, "contact")}
            className="text-xs font-medium px-4 py-2 rounded-full border border-[#D6C795]/35 bg-[#D6C795]/10 text-[#EAE0BA] hover:bg-[#D6C795] hover:text-[#090A0E] transition-all"
          >
            Get in Touch
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="md:hidden w-9 h-9 rounded-full border border-white/15 bg-white/[0.04] flex items-center justify-center text-[#F5F5F7]"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="md:hidden absolute inset-x-0 top-full bg-[#090A0E]/95 backdrop-blur-xl border-b border-white/[0.08] px-6 py-6 shadow-2xl">
          <ul className="flex flex-col gap-4 mb-5">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => scrollToSection(e, item.id)}
                  className="block text-base font-medium text-[#F5F5F7] hover:text-[#D6C795]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            onClick={(e) => scrollToSection(e, "contact")}
            className="inline-flex items-center justify-center w-full py-2.5 rounded-full bg-[#D6C795] text-[#090A0E] text-xs font-semibold"
          >
            Get in Touch
          </a>
        </div>
      )}
    </header>
  );
};

export default Navbar;
