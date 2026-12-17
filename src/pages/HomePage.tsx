import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Contact from "@/components/Contact";
import ContributionGraph from "@/components/ContributionGraph";
import ContributionSnake from "@/components/ContributionSnake";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Hero from "@/components/Hero";
import MiniTerminal from "@/components/MiniTerminal";
import Projects from "@/components/Projects";
import SupportCard from "@/components/SupportCard";
import TechMarquee from "@/components/TechMarquee";
import TechStack from "@/components/TechStack";

interface HomePageProps {
  onOpenResume: () => void;
}

export default function HomePage({ onOpenResume }: HomePageProps) {
  const location = useLocation();

  useEffect(() => {
    const state = location.state as { scrollTo?: string } | null;
    if (!state?.scrollTo) return;

    const targetId = state.scrollTo;
    const timer = window.setTimeout(() => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 60);

    return () => window.clearTimeout(timer);
  }, [location.state]);

  return (
    <>
      <Hero onOpenResume={onOpenResume} />
      <TechStack />
      <ContributionGraph />
      <Projects />
      <SupportCard />
      <Experience />
      <Education />
      <MiniTerminal />
      <Contact />
      <TechMarquee />
      <ContributionSnake />
    </>
  );
}
