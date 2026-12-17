import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  BookOpen,
  Briefcase,
  ChevronDown,
  FileText,
  FolderKanban,
  Home,
  Moon,
  Snowflake,
  Sparkles,
  Sun,
  User,
} from "lucide-react";
import { useTheme } from "@/context/ThemeContext";

interface NavbarProps {
  onOpenResume: () => void;
}

export default function Navbar({ onOpenResume }: NavbarProps) {
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const [moreOpen, setMoreOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");
  const moreRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (location.pathname !== "/") return undefined;

    const sectionIds = ["home", "projects", "experience"];
    const onScroll = () => {
      const offset = window.scrollY + window.innerHeight * 0.35;
      for (let i = sectionIds.length - 1; i >= 0; i -= 1) {
        const id = sectionIds[i];
        if (!id) continue;
        const el = document.getElementById(id);
        if (el && el.offsetTop <= offset) {
          setActiveSection(id);
          break;
        }
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [location.pathname]);

  useEffect(() => {
    if (!moreOpen) return undefined;
    const onClickOutside = (event: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(event.target as Node)) {
        setMoreOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMoreOpen(false);
    };
    window.addEventListener("mousedown", onClickOutside);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("mousedown", onClickOutside);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [moreOpen]);

  const navigateToHomeSection = (sectionId: string) => {
    setMoreOpen(false);
    setActiveSection(sectionId);

    if (location.pathname === "/") {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }

    navigate("/", { state: { scrollTo: sectionId } });
  };

  const isHomeRoute = location.pathname === "/";
  const isAboutRoute = location.pathname === "/about";
  const isMoreRoute =
    location.pathname === "/hire-me" || location.pathname.startsWith("/blog");

  const pillClass = (active: boolean) =>
    `flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-full text-xs font-medium transition-all duration-200 ${
      active
        ? "bg-slate-900 text-white dark:bg-white/20 dark:text-white shadow-sm dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]"
        : "text-slate-600 hover:text-slate-900 hover:bg-slate-900/5 dark:text-zinc-300 dark:hover:text-white dark:hover:bg-white/10"
    }`;

  return (
    <>
      {/* Minimal Top-Left Brand Wordmark */}
      <Link
        to="/"
        onClick={() => navigateToHomeSection("home")}
        className="fixed top-4 sm:top-5 left-4 sm:left-6 z-40 inline-flex items-center gap-2 px-3 py-1.5 rounded-full backdrop-blur-md bg-white/80 dark:bg-white/[0.06] border border-slate-200/90 dark:border-white/15 text-sm font-semibold tracking-tight text-slate-900 dark:text-white hover:bg-white dark:hover:bg-white/10 transition-colors shadow-[0_4px_20px_rgba(0,0,0,0.08)] dark:shadow-[0_4px_20px_rgba(0,0,0,0.35)]"
      >
        <Snowflake
          className="w-3.5 h-3.5 text-sky-500 dark:text-sky-200"
          aria-hidden="true"
        />
        <span>Deekshith</span>
        <span
          aria-hidden="true"
          className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400"
        />
      </Link>

      {/* Standalone Top-Right Theme Toggle */}
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={
          theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
        }
        title={
          theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
        }
        className="fixed top-4 sm:top-5 right-4 sm:right-6 z-40 flex items-center justify-center w-9 h-9 rounded-full backdrop-blur-md bg-white/80 dark:bg-white/[0.06] border border-slate-200/90 dark:border-white/15 text-slate-700 dark:text-zinc-200 hover:bg-white dark:hover:bg-white/15 transition-colors shadow-[0_4px_20px_rgba(0,0,0,0.08)] dark:shadow-[0_4px_20px_rgba(0,0,0,0.35)]"
      >
        {theme === "dark" ? (
          <Sun className="w-4 h-4 text-amber-300" aria-hidden="true" />
        ) : (
          <Moon className="w-4 h-4 text-slate-700" aria-hidden="true" />
        )}
      </button>

      {/* Centered Floating Pill Glassmorphism Navbar */}
      <header className="fixed bottom-4 md:bottom-auto md:top-5 left-1/2 -translate-x-1/2 z-40 w-[88%] max-w-[380px] sm:w-auto sm:max-w-none">
        <nav
          aria-label="Primary Navigation"
          className="relative w-full sm:w-auto flex items-center justify-between px-4 py-1.5 sm:justify-center sm:gap-1 sm:px-6 sm:py-1.5 rounded-full backdrop-blur-md bg-white/80 dark:bg-white/10 border border-slate-200/90 dark:border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.12)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
        >
          <button
            type="button"
            onClick={() => navigateToHomeSection("home")}
            aria-label="Home"
            title="Home"
            className={pillClass(isHomeRoute && activeSection === "home")}
          >
            <Home className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="hidden lg:inline whitespace-nowrap">Home</span>
          </button>

          <Link
            to="/about"
            onClick={() => setMoreOpen(false)}
            aria-label="About"
            title="About"
            className={pillClass(isAboutRoute)}
          >
            <User className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="hidden lg:inline whitespace-nowrap">About</span>
          </Link>

          <button
            type="button"
            onClick={() => navigateToHomeSection("projects")}
            aria-label="Projects"
            title="Projects"
            className={pillClass(isHomeRoute && activeSection === "projects")}
          >
            <FolderKanban className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="hidden lg:inline whitespace-nowrap">Projects</span>
          </button>

          <button
            type="button"
            onClick={() => navigateToHomeSection("experience")}
            aria-label="Experience"
            title="Experience"
            className={pillClass(isHomeRoute && activeSection === "experience")}
          >
            <Briefcase className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="hidden lg:inline whitespace-nowrap">
              Experience
            </span>
          </button>

          {/* More Dropdown */}
          <div ref={moreRef} className="relative">
            <button
              type="button"
              onClick={() => setMoreOpen((prev) => !prev)}
              aria-expanded={moreOpen}
              aria-haspopup="menu"
              aria-label="More navigation options"
              className={pillClass(moreOpen || isMoreRoute)}
            >
              <span>More</span>
              <ChevronDown
                aria-hidden="true"
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  moreOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {moreOpen && (
              <div
                role="menu"
                aria-label="More menu"
                className="absolute right-0 bottom-full mb-3 md:bottom-auto md:top-full md:mt-3 w-44 max-w-[calc(100vw-2rem)] rounded-xl backdrop-blur-md bg-white/95 dark:bg-zinc-950/90 border border-slate-200 dark:border-white/15 p-1.5 shadow-xl"
              >
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setMoreOpen(false);
                    onOpenResume();
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-slate-700 dark:text-zinc-200 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
                >
                  <FileText className="w-3.5 h-3.5 text-sky-500 dark:text-sky-200" />
                  <span>Resume</span>
                </button>

                <Link
                  to="/blog"
                  role="menuitem"
                  onClick={() => setMoreOpen(false)}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-slate-700 dark:text-zinc-200 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
                >
                  <BookOpen className="w-3.5 h-3.5 text-amber-500 dark:text-amber-300" />
                  <span>Blog</span>
                </Link>

                <Link
                  to="/hire-me"
                  role="menuitem"
                  onClick={() => setMoreOpen(false)}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-slate-700 dark:text-zinc-200 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5 text-emerald-500 dark:text-emerald-400" />
                  <span>Hire Me</span>
                </Link>
              </div>
            )}
          </div>
        </nav>
      </header>
    </>
  );
}
