import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import DotMatrixBackground from "@/components/DotMatrixBackground";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import OwlCompanion from "@/components/OwlCompanion";
import ResumeModal from "@/components/ResumeModal";
import ScrollToTopButton from "@/components/ScrollToTopButton";
import WinterSnow from "@/components/WinterSnow";
import { ThemeProvider } from "@/context/ThemeContext";
import AboutPage from "@/pages/AboutPage";
import BlogPage from "@/pages/BlogPage";
import BlogPostPage from "@/pages/BlogPostPage";
import HireMePage from "@/pages/HireMePage";
import HomePage from "@/pages/HomePage";
import NotFoundPage from "@/pages/NotFoundPage";

function ScrollToTopOnRouteChange() {
  const { pathname, state } = useLocation();

  useEffect(() => {
    const navState = state as { scrollTo?: string } | null;
    if (!navState?.scrollTo) {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, [pathname, state]);

  return null;
}

function PortfolioShell() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div className="min-h-screen overflow-x-hidden bg-transparent text-slate-900 dark:text-[#F5F5F7] relative">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-full focus:bg-slate-900 focus:text-white dark:focus:bg-white dark:focus:text-[#060608] focus:text-xs focus:font-semibold"
      >
        Skip to content
      </a>

      <DotMatrixBackground />
      <WinterSnow />
      <OwlCompanion />
      <ScrollToTopOnRouteChange />

      <div className="relative z-10 bg-transparent flex flex-col min-h-screen">
        <Navbar onOpenResume={() => setResumeOpen(true)} />
        <main id="main-content" className="bg-transparent flex-1 pb-16 md:pb-4">
          <Routes>
            <Route
              path="/"
              element={<HomePage onOpenResume={() => setResumeOpen(true)} />}
            />
            <Route path="/about" element={<AboutPage />} />
            <Route
              path="/hire-me"
              element={<HireMePage onOpenResume={() => setResumeOpen(true)} />}
            />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<BlogPostPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
      </div>

      <ScrollToTopButton />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <PortfolioShell />
      </BrowserRouter>
    </ThemeProvider>
  );
}
