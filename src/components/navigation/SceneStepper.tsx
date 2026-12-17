import { useEffect } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { NAV_SECTIONS, SectionId } from '../../hooks/useActiveSection';

interface SceneStepperProps {
  activeSection: SectionId;
  onNavigate: (id: SectionId) => void;
}

export function SceneStepper({ activeSection, onNavigate }: SceneStepperProps) {
  const currentIndex = Math.max(
    0,
    NAV_SECTIONS.findIndex((s) => s.id === activeSection),
  );
  const current = NAV_SECTIONS[currentIndex];
  const prevSection = currentIndex > 0 ? NAV_SECTIONS[currentIndex - 1] : null;
  const nextSection =
    currentIndex < NAV_SECTIONS.length - 1 ? NAV_SECTIONS[currentIndex + 1] : null;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (document.querySelector('[role="dialog"]')) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest('input, textarea, select, [tabindex="0"]')) return;

      if (e.key === 'PageDown' || (e.altKey && e.key === 'ArrowDown')) {
        if (nextSection) {
          e.preventDefault();
          onNavigate(nextSection.id);
        }
      } else if (e.key === 'PageUp' || (e.altKey && e.key === 'ArrowUp')) {
        if (prevSection) {
          e.preventDefault();
          onNavigate(prevSection.id);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [nextSection, prevSection, onNavigate]);

  return (
    <aside
      aria-label="Journey progress indicator"
      className="glass-maroon fixed bottom-[calc(0.6rem+env(safe-area-inset-bottom))] right-3 z-40 flex items-center gap-1 rounded-full px-2 py-1 text-ivory sm:bottom-5 sm:right-5 sm:gap-1.5 sm:px-2.5 sm:py-1.5"
    >
      <button
        type="button"
        onClick={() => prevSection && onNavigate(prevSection.id)}
        disabled={!prevSection}
        aria-label={prevSection ? `Previous: ${prevSection.label}` : 'At start'}
        className="inline-flex min-h-[30px] min-w-[30px] items-center justify-center rounded-full p-1 text-gold-light transition-colors hover:bg-maroon/70 active:scale-95 disabled:opacity-30 sm:min-h-0 sm:min-w-0"
      >
        <ChevronUp className="h-4 w-4" aria-hidden="true" />
      </button>

      <div className="flex items-center gap-2 px-1">
        <span className="text-[11px] font-semibold tracking-wide text-ivory">
          {current.label}
        </span>
        <div aria-hidden="true" className="hidden items-center gap-1 sm:flex">
          {NAV_SECTIONS.map((s) => (
            <span
              key={s.id}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                s.id === activeSection ? 'w-3.5 bg-gold-light' : 'w-1.5 bg-ivory/30'
              }`}
            />
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={() => nextSection && onNavigate(nextSection.id)}
        disabled={!nextSection}
        aria-label={nextSection ? `Next: ${nextSection.label}` : 'At closing'}
        className="inline-flex min-h-[30px] min-w-[30px] items-center justify-center rounded-full p-1 text-gold-light transition-colors hover:bg-maroon/70 active:scale-95 disabled:opacity-30 sm:min-h-0 sm:min-w-0"
      >
        <ChevronDown className="h-4 w-4" aria-hidden="true" />
      </button>
    </aside>
  );
}
