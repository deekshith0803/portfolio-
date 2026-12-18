import type { Metadata } from "next";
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

const HOME_PAGE_DESCRIPTION =
  "Full Stack Developer building MERN Stack, TypeScript, AWS/Docker, and self-taught AI integrations from Kerala, India. Open to remote & on-site roles worldwide.";

export const metadata: Metadata = {
  description: HOME_PAGE_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    url: "/",
    title: "Deekshith M — Full Stack Developer & AI Engineer in Kerala, India",
    description: HOME_PAGE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: "Deekshith M — Full Stack Developer & AI Engineer in Kerala, India",
    description: HOME_PAGE_DESCRIPTION,
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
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
