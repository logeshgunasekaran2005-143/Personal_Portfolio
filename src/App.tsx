import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TechMarquee } from './components/TechMarquee';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Education } from './components/Education';
import { CareerGoal } from './components/CareerGoal';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { NoticeModal, type NoticeState } from './components/NoticeModal';
import { ResumeModal } from './components/ResumeModal';
import { NAV_ITEMS, PROFILE, type SocialLink } from './data/profile';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [notice, setNotice] = useState<NoticeState | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  // Track active navigation section while scrolling
  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -55% 0px',
        threshold: [0.05, 0.2, 0.4, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavigate = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    setActiveSection(sectionId);
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
  }, []);

  const handleDownloadResume = useCallback(() => {
    if (PROFILE.hasPdfResume) {
      const link = document.createElement('a');
      link.href = PROFILE.resumePdfPath;
      link.download = 'Logesh-G-Resume.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }
    setResumeOpen(true);
  }, []);

  const handlePlaceholderSocial = useCallback((social: SocialLink) => {
    setNotice({
      title: `${social.label} link placeholder`,
      description: `Update your real ${social.label} profile URL in src/data/profile.ts before publishing so recruiters reach your verified profile.`,
      detail: `src/data/profile.ts → socials → "${social.id}" → href`,
    });
  }, []);

  const handlePlaceholderAction = useCallback(
    (title: string, description: string, detail?: string) => {
      setNotice({ title, description, detail });
    },
    []
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#080B14] text-slate-100 flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>

        <Navbar
          activeSection={activeSection}
          onNavigate={handleNavigate}
          onDownloadResume={handleDownloadResume}
        />

        <main id="main-content" className="flex-1">
          <Hero
            onNavigate={handleNavigate}
            onDownloadResume={handleDownloadResume}
            onPlaceholderSocial={handlePlaceholderSocial}
          />
          <TechMarquee />
          <About />
          <Skills />
          <Projects onPlaceholderAction={handlePlaceholderAction} />
          <Experience />
          <Education />
          <CareerGoal />
          <Contact onPlaceholderSocial={handlePlaceholderSocial} />
        </main>

        <Footer
          onNavigate={handleNavigate}
          onPlaceholderSocial={handlePlaceholderSocial}
        />

        <NoticeModal notice={notice} onClose={() => setNotice(null)} />
        <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
      </div>
    </MotionConfig>
  );
}
