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
