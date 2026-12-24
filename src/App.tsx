import { useState } from 'react';
import { AboutDossierSection } from './components/AboutDossierSection';
import { CaseStudyModal } from './components/CaseStudyModal';
import { CertificatesCarouselSection } from './components/CertificatesCarouselSection';
import { ClosingAboutFooter } from './components/ClosingAboutFooter';
import { CollaborationIndex } from './components/CollaborationIndex';
import { ContactDrawer } from './components/ContactDrawer';
import { DenseCaseGrid } from './components/DenseCaseGrid';
import { ExperienceStackSection } from './components/ExperienceStackSection';
import { Header } from './components/Header';
import { HeroRibbon } from './components/HeroRibbon';
import { ServiceGameMenu } from './components/ServiceGameMenu';
import { ToolsMarqueeSection } from './components/ToolsMarqueeSection';
import {
  CERTIFICATES,
  COLLABORATION_INDEX,
  EXPERIENCES,
  PROJECTS,
  TECH_TOOLS,
  type ProjectItem,
} from './data/portfolioData';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--ink-primary)] transition-colors duration-300">
      <Header onOpenContact={() => setContactOpen(true)} />

      <main>
        {/* 1. Opening Zoom-Out Intro + Centered LAODE RAIHAN PRATAMA + Giant Dark/Light Switch & Kinetic Wall */}
        <HeroRibbon onOpenContact={() => setContactOpen(true)} />

        {/* 2. Scroll-Reveal Software Engineer Dossier + Download CV */}
        <AboutDossierSection onOpenContact={() => setContactOpen(true)} />

        {/* 3. Sticky Stacking Cards — Experience & Education with Synced Index Rail */}
        <ExperienceStackSection experiences={EXPERIENCES} />

        {/* 4. Dual Counter-Scrolling Tools & Languages Arsenal + Live Inspector */}
        <ToolsMarqueeSection tools={TECH_TOOLS} />

        {/* 5. AAA Game-Menu Style Interactive 3D Service Selector */}
        <ServiceGameMenu
          onSelectProject={setSelectedProject}
          onOpenContact={() => setContactOpen(true)}
        />

        {/* 6. Filterable & Paginated Engineering Projects Grid + Architecture Inspector */}
        <DenseCaseGrid
          projects={PROJECTS}
          onSelectProject={setSelectedProject}
        />

        {/* 7. Recent Engineering Collaborations Indexed Ledger */}
        <CollaborationIndex
          rows={COLLABORATION_INDEX}
          projects={PROJECTS}
          onSelectProject={setSelectedProject}
        />

        {/* 8. Swipeable Certificates & Achievements Carousel */}
        <CertificatesCarouselSection certificates={CERTIFICATES} />

        {/* 9. Closing Manifesto, Silhouetted Portrait Finale & Monumental rhannprtmaa Footer */}
        <ClosingAboutFooter
          onSelectProject={setSelectedProject}
          onOpenContact={() => setContactOpen(true)}
        />
      </main>

      <CaseStudyModal
        project={selectedProject}
        allProjects={PROJECTS}
        onClose={() => setSelectedProject(null)}
        onNavigate={(next) => setSelectedProject(next)}
        onInquire={() => setContactOpen(true)}
      />

      <ContactDrawer
        open={contactOpen}
        onClose={() => setContactOpen(false)}
      />
    </div>
  );
}
