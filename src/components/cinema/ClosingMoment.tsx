import { useCallback, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowUp, RotateCcw } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { SectionId } from '../../hooks/useActiveSection';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface ClosingMomentProps {
  active: boolean;
  onNavigate: (id: SectionId) => void;
}

export function ClosingMoment({ active, onNavigate }: ClosingMomentProps) {
  const reducedMotion = useReducedMotion();

  const deepenBgRef = useRef<HTMLDivElement>(null);
  const ambientLightRef = useRef<HTMLDivElement>(null);
  const goldPaintLineRef = useRef<SVGPathElement>(null);
  const nameRevealRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const penNameRef = useRef<HTMLParagraphElement>(null);
  const underBrushRef = useRef<SVGPathElement>(null);
  const underGoldAccentRef = useRef<SVGPathElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);

  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const hasPlayedRef = useRef(false);

  const playClosingSequence = useCallback(() => {
    tlRef.current?.kill();

    const deepenBg = deepenBgRef.current;
    const ambient = ambientLightRef.current;
    const goldLine = goldPaintLineRef.current;
    const nameEl = nameRevealRef.current;
    const taglineEl = taglineRef.current;
    const penNameEl = penNameRef.current;
    const underBrush = underBrushRef.current;
    const underGold = underGoldAccentRef.current;
    const actionsEl = actionsRef.current;

    if (reducedMotion) {
      if (deepenBg) gsap.set(deepenBg, { opacity: 1 });
      if (ambient) gsap.set(ambient, { opacity: 1 });
      if (goldLine) gsap.set(goldLine, { strokeDashoffset: 0 });
      if (nameEl) gsap.set(nameEl, { opacity: 1, clipPath: 'inset(0 0% 0 0)' });
      if (taglineEl) gsap.set(taglineEl, { opacity: 1, y: 0 });
      if (penNameEl) gsap.set(penNameEl, { opacity: 1, y: 0 });
      if (underBrush) gsap.set(underBrush, { strokeDashoffset: 0 });
      if (underGold) gsap.set(underGold, { strokeDashoffset: 0 });
      if (actionsEl) gsap.set(actionsEl, { opacity: 1, y: 0 });
      return;
    }

    const goldLineLen = goldLine?.getTotalLength?.() || 900;
    const underBrushLen = underBrush?.getTotalLength?.() || 460;
    const underGoldLen = underGold?.getTotalLength?.() || 420;

    if (deepenBg) gsap.set(deepenBg, { opacity: 0 });
    if (ambient) gsap.set(ambient, { opacity: 0.2, scale: 0.9 });
    if (goldLine) gsap.set(goldLine, { strokeDasharray: goldLineLen, strokeDashoffset: goldLineLen });
    if (nameEl) gsap.set(nameEl, { opacity: 0.1, clipPath: 'inset(0 100% 0 0)' });
    if (taglineEl) gsap.set(taglineEl, { opacity: 0, y: 12 });
    if (penNameEl) gsap.set(penNameEl, { opacity: 0, y: 12 });
    if (underBrush) {
      gsap.set(underBrush, { strokeDasharray: underBrushLen, strokeDashoffset: underBrushLen });
    }
    if (underGold) {
      gsap.set(underGold, { strokeDasharray: underGoldLen, strokeDashoffset: underGoldLen });
    }
    if (actionsEl) gsap.set(actionsEl, { opacity: 0, y: 12 });

    const tl = gsap.timeline({
      onComplete: () => {
        tlRef.current = null;
      },
    });
    tlRef.current = tl;

    // 1. Background gradually becomes a deeper burgundy
    if (deepenBg) {
      tl.to(deepenBg, { opacity: 1, duration: 1.1, ease: 'power2.inOut' }, 0);
    }
    if (ambient) {
      tl.to(ambient, { opacity: 1, scale: 1, duration: 1.2, ease: 'power2.out' }, 0.1);
    }

    // 2. Fine antique-gold paint line slowly travels across the screen
    if (goldLine) {
      tl.to(goldLine, { strokeDashoffset: 0, duration: 1.25, ease: 'power2.inOut' }, 0.35);
    }

    // 3. Signature-reveal effect displays "PREKSHA AP"
    if (nameEl) {
      tl.to(
        nameEl,
        { opacity: 1, clipPath: 'inset(0 0% 0 0)', duration: 1.05, ease: 'power2.out' },
        0.75,
      );
    }

    // 4. Below it, reveal "Building with curiosity. Creating with purpose."
    if (taglineEl) {
      tl.to(taglineEl, { opacity: 1, y: 0, duration: 0.65, ease: 'power2.out' }, 1.65);
    }

    // 5. Reveal "Preksha Paramesh — my artistic pen name."
    if (penNameEl) {
      tl.to(penNameEl, { opacity: 1, y: 0, duration: 0.65, ease: 'power2.out' }, 2.15);
    }

    // 6. Subtle animated brushstroke beneath the signature
    if (underBrush) {
      tl.to(underBrush, { strokeDashoffset: 0, duration: 0.9, ease: 'power2.inOut' }, 2.45);
    }
    if (underGold) {
      tl.to(underGold, { strokeDashoffset: 0, duration: 0.85, ease: 'power2.inOut' }, 2.6);
    }

    // 7. Elegant "Back to the beginning" control
    if (actionsEl) {
      tl.to(actionsEl, { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }, 3.05);
    }
  }, [reducedMotion]);

  useEffect(() => {
    if (!active || hasPlayedRef.current) return;
    hasPlayedRef.current = true;
    const raf = requestAnimationFrame(() => {
      playClosingSequence();
    });
    return () => cancelAnimationFrame(raf);
  }, [active, playClosingSequence]);

  useEffect(() => {
    return () => {
      tlRef.current?.kill();
    };
  }, []);

  return (
    <div className="maroon-canvas-surface relative flex h-full w-full items-center justify-center overflow-y-auto overflow-x-hidden bg-[#22070d] px-4 pb-16 pt-[calc(3.75rem+env(safe-area-inset-top))] text-ivory sm:px-10 sm:pb-10 sm:pt-16">
      {/* Gradually Deepening Rich Burgundy Backdrop */}
      <div
        ref={deepenBgRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#1a0509] via-[#120306] to-[#090103]"
      />

      {/* Subtle Warm Film-Frame Spotlight + Flowing Champagne Light Arcs */}
      <div
        ref={ambientLightRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 56% 48% at 50% 48%, rgba(226, 197, 136, 0.17) 0%, rgba(132, 42, 56, 0.3) 46%, transparent 78%)',
        }}
      />

      <svg
        aria-hidden="true"
        viewBox="0 0 1200 720"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="closingGlassLightArc" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#efe0bb" stopOpacity="0" />
            <stop offset="38%" stopColor="#efe0bb" stopOpacity="0.3" />
            <stop offset="68%" stopColor="#e2c588" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#e2c588" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M -40 480 C 300 320, 860 510, 1240 240" stroke="url(#closingGlassLightArc)" strokeWidth="2" />
        <path d="M -20 220 C 340 340, 820 170, 1220 350" stroke="url(#closingGlassLightArc)" strokeWidth="1.2" />
      </svg>

      {/* Closing Film Frame Centerpiece */}
      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center text-center">
        {/* Travelling Fine Antique-Gold Paint Line */}
        <svg
          aria-hidden="true"
          viewBox="0 0 900 32"
          fill="none"
          className="mb-4 h-6 w-full max-w-2xl"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="lastCanvasGoldLine" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#d7b778" stopOpacity="0" />
              <stop offset="18%" stopColor="#d7b778" stopOpacity="0.9" />
              <stop offset="50%" stopColor="#f3dfb2" stopOpacity="1" />
              <stop offset="82%" stopColor="#d7b778" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#d7b778" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            ref={goldPaintLineRef}
            d="M 10 18 C 220 4, 460 28, 890 12"
            stroke="url(#lastCanvasGoldLine)"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>

        {/* Signature-Reveal Display: Professional Name PREKSHA AP */}
        <div ref={nameRevealRef} className="py-1">
          <h2 className="font-display gold-text-glow text-3xl font-bold tracking-[0.14em] text-ivory sm:text-6xl sm:tracking-[0.2em] lg:text-[4.25rem]">
            {PROFILE.professionalName}
          </h2>
        </div>

        {/* Minimal Translucent Burgundy Glass Medallion Framing Tagline & Pen Name */}
        <div className="glass-primary relative mt-4 w-full max-w-2xl overflow-hidden rounded-2xl px-5 py-4 sm:w-auto sm:max-w-none sm:px-11 sm:py-6">
          <span
            aria-hidden="true"
            className="glass-edge-reflection pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#efe0bb]/14 to-transparent"
          />

          <p
            ref={taglineRef}
            className="font-editorial-italic gold-text-glow relative z-10 text-lg leading-relaxed text-gold-light sm:text-2xl lg:text-[1.7rem]"
          >
            Building with curiosity. Creating with purpose.
          </p>

          <p ref={penNameRef} className="relative z-10 mt-2.5 text-sm tracking-wide text-ivory/90 sm:mt-3 sm:text-base">
            <span className="font-script gold-text-glow mr-1.5 text-3xl text-gold-light sm:text-4xl">
              {PROFILE.artisticSignature}
            </span>
            <span className="text-ivory/82">— my artistic pen name.</span>
          </p>
        </div>

        {/* Subtle Animated Brushstroke Beneath the Signature */}
        <svg
          aria-hidden="true"
          viewBox="0 0 460 36"
          fill="none"
          className="mt-2 h-8 w-64 sm:w-96"
        >
          <path
            ref={underBrushRef}
            d="M 14 20 C 120 10, 260 28, 444 14"
            stroke="#822b35"
            strokeWidth="7"
            strokeLinecap="round"
            strokeOpacity="0.65"
          />
          <path
            ref={underGoldAccentRef}
            d="M 38 19 C 145 12, 285 24, 418 14"
            stroke="#d7b778"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeOpacity="0.88"
          />
        </svg>

        {/* Elegant "Back to the beginning" + Replay Controls */}
        <div ref={actionsRef} className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:mt-8 sm:gap-4">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="champagne-nav-btn paint-cta-sheen group inline-flex min-h-[42px] cursor-pointer items-center gap-2.5 rounded-full px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition-all duration-300 hover:-translate-y-0.5 hover:text-gold-light active:scale-95 focus-visible:ring-2 focus-visible:ring-gold"
          >
            <ArrowUp
              className="h-3.5 w-3.5 text-gold-light transition-transform duration-300 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
            <span>Back to the beginning</span>
          </button>

          {!reducedMotion && (
            <button
              type="button"
              onClick={playClosingSequence}
              className="project-glass-control inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-2 text-[11px] font-semibold text-ivory/85 transition-colors hover:text-gold-light active:scale-95 focus-visible:ring-2 focus-visible:ring-gold"
            >
              <RotateCcw className="h-3 w-3 text-gold-light" aria-hidden="true" />
              <span>Replay Frame</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
