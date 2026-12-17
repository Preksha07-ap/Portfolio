import { useCallback, useEffect, useId, useRef, useState } from 'react';
import gsap from 'gsap';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Pause, Play, RotateCcw, Sparkles } from 'lucide-react';
import { SectionId } from '../../hooks/useActiveSection';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { ResumeButton } from '../common/ResumeButton';

interface AboutMomentProps {
  active?: boolean;
  onNavigate: (id: SectionId) => void;
}

interface StoryPoint {
  number: string;
  title: string;
  body: string;
  revealKind: 'mask' | 'upward' | 'slide';
}

const STORY_POINTS: StoryPoint[] = [
  {
    number: '01',
    title: 'MY EDUCATION',
    body: 'B.E. Artificial Intelligence and Data Science at GSSSIETW, Mysuru (2024–2028).',
    revealKind: 'mask',
  },
  {
    number: '02',
    title: 'HOW I BUILD',
    body: 'I enjoy developing applications, connecting frontend experiences with backend systems and exploring intelligent solutions.',
    revealKind: 'upward',
  },
  {
    number: '03',
    title: 'HOW I THINK',
    body: 'I value problem-solving, understanding user needs, learning continuously and collaborating with people.',
    revealKind: 'slide',
  },
  {
    number: '04',
    title: 'BEYOND ENGINEERING',
    body: 'I enjoy painting, sketching and helping beginners learn drawing and painting.',
    revealKind: 'mask',
  },
  {
    number: '05',
    title: 'EXPERIENCES THAT SHAPED ME',
    body: 'Coordinating Department Club activities and events, attending Grace Hopper Celebration India as a 2025 Scholar, and earning 4th Place at ANVESHAN (JSS ISS 2026) shaped how I learn and collaborate.',
    revealKind: 'upward',
  },
];

// Master timeline stage timestamps (~1.35s brisk cadence per stage)
const STAGE_LABELS = ['stage1', 'stage2', 'stage3', 'stage4', 'stage5'] as const;
const STAGE_TIMES = [0, 1.35, 2.7, 4.05, 5.4] as const;

export function AboutMoment({ active = true, onNavigate }: AboutMomentProps) {
  const reducedMotion = useReducedMotion();
  const rawId = useId().replace(/:/g, '');
  const paintMaskId = `about-paint-mask-${rawId}`;
  const featherGradId = `about-edge-feather-${rawId}`;
  const maskBlurId = `about-mask-blur-${rawId}`;
  const paperFilterId = `about-paper-filter-${rawId}`;

  const [currentStage, setCurrentStage] = useState<number>(() => (reducedMotion ? 4 : 0));
  const [highestRevealed, setHighestRevealed] = useState<number>(() => (reducedMotion ? 4 : 0));
  const [isPaused, setIsPaused] = useState(false);
  const [isCompleted, setIsCompleted] = useState(reducedMotion);
  const [isPaperTransforming, setIsPaperTransforming] = useState(false);
  const [pointerOffset, setPointerOffset] = useState({ x: 0, y: 0 });

  // Portrait & Mask Refs controlled by ONE master GSAP timeline
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const portraitSurfaceRef = useRef<HTMLDivElement>(null);
  const maskBrush1Ref = useRef<SVGGElement>(null);
  const maskBrush2Ref = useRef<SVGGElement>(null);
  const maskBrush3Ref = useRef<SVGGElement>(null);
  const maskBrush4Ref = useRef<SVGGElement>(null);
  const maskBrush5Ref = useRef<SVGGElement>(null);
  const goldLineRef = useRef<HTMLDivElement>(null);
  const displacementRef = useRef<SVGFEDisplacementMapElement>(null);
  const creaseOverlayRef = useRef<SVGSVGElement>(null);
  const cornerFlapTLRef = useRef<HTMLDivElement>(null);
  const cornerFlapTRRef = useRef<HTMLDivElement>(null);
  const cornerFlapBLRef = useRef<HTMLDivElement>(null);
  const cornerFlapBRRef = useRef<HTMLDivElement>(null);
  const goldSweepRef = useRef<HTMLDivElement>(null);
  const finalGlowRef = useRef<HTMLDivElement>(null);

  const masterTlRef = useRef<gsap.core.Timeline | null>(null);
  const hasBuiltTimelineRef = useRef(false);

  const applyFinalOriginalState = useCallback(() => {
    setIsPaperTransforming(false);
    const brushes = [
      maskBrush1Ref.current,
      maskBrush2Ref.current,
      maskBrush3Ref.current,
      maskBrush4Ref.current,
      maskBrush5Ref.current,
    ];
    brushes.forEach((b) => {
      if (b) gsap.set(b, { opacity: 1, scale: 1 });
    });
    if (goldLineRef.current) gsap.set(goldLineRef.current, { scaleY: 1 });
    if (displacementRef.current) gsap.set(displacementRef.current, { attr: { scale: 0 } });
    if (creaseOverlayRef.current) gsap.set(creaseOverlayRef.current, { opacity: 0 });
    [
      cornerFlapTLRef.current,
      cornerFlapTRRef.current,
      cornerFlapBLRef.current,
      cornerFlapBRRef.current,
    ].forEach((c) => {
      if (c) gsap.set(c, { opacity: 0, scale: 0.2 });
    });
    if (portraitSurfaceRef.current) {
      gsap.set(portraitSurfaceRef.current, {
        scale: 1,
        rotationX: 0,
        rotationY: 0,
        clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
      });
    }
    if (goldSweepRef.current) gsap.set(goldSweepRef.current, { opacity: 0 });
    if (finalGlowRef.current) gsap.set(finalGlowRef.current, { opacity: 0.4 });
  }, []);

  const buildMasterTimeline = useCallback(() => {
    masterTlRef.current?.kill();

    const brush1 = maskBrush1Ref.current;
    const brush2 = maskBrush2Ref.current;
    const brush3 = maskBrush3Ref.current;
    const brush4 = maskBrush4Ref.current;
    const brush5 = maskBrush5Ref.current;
    const goldLine = goldLineRef.current;
    const surface = portraitSurfaceRef.current;
    const displacement = displacementRef.current;
    const crease = creaseOverlayRef.current;
    const flaps = [
      cornerFlapTLRef.current,
      cornerFlapTRRef.current,
      cornerFlapBLRef.current,
      cornerFlapBRRef.current,
    ];
    const sweep = goldSweepRef.current;
    const glow = finalGlowRef.current;

    if (
      reducedMotion ||
      !brush1 ||
      !brush2 ||
      !brush3 ||
      !brush4 ||
      !brush5 ||
      !goldLine ||
      !surface ||
      !displacement ||
      !crease ||
      flaps.some((f) => !f)
    ) {
      setCurrentStage(4);
      setHighestRevealed(4);
      setIsCompleted(true);
      applyFinalOriginalState();
      return null;
    }

    const [tlFlap, trFlap, blFlap, brFlap] = flaps as HTMLDivElement[];

    // Initial state: Portrait partially concealed (only brush1 visible), Point 1 active
    gsap.set(brush1, { opacity: 1, scale: 1, transformOrigin: '50% 24%' });
    gsap.set(brush2, { opacity: 0, scale: 0.45, transformOrigin: '38% 42%' });
    gsap.set(brush3, { opacity: 0, scale: 0.45, transformOrigin: '65% 56%' });
    gsap.set(brush4, { opacity: 0, scale: 0.45, transformOrigin: '36% 74%' });
    gsap.set(brush5, { opacity: 0, scale: 0.5, transformOrigin: '55% 65%' });
    gsap.set(goldLine, { scaleY: 0.2, transformOrigin: 'top' });
    gsap.set(displacement, { attr: { scale: 0 } });
    gsap.set(crease, { opacity: 0 });
    gsap.set(flaps, { opacity: 0, scale: 0.2 });
    gsap.set(surface, {
      scale: 1,
      rotationX: 0,
      rotationY: 0,
      clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
    });
    if (sweep) gsap.set(sweep, { opacity: 0, xPercent: -115 });
    if (glow) gsap.set(glow, { opacity: 0.22 });

    setCurrentStage(0);
    setHighestRevealed(0);
    setIsCompleted(false);
    setIsPaperTransforming(false);

    const tl = gsap.timeline({
      paused: true,
      onComplete: () => {
        setIsPaperTransforming(false);
        setIsCompleted(true);
        setIsPaused(false);
      },
    });

    // STAGE 1 (t = 0)
    tl.addLabel('stage1', STAGE_TIMES[0]);

    // STAGE 2 (t = 2.3s): Point 2 + next portrait portion
    tl.addLabel('stage2', STAGE_TIMES[1])
      .call(
        () => {
          setCurrentStage(1);
          setHighestRevealed((prev) => Math.max(prev, 1));
        },
        undefined,
        STAGE_TIMES[1],
      )
      .to(brush2, { opacity: 1, scale: 1, duration: 0.62, ease: 'power2.out' }, STAGE_TIMES[1])
      .to(goldLine, { scaleY: 0.4, duration: 0.48, ease: 'power2.out' }, STAGE_TIMES[1]);

    // STAGE 3: Point 3 + next portrait portion
    tl.addLabel('stage3', STAGE_TIMES[2])
      .call(
        () => {
          setCurrentStage(2);
          setHighestRevealed((prev) => Math.max(prev, 2));
        },
        undefined,
        STAGE_TIMES[2],
      )
      .to(brush3, { opacity: 1, scale: 1, duration: 0.62, ease: 'power2.out' }, STAGE_TIMES[2])
      .to(goldLine, { scaleY: 0.6, duration: 0.48, ease: 'power2.out' }, STAGE_TIMES[2]);

    // STAGE 4: Point 4 + next portrait portion
    tl.addLabel('stage4', STAGE_TIMES[3])
      .call(
        () => {
          setCurrentStage(3);
          setHighestRevealed((prev) => Math.max(prev, 3));
        },
        undefined,
        STAGE_TIMES[3],
      )
      .to(brush4, { opacity: 1, scale: 1, duration: 0.62, ease: 'power2.out' }, STAGE_TIMES[3])
      .to(goldLine, { scaleY: 0.8, duration: 0.48, ease: 'power2.out' }, STAGE_TIMES[3]);

    // STAGE 5: Point 5 + complete portrait reveal
    tl.addLabel('stage5', STAGE_TIMES[4])
      .call(
        () => {
          setCurrentStage(4);
          setHighestRevealed(4);
        },
        undefined,
        STAGE_TIMES[4],
      )
      .to(brush5, { opacity: 1, scale: 1, duration: 0.65, ease: 'power2.out' }, STAGE_TIMES[4])
      .to(goldLine, { scaleY: 1, duration: 0.48, ease: 'power2.out' }, STAGE_TIMES[4]);

    // FINAL STAGE: Brief pause after full reveal, then Portrait Paper Transformation & Reform
    const paperStart = 6.25;
    tl.addLabel('paperTransform', paperStart)
      .call(() => setIsPaperTransforming(true), undefined, paperStart)
      // Gentle paper fold & compression (portrait ONLY; text stays crisp & untouched)
      .to(displacement, { attr: { scale: 36 }, duration: 0.36, ease: 'power2.inOut' }, paperStart)
      .to(crease, { opacity: 0.7, duration: 0.32, ease: 'power2.inOut' }, paperStart + 0.03)
      .to(
        surface,
        {
          scale: 0.82,
          rotationX: 12,
          rotationY: -7,
          clipPath: 'polygon(11% 8%, 89% 6%, 93% 90%, 9% 92%)',
          duration: 0.4,
          ease: 'power2.inOut',
        },
        paperStart,
      )
      .to(
        tlFlap,
        { opacity: 0.85, scale: 1, duration: 0.32, ease: 'power2.out' },
        paperStart + 0.04,
      )
      .to(
        trFlap,
        { opacity: 0.85, scale: 1, duration: 0.32, ease: 'power2.out' },
        paperStart + 0.04,
      )
      .to(
        blFlap,
        { opacity: 0.8, scale: 1, duration: 0.32, ease: 'power2.out' },
        paperStart + 0.05,
      )
      .to(
        brFlap,
        { opacity: 0.8, scale: 1, duration: 0.32, ease: 'power2.out' },
        paperStart + 0.05,
      )

      // Unfold & reform cleanly back into the complete original portrait
      .to(
        displacement,
        { attr: { scale: 0 }, duration: 0.42, ease: 'power3.out' },
        paperStart + 0.48,
      )
      .to(crease, { opacity: 0, duration: 0.36, ease: 'power2.out' }, paperStart + 0.48)
      .to(flaps, { opacity: 0, scale: 0.2, duration: 0.32, ease: 'power2.in' }, paperStart + 0.46)
      .to(
        surface,
        {
          scale: 1,
          rotationX: 0,
          rotationY: 0,
          clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
          duration: 0.46,
          ease: 'power3.out',
        },
        paperStart + 0.46,
      )
      .call(() => setIsPaperTransforming(false), undefined, paperStart + 0.94);

    // Subtle antique-gold light sweep upon returning to original portrait
    if (sweep) {
      tl.fromTo(
        sweep,
        { xPercent: -115, opacity: 0 },
        { xPercent: 115, opacity: 0.72, duration: 0.58, ease: 'power2.inOut' },
        paperStart + 0.72,
      ).to(sweep, { opacity: 0, duration: 0.16 }, paperStart + 1.24);
    }
    if (glow) {
      tl.to(glow, { opacity: 0.62, duration: 0.34, ease: 'power2.out' }, paperStart + 0.74).to(
        glow,
        { opacity: 0.36, duration: 0.4, ease: 'sine.inOut' },
        paperStart + 1.08,
      );
    }

    masterTlRef.current = tl;
    return tl;
  }, [applyFinalOriginalState, reducedMotion]);

  // Coordinate lifecycle with section visibility
  useEffect(() => {
    if (reducedMotion) {
      setCurrentStage(4);
      setHighestRevealed(4);
      setIsCompleted(true);
      applyFinalOriginalState();
      return;
    }

    if (active) {
      if (!hasBuiltTimelineRef.current) {
        hasBuiltTimelineRef.current = true;
        const tl = buildMasterTimeline();
        tl?.play(0);
        setIsPaused(false);
      } else if (masterTlRef.current && !isPaused && !isCompleted) {
        masterTlRef.current.play();
      }
    } else if (masterTlRef.current && !isCompleted) {
      // Pause gracefully if visitor leaves About mid-sequence
      masterTlRef.current.pause();
    }
  }, [active, applyFinalOriginalState, buildMasterTimeline, isCompleted, isPaused, reducedMotion]);

  useEffect(() => {
    return () => {
      masterTlRef.current?.kill();
    };
  }, []);

  // Subtle depth & parallax on portrait
  useEffect(() => {
    if (reducedMotion) return;
    if (typeof window !== 'undefined' && !window.matchMedia('(hover: hover)').matches) return;

    const onMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      setPointerOffset({ x: nx * 5, y: ny * 3.5 });
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [reducedMotion]);

  const jumpToStage = (stageIdx: number) => {
    if (reducedMotion) {
      setCurrentStage(stageIdx);
      setHighestRevealed(4);
      return;
    }

    const tl = masterTlRef.current ?? buildMasterTimeline();
    if (!tl) return;

    const label = STAGE_LABELS[stageIdx] ?? 'stage1';
    setIsPaperTransforming(false);
    setCurrentStage(stageIdx);
    setHighestRevealed((prev) => Math.max(prev, stageIdx));
    setIsCompleted(false);

    // Seek cleanly to the exact portrait mask state for that stage (and nudge +0.6s so its brush stroke is open)
    const targetTime = (STAGE_TIMES[stageIdx] ?? 0) + (stageIdx > 0 ? 0.6 : 0);
    tl.seek(targetTime, true);

    if (!isPaused) {
      tl.play();
    } else {
      tl.pause();
      // Ensure label reference stays clean
      void label;
    }
  };

  const handleTogglePause = () => {
    const tl = masterTlRef.current;
    if (!tl || reducedMotion) return;

    if (isCompleted) {
      const fresh = buildMasterTimeline();
      fresh?.play(0);
      setIsPaused(false);
      return;
    }

    if (isPaused) {
      setIsPaused(false);
      tl.play();
    } else {
      setIsPaused(true);
      tl.pause();
    }
  };

  const handleShowAll = () => {
    if (reducedMotion) {
      setCurrentStage(4);
      setHighestRevealed(4);
      setIsCompleted(true);
      return;
    }

    const tl = masterTlRef.current ?? buildMasterTimeline();
    setHighestRevealed(4);
    setCurrentStage(4);
    setIsPaused(false);

    if (tl) {
      setIsCompleted(false);
      // Seek right to Stage 5 complete reveal and run the brief paper transformation & reform
      tl.seek(STAGE_TIMES[4] + 0.62, true);
      tl.play();
    }
  };

  const handleReplay = () => {
    if (reducedMotion) return;
    const tl = buildMasterTimeline();
    setIsPaused(false);
    tl?.play(0);
  };

  const activePoint = STORY_POINTS[currentStage] ?? STORY_POINTS[0];
  const previousPoints = STORY_POINTS.slice(0, highestRevealed + 1).filter(
    (_, idx) => idx !== currentStage,
  );

  const px = reducedMotion ? 0 : pointerOffset.x;
  const py = reducedMotion ? 0 : pointerOffset.y;

  return (
    <div className="maroon-canvas-surface relative flex h-full w-full items-start justify-center overflow-y-auto overflow-x-hidden bg-gradient-to-br from-[#280a11] via-[#17060a] to-[#0f0306] px-3.5 pb-16 pt-[calc(3.75rem+env(safe-area-inset-top))] text-ivory sm:px-8 lg:items-center lg:overflow-hidden lg:px-14 lg:pb-8 lg:pt-16">
      {/* Hidden SVG Paint-Mask & Temporary Paper-Fold Filter */}
      <svg className="pointer-events-none absolute h-0 w-0 overflow-hidden" aria-hidden="true">
        <defs>
          <filter id={maskBlurId} x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="0.048" />
          </filter>

          <radialGradient id={featherGradId} cx="50%" cy="48%" r="50%">
            <stop offset="62%" stopColor="white" stopOpacity="1" />
            <stop offset="86%" stopColor="white" stopOpacity="0.58" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>

          {/* Coordinated Five-Stage Organic Paint Mask (objectBoundingBox 0..1) */}
          <mask id={paintMaskId} maskContentUnits="objectBoundingBox">
            <rect x="0" y="0" width="1" height="1" fill="black" />
            <g filter={`url(#${maskBlurId})`}>
              {/* Stage 1: Initial ~24% reveal around Preksha's face & upper chair */}
              <g ref={maskBrush1Ref}>
                <ellipse cx="0.52" cy="0.28" rx="0.28" ry="0.22" fill="white" />
                <ellipse cx="0.54" cy="0.16" rx="0.22" ry="0.14" fill="white" />
              </g>
              {/* Stage 2: ~20% more (upper torso & chair frame) */}
              <g ref={maskBrush2Ref}>
                <ellipse cx="0.44" cy="0.46" rx="0.33" ry="0.22" fill="white" />
                <ellipse cx="0.62" cy="0.42" rx="0.24" ry="0.18" fill="white" />
              </g>
              {/* Stage 3: Next portion (arms, mid-body & right curve) */}
              <g ref={maskBrush3Ref}>
                <ellipse cx="0.58" cy="0.58" rx="0.36" ry="0.24" fill="white" />
                <ellipse cx="0.32" cy="0.56" rx="0.24" ry="0.2" fill="white" />
              </g>
              {/* Stage 4: Lower portrait & legs */}
              <g ref={maskBrush4Ref}>
                <ellipse cx="0.46" cy="0.76" rx="0.38" ry="0.24" fill="white" />
                <ellipse cx="0.64" cy="0.72" rx="0.28" ry="0.22" fill="white" />
              </g>
              {/* Stage 5: Full organic portrait integration */}
              <g ref={maskBrush5Ref}>
                <rect x="0.02" y="0.02" width="0.96" height="0.96" fill={`url(#${featherGradId})`} />
              </g>
            </g>
          </mask>

          {/* Subtle paper displacement filter active ONLY during Stage-5 paper fold & reform */}
          <filter id={paperFilterId} x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence
              type="turbulence"
              baseFrequency="0.022 0.028"
              numOctaves="3"
              seed="7"
              result="paperNoise"
            />
            <feDisplacementMap
              ref={displacementRef}
              in="SourceGraphic"
              in2="paperNoise"
              scale="0"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {/* Atmospheric Deep Maroon & Champagne-Gold Ambience + Luminous Back Curves */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 46% 60% at 24% 52%, rgba(226, 197, 136, 0.16) 0%, rgba(134, 42, 56, 0.28) 48%, transparent 78%), radial-gradient(ellipse 48% 54% at 72% 48%, rgba(154, 48, 64, 0.28) 0%, rgba(226, 197, 136, 0.1) 52%, transparent 78%)',
        }}
      />

      <svg
        aria-hidden="true"
        viewBox="0 0 1200 720"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-50"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="aboutGlassLightArc" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#efe0bb" stopOpacity="0" />
            <stop offset="45%" stopColor="#efe0bb" stopOpacity="0.34" />
            <stop offset="80%" stopColor="#e2c588" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#e2c588" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M 480 620 C 660 410, 860 510, 1240 210" stroke="url(#aboutGlassLightArc)" strokeWidth="2.2" />
        <path d="M 440 220 C 690 120, 920 260, 1240 120" stroke="url(#aboutGlassLightArc)" strokeWidth="1.4" />
        <circle cx="880" cy="360" r="170" fill="rgba(162, 52, 70, 0.16)" />
      </svg>

      {/* Editorial Composition: Integrated Portrait (40–45% Left) + Sequential Story (Right) */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1380px] grid-cols-1 items-center gap-4 py-1 sm:gap-7 lg:grid-cols-12 lg:gap-10 lg:py-2">
        {/* LEFT SIDE (~42% width): Borderless Organic Paint-Masked Portrait Integrated into Canvas */}
        <div
          ref={portraitWrapRef}
          className="about-portrait relative flex items-center justify-center lg:col-span-5"
        >
          <div
            className="relative flex w-full max-w-[225px] items-center justify-center sm:max-w-[300px] lg:max-w-none"
            style={{ perspective: '1100px' }}
          >
            {/* Soft maroon ambient glow behind the integrated portrait */}
            <div
              ref={finalGlowRef}
              aria-hidden="true"
              style={{
                transform: `translate3d(${(px * -0.5).toFixed(1)}px, ${(py * -0.5).toFixed(1)}px, 0)`,
                transition: 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className="pointer-events-none absolute -inset-8 rounded-full bg-gradient-to-br from-gold/25 via-[#6e202a]/55 to-transparent opacity-25 blur-3xl"
            />

            {/* Portrait Surface (NO rigid frame, NO oval crop — painted organically into background) */}
            <div
              ref={portraitSurfaceRef}
              className="relative w-full overflow-hidden"
              style={{
                transform: `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0)`,
                transition: 'transform 380ms cubic-bezier(0.22, 1, 0.36, 1)',
                filter: isPaperTransforming ? `url(#${paperFilterId})` : 'none',
              }}
            >
              <div
                className="relative aspect-[4/4.3] max-h-[250px] w-full sm:max-h-[340px] lg:aspect-[3/4] lg:max-h-[540px]"
                style={{
                  maskImage: `url(#${paintMaskId})`,
                  WebkitMaskImage: `url(#${paintMaskId})`,
                  maskSize: '100% 100%',
                  WebkitMaskSize: '100% 100%',
                  maskRepeat: 'no-repeat',
                  WebkitMaskRepeat: 'no-repeat',
                }}
              >
                <img
                  src="/assets/portrait/preksha-about.jpg"
                  alt="Portrait of Preksha AP seated in a tufted chair"
                  className="h-full w-full object-cover object-[50%_68%]"
                />

                {/* Soft radial edge integration so portrait blends seamlessly with maroon background */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'radial-gradient(ellipse 74% 78% at 50% 48%, transparent 56%, rgba(23, 6, 10, 0.52) 86%, rgba(23, 6, 10, 0.94) 100%)',
                  }}
                />
              </div>

              {/* Temporary Paper Crease Facets (Stage 5 completion only) */}
              <svg
                ref={creaseOverlayRef}
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 h-full w-full opacity-0 mix-blend-multiply"
              >
                <polygon points="0,0 52,20 26,48" fill="rgba(25,6,10,0.44)" />
                <polygon points="100,0 52,20 76,50" fill="rgba(255,244,224,0.3)" />
                <polygon points="26,48 52,20 76,50 48,76" fill="rgba(20,4,8,0.36)" />
                <polygon points="100,100 76,50 48,76" fill="rgba(22,5,9,0.5)" />
                <path
                  d="M0 0 L26 48 L48 76 L100 100 M100 0 L76 50 L26 48 M52 20 L48 76"
                  stroke="rgba(248,236,212,0.55)"
                  strokeWidth="0.7"
                  fill="none"
                />
              </svg>

              {/* Brief Ivory Paper Corner Folds (Stage 5 completion only) */}
              <div
                ref={cornerFlapTLRef}
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-0 z-30 h-[28%] w-[26%] opacity-0 drop-shadow-[5px_5px_8px_rgba(0,0,0,0.65)]"
                style={{
                  transformOrigin: '0% 0%',
                  clipPath: 'polygon(100% 0%, 0% 100%, 72% 72%)',
                  background: 'linear-gradient(135deg, #fff9ee 0%, #ead6b5 58%, #bfa174 100%)',
                }}
              />
              <div
                ref={cornerFlapTRRef}
                aria-hidden="true"
                className="pointer-events-none absolute right-0 top-0 z-30 h-[28%] w-[26%] opacity-0 drop-shadow-[-5px_5px_8px_rgba(0,0,0,0.65)]"
                style={{
                  transformOrigin: '100% 0%',
                  clipPath: 'polygon(0% 0%, 100% 100%, 28% 72%)',
                  background: 'linear-gradient(225deg, #fff9ee 0%, #ead6b5 58%, #bfa174 100%)',
                }}
              />
              <div
                ref={cornerFlapBLRef}
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-0 z-30 h-[28%] w-[26%] opacity-0 drop-shadow-[5px_-5px_8px_rgba(0,0,0,0.65)]"
                style={{
                  transformOrigin: '0% 100%',
                  clipPath: 'polygon(0% 0%, 100% 100%, 72% 28%)',
                  background: 'linear-gradient(45deg, #f8ecd7 0%, #e1caa3 58%, #b29265 100%)',
                }}
              />
              <div
                ref={cornerFlapBRRef}
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 right-0 z-30 h-[28%] w-[26%] opacity-0 drop-shadow-[-5px_-5px_8px_rgba(0,0,0,0.65)]"
                style={{
                  transformOrigin: '100% 100%',
                  clipPath: 'polygon(100% 0%, 0% 100%, 28% 28%)',
                  background: 'linear-gradient(315deg, #f8ecd7 0%, #e1caa3 58%, #b29265 100%)',
                }}
              />

              {/* Subtle Antique-Gold Light Sweep upon Reforming */}
              <div
                ref={goldSweepRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 w-[44%] bg-gradient-to-r from-transparent via-gold-light/45 to-transparent opacity-0 blur-md"
              />
            </div>
          </div>
        </div>

        {/* RIGHT SIDE (~58% width): Primary Translucent Burgundy Glass Panel */}
        <div className="about-editorial glass-primary relative flex flex-col justify-center overflow-hidden rounded-2xl p-4 sm:p-6 lg:col-span-7">
          <span
            aria-hidden="true"
            className="glass-edge-reflection pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#efe0bb]/14 to-transparent"
          />
          {/* Top Heading + Discreet Story Controls */}
          <div className="flex flex-wrap items-end justify-between gap-2.5 border-b border-gold/25 pb-3 sm:gap-3 sm:pb-3.5">
            <div>
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-6 bg-gold-light/75 sm:w-8" />
                <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-gold-light sm:text-xs sm:tracking-[0.34em]">
                  Chapter {activePoint.number} of 0{STORY_POINTS.length}
                </p>
              </div>
              <h2 className="font-display mt-1 text-2xl font-bold tracking-[0.04em] text-ivory sm:text-4xl lg:text-[2.65rem]">
                A LITTLE MORE{' '}
                <span className="font-editorial-italic gold-text-glow font-medium text-gold-light">
                  ABOUT ME
                </span>
              </h2>
            </div>

            {/* Discreet Translucent Glass Pause / Continue / Show all / Replay Controls */}
            <div className="flex flex-wrap items-center gap-2">
              {!isCompleted ? (
                <button
                  type="button"
                  onClick={handleTogglePause}
                  aria-label={isPaused ? 'Continue story reveal' : 'Pause story reveal'}
                  className="glass-maroon inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-gold-light transition-colors hover:border-gold-light hover:text-ivory active:scale-95 focus-visible:ring-2 focus-visible:ring-gold"
                >
                  {isPaused ? (
                    <>
                      <Play className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Continue</span>
                    </>
                  ) : (
                    <>
                      <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Pause</span>
                    </>
                  )}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleReplay}
                  aria-label="Replay five-stage story animation"
                  className="glass-maroon inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-gold-light transition-colors hover:border-gold-light hover:text-ivory active:scale-95 focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Replay</span>
                </button>
              )}

              {highestRevealed < STORY_POINTS.length - 1 && (
                <button
                  type="button"
                  onClick={handleShowAll}
                  className="glass-maroon inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-ivory transition-colors hover:border-gold-light hover:text-gold-light active:scale-95 focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <Sparkles className="h-3.5 w-3.5 text-gold-light" aria-hidden="true" />
                  <span>Show all</span>
                </button>
              )}
            </div>
          </div>

          {/* Clickable 5-Stage Progress Indicator */}
          <div
            role="tablist"
            aria-label="About story stages"
            className="mt-2.5 flex items-center gap-2 sm:mt-4"
          >
            {STORY_POINTS.map((pt, idx) => {
              const isActive = idx === currentStage;
              const isUnlocked = idx <= highestRevealed;
              return (
                <button
                  key={pt.number}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Stage ${pt.number}: ${pt.title}`}
                  onClick={() => jumpToStage(idx)}
                  className={`group flex flex-1 cursor-pointer flex-col gap-1 py-1.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold`}
                >
                  <span
                    className={`h-1 w-full rounded-full transition-all duration-300 ${
                      isActive
                        ? 'bg-gold-light shadow-[0_0_10px_rgba(215,183,120,0.75)]'
                        : isUnlocked
                          ? 'bg-gold/55 group-hover:bg-gold-light/80'
                          : 'bg-gold/18 group-hover:bg-gold/40'
                    }`}
                  />
                  <span
                    className={`text-[10px] font-semibold tracking-[0.16em] transition-colors ${
                      isActive
                        ? 'text-gold-light'
                        : isUnlocked
                          ? 'text-ivory/60 group-hover:text-ivory/90'
                          : 'text-ivory/30 group-hover:text-ivory/65'
                    }`}
                  >
                    {pt.number}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Vertical Story Timeline Container */}
          <div className="relative mt-3.5 pl-7 sm:mt-5 sm:pl-9">
            <div
              aria-hidden="true"
              className="absolute bottom-2 left-[10px] top-2 w-px bg-gold/18 sm:left-[12px]"
            />
            <div
              ref={goldLineRef}
              aria-hidden="true"
              className="absolute bottom-2 left-[10px] top-2 w-[1.5px] bg-gradient-to-b from-gold-light via-gold to-gold/30 sm:left-[12px]"
            />

            {/* PROMINENT ACTIVE STORY POINT */}
            <div className="relative min-h-[110px] sm:min-h-[148px]">
              <span
                aria-hidden="true"
                className="absolute -left-7 top-1.5 flex h-5 w-5 scale-110 items-center justify-center rounded-full border border-gold-light bg-[#3f121b] shadow-[0_0_16px_rgba(215,183,120,0.7)] sm:-left-9"
              >
                <span className="h-2 w-2 rounded-full bg-gold-light" />
              </span>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activePoint.number}
                  initial={
                    reducedMotion
                      ? false
                      : activePoint.revealKind === 'mask'
                        ? { opacity: 0.2, clipPath: 'inset(0 100% 0 0)' }
                        : activePoint.revealKind === 'upward'
                          ? { opacity: 0, y: 18 }
                          : { opacity: 0, x: -16 }
                  }
                  animate={{
                    opacity: 1,
                    x: 0,
                    y: 0,
                    clipPath: 'inset(0 0% 0 0)',
                  }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  className="py-1"
                >
                  <p className="font-display flex items-baseline gap-3 text-xl font-bold tracking-[0.06em] text-gold-light sm:text-[22px] lg:text-[24px]">
                    <span className="font-editorial-italic gold-text-glow text-2xl font-medium text-gold-light">
                      {activePoint.number}
                    </span>
                    <span aria-hidden="true" className="text-gold/55">
                      —
                    </span>
                    <span className="text-ivory">{activePoint.title}</span>
                  </p>

                  <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-ivory/95 sm:mt-3 sm:text-[17px] lg:text-[18px] lg:leading-[1.7]">
                    {activePoint.body}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* SUBDUED PREVIOUSLY REVEALED POINTS (Future points stay concealed until their turn) */}
            {previousPoints.length > 0 && (
              <div className="mt-4 space-y-2 border-t border-gold/15 pt-3">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-light/60">
                  Revealed Chapters
                </p>
                <ul className="space-y-1.5">
                  {previousPoints.map((pt) => {
                    const ptIdx = STORY_POINTS.findIndex((p) => p.number === pt.number);
                    return (
                      <li key={pt.number} className="relative">
                        <span
                          aria-hidden="true"
                          className="absolute -left-7 top-1.5 flex h-4 w-4 items-center justify-center rounded-full border border-gold/35 bg-[#1a060a] sm:-left-9"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-gold/50" />
                        </span>
                        <button
                          type="button"
                          onClick={() => jumpToStage(ptIdx)}
                          className="flex w-full cursor-pointer flex-wrap items-baseline gap-x-2 gap-y-0.5 py-0.5 text-left text-xs text-ivory/55 transition-colors hover:text-ivory/90 focus-visible:ring-2 focus-visible:ring-gold sm:flex-nowrap sm:text-[13px]"
                        >
                          <span className="font-editorial-italic shrink-0 text-gold-light/70">
                            {pt.number}
                          </span>
                          <span className="shrink-0 font-semibold uppercase tracking-[0.14em] text-gold-light/75">
                            {pt.title}
                          </span>
                          <span className="line-clamp-1 text-ivory/50 sm:truncate">{pt.body}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>

          {/* Resume CTA + "Explore My Projects →" Navigation Control */}
          <div className="mt-5 border-t border-gold/25 pt-4 sm:mt-6">
            <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-4">
              <ResumeButton variant="pill" className="justify-center" />

              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="champagne-nav-btn paint-cta-sheen group relative inline-flex min-h-[42px] cursor-pointer items-center justify-center gap-2.5 rounded-full px-5 py-2.5 text-xs font-semibold tracking-wide text-ivory transition-all duration-300 hover:-translate-y-0.5 hover:text-gold-light active:scale-95 focus-visible:ring-2 focus-visible:ring-gold"
              >
                <span className="font-editorial-italic text-sm text-gold-light sm:text-base">
                  Explore My Projects
                </span>
                <ArrowRight
                  className="h-3.5 w-3.5 text-gold-light transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
