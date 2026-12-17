import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { SectionId } from '../../hooks/useActiveSection';
import { BrushStroke } from '../transitions/BrushStroke';
import { CrumplingPhotoFrame, CrumplingPhotoHandle } from './CrumplingPhotoFrame';
import {
  HangingCardHandle,
  HangingIdentity,
  HangingIdentityCard,
} from './HangingIdentityCard';

interface GalleryOpeningProps {
  active?: boolean;
  onNavigate: (id: SectionId) => void;
}

const IDENTITIES: HangingIdentity[] = [
  {
    id: 'developer',
    canLabel: 'I CAN BUILD',
    shortLabel: 'Developer',
    cardHeadline: 'DEVELOPER',
    supportingText: 'Building useful digital products and intelligent applications.',
    photo: '/assets/portrait/preksha-original.jpg',
    photoAlt: 'Portrait of Preksha AP smiling outdoors',
    photoCaption: 'Preksha AP · Developer',
    photoTag: 'Full-Stack Engineering',
  },
  {
    id: 'entrepreneurial-thinker',
    canLabel: 'I CAN CREATE',
    shortLabel: 'Entrepreneur',
    cardHeadline: 'ENTREPRENEURIAL THINKER',
    supportingText: 'Exploring problems, opportunities and meaningful solutions.',
    photo: '/assets/photos/polygnan-opporhub.webp',
    photoAlt:
      'Preksha AP standing and explaining the OpporHub presentation at Polygnan',
    photoCaption: 'Presenting OpporHub · Polygnan Fellowship',
    photoTag: 'Top 7 Demo Day Project',
    hasAchievementDetail: true,
  },
  {
    id: 'event-organizer',
    canLabel: 'I CAN BRING PEOPLE TOGETHER',
    shortLabel: 'Event Organizer',
    cardHeadline: 'EVENT ORGANIZER',
    supportingText: 'Organizing events and coordinating teams to create memorable experiences.',
    photo: '/assets/photos/conference-attendee.webp',
    photoAlt:
      'Preksha AP and fellow coordinators at the event she organized and participated in as a coordinator',
    photoCaption: 'Event Organizer · Coordinator',
    photoTag: 'Campus Events & Coordination',
  },
  {
    id: 'conference-attendee',
    canLabel: 'I CAN EXPLORE',
    shortLabel: 'Conference Attendee',
    cardHeadline: 'CONFERENCE ATTENDEE',
    supportingText: 'Conference Attendee — Grace Hopper Celebration India',
    photo: '/assets/photos/ghci-scholar.webp',
    photoAlt:
      'Preksha AP wearing a brown top at Grace Hopper Celebration India (GHCI)',
    photoCaption: 'Grace Hopper Celebration India (GHCI)',
    photoTag: 'GHCI Scholar',
  },
  {
    id: 'teacher-mentor',
    canLabel: 'I CAN INSPIRE',
    shortLabel: 'Mentor',
    cardHeadline: 'TEACHER & MENTOR',
    supportingText: 'Sharing knowledge and encouraging creativity.',
    photo: '/assets/photos/painting-tutor.webp',
    photoAlt: 'Preksha mentoring a young student in drawing and painting techniques',
    photoCaption: 'Painting & Drawing Session · 2026',
    photoTag: 'Creative Mentoring',
  },
  {
    id: 'artist-creative-thinker',
    canLabel: 'I CAN IMAGINE',
    shortLabel: 'Artist',
    cardHeadline: 'ARTIST & CREATIVE THINKER',
    supportingText: 'Exploring ideas through painting and visual creativity.',
    photo: '/assets/photos/artist-collage.jpg',
    photoAlt: 'Collage of original paintings and ink sketches by Preksha Paramesh',
    photoCaption: 'Paintings & Sketches · Preksha Paramesh',
    photoTag: 'Personal Studio Craft',
  },
];

export function GalleryOpening({ active = true, onNavigate }: GalleryOpeningProps) {
  const reducedMotion = useReducedMotion();
  const [displayedIndex, setDisplayedIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [hintVisible, setHintVisible] = useState(true);
  const [pointerOffset, setPointerOffset] = useState({ x: 0, y: 0 });

  const stageRef = useRef<HTMLDivElement>(null);
  const heroHeaderRef = useRef<HTMLDivElement>(null);
  const cardStackRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HangingCardHandle>(null);
  const photoRef = useRef<CrumplingPhotoHandle>(null);
  const prevActiveRef = useRef(active);
  const hasCompletedSequenceRef = useRef(false);
  const autoTimerRef = useRef<number | null>(null);
  const triggerNextIdentityRef = useRef<() => void>(() => {});

  const activeIdentity = IDENTITIES[displayedIndex] ?? IDENTITIES[0];
  const isLastIdentity = displayedIndex === IDENTITIES.length - 1;

  // Reset folded/dissolved gateway elements cleanly if visitor returns to Opening
  useEffect(() => {
    if (active && !prevActiveRef.current) {
      cardRef.current?.resetCard();
      photoRef.current?.resetPhoto();
      setIsTransitioning(false);
      setHintVisible(true);
    }
    prevActiveRef.current = active;
  }, [active]);

  // Preload upcoming identity photographs shortly after Developer mounts so every auto-step renders smoothly
  useEffect(() => {
    const timer = window.setTimeout(() => {
      const srcs = [
        ...IDENTITIES.slice(1).map((i) => i.photo).filter((p): p is string => Boolean(p)),
        '/assets/photos/anveshan-award.webp',
      ];
      srcs.forEach((src) => {
        const preload = new Image();
        preload.src = src;
      });
    }, 600);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (reducedMotion) {
        gsap.set([heroHeaderRef.current, cardStackRef.current, rightColRef.current], {
          opacity: 1,
          y: 0,
          x: 0,
          scale: 1,
        });
        return;
      }

      gsap
        .timeline({ defaults: { ease: 'power3.out' } })
        .fromTo(
          [heroHeaderRef.current, cardStackRef.current],
          { opacity: 0.85, y: 10 },
          { opacity: 1, y: 0, duration: 0.45, stagger: 0.05 },
        )
        .fromTo(
          rightColRef.current,
          { opacity: 0.85, x: 12, scale: 0.985 },
          { opacity: 1, x: 0, scale: 1, duration: 0.5 },
          0.06,
        );
    }, stageRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion) return;
    if (typeof window !== 'undefined' && !window.matchMedia('(hover: hover)').matches) return;

    const onMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      setPointerOffset({ x: nx, y: ny });
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [reducedMotion]);

  const triggerNextIdentity = () => {
    if (isTransitioning) return;

    // Cancel any pending autoplay timer so manual and automatic triggers can never overlap
    if (autoTimerRef.current !== null) {
      window.clearTimeout(autoTimerRef.current);
      autoTimerRef.current = null;
    }
    setHintVisible(false);

    // Special Gateway on Artist & Creative Thinker: transition into About instead of looping
    if (isLastIdentity) {
      hasCompletedSequenceRef.current = true;
      setIsTransitioning(true);
      let remaining = 0;
      const finishGateway = () => {
        remaining -= 1;
        if (remaining <= 0) {
          setIsTransitioning(false);
        }
      };

      if (cardRef.current) remaining += 1;
      if (photoRef.current) remaining += 1;

      if (remaining === 0) {
        onNavigate('about');
        setIsTransitioning(false);
        return;
      }

      cardRef.current?.playGatewayFoldOut(finishGateway);
      photoRef.current?.playGatewayPaintDissolve(() => {
        onNavigate('about');
      }, finishGateway);
      return;
    }

    const nextIndex = displayedIndex + 1;
    const nextIdentity = IDENTITIES[nextIndex];

    setIsTransitioning(true);

    let remaining = 0;
    const markDone = () => {
      remaining -= 1;
      if (remaining <= 0) {
        setIsTransitioning(false);
        setHintVisible(true);
      }
    };

    if (cardRef.current) {
      remaining += 1;
    }
    if (photoRef.current) {
      remaining += 1;
    }

    if (remaining === 0) {
      setDisplayedIndex(nextIndex);
      setIsTransitioning(false);
      setHintVisible(true);
      return;
    }

    // Launch both animations concurrently:
    // - Hanging card executes a 3D top-hinged calendar page flip
    // - Photograph visibly wrinkles, folds corners inward, crumples into a paper ball & flies away
    cardRef.current?.playCalendarFlip(nextIdentity, markDone);
    photoRef.current?.playCrumpleTransition(
      () => {
        setDisplayedIndex(nextIndex);
      },
      markDone,
    );
  };

  triggerNextIdentityRef.current = triggerNextIdentity;

  // Automatic sequential progression reusing the exact manual transition handler:
  // Developer waits 2s, each subsequent identity waits 1s after transition completion, ending in About.
  useEffect(() => {
    if (autoTimerRef.current !== null) {
      window.clearTimeout(autoTimerRef.current);
      autoTimerRef.current = null;
    }

    if (!active || isTransitioning || reducedMotion || hasCompletedSequenceRef.current) {
      return;
    }

    const delayMs = displayedIndex === 0 ? 2000 : 1000;
    autoTimerRef.current = window.setTimeout(() => {
      autoTimerRef.current = null;
      triggerNextIdentityRef.current();
    }, delayMs);

    return () => {
      if (autoTimerRef.current !== null) {
        window.clearTimeout(autoTimerRef.current);
        autoTimerRef.current = null;
      }
    };
  }, [active, displayedIndex, isTransitioning, reducedMotion]);

  return (
    <div
      ref={stageRef}
      aria-label="Preksha AP — Portfolio Introduction"
      className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#19070b] bg-gradient-to-br from-[#2d0c13] via-[#19070b] to-[#0e0305] px-4 pb-[calc(0.5rem+env(safe-area-inset-bottom))] pt-[calc(3.5rem+env(safe-area-inset-top))] text-ivory sm:px-10 sm:pb-5 sm:pt-16 lg:px-14"
    >
      {/* Fine Pigment Grain Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.055] mix-blend-overlay"
        style={{
          backgroundImage:
            'radial-gradient(rgba(248, 240, 228, 0.75) 0.6px, transparent 0.6px), radial-gradient(rgba(215, 183, 120, 0.65) 0.6px, transparent 0.6px)',
          backgroundSize: '18px 18px, 27px 27px',
          backgroundPosition: '0 0, 9px 11px',
        }}
      />

      {/* Subtle Moving Warm Ambient Light */}
      <motion.div
        aria-hidden="true"
        animate={
          reducedMotion
            ? undefined
            : {
                opacity: [0.8, 1, 0.84],
                scale: [1, 1.05, 1],
                x: [0, 16, 0],
                y: [0, -8, 0],
              }
        }
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 52% 64% at 72% 48%, rgba(226, 197, 136, 0.2) 0%, rgba(134, 42, 56, 0.34) 46%, transparent 78%), radial-gradient(ellipse 48% 52% at 24% 52%, rgba(154, 48, 64, 0.36) 0%, rgba(226, 197, 136, 0.1) 52%, transparent 78%)',
        }}
      />

      {/* Luminous Champagne & Wine Ambient Curves Behind Glass Layers */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 720"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="openingGlassArc" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#efe0bb" stopOpacity="0" />
            <stop offset="30%" stopColor="#efe0bb" stopOpacity="0.28" />
            <stop offset="70%" stopColor="#e2c588" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#e2c588" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M -40 540 C 260 400, 620 560, 1240 240" stroke="url(#openingGlassArc)" strokeWidth="2" />
        <path d="M -20 180 C 320 260, 720 110, 1220 310" stroke="url(#openingGlassArc)" strokeWidth="1.2" />
      </svg>

      {/* Main Responsive Opening Stage (Heading above Photo on Mobile, Two-Column on Desktop) */}
      <div className="relative z-10 mx-auto my-auto grid max-h-[calc(100dvh-7.8rem)] w-full max-w-[1440px] grid-cols-1 items-center gap-2.5 overflow-y-auto overflow-x-hidden py-0.5 sm:gap-5 lg:max-h-none lg:grid-cols-12 lg:grid-rows-[auto_auto] lg:content-center lg:gap-x-6 lg:gap-y-2 lg:overflow-visible">
        {/* IDENTITY HEADING BLOCK — Always Prominent at Top on Mobile, Top-Left on Desktop */}
        <div
          ref={heroHeaderRef}
          className="relative z-10 order-1 flex flex-col items-center text-center lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:items-start lg:text-left"
        >
          {/* THE LIVING CANVAS Eyebrow */}
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="hidden h-px w-8 bg-gold-light/75 lg:inline-block" />
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-gold-light sm:text-xs sm:tracking-[0.36em]">
              {PROFILE.portfolioTitle}
            </p>
          </div>

          {/* Hi, I'm PREKSHA AP. + Travelling Maroon Paint Reveal */}
          <div className="mt-0.5 flex w-full flex-col items-center lg:mt-1 lg:items-start">
            <div className="relative flex w-full max-w-[580px] flex-wrap items-baseline justify-center gap-x-2 py-0.5 sm:gap-x-3 sm:py-2.5 lg:justify-start">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-x-6 inset-y-0 rounded-full bg-gold/15 blur-2xl"
              />
              <BrushStroke
                variant="hero"
                animate={!reducedMotion}
                delay={0.15}
                className="absolute -inset-x-4 inset-y-0 h-full w-[108%] lg:-left-6"
              />
              <motion.h1
                initial={
                  reducedMotion
                    ? { clipPath: 'inset(0 0% 0 0)', opacity: 1 }
                    : { clipPath: 'inset(0 18% 0 0)', opacity: 0.94 }
                }
                animate={{ clipPath: 'inset(0 0% 0 0)', opacity: 1 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.65,
                  delay: 0,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="font-display relative z-10 text-[1.65rem] font-bold tracking-[0.05em] text-ivory drop-shadow-[0_4px_20px_rgba(14,3,5,0.95)] sm:text-5xl lg:text-[2.75rem] xl:text-[3.15rem]"
              >
                <span className="font-editorial-italic gold-text-glow mr-2 text-xl font-normal tracking-normal text-gold-light sm:mr-2.5 sm:text-4xl">
                  Hi, I&apos;m
                </span>
                <span className="gold-text-glow">{PROFILE.professionalName}.</span>
              </motion.h1>
            </div>

            <p className="font-editorial-italic text-sm text-ivory/90 sm:mt-0.5 sm:text-xl">
              I am a...
            </p>
          </div>
        </div>

        {/* HERO PHOTOGRAPH COMPOSITION — Sits Below Name on Mobile (zero overlap), Right Column on Desktop */}
        <div
          ref={rightColRef}
          className="relative z-20 order-2 flex justify-center overflow-visible py-1 lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:justify-center lg:py-0"
        >
          <CrumplingPhotoFrame
            ref={photoRef}
            identities={IDENTITIES}
            activeIndex={displayedIndex}
            pointerOffset={pointerOffset}
            disabled={isTransitioning}
            onPhotoClick={triggerNextIdentity}
          />
        </div>

        {/* HANGING CALENDAR IDENTITY CARD + DEGREE — Below Photo on Mobile, Bottom-Left on Desktop */}
        <div
          ref={cardStackRef}
          className="relative z-20 order-3 flex flex-col items-center text-center lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:items-start lg:text-left"
        >
          {/* Physical Top-Hinged Desk Calendar Identity Card (click directly to advance) */}
          <HangingIdentityCard
            ref={cardRef}
            identity={activeIdentity}
            pointerOffset={pointerOffset}
            disabled={isTransitioning}
            isLastIdentity={isLastIdentity}
            onCardClick={triggerNextIdentity}
          />

          {/* Floating Glassmorphic Discovery Hint (Optional manual control; never interferes with autoplay) */}
          <div className="mt-2.5 flex min-h-[42px] items-center justify-center sm:mt-3 lg:justify-start">
            <AnimatePresence mode="wait">
              {(hintVisible || isLastIdentity) && !isTransitioning && (
                <motion.div
                  key={isLastIdentity ? 'hint-gateway' : `hint-${activeIdentity.id}`}
                  initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -5, scale: 0.97 }}
                  transition={{ duration: reducedMotion ? 0.01 : 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  <motion.div
                    animate={reducedMotion ? undefined : { y: [0, -3.5, 0] }}
                    transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut', delay: 0.25 }}
                  >
                    <button
                      type="button"
                      disabled={isTransitioning}
                      onClick={triggerNextIdentity}
                      aria-label={
                        isLastIdentity
                          ? 'Discover the person behind the work — enter About section'
                          : 'Curious to know me? Click here to reveal the next identity'
                      }
                      className="champagne-nav-btn paint-cta-sheen group inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded-full border-[#efe0bb]/60 px-4 py-1.5 text-xs font-semibold tracking-wide text-gold-light shadow-[0_14px_30px_-10px_rgba(0,0,0,0.85),0_0_24px_rgba(232,206,152,0.24)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#efe0bb] hover:text-ivory active:scale-95 disabled:opacity-60 sm:px-4.5"
                    >
                      <span className="font-editorial-italic gold-text-glow text-[13px] text-gold-light transition-colors group-hover:text-ivory sm:text-sm">
                        {isLastIdentity
                          ? 'Discover the person behind the work →'
                          : 'Curious to know me? Click here ✨'}
                      </span>
                      {!isLastIdentity && (
                        <motion.span
                          aria-hidden="true"
                          animate={reducedMotion ? undefined : { x: [0, 3.5, 0] }}
                          transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
                          className="inline-flex items-center text-gold-light"
                        >
                          <ArrowRight className="h-3.5 w-3.5" />
                        </motion.span>
                      )}
                    </button>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Persistent Academic Degree & Focus in Translucent Burgundy Glass */}
          <div className="glass-maroon mt-2.5 inline-block rounded-xl px-3.5 py-2 sm:mt-5 sm:px-4 sm:py-2.5">
            <h2 className="font-display gold-text-glow text-sm font-bold tracking-wide text-gold-light sm:text-xl">
              B.E. Artificial Intelligence &amp; Data Science
            </h2>
            <p className="mt-0.5 text-[10.5px] font-semibold tracking-[0.04em] text-ivory/90 sm:text-[13px] sm:tracking-[0.05em]">
              AI &amp; Data Science <span className="mx-1 text-gold-light sm:mx-1.5">|</span> Full-Stack Development{' '}
              <span className="mx-1 text-gold-light sm:mx-1.5">|</span> Product Design
            </p>
          </div>
        </div>
      </div>

      {/* Prominent Clickable "Click to Discover" -> About Transition Control (Visible Without Scrolling) */}
      <div className="relative z-20 mx-auto mb-9 flex shrink-0 justify-center sm:mb-1">
        <button
          type="button"
          onClick={() => onNavigate('about')}
          aria-label="Click to Discover — continue to About"
          className="champagne-nav-btn paint-cta-sheen group inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full px-5 py-1.5 text-gold-light transition-all duration-300 hover:-translate-y-0.5 hover:text-ivory active:scale-95 focus-visible:ring-2 focus-visible:ring-gold"
        >
          <span className="font-editorial-italic gold-text-glow text-sm tracking-wide text-gold-light sm:text-base">
            Click to Discover
          </span>
          <motion.span
            aria-hidden="true"
            animate={reducedMotion ? undefined : { y: [0, 3, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            className="flex h-5 w-5 items-center justify-center rounded-full border border-[#efe0bb]/35 bg-[#f8f0e4]/[0.08] text-gold-light transition-colors group-hover:text-ivory"
          >
            <ArrowDown className="h-3 w-3" />
          </motion.span>
        </button>
      </div>
    </div>
  );
}
