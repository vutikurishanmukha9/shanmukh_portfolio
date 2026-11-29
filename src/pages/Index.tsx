import { useEffect } from 'react';
import { Navigation } from '@/components/Navigation';
import { HeroSection } from '@/components/HeroSection';
import { AboutSection } from '@/components/AboutSection';
import { GrindingActivitySection } from '@/components/GrindingActivitySection';
import { ProjectsSection } from '@/components/ProjectsSection';
import { CaseStudiesSection } from '@/components/CaseStudiesSection';
import { SkillsSection } from '@/components/SkillsSection';
import { CareerJourneySection } from '@/components/CareerJourneySection';
import { CertificationsSection } from '@/components/CertificationsSection';
import { PublicationsSection } from '@/components/PublicationsSection';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';
import '@/portfolio.css';

const Index = () => {
  useEffect(() => {
    document.title = 'Shanmukh Vutikuri - All You Need to Know';
    const target = document.getElementById(window.location.hash.slice(1));
    target?.scrollIntoView({ behavior: 'instant' });
  }, []);

  return (
    <div className="portfolio-page min-h-screen bg-background text-foreground flex flex-col">
      <a className="portfolio-skip" href="#main-content">Skip to content</a>
      <header className="portfolio-header">
        <Navigation />
      </header>

      <main id="main-content" className="flex-1" tabIndex={-1}>
        <HeroSection />
        <ProjectsSection />
        <CaseStudiesSection />
        <AboutSection />
        <GrindingActivitySection />
        <SkillsSection />
        <CareerJourneySection />
        <CertificationsSection />
        <PublicationsSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
};

export default Index;
