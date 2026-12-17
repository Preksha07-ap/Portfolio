import {
  type MouseEvent as ReactMouseEvent,
  type MutableRefObject,
  type TouchEvent as ReactTouchEvent,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import gsap from 'gsap';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  ChevronLeft,
  ChevronRight,
  Clock,
  GraduationCap,
  HelpCircle,
  ImagePlus,
  Lightbulb,
  RotateCcw,
  School,
  Sparkles,
  Trophy,
  Users,
} from 'lucide-react';
import {
  ConferenceExperience,
  JOURNEY_MILESTONES,
  JourneyMilestone,
  UNKNOWN_NEXT_CHAPTER,
} from '../../data/journey';
import { SectionId } from '../../hooks/useActiveSection';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface JourneyTimelineProps {
  active?: boolean;
  onNavigate: (id: SectionId) => void;
}

const TOTAL_STOPS = JOURNEY_MILESTONES.length + 1; // 6 milestones + 7th "What's Next?"
const UNKNOWN_STEP_INDEX = JOURNEY_MILESTONES.length;

// Desktop vertical flowing river / trail SVG coordinates (viewBox 0 0 420 560)
const ROUTE_COORDS = [
  { x: 56, y: 40 },
  { x: 108, y: 120 },
  { x: 52, y: 200 },
  { x: 110, y: 280 },
  { x: 54, y: 360 },
  { x: 106, y: 440 },
  { x: 76, y: 520 },
] as const;

const CURVED_ROUTE_D =
  'M 56 10 C 56 26, 56 32, 56 40 C 56 78, 108 82, 108 120 C 108 158, 52 162, 52 200 C 52 238, 110 242, 110 280 C 110 318, 54 322, 54 360 C 54 398, 106 402, 106 440 C 106 478, 76 490, 76 520';

// Mobile / Tablet vertical winding S-curve trail SVG coordinates (viewBox 0 0 68 290)
const MOBILE_ROUTE_COORDS = [
  { x: 22, y: 20 },
  { x: 46, y: 62 },
  { x: 22, y: 104 },
  { x: 46, y: 146 },
  { x: 22, y: 188 },
  { x: 46, y: 230 },
  { x: 34, y: 272 },
] as const;

const MOBILE_CURVED_ROUTE_D =
  'M 22 4 C 22 12, 22 16, 22 20 C 22 40, 46 42, 46 62 C 46 82, 22 84, 22 104 C 22 124, 46 126, 46 146 C 46 166, 22 168, 22 188 C 22 208, 46 210, 46 230 C 46 250, 34 256, 34 272';

const AMBIENT_PARTICLES = [
  { left: '12%', top: '22%', size: 2.5, delay: 0 },
  { left: '28%', top: '72%', size: 2, delay: 1.4 },
  { left: '44%', top: '18%', size: 3, delay: 0.7 },
  { left: '61%', top: '80%', size: 2, delay: 2.1 },
  { left: '78%', top: '24%', size: 2.5, delay: 1.1 },
  { left: '89%', top: '64%', size: 2, delay: 0.4 },
] as const;

const GOLDEN_SPARKLES = [
  { x: '18%', y: '24%', delay: 0.08, dx: 8, dy: -16 },
  { x: '42%', y: '14%', delay: 0.16, dx: -10, dy: -20 },
  { x: '68%', y: '28%', delay: 0.12, dx: 12, dy: -14 },
  { x: '28%', y: '72%', delay: 0.22, dx: -6, dy: -18 },
  { x: '76%', y: '68%', delay: 0.28, dx: 10, dy: -16 },
  { x: '54%', y: '52%', delay: 0.18, dx: -8, dy: -22 },
] as const;

function StopGoldIcon({
  index,
  className = 'h-4 w-4',
}: {
  index: number;
  className?: string;
}) {
  if (index === UNKNOWN_STEP_INDEX) {
    return <HelpCircle className={className} aria-hidden="true" />;
  }
  const milestone = JOURNEY_MILESTONES[index];
  switch (milestone?.id) {
    case 'school-puc':
      return <School className={className} aria-hidden="true" />;
    case 'be-aids':
      return <GraduationCap className={className} aria-hidden="true" />;
    case 'scholars-conferences':
      return <Award className={className} aria-hidden="true" />;
    case 'youstart-fellowship':
      return <Lightbulb className={className} aria-hidden="true" />;
    case 'hackathons':
      return <Trophy className={className} aria-hidden="true" />;
    case 'leadership-tutoring':
      return <Users className={className} aria-hidden="true" />;
    default:
      return <HelpCircle className={className} aria-hidden="true" />;
  }
}

function getConferenceZoneHighlight(zone: ConferenceExperience['collageZone'] | null) {
  if (!zone || zone === 'all') return null;
  if (zone === 'top') return 'top-[2%] h-[30%]';
  if (zone === 'middle') return 'top-[33%] h-[34%]';
  return 'top-[68%] h-[30%]';
}

function GoldenParticleLayer({ reducedMotion }: { reducedMotion: boolean }) {
  if (reducedMotion) return null;
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
      {GOLDEN_SPARKLES.map((sp, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, scale: 0.3, x: 0, y: 10 }}
          animate={{
            opacity: [0, 0.9, 0],
            scale: [0.4, 1.15, 0.3],
            x: sp.dx,
            y: sp.dy,
          }}
          transition={{ duration: 1.0, delay: sp.delay, ease: 'easeOut' }}
          style={{ left: sp.x, top: sp.y }}
          className="absolute h-1.5 w-1.5 rounded-full bg-gold-light shadow-[0_0_10px_rgba(245,223,176,0.9)]"
        />
      ))}
    </div>
  );
}

function ConfigurablePhotoSlot({
  label,
  reducedMotion,
  withSweep = false,
}: {
  label: string;
  reducedMotion: boolean;
  withSweep?: boolean;
}) {
  return (
    <div className="relative flex aspect-[4/3] flex-col items-center justify-center overflow-hidden rounded-xl border border-dashed border-gold/50 bg-[#1a050a]/70 p-6 text-center">
      {!reducedMotion && withSweep && (
        <motion.div
          aria-hidden="true"
          initial={{ x: '-120%', opacity: 0 }}
          animate={{ x: '130%', opacity: [0, 0.45, 0] }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute inset-y-0 left-0 w-1/2 skew-x-[-18deg] bg-gradient-to-r from-transparent via-gold-light/25 to-transparent"
        />
      )}
      <span className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full border border-gold/55 bg-maroon/70 text-gold-light shadow-[0_0_20px_rgba(215,183,120,0.2)]">
        <ImagePlus className="h-5 w-5" aria-hidden="true" />
      </span>
      <p className="relative z-10 mt-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-light">
        {label}
      </p>
      <p className="relative z-10 mt-1.5 max-w-xs text-xs leading-relaxed text-ivory/78">
        Real photograph pending upload — configurable in{' '}
        <code className="text-gold-light">src/data/journey.ts</code>.
      </p>
    </div>
  );
}

function MilestoneEditorialBody({
  milestone,
  pointerOffset,
  reducedMotion,
}: {
  milestone: JourneyMilestone;
  pointerOffset: { x: number; y: number };
  reducedMotion: boolean;
}) {
  const [activeConfId, setActiveConfId] = useState<string | null>(
    milestone.conferences?.[0]?.id ?? null,
  );

  useEffect(() => {
    setActiveConfId(milestone.conferences?.[0]?.id ?? null);
  }, [milestone.id, milestone.conferences]);

  const activeConference =
    milestone.conferences?.find((c) => c.id === activeConfId) ?? milestone.conferences?.[0] ?? null;

  const px = reducedMotion ? 0 : pointerOffset.x * 5;
  const py = reducedMotion ? 0 : pointerOffset.y * 4;
  const zoneClass = activeConference
    ? getConferenceZoneHighlight(activeConference.collageZone)
    : null;

  const stopIndex = JOURNEY_MILESTONES.findIndex((m) => m.id === milestone.id);

  return (
    <div className="space-y-4">
      {/* Chapter Header */}
      <div className="border-b border-gold/25 pb-3.5">
        <div className="flex flex-wrap items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-light sm:text-[11px]">
          <span className="inline-flex items-center gap-1.5">
            <StopGoldIcon index={stopIndex} className="h-3.5 w-3.5" />
            <span>Chapter {milestone.number}</span>
          </span>
          <span aria-hidden="true" className="text-gold/50">
            ·
          </span>
          <span>{milestone.era}</span>
          <span aria-hidden="true" className="text-gold/50">
            ·
          </span>
          <span className="text-ivory/80">{milestone.chapterLabel}</span>
        </div>

        <h3 className="font-display mt-1.5 text-2xl font-bold leading-tight text-ivory sm:text-3xl lg:text-[2.1rem]">
          {milestone.title}
        </h3>
        <p className="font-editorial-italic mt-1 text-sm text-gold-light/95 sm:text-base">
          {milestone.subtitle}
        </p>
      </div>

      {/* MILESTONE 03 — Scholarships & Conferences: Overlapping Exhibition Photographs + Particle Reveal */}
      {milestone.id === 'scholars-conferences' && milestone.photo && (
        <div className="relative grid grid-cols-1 items-start gap-5 md:grid-cols-12">
          <GoldenParticleLayer reducedMotion={reducedMotion} />

          <div
            className="relative md:col-span-6"
            style={{
              transform: `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0)`,
              transition: 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            {/* Primary Overlapping Conference Collage Exhibit */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 18, rotate: -4, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, rotate: -1.6, scale: 1 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 overflow-hidden rounded-xl border border-gold/50 bg-[#120407] p-1.5 shadow-[0_24px_56px_-12px_rgba(0,0,0,0.9)]"
            >
              <div className="relative aspect-[3/4] max-h-[300px] w-full overflow-hidden rounded-lg bg-[#0d0204]">
                <img
                  src={milestone.photo}
                  alt={milestone.photoAlt ?? milestone.title}
                  className="h-full w-full object-contain"
                />
                {zoneClass && (
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-2 rounded-md border border-gold-light/85 bg-gold/5 shadow-[0_0_24px_rgba(215,183,120,0.35)] transition-all duration-300 ${zoneClass}`}
                  />
                )}
              </div>
              <p className="mt-2 px-1 text-[11px] italic text-gold-light/90">
                {milestone.photoCaption}
              </p>
            </motion.div>

            {/* Secondary Overlapping Real GHCI Exhibition Photograph */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, x: 24, y: 14, rotate: 6 }}
              animate={{ opacity: 1, x: 0, y: 0, rotate: 3.4 }}
              transition={{ duration: 0.9, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="absolute -bottom-3 -right-2 z-20 hidden w-28 overflow-hidden rounded-lg border border-gold-light/65 bg-[#19060a] p-1 shadow-[0_18px_36px_-8px_rgba(0,0,0,0.92)] sm:block"
            >
              <img
                src="/assets/photos/ghci-scholar.webp"
                alt="Preksha AP attending Grace Hopper Celebration India (GHCI 2025)"
                className="aspect-[3/4] w-full rounded object-cover object-top"
              />
            </motion.div>
          </div>

          <div className="relative z-10 space-y-4 md:col-span-6">
            <p className="border-l border-gold/40 pl-3.5 text-xs leading-relaxed text-ivory/92 sm:text-sm">
              {milestone.summary}
            </p>

            <div className="divide-y divide-gold/15" role="tablist" aria-label="Explore conference moments">
              {milestone.conferences?.map((conf) => {
                const isSelected = activeConference?.id === conf.id;
                return (
                  <button
                    key={conf.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveConfId(conf.id);
                    }}
                    onMouseEnter={() => setActiveConfId(conf.id)}
                    className={`w-full cursor-pointer py-2.5 pl-3 text-left transition-all duration-200 ${
                      isSelected
                        ? 'border-l-2 border-gold-light bg-gold/[0.07]'
                        : 'border-l border-transparent hover:border-gold/50'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-display text-base font-semibold text-ivory">
                        {conf.name}
                      </span>
                      <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-gold-light">
                        {conf.year}
                      </span>
                    </div>
                    <p className="text-[11px] font-semibold text-gold-light/95">{conf.role}</p>
                    {isSelected && (
                      <p className="mt-1 text-xs leading-relaxed text-ivory/85">{conf.summary}</p>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* MILESTONE 05 — Hackathons: Golden Line-Drawing Trail Frame around ANVESHAN Photo */}
      {milestone.id === 'hackathons' && milestone.hackathonSpotlight && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 items-center gap-4 border-b border-gold/20 pb-4 md:grid-cols-12">
            <div
              className="relative md:col-span-6"
              style={{
                transform: `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0)`,
                transition: 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              {/* Animated SVG Golden Line-Drawing Border */}
              <svg
                aria-hidden="true"
                viewBox="0 0 400 300"
                fill="none"
                className="pointer-events-none absolute -inset-1 z-20 h-[calc(100%+8px)] w-[calc(100%+8px)]"
                preserveAspectRatio="none"
              >
                <motion.rect
                  x="2"
                  y="2"
                  width="396"
                  height="296"
                  rx="14"
                  stroke="#e8ce92"
                  strokeWidth="2.2"
                  initial={reducedMotion ? false : { pathLength: 0, opacity: 0.3 }}
                  animate={{ pathLength: 1, opacity: 0.9 }}
                  transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                />
              </svg>

              <motion.div
                initial={reducedMotion ? false : { opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.78, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="relative overflow-hidden rounded-xl border border-gold/35 bg-[#120407] p-1.5 shadow-[0_24px_56px_-12px_rgba(0,0,0,0.9)]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#0e0305]">
                  <img
                    src={milestone.hackathonSpotlight.photo}
                    alt={milestone.hackathonSpotlight.photoAlt}
                    className="h-full w-full object-contain"
                  />
                </div>
              </motion.div>
            </div>

            <div className="space-y-2 md:col-span-6">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Achievement Spotlight</span>
              </span>
              <h4 className="font-display text-xl font-semibold text-ivory sm:text-2xl">
                {milestone.hackathonSpotlight.eventTitle}
              </h4>
              <p className="text-sm font-semibold text-gold-light">
                {milestone.hackathonSpotlight.achievement}
              </p>
              <p className="text-xs text-ivory/88">{milestone.hackathonSpotlight.teamName}</p>
              <p className="text-[11px] italic text-ivory/75">
                {milestone.hackathonSpotlight.photoCaption}
              </p>
            </div>
          </div>

          <div>
            <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-light">
              <Clock className="h-3 w-3" aria-hidden="true" />
              <span>24-Hour Hackathons Participated In</span>
            </p>
            <ul className="mt-2 grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
              {milestone.hackathons?.map((hack, idx) => (
                <li key={hack.id} className="border-b border-gold/15 pb-1.5 text-xs">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-semibold text-ivory">
                      {idx + 1}. {hack.name}
                    </span>
                    <span className="shrink-0 text-[10px] text-gold-light/90">{hack.duration}</span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-ivory/72">{hack.organizerOrFormat}</p>
                  {hack.verifiedOutcome && (
                    <p className="mt-0.5 text-[11px] font-semibold text-gold-light">
                      {hack.verifiedOutcome}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* MILESTONES 01 (Text-Only), 02, 04, 06 — Integrated Editorial Composition */}
      {milestone.id !== 'scholars-conferences' && milestone.id !== 'hackathons' && (
        <div
          className={`relative grid grid-cols-1 items-center gap-6 ${
            milestone.photo || milestone.photoPendingLabel ? 'md:grid-cols-12' : ''
          }`}
        >
          {milestone.id === 'be-aids' && <GoldenParticleLayer reducedMotion={reducedMotion} />}

          <div
            className={
              milestone.photo || milestone.photoPendingLabel
                ? 'space-y-4 md:col-span-6'
                : 'space-y-5 py-2'
            }
          >
            <p className="border-l-2 border-gold-light/65 pl-4 text-sm leading-relaxed text-ivory/94 sm:text-[15.5px]">
              {milestone.summary}
            </p>

            {!milestone.photo && !milestone.photoPendingLabel ? (
              <>
                <div aria-hidden="true" className="gold-hairline-shimmer h-px w-full" />
                <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {milestone.highlights.map((item) => (
                    <li
                      key={item.label}
                      className="glass-maroon rounded-xl px-4 py-4"
                    >
                      <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-gold-light">
                        {item.label}
                      </p>
                      <p className="font-display mt-1.5 text-base font-bold leading-snug text-ivory sm:text-lg">
                        {item.value}
                      </p>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <ul className="divide-y divide-gold/15 border-t border-gold/15">
                {milestone.highlights.map((item) => (
                  <li key={item.label} className="py-2.5">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-light">
                      {item.label}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-ivory/88 sm:text-[14px]">
                      {item.value}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {(milestone.photo || milestone.photoPendingLabel) && (
            <div
              className="relative md:col-span-6"
              style={{
                transform: `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0)`,
                transition: 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              {milestone.photo ? (
                /* Unique per-milestone reveal for 04 (Unfold + Light Sweep) & 06 (Soft Dual-Layer Reveal) */
                <div className="relative">
                  {milestone.id === 'leadership-tutoring' && (
                    <motion.div
                      aria-hidden="true"
                      initial={reducedMotion ? false : { opacity: 0, x: -16, y: 12, rotate: -3 }}
                      animate={{ opacity: 0.72, x: -8, y: 8, rotate: -2 }}
                      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                      className="pointer-events-none absolute inset-0 rounded-xl border border-gold/30 bg-[#2f0d15]"
                    />
                  )}

                  <motion.div
                    initial={
                      reducedMotion
                        ? false
                        : milestone.id === 'youstart-fellowship'
                          ? { opacity: 0, clipPath: 'inset(0 48% 0 48%)', scale: 0.96 }
                          : { opacity: 0, y: 16, scale: 0.95 }
                    }
                    animate={{ opacity: 1, clipPath: 'inset(0 0% 0 0%)', y: 0, scale: 1 }}
                    transition={{ duration: 0.88, ease: [0.22, 1, 0.36, 1] }}
                    className="relative z-10 overflow-hidden rounded-xl border border-gold/45 bg-[#120407] p-2 shadow-[0_24px_56px_-12px_rgba(0,0,0,0.9)]"
                  >
                    {!reducedMotion && milestone.id === 'youstart-fellowship' && (
                      <motion.div
                        aria-hidden="true"
                        initial={{ x: '-110%', opacity: 0 }}
                        animate={{ x: '130%', opacity: [0, 0.45, 0] }}
                        transition={{ duration: 0.95, delay: 0.15, ease: 'easeInOut' }}
                        className="pointer-events-none absolute inset-y-0 left-0 z-20 w-1/3 skew-x-[-18deg] bg-gradient-to-r from-transparent via-gold-light/30 to-transparent"
                      />
                    )}

                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#0d0204]">
                      <img
                        src={milestone.photo}
                        alt=""
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-28 blur-xl"
                      />
                      <img
                        src={milestone.photo}
                        alt={milestone.photoAlt ?? milestone.title}
                        className={`relative z-10 h-full w-full ${
                          milestone.id === 'be-aids' ? 'object-cover' : 'object-contain'
                        }`}
                      />
                    </div>
                    {milestone.photoCaption && (
                      <p className="mt-2 px-1 text-[11px] italic text-gold-light/90">
                        {milestone.photoCaption}
                      </p>
                    )}
                  </motion.div>
                </div>
              ) : milestone.photoPendingLabel ? (
                <ConfigurablePhotoSlot
                  label={milestone.photoPendingLabel}
                  reducedMotion={reducedMotion}
                  withSweep={false}
                />
              ) : null}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function JourneyTimeline({ active = true, onNavigate }: JourneyTimelineProps) {
  const reducedMotion = useReducedMotion();

  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [furthestVisited, setFurthestVisited] = useState<number>(0);
  const [pointerOffset, setPointerOffset] = useState({ x: 0, y: 0 });

  const routePathRef = useRef<SVGPathElement>(null);
  const travelOrbRef = useRef<SVGCircleElement>(null);
  const mobileRoutePathRef = useRef<SVGPathElement>(null);
  const mobileOrbRef = useRef<SVGCircleElement>(null);

  const stopLengthsRef = useRef<number[]>([]);
  const mobileStopLengthsRef = useRef<number[]>([]);
  const currentArcLenRef = useRef<number>(0);
  const mobileArcLenRef = useRef<number>(0);
  const routeTweenRef = useRef<gsap.core.Tween | null>(null);
  const mobileRouteTweenRef = useRef<gsap.core.Tween | null>(null);

  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const hasEnteredRef = useRef(false);

  // Preload real milestone photos
  useEffect(() => {
    ['/assets/photos/ghci-scholar.webp'].forEach((src) => {
      const img = new Image();
      img.src = src;
    });
    JOURNEY_MILESTONES.forEach((m) => {
      if (m.photo) {
        const img = new Image();
        img.src = m.photo;
      }
      if (m.hackathonSpotlight?.photo) {
        const img = new Image();
        img.src = m.hackathonSpotlight.photo;
      }
    });
  }, []);

  // Subtle parallax for exhibition photos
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

  const computeArcLengths = useCallback(
    (pathEl: SVGPathElement, coords: ReadonlyArray<{ x: number; y: number }>, byAxis: 'y' | 'x') => {
      const totalLen = pathEl.getTotalLength();
      const samples = 420;
      const lengths: number[] = [];
      let searchStart = 0;

      for (const coord of coords) {
        let bestIdx = searchStart;
        let bestDist = Infinity;
        for (let i = searchStart; i <= samples; i += 1) {
          const d = (i / samples) * totalLen;
          const pt = pathEl.getPointAtLength(d);
          const dist = Math.hypot(pt.x - coord.x, pt.y - coord.y);
          if (dist < bestDist) {
            bestDist = dist;
            bestIdx = i;
          }
          if (byAxis === 'y' && pt.y > coord.y + 12 && bestDist < 12) break;
          if (byAxis === 'x' && pt.x > coord.x + 12 && bestDist < 12) break;
        }
        searchStart = bestIdx;
        lengths.push((bestIdx / samples) * totalLen);
      }

      return lengths;
    },
    [],
  );

  // Animate the curved route + golden travelling orb smoothly to targetStep
  const animateRouteToStep = useCallback(
    (targetStep: number, instant = false) => {
      const animatePath = (
        pathEl: SVGPathElement | null,
        orbEl: SVGCircleElement | null,
        coords: ReadonlyArray<{ x: number; y: number }>,
        byAxis: 'y' | 'x',
        lengthsCache: MutableRefObject<number[]>,
        lenRef: MutableRefObject<number>,
        tweenRef: MutableRefObject<gsap.core.Tween | null>,
      ) => {
        if (!pathEl) return;
        const totalLen = pathEl.getTotalLength();
        if (lengthsCache.current.length !== coords.length) {
          lengthsCache.current = computeArcLengths(pathEl, coords, byAxis);
        }
        const targetLen = lengthsCache.current[targetStep] ?? totalLen;

        tweenRef.current?.kill();

        if (instant || reducedMotion) {
          lenRef.current = targetLen;
          gsap.set(pathEl, {
            strokeDasharray: totalLen,
            strokeDashoffset: Math.max(0, totalLen - targetLen),
          });
          if (orbEl) {
            const pt = pathEl.getPointAtLength(targetLen);
            gsap.set(orbEl, { attr: { cx: pt.x, cy: pt.y }, opacity: 0.95 });
          }
          return;
        }

        const startLen = lenRef.current || 0;
        const proxy = { len: startLen };
        gsap.set(pathEl, { strokeDasharray: totalLen });
        if (orbEl) gsap.set(orbEl, { opacity: 1 });

        tweenRef.current = gsap.to(proxy, {
          len: targetLen,
          duration: 0.85,
          ease: 'power2.inOut',
          onUpdate: () => {
            lenRef.current = proxy.len;
            const pt = pathEl.getPointAtLength(proxy.len);
            if (orbEl) {
              gsap.set(orbEl, { attr: { cx: pt.x, cy: pt.y } });
            }
            gsap.set(pathEl, {
              strokeDashoffset: Math.max(0, totalLen - proxy.len),
            });
          },
        });
      };

      animatePath(
        routePathRef.current,
        travelOrbRef.current,
        ROUTE_COORDS,
        'y',
        stopLengthsRef,
        currentArcLenRef,
        routeTweenRef,
      );
      animatePath(
        mobileRoutePathRef.current,
        mobileOrbRef.current,
        MOBILE_ROUTE_COORDS,
        'y',
        mobileStopLengthsRef,
        mobileArcLenRef,
        mobileRouteTweenRef,
      );
    },
    [computeArcLengths, reducedMotion],
  );

  // Initialize cleanly at Milestone 01 on entering Journey (never auto-advances)
  useEffect(() => {
    if (!active) return;

    if (!hasEnteredRef.current) {
      hasEnteredRef.current = true;
      setActiveIndex(0);
      setFurthestVisited(0);
      currentArcLenRef.current = 0;
      mobileArcLenRef.current = 0;
      const raf = requestAnimationFrame(() => {
        animateRouteToStep(0, reducedMotion);
      });
      return () => cancelAnimationFrame(raf);
    }

    const raf = requestAnimationFrame(() => {
      animateRouteToStep(activeIndex, true);
    });
    return () => cancelAnimationFrame(raf);
  }, [active, activeIndex, animateRouteToStep, reducedMotion]);

  useEffect(() => {
    return () => {
      routeTweenRef.current?.kill();
      mobileRouteTweenRef.current?.kill();
    };
  }, []);

  const goToStep = useCallback(
    (targetStep: number) => {
      if (targetStep < 0 || targetStep >= TOTAL_STOPS) return;
      setActiveIndex(targetStep);
      setFurthestVisited((prev) => Math.max(prev, targetStep));
      animateRouteToStep(targetStep, reducedMotion);
    },
    [animateRouteToStep, reducedMotion],
  );

  // Click anywhere on the active exhibition panel (excluding inner buttons/tabs) advances 1 milestone
  const handlePanelClick = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (activeIndex >= UNKNOWN_STEP_INDEX) return;
    const target = e.target as HTMLElement | null;
    if (target?.closest('button, a, [role="tab"]')) return;
    goToStep(activeIndex + 1);
  };

  // Mobile touch swipe navigation
  const handleTouchStart = (e: ReactTouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e: ReactTouchEvent<HTMLDivElement>) => {
    if (!touchStartRef.current) return;
    const touch = e.changedTouches[0];
    if (!touch) return;
    const dx = touch.clientX - touchStartRef.current.x;
    const dy = touch.clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.25) {
      if (dx < 0 && activeIndex < TOTAL_STOPS - 1) {
        goToStep(activeIndex + 1);
      } else if (dx > 0 && activeIndex > 0) {
        goToStep(activeIndex - 1);
      }
    }
  };

  // Keyboard navigation
  useEffect(() => {
    if (!active) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('input, textarea, select')) return;

      if (e.key === 'ArrowRight' && activeIndex < TOTAL_STOPS - 1) {
        e.preventDefault();
        goToStep(activeIndex + 1);
      } else if (e.key === 'ArrowLeft' && activeIndex > 0) {
        e.preventDefault();
        goToStep(activeIndex - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [active, activeIndex, goToStep]);

  const activeMilestone =
    activeIndex < JOURNEY_MILESTONES.length ? JOURNEY_MILESTONES[activeIndex] : null;
  const isUnknownVisible = activeIndex === UNKNOWN_STEP_INDEX;

  // Compute unique Framer Motion transition config per milestone
  const panelVariants = useMemo(() => {
    if (reducedMotion) {
      return {
        initial: { opacity: 1 },
        animate: { opacity: 1 },
        exit: { opacity: 1 },
        transition: { duration: 0.01 },
      };
    }

    switch (activeMilestone?.id) {
      case 'school-puc':
        return {
          initial: { opacity: 0, x: 18, scale: 0.985 },
          animate: { opacity: 1, x: 0, scale: 1 },
          exit: { opacity: 0, y: -12, filter: 'blur(3px)' },
          transition: { duration: 0.82, ease: [0.22, 1, 0.36, 1] as const },
        };
      case 'be-aids':
        return {
          initial: { opacity: 0, y: 20, scale: 0.97 },
          animate: { opacity: 1, y: 0, scale: 1 },
          exit: { opacity: 0, scale: 0.97, filter: 'blur(4px)' },
          transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] as const },
        };
      case 'scholars-conferences':
        return {
          initial: { opacity: 0, scale: 0.96, y: 12 },
          animate: { opacity: 1, scale: 1, y: 0 },
          exit: { opacity: 0, x: -16 },
          transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] as const },
        };
      case 'youstart-fellowship':
        return {
          initial: { opacity: 0, clipPath: 'inset(0 16% 0 16%)', y: 10 },
          animate: { opacity: 1, clipPath: 'inset(0 0% 0 0%)', y: 0 },
          exit: { opacity: 0, clipPath: 'inset(0 0 18% 0)' },
          transition: { duration: 0.82, ease: [0.22, 1, 0.36, 1] as const },
        };
      case 'hackathons':
        return {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          exit: { opacity: 0, y: -14 },
          transition: { duration: 0.88, ease: [0.22, 1, 0.36, 1] as const },
        };
      case 'leadership-tutoring':
        return {
          initial: { opacity: 0, x: 14, y: 12 },
          animate: { opacity: 1, x: 0, y: 0 },
          exit: { opacity: 0, scale: 0.98 },
          transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] as const },
        };
      default:
        return {
          initial: { opacity: 0, scale: 0.96, y: 14 },
          animate: { opacity: 1, scale: 1, y: 0 },
          exit: { opacity: 0, y: -10 },
          transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const },
        };
    }
  }, [activeMilestone?.id, reducedMotion]);

  return (
    <div className="maroon-canvas-surface relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#280910] via-[#160509] to-[#0d0204] px-3.5 pb-16 pt-[calc(3.75rem+env(safe-area-inset-top))] text-ivory sm:px-8 lg:px-12 lg:pb-5 lg:pt-16">
      {/* Warm Wine & Champagne-Gold Atmospheric Backdrop + Luminous Refraction Curves */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 56% 52% at 64% 46%, rgba(226, 197, 136, 0.16) 0%, rgba(148, 46, 62, 0.3) 48%, transparent 80%), radial-gradient(ellipse 40% 48% at 18% 54%, rgba(154, 48, 64, 0.28) 0%, transparent 74%)',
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
          <linearGradient id="journeyGlassLightArc" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#efe0bb" stopOpacity="0" />
            <stop offset="40%" stopColor="#efe0bb" stopOpacity="0.32" />
            <stop offset="78%" stopColor="#e2c588" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#e2c588" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M 380 590 C 600 420, 860 520, 1240 250" stroke="url(#journeyGlassLightArc)" strokeWidth="2.2" />
        <path d="M 420 220 C 680 130, 920 280, 1240 160" stroke="url(#journeyGlassLightArc)" strokeWidth="1.4" />
        <circle cx="885" cy="360" r="170" fill="rgba(162, 52, 70, 0.16)" />
      </svg>

      {/* Refined Ambient Golden Shimmer Motes */}
      {!reducedMotion && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {AMBIENT_PARTICLES.map((p, i) => (
            <motion.span
              key={i}
              animate={{ opacity: [0.18, 0.55, 0.18], y: [0, -14, 0] }}
              transition={{ duration: 5.5 + i, delay: p.delay, repeat: Infinity, ease: 'easeInOut' }}
              style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
              className="absolute rounded-full bg-gold-light/70 shadow-[0_0_8px_rgba(232,206,146,0.55)]"
            />
          ))}
        </div>
      )}

      {/* Header (clean title without floating navigation clutter) */}
      <div className="relative z-20 mx-auto w-full max-w-7xl pb-2.5">
        <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-gold-light sm:text-[11px]">
          Chronicle &amp; Chapters
        </p>
        <h2 className="font-display text-2xl font-bold tracking-[0.05em] text-ivory sm:text-4xl">
          THE JOURNEY{' '}
          <span className="font-editorial-italic gold-text-glow font-medium text-gold-light">
            SO FAR
          </span>
        </h2>
        <div aria-hidden="true" className="gold-hairline-shimmer mt-2.5 h-px w-full" />
      </div>

      {/* Main Content Stage */}
      <div className="relative z-10 mx-auto my-2 flex w-full max-w-7xl flex-1 flex-col overflow-y-auto overflow-x-hidden py-1 lg:grid lg:grid-cols-12 lg:items-center lg:gap-8 lg:overflow-visible">
        {/* MOBILE / TABLET (< lg): Vertical Winding Golden Timeline */}
        <div className="glass-maroon relative mb-3 w-full shrink-0 rounded-2xl p-3 sm:p-4 lg:hidden">
          <div className="flex items-stretch gap-2.5 sm:gap-3.5">
            {/* Winding Vertical S-Curve Golden Trail */}
            <div className="relative h-[286px] w-[68px] shrink-0">
              <svg
                aria-hidden="true"
                viewBox="0 0 68 290"
                fill="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
                preserveAspectRatio="none"
              >
                <path
                  d={MOBILE_CURVED_ROUTE_D}
                  stroke="#d7b778"
                  strokeWidth="1.5"
                  strokeOpacity="0.22"
                  strokeLinecap="round"
                />
                <path
                  ref={mobileRoutePathRef}
                  d={MOBILE_CURVED_ROUTE_D}
                  stroke="#e8ce92"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <circle
                  ref={mobileOrbRef}
                  cx="22"
                  cy="20"
                  r="4"
                  fill="#f6e3b6"
                  opacity="0"
                  className="drop-shadow-[0_0_8px_rgba(246,227,182,0.95)]"
                />
              </svg>

              {MOBILE_ROUTE_COORDS.map((coord, idx) => {
                const isActive = idx === activeIndex;
                const isVisited = idx <= furthestVisited;
                const isUnknown = idx === UNKNOWN_STEP_INDEX;
                const milestone = !isUnknown ? JOURNEY_MILESTONES[idx] : null;

                return (
                  <button
                    key={milestone?.id ?? 'whats-next-dot'}
                    type="button"
                    onClick={() => goToStep(idx)}
                    aria-label={milestone ? milestone.title : UNKNOWN_NEXT_CHAPTER.label}
                    aria-current={isActive ? 'step' : undefined}
                    style={{
                      left: `${((coord.x / 68) * 100).toFixed(2)}%`,
                      top: `${((coord.y / 290) * 100).toFixed(2)}%`,
                    }}
                    className={`absolute flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border transition-all duration-300 focus-visible:ring-2 focus-visible:ring-gold ${
                      isActive
                        ? 'z-20 scale-115 border-gold-light bg-gradient-to-br from-[#681f28] to-[#2e0b12] text-gold-light shadow-[0_0_16px_rgba(215,183,120,0.85)]'
                        : isVisited
                          ? 'z-10 border-gold/65 bg-[#24080e] text-gold-light/90'
                          : 'z-10 border-gold/25 bg-[#160508]/90 text-gold-light/45'
                    }`}
                  >
                    <StopGoldIcon index={idx} className="h-3.5 w-3.5" />
                  </button>
                );
              })}
            </div>

            {/* Paired Vertical Chapter Selector Labels */}
            <div className="flex min-w-0 flex-1 flex-col justify-between py-0.5">
              {MOBILE_ROUTE_COORDS.map((_coord, idx) => {
                const isUnknown = idx === UNKNOWN_STEP_INDEX;
                const milestone = !isUnknown ? JOURNEY_MILESTONES[idx] : null;
                const isActive = idx === activeIndex;
                const isVisited = idx <= furthestVisited;

                return (
                  <button
                    key={milestone?.id ?? 'whats-next-row'}
                    type="button"
                    onClick={() => goToStep(idx)}
                    aria-current={isActive ? 'step' : undefined}
                    className={`flex min-h-[34px] w-full cursor-pointer items-center justify-between gap-2 rounded-xl border px-3 py-1 text-left transition-all active:scale-[0.99] focus-visible:ring-2 focus-visible:ring-gold ${
                      isActive
                        ? 'border-[#efe0bb]/65 bg-[#541824]/55 text-ivory shadow-[0_8px_20px_-8px_rgba(0,0,0,0.8),0_0_16px_rgba(232,206,152,0.18)]'
                        : isVisited
                          ? 'border-[#efe0bb]/20 bg-[#2a0910]/35 text-ivory/82 hover:border-[#efe0bb]/45'
                          : 'border-transparent bg-transparent text-ivory/52 hover:border-[#efe0bb]/25 hover:text-ivory/80'
                    }`}
                  >
                    <span className="truncate font-display text-xs font-bold sm:text-sm">
                      {milestone ? milestone.title : UNKNOWN_NEXT_CHAPTER.label}
                    </span>
                    <span className="shrink-0 text-[9.5px] font-semibold uppercase tracking-[0.14em] text-gold-light/85">
                      {milestone ? milestone.number : UNKNOWN_NEXT_CHAPTER.marker}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* DESKTOP (lg+): Left Winding River-Inspired Golden Route */}
        <div className="relative hidden items-center justify-center lg:col-span-5 lg:flex">
          <div className="relative mx-auto h-[505px] w-full max-w-[430px]">
            <svg
              aria-hidden="true"
              viewBox="0 0 420 560"
              fill="none"
              className="pointer-events-none absolute inset-0 h-full w-full"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="riverRouteGold" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#f5dfb0" />
                  <stop offset="55%" stopColor="#d7b778" />
                  <stop offset="100%" stopColor="#b8924a" />
                </linearGradient>
              </defs>

              {/* Subtle Full Winding Route Guide */}
              <path
                d={CURVED_ROUTE_D}
                stroke="#d7b778"
                strokeWidth="1.5"
                strokeOpacity="0.2"
                strokeLinecap="round"
              />

              {/* Progressively Drawn Antique-Gold Active Trail */}
              <path
                ref={routePathRef}
                d={CURVED_ROUTE_D}
                stroke="url(#riverRouteGold)"
                strokeWidth="2.5"
                strokeLinecap="round"
                className="drop-shadow-[0_0_8px_rgba(215,183,120,0.45)]"
              />

              {/* Golden Light Travelling Orb */}
              <circle
                ref={travelOrbRef}
                cx="56"
                cy="40"
                r="5"
                fill="#fff1cf"
                opacity="0"
                className="drop-shadow-[0_0_12px_rgba(246,227,182,1)]"
              />
            </svg>

            {/* 6 Milestone Stops + 7th "What's Next?" Directly on Winding Curve Coordinates */}
            {ROUTE_COORDS.map((coord, idx) => {
              const isUnknown = idx === UNKNOWN_STEP_INDEX;
              const milestone = !isUnknown ? JOURNEY_MILESTONES[idx] : null;
              const isActive = idx === activeIndex;
              const isVisited = idx <= furthestVisited && idx !== activeIndex;

              const leftPct = (coord.x / 420) * 100;
              const topPct = (coord.y / 560) * 100;

              return (
                <div
                  key={milestone?.id ?? 'whats-next'}
                  style={{ left: `${leftPct.toFixed(2)}%`, top: `${topPct.toFixed(2)}%` }}
                  className="absolute z-10 flex -translate-y-1/2 items-center"
                >
                  <button
                    type="button"
                    onClick={() => goToStep(idx)}
                    aria-current={isActive ? 'step' : undefined}
                    className={`group flex -translate-x-5 cursor-pointer items-center gap-3 text-left transition-all duration-300 focus-visible:ring-2 focus-visible:ring-gold ${
                      isActive
                        ? 'opacity-100'
                        : isVisited
                          ? 'opacity-82 hover:opacity-100'
                          : 'opacity-45 hover:opacity-88'
                    }`}
                  >
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-400 ${
                        isActive
                          ? 'scale-112 border-gold-light bg-gradient-to-br from-[#6a2029] to-[#2e0b12] text-gold-light shadow-[0_0_24px_rgba(215,183,120,0.82)]'
                          : isVisited
                            ? 'border-gold/70 bg-[#23080d] text-gold-light shadow-[0_0_12px_rgba(215,183,120,0.3)] group-hover:border-gold-light'
                            : 'border-gold/30 bg-[#160509] text-gold-light/65 group-hover:border-gold/65 group-hover:text-gold-light'
                      }`}
                    >
                      <StopGoldIcon
                        index={idx}
                        className={isUnknown ? 'h-5 w-5' : 'h-4 w-4'}
                      />
                    </span>

                    <span
                      className={`rounded-xl border px-3 py-1.5 backdrop-blur-lg transition-all duration-300 ${
                        isActive
                          ? 'border-[#efe0bb]/70 bg-[#541824]/48 shadow-[0_12px_28px_-10px_rgba(0,0,0,0.85),0_0_22px_rgba(232,206,152,0.22),inset_0_1px_0_rgba(248,240,228,0.28)]'
                          : isVisited
                            ? 'border-[#efe0bb]/32 bg-[#3c1018]/34 group-hover:border-[#efe0bb]/60'
                            : 'border-[#efe0bb]/16 bg-[#26080e]/26 group-hover:border-[#efe0bb]/42'
                      }`}
                    >
                      <span className="block text-[9px] font-bold uppercase tracking-[0.18em] text-gold-light/90">
                        {milestone
                          ? `${milestone.number} · ${milestone.era}`
                          : UNKNOWN_NEXT_CHAPTER.subtitle}
                      </span>
                      <span className="font-display block max-w-[205px] truncate text-sm font-bold text-ivory group-hover:text-gold-light sm:max-w-[238px] sm:text-[15px]">
                        {milestone ? milestone.title : UNKNOWN_NEXT_CHAPTER.label}
                      </span>
                    </span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT SIDE — Floating Burgundy Glass Exhibition Panel (Clickable Anywhere to Continue) */}
        <div className="relative flex flex-col justify-center lg:col-span-7">
          <div
            role={activeIndex < UNKNOWN_STEP_INDEX ? 'button' : undefined}
            tabIndex={activeIndex < UNKNOWN_STEP_INDEX ? 0 : undefined}
            aria-label={
              activeIndex < UNKNOWN_STEP_INDEX
                ? `${activeMilestone?.title ?? ''}. Click anywhere on this exhibition panel to continue to the next milestone.`
                : undefined
            }
            onClick={handlePanelClick}
            onKeyDown={(e) => {
              if (
                activeIndex < UNKNOWN_STEP_INDEX &&
                (e.key === 'Enter' || e.key === ' ') &&
                !(e.target as HTMLElement | null)?.closest('button, a, [role="tab"]')
              ) {
                e.preventDefault();
                goToStep(activeIndex + 1);
              }
            }}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className={`group/panel glass-primary relative overflow-hidden rounded-2xl p-5 transition-all duration-300 focus-visible:ring-2 focus-visible:ring-gold sm:p-7 ${
              activeIndex < UNKNOWN_STEP_INDEX
                ? 'cursor-pointer hover:border-[#efe0bb]/70 hover:shadow-[0_36px_90px_-14px_rgba(0,0,0,0.94),0_0_32px_rgba(232,206,152,0.22)]'
                : ''
            }`}
          >
            <span
              aria-hidden="true"
              className="glass-edge-reflection pointer-events-none absolute inset-y-0 left-0 z-20 w-1/3 bg-gradient-to-r from-transparent via-[#efe0bb]/14 to-transparent"
            />
            {/* Golden Light Sweep Across Frame on Chapter Arrival */}
            {!reducedMotion && (
              <motion.div
                key={`sweep-${activeIndex}`}
                aria-hidden="true"
                initial={{ x: '-115%', opacity: 0 }}
                animate={{ x: '135%', opacity: [0, 0.36, 0] }}
                transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute inset-y-0 left-0 z-30 w-1/3 skew-x-[-18deg] bg-gradient-to-r from-transparent via-gold-light/28 to-transparent"
              />
            )}

      {/* Exhibition Content Stage */}
            <div className="relative min-h-[250px] sm:min-h-[360px]">
              <AnimatePresence mode="wait">
                {activeMilestone ? (
                  <motion.div
                    key={activeMilestone.id}
                    initial={panelVariants.initial}
                    animate={panelVariants.animate}
                    exit={panelVariants.exit}
                    transition={panelVariants.transition}
                  >
                    <MilestoneEditorialBody
                      milestone={activeMilestone}
                      pointerOffset={pointerOffset}
                      reducedMotion={reducedMotion}
                    />
                  </motion.div>
                ) : isUnknownVisible ? (
                  <motion.div
                    key="unknown-next-chapter"
                    initial={panelVariants.initial}
                    animate={panelVariants.animate}
                    exit={panelVariants.exit}
                    transition={panelVariants.transition}
                    className="relative flex min-h-[340px] flex-col items-center justify-center px-3 py-6 text-center sm:min-h-[380px] sm:px-8"
                  >
                    <div className="relative flex h-20 w-20 items-center justify-center rounded-full border-2 border-gold-light/85 bg-gradient-to-br from-[#541723] to-[#21070d] shadow-[0_0_42px_rgba(215,183,120,0.48)]">
                      {!reducedMotion && (
                        <motion.span
                          aria-hidden="true"
                          animate={{ scale: [1, 1.24, 1], opacity: [0.5, 0, 0.5] }}
                          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                          className="absolute inset-0 rounded-full border border-gold-light/60"
                        />
                      )}
                      <HelpCircle className="h-9 w-9 text-gold-light" aria-hidden="true" />
                    </div>

                    <p className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-light">
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{UNKNOWN_NEXT_CHAPTER.label}</span>
                    </p>

                    <blockquote className="font-editorial-italic mt-3 max-w-xl text-xl leading-relaxed text-ivory sm:text-2xl">
                      &ldquo;{UNKNOWN_NEXT_CHAPTER.message}&rdquo;
                    </blockquote>

                    <div className="mt-7 flex justify-center">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          goToStep(0);
                        }}
                        className="champagne-nav-btn paint-cta-sheen group inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-ivory transition-all hover:-translate-y-0.5 hover:text-gold-light focus-visible:ring-2 focus-visible:ring-gold"
                      >
                        <RotateCcw
                          className="h-3.5 w-3.5 text-gold-light transition-transform duration-300 group-hover:-rotate-45"
                          aria-hidden="true"
                        />
                        <span>Back to the Beginning</span>
                      </button>
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>

            {/* Subtle Visual Invitation Cue + Secondary Previous / Next Controls */}
            <div className="relative z-20 mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-gold/20 pt-3.5">
              <button
                type="button"
                disabled={activeIndex <= 0}
                onClick={(e) => {
                  e.stopPropagation();
                  goToStep(activeIndex - 1);
                }}
                className="glass-maroon inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-ivory transition-colors hover:border-gold hover:text-gold-light disabled:cursor-not-allowed disabled:opacity-30 focus-visible:ring-2 focus-visible:ring-gold"
              >
                <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Previous</span>
              </button>

              {activeIndex < UNKNOWN_STEP_INDEX ? (
                <div className="inline-flex items-center gap-2 text-xs text-gold-light/90">
                  <span className="font-editorial-italic">Click to continue</span>
                  <ArrowRight
                    className={`h-3.5 w-3.5 text-gold-light transition-transform duration-300 group-hover/panel:translate-x-1 ${
                      reducedMotion ? '' : 'animate-pulse'
                    }`}
                    aria-hidden="true"
                  />
                </div>
              ) : (
                <span className="font-editorial-italic text-xs text-gold-light/85">
                  The Journey Continues
                </span>
              )}

              <button
                type="button"
                disabled={activeIndex >= TOTAL_STOPS - 1}
                onClick={(e) => {
                  e.stopPropagation();
                  goToStep(activeIndex + 1);
                }}
                className="glass-maroon inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-gold/45 px-3.5 py-1.5 text-xs font-semibold text-gold-light transition-colors hover:border-gold-light hover:bg-maroon/70 hover:text-ivory disabled:cursor-not-allowed disabled:opacity-30 focus-visible:ring-2 focus-visible:ring-gold"
              >
                <span>
                  {activeIndex === JOURNEY_MILESTONES.length - 1 ? "What's Next?" : 'Next'}
                </span>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Lower-Right Section Navigation Control (After Milestone Content) */}
          <div className="mt-3 flex justify-center sm:justify-end">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="champagne-nav-btn paint-cta-sheen group inline-flex min-h-[42px] cursor-pointer items-center gap-2.5 rounded-full px-5 py-2 text-xs font-semibold tracking-wide text-ivory transition-all duration-300 hover:-translate-y-0.5 hover:text-gold-light active:scale-95 focus-visible:ring-2 focus-visible:ring-gold"
            >
              <span className="font-editorial-italic text-sm text-gold-light sm:text-base">
                Personal Invitation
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
  );
}
