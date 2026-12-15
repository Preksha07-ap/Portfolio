import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface BrushStrokeProps {
  className?: string;
  animate?: boolean;
  delay?: number;
  variant?: 'hero' | 'divider' | 'closing';
}

export function BrushStroke({
  className = '',
  animate = true,
  delay = 0.2,
  variant = 'hero',
}: BrushStrokeProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const inView = useInView(wrapperRef, { once: true, amount: 0.05 });

  const shouldReveal = !animate || variant === 'hero' || inView;

  return (
    <div ref={wrapperRef} aria-hidden="true" className={`pointer-events-none select-none ${className}`}>
      <motion.div
        initial={animate ? { clipPath: 'inset(0 100% 0 0)' } : { clipPath: 'inset(0 0% 0 0)' }}
        animate={shouldReveal ? { clipPath: 'inset(0 0% 0 0)' } : { clipPath: 'inset(0 100% 0 0)' }}
        transition={{
          duration: animate ? 1.15 : 0,
          delay: animate ? delay : 0,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="h-full w-full"
      >
        <svg
          viewBox="0 0 960 190"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full overflow-visible"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id={`maroonStroke-${variant}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#6B1D28" stopOpacity="0" />
              <stop offset="9%" stopColor="#7C2531" stopOpacity="0.9" />
              <stop offset="48%" stopColor="#9A2E3C" stopOpacity="0.98" />
              <stop offset="82%" stopColor="#7A212E" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#58161E" stopOpacity="0" />
            </linearGradient>

            <linearGradient id={`maroonDeepRib-${variant}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#451118" stopOpacity="0" />
              <stop offset="22%" stopColor="#451118" stopOpacity="0.62" />
              <stop offset="76%" stopColor="#52141C" stopOpacity="0.52" />
              <stop offset="100%" stopColor="#451118" stopOpacity="0" />
            </linearGradient>

            <linearGradient id={`goldStreak-${variant}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#D7B778" stopOpacity="0" />
              <stop offset="18%" stopColor="#E6C888" stopOpacity="0.72" />
              <stop offset="62%" stopColor="#D7B778" stopOpacity="0.58" />
              <stop offset="100%" stopColor="#D7B778" stopOpacity="0" />
            </linearGradient>

            <filter id={`pigmentGrain-${variant}`} x="-6%" y="-14%" width="112%" height="128%">
              <feTurbulence type="fractalNoise" baseFrequency="0.035 0.18" numOctaves="3" seed="11" result="noise" />
              <feDisplacementMap in="SourceGraphic" in2="noise" scale="5.5" xChannelSelector="R" yChannelSelector="G" />
            </filter>
          </defs>

          <g filter={`url(#pigmentGrain-${variant})`}>
            {/* Flowing organic wet-pigment body */}
            <path
              d="M6 102 C 135 58, 320 44, 505 53 C 690 62, 825 46, 952 76 C 912 114, 785 138, 588 131 C 380 124, 185 142, 18 119 Z"
              fill={`url(#maroonStroke-${variant})`}
            />

            {/* Soft deep-wine bristle crest */}
            <path
              d="M44 72 C 215 47, 455 41, 675 52 C 805 59, 882 54, 928 65"
              stroke={`url(#maroonDeepRib-${variant})`}
              strokeWidth="7"
              strokeLinecap="round"
            />

            {/* Flowing crimson under-sweep */}
            <path
              d="M54 123 C 255 139, 505 119, 738 128 C 828 132, 892 114, 924 102"
              stroke="#B23F4D"
              strokeWidth="4.2"
              strokeLinecap="round"
              strokeOpacity="0.52"
            />
          </g>

          {/* Subtle antique-gold dry-brush highlights travelling with the paint */}
          <path
            d="M78 88 C 285 69, 560 77, 868 68"
            stroke={`url(#goldStreak-${variant})`}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M150 109 C 365 98, 625 106, 824 95"
            stroke={`url(#goldStreak-${variant})`}
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </svg>
      </motion.div>
    </div>
  );
}
