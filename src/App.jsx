import React, { useCallback, useState } from 'react';
import { NAV_LINKS } from './data/portfolioData';
import { useScrollProgress } from './hooks/useScrollProgress';
import ParticleCanvas from './components/effects/ParticleCanvas';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import HeroSection from './components/sections/HeroSection';
import AboutSection from './components/sections/AboutSection';
import ExperienceSection from './components/sections/ExperienceSection';
import ProjectsSection from './components/sections/ProjectsSection';
import SkillsSection from './components/sections/SkillsSection';
import ContactSection from './components/sections/ContactSection';
import ProjectModal from './components/modals/ProjectModal';

const SECTION_IDS = NAV_LINKS.map((link) => link.id);

export default function App() {
  const { scrollProgress, activeSection } = useScrollProgress(SECTION_IDS);
  const [selectedProject, setSelectedProject] = useState(null);
  const closeProject = useCallback(() => setSelectedProject(null), []);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-navy text-body">
      {/* Skip link for keyboard & screen-reader accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#080D1A]"
      >
        Skip to main content
      </a>

      <ParticleCanvas />
      <Navbar scrollProgress={scrollProgress} activeSection={activeSection} />

      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <SkillsSection />
        <ContactSection />
      </main>

      <Footer />
      <ProjectModal project={selectedProject} onClose={closeProject} />
    </div>
  );
}
