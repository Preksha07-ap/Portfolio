import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { NAV_SECTIONS, SectionId } from './hooks/useActiveSection';
import { useReducedMotion } from './hooks/useReducedMotion';
import { ExhibitionNav } from './components/navigation/ExhibitionNav';
import { SceneStepper } from './components/navigation/SceneStepper';
import { CinematicStage } from './components/cinema/CinematicStage';

export default function App() {
  const reducedMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [transitionSweepKey, setTransitionSweepKey] = useState<number | null>(null);
  const sweepTimerRef = useRef<number | null>(null);

  const handleProgressChange = useCallback((p: number, section: SectionId) => {
    setProgress(p);
    setActiveSection(section);
  }, []);

  useEffect(() => {
    return () => {
      if (sweepTimerRef.current !== null) {
        window.clearTimeout(sweepTimerRef.current);
      }
    };
  }, []);

  const scrollToProgress = useCallback(
    (targetProgress: number) => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const top = Math.max(0, Math.round(maxScroll * targetProgress));
      window.scrollTo({ top, behavior: reducedMotion ? 'auto' : 'smooth' });
    },
    [reducedMotion],
  );

  const handleNavigate = useCallback(
    (id: SectionId) => {
      const target = NAV_SECTIONS.find((s) => s.id === id);
      if (!target) return;

      if (!reducedMotion && id !== activeSection) {
        if (sweepTimerRef.current !== null) {
          window.clearTimeout(sweepTimerRef.current);
        }
        setTransitionSweepKey(Date.now());
        sweepTimerRef.current = window.setTimeout(() => {
          setTransitionSweepKey(null);
          sweepTimerRef.current = null;
        }, 620);
      }

      scrollToProgress(target.progressTarget);
    },
    [activeSection, reducedMotion, scrollToProgress],
  );

  return (
    <div className="min-h-screen bg-[#16070a] text-ivory selection:bg-crimson selection:text-ivory">
      <a
        href="#projects"
        onClick={(e) => {
          e.preventDefault();
          handleNavigate('projects');
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-maroon focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-ivory"
      >
        Jump directly to Projects
      </a>

      <ExhibitionNav
        activeSection={activeSection}
        progress={progress}
        onNavigate={handleNavigate}
      />

      <SceneStepper
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />

      {/* Non-blocking coordinated paint-mask & antique-gold light trail during section jumps */}
      <AnimatePresence>
        {transitionSweepKey !== null && (
          <motion.div
            key={transitionSweepKey}
            aria-hidden="true"
            initial={{ x: '-105%', opacity: 0.92 }}
            animate={{ x: '105%', opacity: 0.95 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none fixed inset-0 z-40"
          >
            <div className="h-full w-full bg-gradient-to-r from-transparent via-[#3f111a]/55 to-transparent backdrop-blur-[2px]" />
            <div className="absolute inset-y-0 right-[22%] w-[2px] bg-gradient-to-b from-transparent via-gold-light/85 to-transparent shadow-[0_0_24px_rgba(215,183,120,0.75)]" />
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        <CinematicStage
          activeSection={activeSection}
          onProgressChange={handleProgressChange}
          onNavigate={handleNavigate}
        />
      </main>
    </div>
  );
}
