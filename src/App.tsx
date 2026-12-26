import { memo, useCallback, useEffect, useLayoutEffect, useState } from 'react';
import { AboutDossierSection } from './components/AboutDossierSection';
import { CaseStudyModal } from './components/CaseStudyModal';
import { CertificatesCarouselSection } from './components/CertificatesCarouselSection';
import { ClosingAboutFooter } from './components/ClosingAboutFooter';
import { CollaborationIndex } from './components/CollaborationIndex';
import { ContactDrawer } from './components/ContactDrawer';
import { DenseCaseGrid } from './components/DenseCaseGrid';
import { ExperienceStackSection } from './components/ExperienceStackSection';
import { Header } from './components/Header';
import { HeroRibbon, type PowerState } from './components/HeroRibbon';
import { ServiceGameMenu } from './components/ServiceGameMenu';
import { ToolsMarqueeSection } from './components/ToolsMarqueeSection';
import {
  CERTIFICATES,
  COLLABORATION_INDEX,
  EXPERIENCES,
  PROJECTS,
  SERVICES,
  TECH_TOOLS,
  type CredentialView,
  type ProjectItem,
} from './data/portfolioData';

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

export default function App() {
  const [contactOpen, setContactOpen] = useState(false);
  const openContact = useCallback(() => setContactOpen(true), []);
  const [reduced, setReduced] = useState(reducedMotion.matches);
  const [power, setPower] = useState<PowerState>(reduced ? 'ready' : 'standby');
  const ready = power === 'ready';

  useEffect(() => {
    const update = () => {
      setReduced(reducedMotion.matches);
      if (reducedMotion.matches) setPower('ready');
    };
    reducedMotion.addEventListener('change', update);
    return () => reducedMotion.removeEventListener('change', update);
  }, []);

  // On a fresh document the fragment's target only exists after power-on.
  // Leave subsequent anchor navigation and browser history to the browser.
  useLayoutEffect(() => {
    if (!ready) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }
    if (!window.location.hash) return;
    const target = document.getElementById(window.location.hash.slice(1));
    if (!target) return;
    target.scrollIntoView({ behavior: 'instant' });
    const heading = target.querySelector<HTMLElement>('h1, h2') ?? target;
    if (!heading.hasAttribute('tabindex')) heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
  }, [ready]);

  return (
    <div data-power={power}>
      {(power === 'starting' || ready) && <Header onOpenContact={openContact} locked={!ready} reduced={reduced} />}
      <main>
        <HeroRibbon power={power} reduced={reduced} onPowerChange={setPower} onOpenContact={openContact} />
        {ready && <Portfolio openContact={openContact} />}
      </main>
      <ContactDrawer open={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}

const Portfolio = memo(function Portfolio({ openContact }: {
  openContact: () => void;
}) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [service, setService] = useState(SERVICES[2]);
  const [credentials, setCredentials] = useState<CredentialView>({
    group: 'all',
    active: CERTIFICATES[0],
  });

  return (
    <>
      <AboutDossierSection onOpenContact={openContact} />
      <ExperienceStackSection experiences={EXPERIENCES} />
      <ToolsMarqueeSection tools={TECH_TOOLS} />
      <ServiceGameMenu
        activeService={service}
        onSelectService={setService}
        onSelectProject={setSelectedProject}
        onSelectCredential={setCredentials}
      />
      <DenseCaseGrid projects={PROJECTS} onSelectProject={setSelectedProject} />
      <CollaborationIndex
        rows={COLLABORATION_INDEX}
        projects={PROJECTS}
        onSelectProject={setSelectedProject}
      />
      <CertificatesCarouselSection view={credentials} onChange={setCredentials} />
      <ClosingAboutFooter
        onSelectService={setService}
        onSelectProject={setSelectedProject}
        onOpenContact={openContact}
      />
      <CaseStudyModal
        project={selectedProject}
        allProjects={PROJECTS}
        onClose={() => setSelectedProject(null)}
        onNavigate={(next) => setSelectedProject(next)}
        onInquire={openContact}
      />
    </>
  );
});
