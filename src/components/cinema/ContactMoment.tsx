import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  FileText,
  Github,
  Linkedin,
  Mail,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { SectionId } from '../../hooks/useActiveSection';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Configurable resume PDF path — drop your final PDF at `public/resume.pdf`
 * or update this constant when ready.
 */
export const CONTACT_RESUME_PDF_PATH = '/resume.pdf';

interface ContactMomentProps {
  active: boolean;
  onNavigate: (id: SectionId) => void;
}

interface ContactEntry {
  id: 'email' | 'linkedin' | 'github' | 'x';
  platform: string;
  actionLabel: string;
  description: string;
  href: string;
  external: boolean;
}

const CONTACT_CHANNELS: ContactEntry[] = [
  {
    id: 'email',
    platform: 'Email',
    actionLabel: 'Send me an email',
    description: 'appreksha07@gmail.com · Direct inquiries & collaborations',
    href: 'mailto:appreksha07@gmail.com',
    external: false,
  },
  {
    id: 'linkedin',
    platform: 'LinkedIn',
    actionLabel: 'Connect on LinkedIn',
    description: 'Preksha AP · Experience, milestones & networking',
    href: 'https://www.linkedin.com/in/preksha-ap-99247b336/',
    external: true,
  },
  {
    id: 'github',
    platform: 'GitHub',
    actionLabel: 'Explore my GitHub',
    description: '@Preksha07-ap · Repositories, code & builds',
    href: 'https://github.com/Preksha07-ap',
    external: true,
  },
  {
    id: 'x',
    platform: 'X',
    actionLabel: 'Follow me on X',
    description: '@preksha_ap · Notes, updates & conversations',
    href: 'https://x.com/preksha_ap',
    external: true,
  },
];

const AMBIENT_MOTES = [
  { left: '8%', top: '18%', size: 2.5, delay: 0.2 },
  { left: '22%', top: '80%', size: 2, delay: 1.1 },
  { left: '42%', top: '12%', size: 3, delay: 0.6 },
  { left: '56%', top: '88%', size: 2, delay: 1.9 },
  { left: '74%', top: '16%', size: 2.5, delay: 0.8 },
  { left: '90%', top: '70%', size: 2, delay: 1.5 },
] as const;

function ChannelIcon({ id }: { id: ContactEntry['id'] }) {
  if (id === 'email') return <Mail className="h-5 w-5" aria-hidden="true" />;
  if (id === 'linkedin') return <Linkedin className="h-5 w-5" aria-hidden="true" />;
  if (id === 'github') return <Github className="h-5 w-5" aria-hidden="true" />;
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function ContactMoment({ active, onNavigate }: ContactMomentProps) {
  const reducedMotion = useReducedMotion();
  const [resumeAvailable, setResumeAvailable] = useState<boolean | null>(null);
  const [showComingSoon, setShowComingSoon] = useState(false);

  // Background, light sweep & decorative golden ribbons
  const warmGlowRef = useRef<HTMLDivElement>(null);
  const bgSweepRef = useRef<HTMLDivElement>(null);
  const topRibbon1Ref = useRef<SVGPathElement>(null);
  const topRibbon2Ref = useRef<SVGPathElement>(null);
  const bottomRibbon1Ref = useRef<SVGPathElement>(null);
  const bottomRibbon2Ref = useRef<SVGPathElement>(null);
  const horizonLineRef = useRef<SVGPathElement>(null);

  // Layered portrait & handwritten golden pen signature
  const layerBackRef = useRef<HTMLDivElement>(null);
  const layerMidRef = useRef<HTMLDivElement>(null);
  const portraitCardRef = useRef<HTMLDivElement>(null);
  const portraitRevealRef = useRef<HTMLDivElement>(null);
  const tapeRef = useRef<HTMLDivElement>(null);
  const signatureTextRef = useRef<HTMLParagraphElement>(null);
  const penNibRef = useRef<HTMLSpanElement>(null);
  const signatureFlourishRef = useRef<SVGPathElement>(null);

  // Editorial text, contact links, resume & closing moment
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const headingLineRef = useRef<SVGPathElement>(null);
  const headingWord1Ref = useRef<HTMLSpanElement>(null);
  const headingWord2Ref = useRef<HTMLSpanElement>(null);
  const messageRef = useRef<HTMLParagraphElement>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const resumeWrapRef = useRef<HTMLDivElement>(null);
  const closingDividerRef = useRef<SVGPathElement>(null);
  const closingQuoteRef = useRef<HTMLParagraphElement>(null);
  const closingActionsRef = useRef<HTMLDivElement>(null);

  const tlRef = useRef<gsap.core.Timeline | null>(null);

  // Check whether configurable resume PDF exists
  useEffect(() => {
    let mounted = true;
    fetch(CONTACT_RESUME_PDF_PATH, { method: 'HEAD' })
      .then((res) => {
        if (!mounted) return;
        const ct = res.headers.get('content-type') ?? '';
        setResumeAvailable(res.ok && ct.toLowerCase().includes('pdf'));
      })
      .catch(() => {
        if (mounted) setResumeAvailable(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const prepPathStroke = (el: SVGPathElement | null, fallbackLen = 400) => {
    if (!el) return fallbackLen;
    const len = el.getTotalLength?.() || fallbackLen;
    gsap.set(el, { strokeDasharray: len, strokeDashoffset: len });
    return len;
  };

  const revealAllInstant = useCallback(() => {
    if (warmGlowRef.current) gsap.set(warmGlowRef.current, { opacity: 1, scale: 1 });
    if (bgSweepRef.current) gsap.set(bgSweepRef.current, { opacity: 0 });
    [
      topRibbon1Ref.current,
      topRibbon2Ref.current,
      bottomRibbon1Ref.current,
      bottomRibbon2Ref.current,
      horizonLineRef.current,
      signatureFlourishRef.current,
      headingLineRef.current,
      closingDividerRef.current,
    ].forEach((p) => {
      if (p) gsap.set(p, { strokeDashoffset: 0, opacity: 1 });
    });

    if (layerBackRef.current) gsap.set(layerBackRef.current, { opacity: 1, x: 0, y: 0, rotation: 3.2 });
    if (layerMidRef.current) gsap.set(layerMidRef.current, { opacity: 1, x: 0, y: 0, rotation: -1.8 });
    if (portraitCardRef.current) gsap.set(portraitCardRef.current, { opacity: 1, x: 0, y: 0, rotation: -1.8 });
    if (portraitRevealRef.current) gsap.set(portraitRevealRef.current, { clipPath: 'inset(0% 0% 0% 0%)' });
    if (tapeRef.current) gsap.set(tapeRef.current, { opacity: 0.9, y: 0, scale: 1 });
    if (signatureTextRef.current) gsap.set(signatureTextRef.current, { clipPath: 'inset(0 0% 0 0)', opacity: 1 });
    if (penNibRef.current) gsap.set(penNibRef.current, { opacity: 0 });
    if (eyebrowRef.current) gsap.set(eyebrowRef.current, { opacity: 1, y: 0 });
    if (headingWord1Ref.current) gsap.set(headingWord1Ref.current, { opacity: 1, y: 0 });
    if (headingWord2Ref.current) gsap.set(headingWord2Ref.current, { opacity: 1, y: 0 });
    if (messageRef.current) gsap.set(messageRef.current, { clipPath: 'inset(0 0% 0 0)', opacity: 1 });

    const links = linkRefs.current.filter(Boolean) as HTMLAnchorElement[];
    gsap.set(links, { opacity: 1, x: 0, y: 0, scale: 1 });
    if (resumeWrapRef.current) gsap.set(resumeWrapRef.current, { opacity: 1, y: 0 });
    if (closingQuoteRef.current) gsap.set(closingQuoteRef.current, { opacity: 1, y: 0 });
    if (closingActionsRef.current) gsap.set(closingActionsRef.current, { opacity: 1, y: 0 });
  }, []);

  const playSequence = useCallback(() => {
    tlRef.current?.kill();

    if (reducedMotion) {
      revealAllInstant();
      return;
    }

    const links = linkRefs.current.filter(Boolean) as HTMLAnchorElement[];

    // Initialize hidden/pre-draw states synchronously before paint (zero flash/jump)
    if (warmGlowRef.current) gsap.set(warmGlowRef.current, { opacity: 0, scale: 0.88 });
    if (bgSweepRef.current) gsap.set(bgSweepRef.current, { xPercent: -120, opacity: 0 });

    prepPathStroke(topRibbon1Ref.current, 520);
    prepPathStroke(topRibbon2Ref.current, 420);
    prepPathStroke(bottomRibbon1Ref.current, 520);
    prepPathStroke(bottomRibbon2Ref.current, 420);
    prepPathStroke(horizonLineRef.current, 1200);
    prepPathStroke(signatureFlourishRef.current, 260);
    prepPathStroke(headingLineRef.current, 520);
    prepPathStroke(closingDividerRef.current, 600);

    if (layerBackRef.current) gsap.set(layerBackRef.current, { opacity: 0, x: -20, y: 14, rotation: 6.5 });
    if (layerMidRef.current) gsap.set(layerMidRef.current, { opacity: 0, x: 14, y: -10, rotation: -5 });
    if (portraitCardRef.current) gsap.set(portraitCardRef.current, { opacity: 0, x: -28, y: 12, rotation: -5.5 });
    if (portraitRevealRef.current) gsap.set(portraitRevealRef.current, { clipPath: 'inset(100% 0% 0% 0%)' });
    if (tapeRef.current) gsap.set(tapeRef.current, { opacity: 0, y: -10, scale: 1.05 });
    if (signatureTextRef.current) gsap.set(signatureTextRef.current, { clipPath: 'inset(0 100% 0 0)', opacity: 1 });
    if (penNibRef.current) gsap.set(penNibRef.current, { opacity: 0, left: '6%' });

    if (eyebrowRef.current) gsap.set(eyebrowRef.current, { opacity: 0, y: 8 });
    if (headingWord1Ref.current) gsap.set(headingWord1Ref.current, { opacity: 0, y: 16 });
    if (headingWord2Ref.current) gsap.set(headingWord2Ref.current, { opacity: 0, y: 16 });
    if (messageRef.current) gsap.set(messageRef.current, { clipPath: 'inset(0 100% 0 0)', opacity: 0.2 });
    gsap.set(links, { opacity: 0, y: 14, scale: 0.98 });
    if (resumeWrapRef.current) gsap.set(resumeWrapRef.current, { opacity: 0, y: 10 });
    if (closingQuoteRef.current) gsap.set(closingQuoteRef.current, { opacity: 0, y: 8 });
    if (closingActionsRef.current) gsap.set(closingActionsRef.current, { opacity: 0, y: 8 });

    const tl = gsap.timeline({
      onComplete: () => {
        tlRef.current = null;
      },
    });
    tlRef.current = tl;

    // 1. Deep burgundy warm glow + diagonal golden light sweep
    if (warmGlowRef.current) {
      tl.to(warmGlowRef.current, { opacity: 1, scale: 1, duration: 0.85, ease: 'power2.out' }, 0);
    }
    if (bgSweepRef.current) {
      tl.to(
        bgSweepRef.current,
        { xPercent: 140, opacity: 0.4, duration: 1.3, ease: 'power2.inOut' },
        0.04,
      ).to(bgSweepRef.current, { opacity: 0, duration: 0.3 }, 1.12);
    }

    // 2. Flowing antique-gold SVG strokes + horizon line
    if (topRibbon1Ref.current) {
      tl.to(topRibbon1Ref.current, { strokeDashoffset: 0, duration: 1.05, ease: 'power2.inOut' }, 0.12);
    }
    if (topRibbon2Ref.current) {
      tl.to(topRibbon2Ref.current, { strokeDashoffset: 0, duration: 0.95, ease: 'power2.inOut' }, 0.2);
    }
    if (bottomRibbon1Ref.current) {
      tl.to(bottomRibbon1Ref.current, { strokeDashoffset: 0, duration: 1.05, ease: 'power2.inOut' }, 0.18);
    }
    if (bottomRibbon2Ref.current) {
      tl.to(bottomRibbon2Ref.current, { strokeDashoffset: 0, duration: 0.95, ease: 'power2.inOut' }, 0.26);
    }
    if (horizonLineRef.current) {
      tl.to(horizonLineRef.current, { strokeDashoffset: 0, duration: 1.1, ease: 'power3.out' }, 0.15);
    }

    // 3. Layered Portrait Reveal
    if (layerBackRef.current) {
      tl.to(
        layerBackRef.current,
        { opacity: 1, x: 0, y: 0, rotation: 3.2, duration: 0.68, ease: 'power3.out' },
        0.32,
      );
    }
    if (layerMidRef.current) {
      tl.to(
        layerMidRef.current,
        { opacity: 1, x: 0, y: 0, rotation: -1.8, duration: 0.68, ease: 'power3.out' },
        0.38,
      );
    }
    if (portraitCardRef.current) {
      tl.to(
        portraitCardRef.current,
        { opacity: 1, x: 0, y: 0, rotation: -1.8, duration: 0.72, ease: 'power3.out' },
        0.4,
      );
    }
    if (portraitRevealRef.current) {
      tl.to(
        portraitRevealRef.current,
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.8, ease: 'power2.out' },
        0.54,
      );
    }
    if (tapeRef.current) {
      tl.to(
        tapeRef.current,
        { opacity: 0.9, y: 0, scale: 1, duration: 0.42, ease: 'power2.out' },
        0.82,
      );
    }

    // 4. Golden Pen Handwritten Signature ("Preksha Paramesh")
    if (penNibRef.current) {
      tl.to(penNibRef.current, { opacity: 1, duration: 0.14 }, 0.95)
        .to(penNibRef.current, { left: '92%', duration: 0.85, ease: 'power2.inOut' }, 0.98)
        .to(penNibRef.current, { opacity: 0, duration: 0.2 }, 1.82);
    }
    if (signatureTextRef.current) {
      tl.to(
        signatureTextRef.current,
        { clipPath: 'inset(0 0% 0 0)', duration: 0.85, ease: 'power2.inOut' },
        0.98,
      );
    }
    if (signatureFlourishRef.current) {
      tl.to(
        signatureFlourishRef.current,
        { strokeDashoffset: 0, duration: 0.65, ease: 'power2.out' },
        1.4,
      );
    }

    // 5. Right Column Heading & Invitation
    if (eyebrowRef.current) {
      tl.to(eyebrowRef.current, { opacity: 1, y: 0, duration: 0.42, ease: 'power2.out' }, 1.25);
    }
    if (headingWord1Ref.current) {
      tl.to(headingWord1Ref.current, { opacity: 1, y: 0, duration: 0.48, ease: 'power3.out' }, 1.38);
    }
    if (headingWord2Ref.current) {
      tl.to(headingWord2Ref.current, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }, 1.52);
    }
    if (headingLineRef.current) {
      tl.to(headingLineRef.current, { strokeDashoffset: 0, duration: 0.68, ease: 'power2.inOut' }, 1.6);
    }
    if (messageRef.current) {
      tl.to(
        messageRef.current,
        { clipPath: 'inset(0 0% 0 0)', opacity: 1, duration: 0.72, ease: 'power2.out' },
        1.78,
      );
    }

    // 6. Staggered Contact Links
    links.forEach((linkEl, idx) => {
      tl.to(
        linkEl,
        { opacity: 1, y: 0, scale: 1, duration: 0.42, ease: 'power3.out' },
        2.06 + idx * 0.16,
      );
    });

    // 7. Resume & Closing Moment
    if (resumeWrapRef.current) {
      tl.to(resumeWrapRef.current, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }, 2.75);
    }
    if (closingDividerRef.current) {
      tl.to(closingDividerRef.current, { strokeDashoffset: 0, duration: 0.7, ease: 'power2.inOut' }, 2.9);
    }
    if (closingQuoteRef.current) {
      tl.to(closingQuoteRef.current, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }, 3.04);
    }
    if (closingActionsRef.current) {
      tl.to(closingActionsRef.current, { opacity: 1, y: 0, duration: 0.48, ease: 'power2.out' }, 3.22);
    }
  }, [reducedMotion, revealAllInstant]);

  // Use layout effect so pre-animation state applies synchronously with zero flicker on arrival
  useLayoutEffect(() => {
    if (!active) {
      tlRef.current?.kill();
      tlRef.current = null;
      return;
    }

    playSequence();

    return () => {
      tlRef.current?.kill();
      tlRef.current = null;
    };
  }, [active, playSequence]);

  return (
    <div className="maroon-canvas-surface relative flex h-full w-full items-start justify-center overflow-y-auto overflow-x-hidden bg-gradient-to-br from-[#2a0a11] via-[#160509] to-[#0b0204] px-4 pb-10 pt-16 text-ivory sm:px-8 lg:items-center lg:px-14 lg:py-14">
      {/* Subtle Breathing Radial Spotlight + Luminous Wine Curves */}
      <div
        ref={warmGlowRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 52% 58% at 26% 50%, rgba(226, 197, 136, 0.2) 0%, rgba(146, 46, 62, 0.32) 46%, transparent 78%), radial-gradient(ellipse 46% 54% at 74% 48%, rgba(154, 48, 64, 0.3) 0%, transparent 76%)',
        }}
      />

      <svg
        aria-hidden="true"
        viewBox="0 0 1200 720"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
        preserveAspectRatio="none"
      >
        <circle cx="880" cy="400" r="190" fill="rgba(162, 52, 70, 0.16)" />
        <circle cx="640" cy="240" r="130" fill="rgba(226, 197, 136, 0.08)" />
      </svg>

      {/* Diagonal Golden Light Sweep Across Background on Entry */}
      {!reducedMotion && (
        <div
          ref={bgSweepRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-1/3 skew-x-[-20deg] bg-gradient-to-r from-transparent via-gold-light/20 to-transparent"
        />
      )}

      {/* Flowing Top-Left & Bottom-Right Golden Light Ribbons */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 720"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="contactGoldRibbon" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#f5dfb0" stopOpacity="0.9" />
            <stop offset="55%" stopColor="#d7b778" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#b8924a" stopOpacity="0.15" />
          </linearGradient>
        </defs>

        <path
          ref={topRibbon1Ref}
          d="M -20 110 C 120 42, 260 22, 430 8"
          stroke="url(#contactGoldRibbon)"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          ref={topRibbon2Ref}
          d="M -20 148 C 95 74, 215 44, 345 16"
          stroke="url(#contactGoldRibbon)"
          strokeWidth="1"
          strokeOpacity="0.65"
          strokeLinecap="round"
        />
        <path
          ref={bottomRibbon1Ref}
          d="M 790 712 C 940 688, 1065 654, 1220 604"
          stroke="url(#contactGoldRibbon)"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          ref={bottomRibbon2Ref}
          d="M 885 716 C 1005 696, 1110 672, 1220 640"
          stroke="url(#contactGoldRibbon)"
          strokeWidth="1"
          strokeOpacity="0.6"
          strokeLinecap="round"
        />
        <path
          ref={horizonLineRef}
          d="M 40 94 L 1160 94"
          stroke="#d7b778"
          strokeWidth="0.75"
          strokeOpacity="0.28"
          strokeLinecap="round"
        />
      </svg>

      {/* Subtle Ambient Champagne-Gold Floating Particles */}
      {!reducedMotion && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {AMBIENT_MOTES.map((m, i) => (
            <motion.span
              key={i}
              animate={{ opacity: [0.16, 0.52, 0.16], y: [0, -14, 0] }}
              transition={{ duration: 5.2 + i, delay: m.delay, repeat: Infinity, ease: 'easeInOut' }}
              style={{ left: m.left, top: m.top, width: m.size, height: m.size }}
              className="absolute rounded-full bg-gold-light/75 shadow-[0_0_8px_rgba(232,206,146,0.55)]"
            />
          ))}
        </div>
      )}

      {/* Main Expansive Editorial Contact Composition */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 py-2 lg:grid-cols-12 lg:gap-12 xl:gap-16">
        {/* LEFT SIDE — Larger Commanding Gallery Portrait + Handwritten Golden Pen Signature */}
        <div className="flex flex-col items-center lg:col-span-5">
          <div className="relative w-full max-w-[300px] sm:max-w-[360px] lg:max-w-[420px] xl:max-w-[445px]">
            {/* Layered Backing Gallery Planes */}
            <div
              ref={layerBackRef}
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-3.5 -left-3.5 right-3.5 top-3.5 rounded-[8px] border border-gold/30 bg-[#2d0c13]/80 shadow-[0_28px_56px_-14px_rgba(0,0,0,0.9)]"
            />
            <div
              ref={layerMidRef}
              aria-hidden="true"
              className="pointer-events-none absolute -right-3 -top-3 bottom-3 left-3 rounded-[8px] border border-gold/25"
            />

            {/* Main Framed Tactile Portrait Card */}
            <div ref={portraitCardRef} className="relative z-10">
              <div
                ref={tapeRef}
                aria-hidden="true"
                className="pointer-events-none absolute -top-3 left-1/2 z-30 h-5 w-28 -translate-x-1/2 -rotate-1 rounded-[2px] border border-gold-light/35 bg-gradient-to-r from-[#8f7146]/70 via-[#b79563]/75 to-[#8f7146]/70 shadow-md backdrop-blur-sm"
              />

              <figure className="overflow-hidden rounded-[8px] border border-gold-light/60 bg-gradient-to-b from-[#381018] via-[#23080d] to-[#140407] p-3 pb-5 shadow-[0_36px_80px_-14px_rgba(0,0,0,0.94),0_14px_32px_-10px_rgba(94,29,36,0.52)] sm:p-4 sm:pb-6">
                <div
                  ref={portraitRevealRef}
                  className="relative aspect-[4/4.65] w-full overflow-hidden rounded-[4px] border border-gold/35 bg-[#120407]"
                >
                  <img
                    src={PROFILE.portrait.originalBackupSrc}
                    alt={PROFILE.portrait.alt}
                    className="h-full w-full object-cover object-[38%_22%]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 shadow-[inset_0_0_28px_rgba(18,4,7,0.3)]"
                  />
                </div>

                {/* Golden Pen Handwritten Signature ("Preksha Paramesh") */}
                <figcaption className="mt-3.5 flex flex-col items-center text-center">
                  <div className="relative inline-block px-3">
                    <p
                      ref={signatureTextRef}
                      aria-label={`Artistic signature: ${PROFILE.artisticSignature}`}
                      className="font-script text-4xl leading-none text-gold-light drop-shadow-[0_2px_12px_rgba(215,183,120,0.45)] sm:text-[2.65rem]"
                    >
                      {PROFILE.artisticSignature}
                    </p>
                    <span
                      ref={penNibRef}
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#fff3d2] shadow-[0_0_14px_rgba(246,227,182,1)]"
                    />
                  </div>

                  <svg
                    aria-hidden="true"
                    viewBox="0 0 240 16"
                    fill="none"
                    className="mt-1 h-3 w-48"
                    preserveAspectRatio="none"
                  >
                    <path
                      ref={signatureFlourishRef}
                      d="M 8 10 C 65 2, 165 14, 232 5"
                      stroke="#d7b778"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                  <span className="mt-0.5 text-[9.5px] font-semibold uppercase tracking-[0.24em] text-ivory/65">
                    Artistic Pen Name
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE — Spacious Typography, Frosted Glass Action Links, Resume & Closing Moment */}
        <div className="glass-primary relative flex flex-col justify-center overflow-hidden rounded-2xl p-5 sm:p-7 lg:col-span-7">
          <span
            aria-hidden="true"
            className="glass-edge-reflection pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#efe0bb]/12 to-transparent"
          />
          {/* Professional Identity Eyebrow */}
          <div
            ref={eyebrowRef}
            className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-[0.26em] text-gold-light sm:text-xs"
          >
            <span className="inline-flex items-center gap-2">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>GET IN TOUCH · {PROFILE.professionalName}</span>
            </span>

            {!reducedMotion && (
              <button
                type="button"
                onClick={playSequence}
                className="project-glass-control inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-gold-light/90 transition-colors hover:text-ivory focus-visible:ring-2 focus-visible:ring-gold"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                <span>Replay</span>
              </button>
            )}
          </div>

          {/* Stronger Editorial Heading ("Let's Be in Touch") */}
          <div className="mt-2">
            <h2 className="font-display flex flex-wrap items-baseline gap-x-3 text-4xl font-bold leading-[1.06] tracking-wide text-ivory sm:text-5xl lg:text-[3.4rem] xl:text-[3.7rem]">
              <span ref={headingWord1Ref} className="inline-block">
                Let&apos;s Be in
              </span>
              <span
                ref={headingWord2Ref}
                className="font-editorial-italic gold-text-glow inline-block font-medium text-gold-light"
              >
                Touch
              </span>
            </h2>

            <svg
              aria-hidden="true"
              viewBox="0 0 520 20"
              fill="none"
              className="mt-1.5 h-3.5 w-64 sm:w-96"
              preserveAspectRatio="none"
            >
              <path
                ref={headingLineRef}
                d="M 4 12 C 120 2, 290 18, 514 7"
                stroke="#d7b778"
                strokeWidth="2.1"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* Warm Editorial Invitation */}
          <p
            ref={messageRef}
            className="font-hand mt-2 text-2xl leading-snug text-gold-light/95 sm:text-[1.75rem]"
          >
            &ldquo;I&apos;d love to connect, collaborate, or simply chat about ideas.&rdquo;
          </p>

          {/* Action-Led Clickable Contact Anchors (No Raw URL Labels) */}
          <nav
            aria-label="Contact channels"
            className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2"
          >
            {CONTACT_CHANNELS.map((item, idx) => (
              <a
                key={item.id}
                ref={(el) => {
                  linkRefs.current[idx] = el;
                }}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                aria-label={`${item.platform} — ${item.actionLabel}`}
                className="glass-maroon paint-cta-sheen group relative flex w-full cursor-pointer select-none items-center justify-between gap-3 rounded-xl px-4 py-3.5 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-[#efe0bb]/75 hover:shadow-[0_18px_36px_-10px_rgba(0,0,0,0.88),0_0_26px_rgba(232,206,152,0.26)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#efe0bb]/50 bg-[#f8f0e4]/[0.08] text-gold-light shadow-[0_0_16px_-4px_rgba(232,206,152,0.3)] backdrop-blur-sm transition-all duration-200 group-hover:scale-105 group-hover:border-gold-light group-hover:bg-gold group-hover:text-mahogany">
                    <ChannelIcon id={item.id} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-light/95">
                      {item.platform}
                    </p>
                    <p className="font-display text-base font-bold leading-snug text-ivory transition-colors group-hover:text-gold-light sm:text-lg">
                      {item.actionLabel}
                    </p>
                    <p className="mt-0.5 text-xs leading-snug text-ivory/82">{item.description}</p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-gold-light/75 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold-light"
                  aria-hidden="true"
                />
              </a>
            ))}
          </nav>

          {/* Prominent VIEW RESUME Button (Configurable Path + Graceful Coming Soon) */}
          <div ref={resumeWrapRef} className="mt-5 flex flex-wrap items-center gap-3.5">
            {resumeAvailable ? (
              <a
                href={CONTACT_RESUME_PDF_PATH}
                target="_blank"
                rel="noopener noreferrer"
                className="champagne-nav-btn paint-cta-sheen group inline-flex items-center gap-2.5 rounded-full px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition-all hover:-translate-y-0.5 hover:text-gold-light focus-visible:ring-2 focus-visible:ring-gold"
              >
                <FileText className="h-4 w-4 text-gold-light" aria-hidden="true" />
                <span>VIEW RESUME →</span>
              </a>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => setShowComingSoon((v) => !v)}
                  className="champagne-nav-btn paint-cta-sheen group inline-flex cursor-pointer items-center gap-2.5 rounded-full px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition-all hover:-translate-y-0.5 hover:text-gold-light focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <FileText className="h-4 w-4 text-gold-light" aria-hidden="true" />
                  <span>VIEW RESUME →</span>
                </button>

                <span
                  role="status"
                  className={`glass-maroon inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                    showComingSoon
                      ? 'border-[#efe0bb]/75 text-ivory shadow-[0_0_18px_rgba(232,206,152,0.28)]'
                      : 'text-gold-light/95'
                  }`}
                >
                  <Clock className="h-3.5 w-3.5 text-gold-light" aria-hidden="true" />
                  <span>Resume coming soon</span>
                </span>
              </>
            )}
          </div>

          {/* Final Artistic Closing Interaction */}
          <div className="mt-5 pt-2">
            <svg
              aria-hidden="true"
              viewBox="0 0 600 10"
              fill="none"
              className="mb-3 h-2 w-full"
              preserveAspectRatio="none"
            >
              <path
                ref={closingDividerRef}
                d="M 0 5 C 160 1, 420 9, 600 4"
                stroke="#d7b778"
                strokeWidth="1.2"
                strokeOpacity="0.45"
                strokeLinecap="round"
              />
            </svg>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <p
                ref={closingQuoteRef}
                className="font-editorial-italic text-base text-ivory/92 sm:text-lg"
              >
                &ldquo;Every great journey begins with a connection.&rdquo;
              </p>

              <div ref={closingActionsRef} className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="glass-maroon paint-cta-sheen group inline-flex cursor-pointer items-center gap-2 rounded-full border border-gold-light/65 bg-gradient-to-r from-[#3f111b]/90 to-[#270910]/90 px-4 py-2 text-xs font-semibold tracking-wide text-gold-light shadow-[0_10px_24px_-8px_rgba(0,0,0,0.85)] transition-all hover:-translate-y-0.5 hover:border-gold-light hover:text-ivory focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <RotateCcw
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-rotate-45"
                    aria-hidden="true"
                  />
                  <span>Return to the Beginning</span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('closing')}
                  className="champagne-nav-btn paint-cta-sheen group inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold tracking-wide text-ivory transition-all duration-300 hover:-translate-y-0.5 hover:text-gold-light focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <span className="font-editorial-italic text-sm text-gold-light">
                    Continue to Closing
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
    </div>
  );
}
