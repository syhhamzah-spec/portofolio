import { useEffect, useState } from 'react';
import { UI_COPY } from '@/data/profile';
import type { Lang, ProjectItem } from '@/types/portfolio';
import { useActiveSection, useScrollFallback, useThemeScheme } from '@/hooks';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { SideRails } from '@/components/layout/SideRails';
import { ScrollProgressOrb } from '@/components/layout/ScrollProgressOrb';
import { PageSignalBackground } from '@/components/layout/PageSignalBackground';
import { MagneticCursor } from '@/components/layout/MagneticCursor';
import { Hero } from '@/components/sections/Hero';
import { AboutSection } from '@/components/sections/AboutSection';
import { TimelineSection } from '@/components/sections/TimelineSection';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { CertificationsSection } from '@/components/sections/CertificationsSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { CaseStudyDialog } from '@/components/ui/CaseStudyDialog';

export function App() {
  const [lang, setLang] = useState<Lang>('id');
  const [selectedProjectState, setSelectedProjectState] = useState<{
    project: ProjectItem;
    initialMediaIndex: number;
  } | null>(null);

  const { resolvedScheme, toggleScheme } = useThemeScheme();
  const activeSection = useActiveSection();
  useScrollFallback();

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const toggleLang = () => setLang((prev) => (prev === 'id' ? 'en' : 'id'));

  return (
    <div className="site-shell">
      <PageSignalBackground />

      <a href="#main-content" className="skip-link">
        {UI_COPY[lang].skipToMain}
      </a>

      <Header
        lang={lang}
        onToggleLang={toggleLang}
        resolvedScheme={resolvedScheme}
        onToggleTheme={toggleScheme}
        activeSection={activeSection}
      />

      <main id="main-content">
        <Hero lang={lang} />
        <AboutSection lang={lang} />
        <TimelineSection lang={lang} />
        <ProjectsSection
          lang={lang}
          onSelectProject={(project, initialMediaIndex = 0) =>
            setSelectedProjectState({ project, initialMediaIndex })
          }
        />
        <CertificationsSection lang={lang} />
        <ContactSection lang={lang} />
      </main>

      <Footer lang={lang} />

      <CaseStudyDialog
        project={selectedProjectState?.project ?? null}
        initialMediaIndex={selectedProjectState?.initialMediaIndex ?? 0}
        lang={lang}
        onClose={() => setSelectedProjectState(null)}
      />

      <ScrollProgressOrb lang={lang} />
      <SideRails lang={lang} activeSection={activeSection} />
      <MagneticCursor />
    </div>
  );
}

export default App;
