"use client";

import { useState, type ReactNode } from "react";
import DotMatrixBackground from "@/components/DotMatrixBackground";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import OwlCompanion from "@/components/OwlCompanion";
import ResumeModal from "@/components/ResumeModal";
import ScrollToTopButton from "@/components/ScrollToTopButton";
import WinterSnow from "@/components/WinterSnow";
import { ResumeProvider } from "@/context/ResumeContext";

export default function PortfolioShell({ children }: { children: ReactNode }) {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <ResumeProvider onOpenResume={() => setResumeOpen(true)}>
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

        <div className="relative z-10 bg-transparent flex flex-col min-h-screen">
          <Navbar />
          <main id="main-content" className="bg-transparent flex-1 pb-16 md:pb-4">
            {children}
          </main>
          <Footer />
        </div>

        <ScrollToTopButton />
        <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      </div>
    </ResumeProvider>
  );
}
