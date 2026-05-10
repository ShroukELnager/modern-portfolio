import { AboutSection } from "@/components/sections/about-section";
import { ContactSection } from "@/components/sections/contact-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { HeroSection } from "@/components/sections/hero-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { AnimatedBackground } from "@/components/ui/animated-bg";
import { AnimatedCursor } from "@/components/ui/animated-cursor";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { getPortfolioData } from "@/lib/getPortfolioData";

export const revalidate = 60;

export default async function Home() {
  const data = await getPortfolioData();
  return (
    <div className="relative">
      <ScrollProgress />
      <AnimatedCursor />
      <AnimatedBackground />
      <Navbar />
      <main className="mx-auto w-[min(95%,1100px)]">
        <HeroSection hero={data.hero} />
        <AboutSection about={data.about} />
        <ProjectsSection projects={data.projects} />
        <ExperienceSection experiences={data.experiences} />
        <ContactSection contact={data.contact} />
      </main>
      <Footer contact={data.contact} />
    </div>
  );
}
