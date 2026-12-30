import Lenis from 'lenis';
import { useCallback, useEffect, useRef, useState } from 'react';
import { About } from './components/About';
import { CreateBand } from './components/CreateBand';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { NavMenu } from './components/NavMenu';
import { PageLoader } from './components/PageLoader';
import { Portfolio } from './components/Portfolio';
import { RequestModal } from './components/RequestModal';
import { Services } from './components/Services';
import { Stats } from './components/Stats';
import { useAdaptiveGrid, useLocalClock } from './hooks/useMotion';
import { shouldAutoStart } from './utils/lumora';

export default function App() {
  useAdaptiveGrid();
  const clock = useLocalClock();

  const [ready, setReady] = useState<boolean>(() =>
    typeof window !== 'undefined' ? shouldAutoStart(window.location.search) : false,
  );
  const [showLoader, setShowLoader] = useState<boolean>(() =>
    typeof window !== 'undefined' ? !shouldAutoStart(window.location.search) : true,
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [initialProjectNote, setInitialProjectNote] = useState('');

  const lenisRef = useRef<Lenis | null>(null);

  // Initialize Lenis smooth-scroll loop
  useEffect(() => {
    window.scrollTo(0, 0);
    const lenis = new Lenis({ smoothWheel: true });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Unified scroll lock model (loader, nav overlay, request modal)
  useEffect(() => {
    const locked = showLoader || menuOpen || modalOpen;
    const html = document.documentElement;
    const lenis = lenisRef.current;

    if (locked) {
      lenis?.stop();
      html.style.position = 'relative';
      html.style.overflow = 'hidden';
      html.style.height = '100%';
    } else {
      lenis?.start();
      html.style.removeProperty('position');
      html.style.removeProperty('overflow');
      html.style.removeProperty('height');
    }

    return () => {
      html.style.removeProperty('position');
      html.style.removeProperty('overflow');
      html.style.removeProperty('height');
    };
  }, [showLoader, menuOpen, modalOpen]);

  const handleLoaderComplete = useCallback(() => {
    setShowLoader(false);
    setReady(true);
  }, []);

  const scrollToSection = useCallback((id: string) => {
    const targetEl = document.getElementById(id);
    if (!targetEl) return;

    const lenis = lenisRef.current;
    lenis?.stop();

    window.setTimeout(() => {
      const top =
        targetEl.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({ top, behavior: 'smooth' });
      window.setTimeout(() => {
        lenis?.start();
      }, 100);
    }, 50);
  }, []);

  const openContact = useCallback((prefill = '') => {
    setInitialProjectNote(prefill);
    setModalOpen(true);
  }, []);

  return (
    <div className="min-h-screen bg-white text-[#111111]">
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      {showLoader && <PageLoader onComplete={handleLoaderComplete} />}

      <Header
        ready={ready}
        clock={clock}
        onNavigate={scrollToSection}
        onOpenContact={() => openContact()}
        onOpenMenu={() => setMenuOpen(true)}
      />

      <main id="main">
        <Hero
          ready={ready}
          onOpenContact={() => openContact()}
          onViewWork={() => scrollToSection('works')}
        />
        <About onNavigate={scrollToSection} />
        <CreateBand />
        <Portfolio
          onSelectProject={(projectName) =>
            openContact(`Interested in something similar to ${projectName}. `)
          }
        />
        <Services
          onSelectService={(serviceTitle) =>
            openContact(`Inquiry about ${serviceTitle}. `)
          }
        />
        <Stats />
      </main>

      <Footer
        onNavigate={scrollToSection}
        onOpenContact={() => openContact()}
      />

      <NavMenu
        open={menuOpen}
        clockTime={clock.time}
        onClose={() => setMenuOpen(false)}
        onNavigate={scrollToSection}
        onOpenContact={() => openContact()}
      />

      <RequestModal
        open={modalOpen}
        initialProjectNote={initialProjectNote}
        onClose={() => {
          setModalOpen(false);
          setInitialProjectNote('');
        }}
      />
    </div>
  );
}
