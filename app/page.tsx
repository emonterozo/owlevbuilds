import { AboutSection } from '@/components/home/about-section';
import { HomeHero } from '@/components/home/home-hero';
import { ProjectsSection } from '@/components/home/projects-section';

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <ProjectsSection />
      <AboutSection />
    </>
  );
}
