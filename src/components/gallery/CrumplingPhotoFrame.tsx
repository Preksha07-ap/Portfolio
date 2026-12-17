import { forwardRef, useEffect, useId, useImperativeHandle, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import gsap from 'gsap';
import { motion } from 'framer-motion';
import { Award } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { PhotoPaperBallVisual } from './PaperBallLayer';
import type { HangingIdentity } from './HangingIdentityCard';

export interface CrumplingPhotoHandle {
  playCrumpleTransition: (onBallVanished: () => void, onComplete: () => void) => void;
  playGatewayPaintDissolve: (onDissolved: () => void, onComplete: () => void) => void;
  resetPhoto: () => void;
}

const GATEWAY_PARTICLES = [
  { x: 18, y: 24, dx: -36, dy: -48, size: 5 },
  { x: 32, y: 18, dx: -14, dy: -62, size: 4 },
  { x: 48, y: 26, dx: 8, dy: -54, size: 6 },
  { x: 64, y: 20, dx: 26, dy: -58, size: 4 },
  { x: 80, y: 30, dx: 42, dy: -44, size: 5 },
  { x: 24, y: 52, dx: -44, dy: -22, size: 4 },
  { x: 44, y: 48, dx: -12, dy: -36, size: 6 },
  { x: 60, y: 54, dx: 18, dy: -38, size: 5 },
  { x: 78, y: 58, dx: 44, dy: -26, size: 4 },
  { x: 22, y: 76, dx: -34, dy: -18, size: 5 },
  { x: 40, y: 78, dx: -8, dy: -28, size: 4 },
  { x: 58, y: 74, dx: 22, dy: -32, size: 6 },
  { x: 76, y: 78, dx: 38, dy: -16, size: 5 },
  { x: 52, y: 38, dx: 14, dy: -66, size: 5 },
];

interface CrumplingPhotoFrameProps {
  identities: HangingIdentity[];
  activeIndex: number;
  pointerOffset: { x: number; y: number };
  disabled: boolean;
  onPhotoClick: () => void;
}

interface MemoryLayerStyle {
  widthPct: string;
  aspectClass: string;
  radiusClass: string;
  desktop: { x: number; y: number; rotate: number; scale: number; opacity: number };
  mobile: { x: number; y: number; rotate: number; scale: number; opacity: number };
  zIndex: number;
}

// Two upcoming photographs peek naturally from behind the active foreground photograph
// with varied proportions, radii, rotations and overlapping depth — not identical stacked cards.
const UPCOMING_MEMORY_SLOTS: MemoryLayerStyle[] = [
  // Next upcoming photograph (offset 1): taller edge peeking naturally behind upper-right
  {
    widthPct: '50%',
    aspectClass: 'aspect-[4/4.3]',
    radiusClass: 'rounded-2xl',
    desktop: { x: 148, y: -42, rotate: 6, scale: 0.96, opacity: 0.86 },
    mobile: { x: 26, y: -10, rotate: 4.5, scale: 0.88, opacity: 0.82 },
    zIndex: 20,
  },
  // Second upcoming photograph (offset 2): wider edge peeking naturally behind lower-left
  {
    widthPct: '48%',
    aspectClass: 'aspect-[16/11]',
    radiusClass: 'rounded-lg',
    desktop: { x: -136, y: 66, rotate: -6.5, scale: 0.92, opacity: 0.72 },
    mobile: { x: -24, y: 12, rotate: -4.5, scale: 0.86, opacity: 0.72 },
    zIndex: 16,
  },
];

/**
 * Hero-scale dynamic photographic composition with physical paper-crumple transition:
 * - Large foreground photograph commanding strong visual prominence (~42–48% of hero width).
 * - Two upcoming photographs peek naturally from behind with varied shapes, offsets & rotations.
 * - Clicking crumples ONLY the active foreground photo into an irregular paper ball that flies away.
 * - After disappearance, the next photograph moves smoothly forward into the hero foreground.
 */
export const CrumplingPhotoFrame = forwardRef<CrumplingPhotoHandle, CrumplingPhotoFrameProps>(
  function CrumplingPhotoFrame(
    { identities, activeIndex, pointerOffset, disabled, onPhotoClick },
    ref,
  ) {
    const reducedMotion = useReducedMotion();
    const rawFilterId = useId().replace(/:/g, '');
    const filterId = `photo-crumple-${rawFilterId}`;

    const [isCrumpling, setIsCrumpling] = useState(false);
    const [isWide, setIsWide] = useState(() =>
      typeof window !== 'undefined' ? window.innerWidth >= 640 : true,
    );

    const activeIdentity = identities[activeIndex] ?? identities[0];

    const photoSheetRef = useRef<HTMLDivElement>(null);
    const cornerTLRef = useRef<HTMLDivElement>(null);
    const cornerTRRef = useRef<HTMLDivElement>(null);
    const cornerBLRef = useRef<HTMLDivElement>(null);
    const cornerBRRef = useRef<HTMLDivElement>(null);
    const creaseOverlayRef = useRef<SVGSVGElement>(null);
    const displacementRef = useRef<SVGFEDisplacementMapElement>(null);
    const ballLayerRef = useRef<HTMLDivElement>(null);
    const badgeRef = useRef<HTMLDivElement>(null);
    const paintSweepRef = useRef<HTMLDivElement>(null);
    const particleRefs = useRef<(HTMLSpanElement | null)[]>([]);
    const stageWrapRef = useRef<HTMLDivElement>(null);
    const activeTlRef = useRef<gsap.core.Timeline | null>(null);

    useEffect(() => {
      const onResize = () => setIsWide(window.innerWidth >= 640);
      window.addEventListener('resize', onResize, { passive: true });
      return () => {
        window.removeEventListener('resize', onResize);
        activeTlRef.current?.kill();
        activeTlRef.current = null;
      };
    }, []);

    useImperativeHandle(ref, () => ({
      playCrumpleTransition(onBallVanished, onComplete) {
        activeTlRef.current?.kill();

        const sheet = photoSheetRef.current;
        const corners = [
          cornerTLRef.current,
          cornerTRRef.current,
          cornerBLRef.current,
          cornerBRRef.current,
        ];
        const creaseOverlay = creaseOverlayRef.current;
        const displacement = displacementRef.current;
        const ball = ballLayerRef.current;

        if (
          reducedMotion ||
          !sheet ||
          corners.some((c) => !c) ||
          !creaseOverlay ||
          !displacement ||
          !ball
        ) {
          onBallVanished();
          onComplete();
          return;
        }

        flushSync(() => {
          setIsCrumpling(true);
        });

        const [tlCorner, trCorner, blCorner, brCorner] = corners as HTMLDivElement[];

        const tl = gsap.timeline({
          onComplete: () => {
            activeTlRef.current = null;
            onComplete();
          },
        });
        activeTlRef.current = tl;

        if (badgeRef.current) {
          tl.to(badgeRef.current, { opacity: 0, y: 6, duration: 0.14, ease: 'power1.in' }, 0);
        }

        // Stage 1 (0 -> 0.30s): Photo surface visibly bends, wrinkles & corners fold inward
        tl.to(displacement, { attr: { scale: 38 }, duration: 0.3, ease: 'power2.inOut' }, 0)
          .to(creaseOverlay, { opacity: 0.88, duration: 0.26, ease: 'power2.inOut' }, 0.02)
          .to(
            sheet,
            {
              scale: 0.95,
              rotationX: 12,
              rotationY: -7,
              rotationZ: -2,
              clipPath:
                'polygon(14% 2%, 86% 3%, 98% 18%, 97% 82%, 84% 97%, 15% 96%, 2% 82%, 3% 17%)',
              duration: 0.3,
              ease: 'power2.inOut',
            },
            0,
          )
          .fromTo(
            tlCorner,
            { opacity: 0, scale: 0.18, x: -10, y: -10 },
            { opacity: 1, scale: 1.15, x: 14, y: 14, duration: 0.28, ease: 'power2.out' },
            0.03,
          )
          .fromTo(
            trCorner,
            { opacity: 0, scale: 0.18, x: 10, y: -10 },
            { opacity: 1, scale: 1.15, x: -14, y: 14, duration: 0.28, ease: 'power2.out' },
            0.04,
          )
          .fromTo(
            blCorner,
            { opacity: 0, scale: 0.18, x: -10, y: 10 },
            { opacity: 1, scale: 1.15, x: 14, y: -14, duration: 0.28, ease: 'power2.out' },
            0.05,
          )
          .fromTo(
            brCorner,
            { opacity: 0, scale: 0.18, x: 10, y: 10 },
            { opacity: 1, scale: 1.15, x: -14, y: -14, duration: 0.28, ease: 'power2.out' },
            0.05,
          )

          // Stage 2 (0.28 -> 0.68s): Progressive compression into small irregular paper ball
          .to(displacement, { attr: { scale: 84 }, duration: 0.34, ease: 'power2.in' }, 0.28)
          .to(
            sheet,
            {
              width: '112px',
              height: '108px',
              borderRadius: '44% 56% 48% 52% / 52% 44% 56% 48%',
              clipPath: 'polygon(14% 7%, 82% 11%, 96% 52%, 80% 92%, 18% 89%, 5% 48%)',
              scale: 1,
              rotationX: 0,
              rotationY: 0,
              rotationZ: 34,
              duration: 0.34,
              ease: 'power3.inOut',
            },
            0.28,
          )
          .to(sheet, { opacity: 0, duration: 0.14, ease: 'power1.in' }, 0.54)
          .fromTo(
            ball,
            { opacity: 0, scale: 1.24, rotation: -16, x: 0, y: 0 },
            { opacity: 1, scale: 1, rotation: 28, duration: 0.26, ease: 'back.out(1.25)' },
            0.42,
          )

          // Stage 3 (0.68 -> 1.06s): Paper ball flies away & disappears completely
          .to(
            ball,
            {
              x: 118,
              y: -158,
              rotation: 265,
              scale: 0.52,
              duration: 0.21,
              ease: 'power1.out',
            },
            0.68,
          )
          .to(
            ball,
            {
              x: 215,
              y: -75,
              rotation: 480,
              scale: 0.06,
              opacity: 0,
              duration: 0.17,
              ease: 'power2.in',
            },
            0.89,
          )

          // Strictly after paper ball disappears -> advance index & bring next photo forward from behind
          .call(
            () => {
              onBallVanished();
              setIsCrumpling(false);
            },
            undefined,
            1.07,
          )
          .set(ball, { opacity: 0, x: 0, y: 0, scale: 1, rotation: 0 }, 1.08)
          .set(displacement, { attr: { scale: 0 } }, 1.08)
          .set(creaseOverlay, { opacity: 0 }, 1.08)
          .set(corners, { opacity: 0, scale: 0.2, x: 0, y: 0 }, 1.08)
          .set(
            sheet,
            {
              clearProps: 'width,height,borderRadius,clipPath,rotationY',
              opacity: 0.7,
              x: isWide ? 82 : 28,
              y: isWide ? -26 : -10,
              scale: 0.85,
              rotationX: 0,
              rotationZ: 5.5,
            },
            1.08,
          )

          // Stage 4 (1.09 -> 1.48s): Upcoming photograph moves forward smoothly into foreground focus
          .to(
            sheet,
            {
              opacity: 1,
              x: 0,
              y: 0,
              scale: 1,
              rotationZ: 0,
              duration: 0.39,
              ease: 'power3.out',
            },
            1.09,
          );
      },

      playGatewayPaintDissolve(onDissolved, onComplete) {
        activeTlRef.current?.kill();

        const sheet = photoSheetRef.current;
        const displacement = displacementRef.current;
        const paintSweep = paintSweepRef.current;
        const stageWrap = stageWrapRef.current;
        const particles = particleRefs.current.filter(Boolean) as HTMLSpanElement[];

        if (reducedMotion || !sheet || !displacement || !stageWrap) {
          onDissolved();
          onComplete();
          return;
        }

        flushSync(() => {
          setIsCrumpling(true);
        });

        const tl = gsap.timeline({
          onComplete: () => {
            activeTlRef.current = null;
            onComplete();
          },
        });
        activeTlRef.current = tl;

        // Flowing liquid paint-mask sweep + fine golden pigment particles rising off the collage
        tl.to(displacement, { attr: { scale: 42 }, duration: 0.56, ease: 'power2.inOut' }, 0)
          .to(
            sheet,
            {
              scale: 1.05,
              clipPath: 'polygon(12% 0%, 100% 6%, 94% 92%, 18% 100%)',
              opacity: 0,
              duration: 0.58,
              ease: 'power2.inOut',
            },
            0.04,
          )
          .to(
            stageWrap,
            {
              opacity: 0,
              scale: 1.03,
              duration: 0.52,
              ease: 'power2.in',
            },
            0.12,
          );

        if (paintSweep) {
          tl.fromTo(
            paintSweep,
            { opacity: 0, xPercent: -45, scale: 0.9 },
            { opacity: 0.85, xPercent: 35, scale: 1.15, duration: 0.42, ease: 'power2.out' },
            0.02,
          ).to(paintSweep, { opacity: 0, duration: 0.25 }, 0.42);
        }

        particles.forEach((p, idx) => {
          const spec = GATEWAY_PARTICLES[idx];
          if (!spec) return;
          tl.fromTo(
            p,
            { opacity: 0, scale: 0.4, x: 0, y: 0 },
            {
              opacity: 0.95,
              scale: 1.2,
              x: spec.dx * 0.5,
              y: spec.dy * 0.5,
              duration: 0.28,
              ease: 'power2.out',
            },
            0.03 + idx * 0.014,
          ).to(
            p,
            {
              opacity: 0,
              scale: 0.2,
              x: spec.dx,
              y: spec.dy,
              duration: 0.34,
              ease: 'power1.in',
            },
            0.28 + idx * 0.014,
          );
        });

        tl.call(
          () => {
            setIsCrumpling(false);
            onDissolved();
          },
          undefined,
          0.54,
        );
      },

      resetPhoto() {
        activeTlRef.current?.kill();
        activeTlRef.current = null;
        setIsCrumpling(false);
        if (stageWrapRef.current) {
          gsap.set(stageWrapRef.current, { opacity: 1, scale: 1 });
        }
        if (photoSheetRef.current) {
          gsap.set(photoSheetRef.current, {
            clearProps: 'width,height,borderRadius,rotationX,rotationY,rotationZ,x,y',
            transformOrigin: '50% 50%',
            clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
            opacity: 1,
            scale: 1,
          });
        }
        if (displacementRef.current) {
          gsap.set(displacementRef.current, { attr: { scale: 0 } });
        }
        if (creaseOverlayRef.current) {
          gsap.set(creaseOverlayRef.current, { opacity: 0 });
        }
        if (ballLayerRef.current) {
          gsap.set(ballLayerRef.current, { opacity: 0, x: 0, y: 0, scale: 1, rotation: 0 });
        }
        if (paintSweepRef.current) {
          gsap.set(paintSweepRef.current, { opacity: 0 });
        }
        particleRefs.current.forEach((p) => {
          if (p) gsap.set(p, { opacity: 0, x: 0, y: 0, scale: 0.4 });
        });
      },
    }));

    const mx = reducedMotion ? 0 : pointerOffset.x * -6;
    const my = reducedMotion ? 0 : pointerOffset.y * -4;

    return (
      <div className="relative flex w-full items-center justify-center overflow-visible py-2 sm:py-4">
        {/* Hidden SVG displacement filter for real pixel wrinkling during crumple */}
        <svg className="pointer-events-none absolute h-0 w-0 overflow-hidden" aria-hidden="true">
          <defs>
            <filter id={filterId} x="-15%" y="-15%" width="130%" height="130%">
              <feTurbulence
                type="turbulence"
                baseFrequency="0.022 0.028"
                numOctaves="3"
                seed="11"
                result="crumpleNoise"
              />
              <feDisplacementMap
                ref={displacementRef}
                in="SourceGraphic"
                in2="crumpleNoise"
                scale="0"
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </defs>
        </svg>

        {/* Warm Ambient Maroon & Gold Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-8 rounded-full bg-gradient-to-tr from-[#73212c]/55 via-gold/20 to-transparent blur-3xl"
        />

        {/* Hero-Scale Layered Photographic Composition */}
        <div
          ref={stageWrapRef}
          className="relative mx-auto flex h-[178px] w-full max-w-[320px] items-center justify-center overflow-visible sm:h-[275px] sm:max-w-[460px] lg:h-[430px] lg:max-w-none xl:h-[490px]"
          style={{
            transform: `translate3d(${mx.toFixed(1)}px, ${my.toFixed(1)}px, 0)`,
            transition: 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          {/* TWO UPCOMING PHOTOGRAPHS PEEKING NATURALLY FROM BEHIND */}
          {identities.map((item, idx) => {
            if (idx === activeIndex) return null;
            const offset = (idx - activeIndex + identities.length) % identities.length;
            if (offset > 2) return null;
            const slot = UPCOMING_MEMORY_SLOTS[offset - 1];
            if (!slot || !item.photo) return null;

            const pose = isWide ? slot.desktop : slot.mobile;
            const activeShiftScale =
              isCrumpling && offset === 1 ? pose.scale + 0.04 : pose.scale;
            const activeShiftOpacity =
              isCrumpling && offset === 1 ? Math.min(1, pose.opacity + 0.08) : pose.opacity;

            return (
              <div
                key={item.id}
                aria-hidden="true"
                style={{ zIndex: slot.zIndex, width: slot.widthPct }}
                className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
              >
                <motion.div
                  initial={
                    reducedMotion
                      ? false
                      : {
                          x: pose.x,
                          y: pose.y,
                          rotate: pose.rotate,
                          scale: pose.scale * 0.9,
                          opacity: 0,
                        }
                  }
                  animate={{
                    x: pose.x,
                    y: pose.y,
                    rotate: pose.rotate,
                    scale: activeShiftScale,
                    opacity: activeShiftOpacity,
                  }}
                  transition={{
                    duration: reducedMotion ? 0 : 0.65,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`relative w-full overflow-hidden border border-ivory/22 bg-[#1a0509] shadow-[0_24px_50px_-12px_rgba(0,0,0,0.88)] ${slot.radiusClass} ${slot.aspectClass}`}
                >
                  <img
                    src={item.photo}
                    alt=""
                    className="h-full w-full object-cover object-top brightness-[0.84] saturate-[0.92]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#190509]/55 via-transparent to-[#190509]/20" />
                </motion.div>
              </div>
            );
          })}

          {/* UNCLIPPED THROWING BALL LAYER (above primary photo) */}
          <div
            ref={ballLayerRef}
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[45%] z-40 -translate-x-1/2 -translate-y-1/2 opacity-0"
          >
            <PhotoPaperBallVisual
              photoSrc={activeIdentity.photo}
              isPlaceholder={activeIdentity.isPlaceholder}
              className="h-28 w-28 sm:h-32 sm:w-32"
            />
          </div>

          {/* PAINT DISSOLVE & GOLD PARTICLE FLECKS (used only on last identity gateway) */}
          <div
            ref={paintSweepRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-4 z-40 rounded-full bg-gradient-to-r from-transparent via-[#7c2530]/75 to-gold/45 opacity-0 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-40 overflow-visible"
          >
            {GATEWAY_PARTICLES.map((pt, idx) => (
              <span
                key={idx}
                ref={(el) => {
                  particleRefs.current[idx] = el;
                }}
                style={{
                  left: `${pt.x}%`,
                  top: `${pt.y}%`,
                  width: `${pt.size}px`,
                  height: `${pt.size}px`,
                }}
                className="absolute rounded-full bg-gold-light opacity-0 shadow-[0_0_10px_rgba(215,183,120,0.9)]"
              />
            ))}
          </div>

          {/* LARGE HERO ACTIVE PRIMARY PHOTOGRAPH (~45–48% of hero width on desktop) */}
          <button
            type="button"
            disabled={disabled}
            onClick={onPhotoClick}
            title="Click photograph to crumple and reveal next identity"
            aria-label={`${activeIdentity.photoCaption}. Click photograph to crumple and reveal next identity.`}
            className="group relative z-30 flex h-full w-[90%] cursor-pointer items-center justify-center text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold disabled:cursor-wait sm:w-[86%] lg:w-[85%]"
          >
            {/* Non-button 3D Perspective Stage */}
            <div
              className="relative flex h-full w-full items-center justify-center"
              style={{ perspective: '1250px', transformStyle: 'preserve-3d' }}
            >
              {/* Crumpling Photographic Sheet */}
              <div
                ref={photoSheetRef}
                style={{
                  transformOrigin: '50% 50%',
                  clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
                  filter: isCrumpling ? `url(#${filterId})` : 'none',
                }}
                className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-xl border border-gold-light/45 bg-[#160509] shadow-[0_34px_76px_-14px_rgba(0,0,0,0.94),0_0_28px_rgba(215,183,120,0.16)] transition-shadow duration-300 group-hover:border-gold-light/80 group-hover:shadow-[0_38px_84px_-14px_rgba(0,0,0,0.96),0_0_32px_rgba(215,183,120,0.26)]"
              >
              {activeIdentity.photo && (
                <>
                  <img
                    src={activeIdentity.photo}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-32 blur-xl"
                  />
                  {/* Preserve natural aspect ratio so people & context are never cropped off */}
                  <img
                    src={activeIdentity.photo}
                    alt={activeIdentity.photoAlt}
                    fetchPriority="high"
                    className="relative z-10 h-full w-full object-contain drop-shadow-[0_14px_30px_rgba(0,0,0,0.75)]"
                  />
                </>
              )}

              {/* Subtle floating caption overlay integrated at bottom edge */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-end justify-between gap-2 bg-gradient-to-t from-[#120306]/92 via-[#120306]/50 to-transparent px-4 pb-2.5 pt-9">
                <span className="font-display truncate text-sm font-semibold tracking-wide text-ivory sm:text-base">
                  {activeIdentity.photoCaption}
                </span>
                <span className="font-editorial-italic shrink-0 text-xs text-gold-light sm:text-sm">
                  {activeIdentity.photoTag}
                </span>
              </div>

              {/* Diagonal Crease & Facet Overlay revealed during crumpling */}
              <svg
                ref={creaseOverlayRef}
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 h-full w-full opacity-0 mix-blend-multiply"
              >
                <polygon points="0,0 52,18 28,46" fill="rgba(25,6,10,0.45)" />
                <polygon points="100,0 52,18 76,48" fill="rgba(255,244,224,0.3)" />
                <polygon points="28,46 52,18 76,48 48,74" fill="rgba(20,4,8,0.38)" />
                <polygon points="0,100 28,46 48,74" fill="rgba(255,244,224,0.28)" />
                <polygon points="100,100 76,48 48,74" fill="rgba(22,5,9,0.52)" />
                <path
                  d="M0 0 L28 46 L48 74 L100 100 M100 0 L76 48 L28 46 M52 18 L48 74 M0 100 L48 74 L100 52"
                  stroke="rgba(248,236,212,0.55)"
                  strokeWidth="0.7"
                  fill="none"
                />
              </svg>

              {/* Four Inward-Folding Ivory Paper-Back Corner Flaps */}
              <div
                ref={cornerTLRef}
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-0 z-30 h-[42%] w-[36%] opacity-0 drop-shadow-[6px_6px_8px_rgba(0,0,0,0.65)]"
                style={{
                  transformOrigin: '0% 0%',
                  clipPath: 'polygon(100% 0%, 0% 100%, 72% 72%)',
                  background: 'linear-gradient(135deg, #fff9ee 0%, #ead6b5 58%, #bfa174 100%)',
                }}
              />
              <div
                ref={cornerTRRef}
                aria-hidden="true"
                className="pointer-events-none absolute right-0 top-0 z-30 h-[42%] w-[36%] opacity-0 drop-shadow-[-6px_6px_8px_rgba(0,0,0,0.65)]"
                style={{
                  transformOrigin: '100% 0%',
                  clipPath: 'polygon(0% 0%, 100% 100%, 28% 72%)',
                  background: 'linear-gradient(225deg, #fff9ee 0%, #ead6b5 58%, #bfa174 100%)',
                }}
              />
              <div
                ref={cornerBLRef}
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-0 z-30 h-[42%] w-[36%] opacity-0 drop-shadow-[6px_-6px_8px_rgba(0,0,0,0.65)]"
                style={{
                  transformOrigin: '0% 100%',
                  clipPath: 'polygon(0% 0%, 100% 100%, 72% 28%)',
                  background: 'linear-gradient(45deg, #f8ecd7 0%, #e1caa3 58%, #b29265 100%)',
                }}
              />
              <div
                ref={cornerBRRef}
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 right-0 z-30 h-[42%] w-[36%] opacity-0 drop-shadow-[-6px_-6px_8px_rgba(0,0,0,0.65)]"
                style={{
                  transformOrigin: '100% 100%',
                  clipPath: 'polygon(100% 0%, 0% 100%, 28% 28%)',
                  background: 'linear-gradient(315deg, #f8ecd7 0%, #e1caa3 58%, #b29265 100%)',
                }}
              />
            </div>
            </div>

            {/* Subtle ANVESHAN Detail Pill (Entrepreneurial Thinker only) */}
            {activeIdentity.hasAchievementDetail && (
              <div
                ref={badgeRef}
                className="pointer-events-none absolute right-3 top-3 z-30 flex items-center gap-2 rounded-xl border border-gold-light/55 bg-[#25090f]/92 px-2.5 py-1.5 shadow-xl backdrop-blur-md"
              >
                <img
                  src="/assets/photos/anveshan-award.webp"
                  alt="ANVESHAN JSS ISS 2026 prize recognition"
                  className="h-8 w-8 shrink-0 rounded-md border border-gold/45 object-cover object-top"
                />
                <div className="text-left">
                  <p className="flex items-center gap-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-gold-light">
                    <Award className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>ANVESHAN · JSS ISS 2026</span>
                  </p>
                  <p className="text-[10px] font-medium text-ivory">
                    4th Place · Team Recognition
                  </p>
                </div>
              </div>
            )}
          </button>
        </div>
      </div>
    );
  },
);
