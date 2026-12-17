import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Film,
  Github,
  Layers,
  Maximize2,
  Ruler,
  Sparkles,
} from 'lucide-react';
import { PROJECTS, ProjectRecord } from '../../data/projects';
import { SectionId } from '../../hooks/useActiveSection';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface ProjectsMomentProps {
  onNavigate?: (id: SectionId) => void;
}

export function ProjectsMoment({ onNavigate }: ProjectsMomentProps) {
  const reducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [dragDelta, setDragDelta] = useState(0);

  const dragStartRef = useRef<{ x: number; pointerId: number } | null>(null);
  const didDragRef = useRef(false);

  const selectedProject: ProjectRecord | null =
    PROJECTS.find((p) => p.id === selectedId) ?? null;

  const goToIndex = useCallback((next: number) => {
    const clamped = Math.max(0, Math.min(PROJECTS.length - 1, next));
    setActiveIndex(clamped);
  }, []);

  const stepPrev = useCallback(() => {
    setActiveIndex((prev) => (prev > 0 ? prev - 1 : PROJECTS.length - 1));
  }, []);

  const stepNext = useCallback(() => {
    setActiveIndex((prev) => (prev < PROJECTS.length - 1 ? prev + 1 : 0));
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (selectedProject) {
        if (e.key === 'Escape') setSelectedId(null);
        return;
      }
      const target = e.target as HTMLElement | null;
      if (target?.closest('input, textarea, select')) return;

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepPrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject, stepNext, stepPrev]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (selectedProject) return;
    if ((e.target as HTMLElement).closest('button, a')) {
      dragStartRef.current = { x: e.clientX, pointerId: e.pointerId };
      didDragRef.current = false;
      return;
    }
    dragStartRef.current = { x: e.clientX, pointerId: e.pointerId };
    didDragRef.current = false;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current || dragStartRef.current.pointerId !== e.pointerId) return;
    const dx = e.clientX - dragStartRef.current.x;
    if (Math.abs(dx) > 10) {
      didDragRef.current = true;
      setDragDelta(dx * 0.28);
    }
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current || dragStartRef.current.pointerId !== e.pointerId) return;
    const dx = e.clientX - dragStartRef.current.x;
    dragStartRef.current = null;
    setDragDelta(0);

    if (Math.abs(dx) > 48) {
      if (dx < 0) stepNext();
      else stepPrev();
    }
  };

  const renderCanvasVisual = (project: ProjectRecord, expanded: boolean) => {
    const screenshot = project.screenshots[0];
    if (screenshot) {
      return (
        <img
          src={screenshot}
          alt={`${project.title} software interface`}
          draggable={false}
          className="h-full w-full select-none object-cover object-top"
        />
      );
    }

    if (project.demoVideo) {
      return (
        <video
          src={project.demoVideo}
          controls={expanded}
          muted={!expanded}
          playsInline
          preload={expanded ? 'metadata' : 'none'}
          className="h-full w-full bg-black object-cover object-top"
        />
      );
    }

    if (project.id === 'anvaya') {
      return (
        <div
          className={`flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#521824]/45 via-[#2e0b13]/52 to-[#190509]/60 p-3 text-left text-ivory backdrop-blur-md sm:p-5 ${
            expanded ? '' : 'pb-9 sm:pb-10'
          }`}
        >
          <div className="flex items-center justify-between gap-2 border-b border-[#efe0bb]/25 pb-1.5 sm:pb-2">
            <span className="inline-flex min-w-0 items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-gold-light sm:text-[11px] sm:tracking-[0.14em]">
              <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">Offline Architecture</span>
            </span>
            <span className="font-editorial-italic shrink-0 text-[11px] text-ivory/85 sm:text-xs">
              English · ಕನ್ನಡ
            </span>
          </div>

          <div className="my-1.5 grid grid-cols-2 gap-2 text-xs sm:my-2 sm:gap-2.5">
            <div className="rounded-lg border border-[#efe0bb]/20 bg-[#f8f0e4]/[0.06] p-2 backdrop-blur-md sm:p-3">
              <p className="truncate text-[11px] font-semibold text-gold-light sm:text-xs">
                Path A · Context Math
              </p>
              <p className="mt-0.5 text-[10px] leading-snug text-ivory/85 sm:mt-1 sm:text-[11px]">
                Local vision, Python math &amp; BKT
              </p>
            </div>
            <div className="rounded-lg border border-[#efe0bb]/20 bg-[#f8f0e4]/[0.06] p-2 backdrop-blur-md sm:p-3">
              <p className="truncate text-[11px] font-semibold text-gold-light sm:text-xs">
                Path B · NCERT RAG
              </p>
              <p className="mt-0.5 text-[10px] leading-snug text-ivory/85 sm:mt-1 sm:text-[11px]">
                SQLite vector citations &amp; analytics
              </p>
            </div>
          </div>
        </div>
      );
    }

    // FitProfile (In Progress) — translucent burgundy glass workflow preview
    return (
      <div
        className={`flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#521824]/45 via-[#2e0b13]/52 to-[#190509]/60 p-3 text-left text-ivory backdrop-blur-md sm:p-5 ${
          expanded ? '' : 'pb-9 sm:pb-10'
        }`}
      >
        <div className="flex items-center justify-between gap-2 border-b border-[#efe0bb]/25 pb-1.5 sm:pb-2">
          <span className="inline-flex min-w-0 items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-gold-light sm:text-[11px] sm:tracking-[0.14em]">
            <Ruler className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">Size Matching</span>
          </span>
          <span className="font-editorial-italic shrink-0 text-[11px] text-ivory/85 sm:text-xs">
            10 User Interviews
          </span>
        </div>

        <div className="my-1.5 grid grid-cols-2 gap-2 text-xs sm:my-2 sm:gap-2.5">
          <div className="rounded-lg border border-[#efe0bb]/20 bg-[#f8f0e4]/[0.06] p-2 backdrop-blur-md sm:p-3">
            <p className="truncate text-[11px] font-semibold text-gold-light sm:text-xs">
              Shopper Flow
            </p>
            <p className="mt-0.5 text-[10px] leading-snug text-ivory/85 sm:mt-1 sm:text-[11px]">
              Universal size-chart matching
            </p>
          </div>
          <div className="rounded-lg border border-[#efe0bb]/20 bg-[#f8f0e4]/[0.06] p-2 backdrop-blur-md sm:p-3">
            <p className="truncate text-[11px] font-semibold text-gold-light sm:text-xs">
              Seller Flow
            </p>
            <p className="mt-0.5 text-[10px] leading-snug text-ivory/85 sm:mt-1 sm:text-[11px]">
              AI-assisted measurement workflow
            </p>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="maroon-canvas-surface relative flex h-full w-full flex-col justify-between overflow-y-auto overflow-x-hidden bg-gradient-to-br from-[#2a0a12] via-[#170509] to-[#0b0204] px-3.5 pb-16 pt-[calc(3.75rem+env(safe-area-inset-top))] text-ivory sm:px-8 sm:pb-14 lg:overflow-hidden lg:pb-12 lg:pt-16">
      {/* Multi-Layered Luminous Burgundy & Champagne Background Blooms (Refracts Through Glass Cards) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 52% 46% at 50% 48%, rgba(162, 50, 68, 0.34) 0%, rgba(112, 29, 43, 0.2) 52%, transparent 80%), radial-gradient(ellipse 36% 42% at 24% 56%, rgba(226, 197, 136, 0.14) 0%, rgba(124, 45, 53, 0.22) 50%, transparent 78%), radial-gradient(ellipse 38% 42% at 76% 42%, rgba(226, 197, 136, 0.12) 0%, rgba(130, 43, 53, 0.24) 48%, transparent 78%)',
        }}
      />

      {/* Subtle Floating Champagne & Wine Back-Curves Visible Through Translucent Glass */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 720"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="projectsGlassLightArc" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#efe0bb" stopOpacity="0" />
            <stop offset="32%" stopColor="#efe0bb" stopOpacity="0.32" />
            <stop offset="50%" stopColor="#f8f0e4" stopOpacity="0.48" />
            <stop offset="68%" stopColor="#e2c588" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#e2c588" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M -60 440 C 240 240, 560 520, 1260 220"
          stroke="url(#projectsGlassLightArc)"
          strokeWidth="2.2"
        />
        <path
          d="M -40 280 C 320 420, 740 190, 1240 390"
          stroke="url(#projectsGlassLightArc)"
          strokeWidth="1.3"
          opacity="0.7"
        />
        <circle cx="290" cy="340" r="145" fill="rgba(165, 54, 72, 0.16)" />
        <circle cx="910" cy="360" r="165" fill="rgba(226, 197, 136, 0.08)" />
      </svg>

      {/* Header */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl items-end justify-between gap-4 border-b border-gold/25 pb-2.5">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-gold-light sm:text-[11px]">
            Interactive Showcase
          </p>
          <h2 className="font-display text-2xl font-bold text-ivory sm:text-4xl">
            Projects &amp;{' '}
            <span className="font-editorial-italic gold-text-glow font-medium text-gold-light">
              Engineering Craft
            </span>
          </h2>
        </div>

        {selectedProject ? (
          <button
            type="button"
            onClick={() => setSelectedId(null)}
            className="glass-maroon paint-cta-sheen inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold text-gold-light transition-colors hover:border-gold hover:bg-maroon hover:text-ivory"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Return to Exhibits</span>
          </button>
        ) : (
          <p className="hidden text-xs text-gold-light/85 sm:block">
            <span className="font-editorial-italic text-sm">
              Drag, swipe, or step horizontally — click any centered exhibit to inspect
            </span>
          </p>
        )}
      </div>

      {/* Main Horizontal Interactive Project Exhibition */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col items-center justify-center py-2">
        <div
          aria-hidden={Boolean(selectedProject)}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          className={`relative flex h-[340px] w-full select-none items-center justify-center overflow-visible touch-pan-y transition-all duration-500 sm:h-[440px] lg:h-[490px] ${
            selectedProject
              ? 'pointer-events-none scale-95 opacity-10 blur-[3px]'
              : 'cursor-grab opacity-100 active:cursor-grabbing'
          }`}
          style={{ perspective: '1500px' }}
        >
          {PROJECTS.map((project, idx) => {
            const offset = idx - activeIndex;
            const absOffset = Math.abs(offset);
            const isCenter = offset === 0;
            const visible = absOffset <= 2;

            const scale = isCenter ? 1 : absOffset === 1 ? 0.8 : 0.64;
            const opacity = !visible ? 0 : isCenter ? 1 : absOffset === 1 ? 0.68 : 0.34;
            const zIndex = 30 - absOffset * 8;
            const rotateY = offset === 0 ? 0 : offset < 0 ? 12 : -12;
            const baseXPercent = offset * 76;

            return (
              <motion.div
                key={project.id}
                initial={false}
                animate={{
                  x: `calc(${baseXPercent}% + ${Math.round(dragDelta)}px)`,
                  y: isCenter ? 0 : absOffset === 1 ? 14 : 26,
                  scale,
                  opacity,
                  rotateY: reducedMotion ? 0 : rotateY,
                  zIndex,
                }}
                transition={
                  reducedMotion
                    ? { duration: 0.15 }
                    : { type: 'spring', stiffness: 250, damping: 28, mass: 0.9 }
                }
                style={{
                  transformStyle: 'preserve-3d',
                  pointerEvents: visible && !selectedProject ? 'auto' : 'none',
                }}
                className="absolute flex w-[88vw] max-w-[360px] flex-col items-center sm:w-[70vw] sm:max-w-[580px] lg:max-w-[660px]"
              >
                <button
                  type="button"
                  onClick={() => {
                    if (didDragRef.current) {
                      didDragRef.current = false;
                      return;
                    }
                    if (isCenter) {
                      setSelectedId(project.id);
                    } else {
                      goToIndex(idx);
                    }
                  }}
                  data-project-exhibit={project.id}
                  aria-label={
                    isCenter
                      ? `Open ${project.title} detailed case study`
                      : `Focus ${project.title} exhibit`
                  }
                  className={`group relative w-full overflow-hidden rounded-2xl p-2.5 text-left transition-all duration-300 focus-visible:ring-2 focus-visible:ring-gold sm:p-3.5 ${
                    isCenter ? 'project-glass-center' : 'project-glass-side opacity-95 hover:opacity-100'
                  }`}
                >
                  {/* Delicate Moving Champagne-Gold Light Reflection Along Active Glass Bezel */}
                  {isCenter && (
                    <span
                      aria-hidden="true"
                      className="glass-edge-reflection pointer-events-none absolute inset-y-0 left-0 z-20 w-1/3 bg-gradient-to-r from-transparent via-[#efe0bb]/18 to-transparent"
                    />
                  )}

                  {/* Crisp Unblurred Project Screenshot / Demo Visual Framed directly on Glass */}
                  <div className="relative overflow-hidden rounded-xl border border-[#efe0bb]/22 bg-[#0d0204]/75 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.65)]">
                    <div className="relative aspect-[16/9] w-full overflow-hidden">
                      {renderCanvasVisual(project, false)}

                      <div className="pointer-events-none absolute inset-0 flex items-end justify-between bg-gradient-to-t from-black/75 via-transparent to-transparent p-2.5 sm:p-3.5">
                        <span className="rounded-full border border-[#efe0bb]/40 bg-[#3a1019]/75 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-gold-light backdrop-blur-md">
                          {project.status}
                        </span>

                        {isCenter && (
                          <span className="project-glass-control inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-ivory transition-transform group-hover:scale-105">
                            <Maximize2 className="h-3 w-3 text-gold-light" aria-hidden="true" />
                            <span>Explore Case Study</span>
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Translucent Frosted Glass Plaque */}
                  <div className="mt-2.5 rounded-xl border border-[#efe0bb]/14 bg-[#f8f0e4]/[0.04] px-3 py-2 backdrop-blur-sm sm:mt-3">
                    <div className="flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <h3 className="font-display truncate text-lg font-bold text-ivory transition-colors group-hover:text-gold-light sm:text-2xl">
                            {project.title}
                          </h3>
                          {project.demoVideo && (
                            <Film className="h-3.5 w-3.5 shrink-0 text-gold-light" aria-hidden="true" />
                          )}
                        </div>
                        <p className="truncate text-xs text-ivory/82">{project.category}</p>
                      </div>

                      <div className="hidden shrink-0 items-center gap-1.5 sm:flex">
                        {project.technologies.slice(0, 3).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-[#efe0bb]/25 bg-[#f8f0e4]/[0.07] px-2.5 py-0.5 text-[10px] font-medium text-gold-light backdrop-blur-md"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Readable Tech Tags on Narrow Mobile Viewports */}
                    <div className="mt-1.5 flex flex-wrap gap-1 sm:hidden">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[#efe0bb]/25 bg-[#f8f0e4]/[0.07] px-2 py-0.5 text-[10px] font-medium text-gold-light backdrop-blur-md"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* Frosted Burgundy Glass Navigation Bar */}
        {!selectedProject && (
          <div className="mt-2 flex w-full max-w-full items-center justify-center gap-1.5 sm:mt-3 sm:gap-3">
            <button
              type="button"
              onClick={stepPrev}
              aria-label="Previous project exhibit"
              className="project-glass-control paint-cta-sheen inline-flex min-h-[38px] min-w-[38px] shrink-0 cursor-pointer items-center justify-center gap-1 rounded-full px-2.5 py-1.5 text-xs font-semibold text-ivory transition-all hover:text-gold-light active:scale-95 sm:min-h-0 sm:min-w-0 sm:px-4"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Prev</span>
            </button>

            <div
              role="tablist"
              aria-label="Select project exhibit"
              className="project-glass-control flex max-w-[calc(100vw-7.5rem)] items-center gap-1 overflow-x-auto rounded-full px-2 py-1 sm:max-w-none sm:gap-1.5 sm:px-2.5 sm:py-1.5"
            >
              {PROJECTS.map((proj, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    key={proj.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => goToIndex(idx)}
                    aria-label={`View ${proj.title}`}
                    className={`min-h-[30px] shrink-0 cursor-pointer whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-semibold transition-all ${
                      active
                        ? 'border border-[#efe0bb]/55 bg-[#f8f0e4]/[0.16] text-gold-light shadow-[inset_0_1px_0_rgba(248,240,228,0.28)]'
                        : 'text-ivory/75 hover:text-gold-light'
                    }`}
                  >
                    <span className="hidden md:inline">{proj.title}</span>
                    <span className="hidden sm:inline md:hidden">{proj.title.split(' ')[0]}</span>
                    {active ? (
                      <span className="sm:hidden">{proj.title.split(' ')[0]}</span>
                    ) : (
                      <span
                        aria-hidden="true"
                        className="inline-block h-1.5 w-1.5 rounded-full bg-current opacity-65 sm:hidden"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={stepNext}
              aria-label="Next project exhibit"
              className="project-glass-control paint-cta-sheen inline-flex min-h-[38px] min-w-[38px] shrink-0 cursor-pointer items-center justify-center gap-1 rounded-full px-2.5 py-1.5 text-xs font-semibold text-ivory transition-all hover:text-gold-light active:scale-95 sm:min-h-0 sm:min-w-0 sm:px-4"
            >
              <span className="hidden sm:inline">Next</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}

        {/* Glass Transition CTA Connecting Projects to Skills */}
        {!selectedProject && onNavigate && (
          <div className="mt-3 flex justify-center sm:mt-4">
            <button
              type="button"
              onClick={() => onNavigate('skills')}
              className={`project-glass-control paint-cta-sheen group relative inline-flex cursor-pointer items-center gap-2.5 rounded-full px-5 py-2 text-xs font-semibold tracking-wide transition-all duration-300 hover:-translate-y-0.5 hover:text-ivory focus-visible:ring-2 focus-visible:ring-gold ${
                activeIndex === PROJECTS.length - 1
                  ? 'border-[#efe0bb]/70 text-ivory shadow-[0_14px_34px_-10px_rgba(0,0,0,0.88),0_0_24px_rgba(226,197,136,0.28)]'
                  : 'text-gold-light'
              }`}
            >
              <span className="font-editorial-italic text-sm text-gold-light sm:text-base">
                Explore the Craft Behind the Work
              </span>
              <ArrowRight
                className="h-3.5 w-3.5 text-gold-light transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>
        )}

        {/* Rich Translucent Frosted Case Study Expansion */}
        <AnimatePresence>
          {selectedProject && (
            <motion.article
              key={selectedProject.id}
              aria-label={`${selectedProject.title} expanded exhibit`}
              initial={reducedMotion ? false : { opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="project-glass-center fixed inset-x-3 bottom-14 top-20 z-40 mx-auto max-h-[calc(100dvh-8.5rem)] w-auto max-w-6xl overflow-y-auto rounded-2xl p-4 sm:absolute sm:inset-x-0 sm:bottom-auto sm:top-auto sm:w-full sm:p-7"
            >
              <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
                {/* Visual Surface + Action Bar + Extra Case Study Highlights */}
                <div className="space-y-4 lg:col-span-6">
                  <div className="overflow-hidden rounded-xl border border-[#efe0bb]/25 bg-[#0d0204]/75 p-1.5 shadow-[0_14px_34px_-10px_rgba(0,0,0,0.8)]">
                    <div className="overflow-hidden rounded-lg bg-black">
                      <div className="aspect-[16/9] w-full">
                        {renderCanvasVisual(selectedProject, true)}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    {selectedProject.repository && (
                      <a
                        href={selectedProject.repository}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="paint-cta-sheen inline-flex items-center gap-1.5 rounded-full border border-gold/50 bg-[#2a0d13] px-4 py-2 text-xs font-semibold text-gold-light transition-colors hover:bg-maroon hover:text-ivory"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>GitHub Repository</span>
                      </a>
                    )}

                    {selectedProject.liveDemo && (
                      <a
                        href={selectedProject.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="paint-cta-sheen inline-flex items-center gap-1.5 rounded-full bg-gold px-4 py-2 text-xs font-semibold text-mahogany transition-colors hover:bg-gold-light"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Open Live Demo</span>
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() => setSelectedId(null)}
                      className="glass-maroon ml-auto inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold text-ivory transition-colors hover:border-gold hover:text-gold-light"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Close Case Study</span>
                    </button>
                  </div>

                  {selectedProject.repositoryNote && (
                    <p className="text-[11px] italic text-ivory/70">
                      {selectedProject.repositoryNote}
                    </p>
                  )}

                  {selectedProject.caseStudySections.length > 0 && (
                    <div className="space-y-2 border-t border-gold/20 pt-3">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-light">
                        Project Highlights
                      </p>
                      <div className="grid gap-2">
                        {selectedProject.caseStudySections.slice(0, 2).map((sec) => (
                          <div key={sec.key} className="glass-maroon rounded-lg p-2.5 text-xs">
                            <p className="font-semibold text-gold-light">{sec.label}</p>
                            <p className="mt-0.5 text-ivory/80">{sec.content}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Right Editorial Case Study Narrative */}
                <div className="space-y-3.5 lg:col-span-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-gold/45 bg-gold/15 px-3 py-0.5 text-[11px] font-semibold text-gold-light">
                      {selectedProject.status}
                    </span>
                    <span className="text-xs font-medium text-ivory/75">
                      {selectedProject.category}
                    </span>
                  </div>

                  <h3 className="font-display text-3xl font-semibold text-ivory sm:text-4xl">
                    {selectedProject.title}
                  </h3>

                  {selectedProject.resumeConnection && (
                    <div className="glass-maroon inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-gold-light">
                      <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{selectedProject.resumeConnection}</span>
                    </div>
                  )}

                  {selectedProject.attributionNote && (
                    <p className="glass-maroon rounded-lg px-3 py-2 text-xs italic text-ivory/85">
                      {selectedProject.attributionNote}
                    </p>
                  )}

                  <div className="grid gap-2.5 text-xs leading-relaxed sm:text-[13px]">
                    <div className="glass-maroon rounded-xl p-3.5">
                      <p className="font-semibold uppercase tracking-wider text-gold-light">
                        Problem
                      </p>
                      <p className="mt-1 text-ivory/90">{selectedProject.problem}</p>
                    </div>
                    <div className="glass-maroon rounded-xl p-3.5">
                      <p className="font-semibold uppercase tracking-wider text-gold-light">
                        {selectedProject.solutionLabel ?? 'Solution'}
                      </p>
                      <p className="mt-1 text-ivory/90">{selectedProject.solution}</p>
                    </div>
                    <div className="glass-maroon rounded-xl p-3.5">
                      <p className="font-semibold uppercase tracking-wider text-gold-light">
                        {selectedProject.contributionLabel ?? 'My Contribution'}
                      </p>
                      <p className="mt-1 text-ivory/90">{selectedProject.contribution}</p>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-light">
                      <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Technologies Verified</span>
                    </div>
                    <ul className="mt-2 flex flex-wrap gap-1.5">
                      {selectedProject.technologies.map((t) => (
                        <li
                          key={t}
                          className="glass-maroon rounded-full px-3 py-0.5 text-[11px] font-medium text-ivory"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.article>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
