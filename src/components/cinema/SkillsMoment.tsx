import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  FolderKanban,
  RotateCcw,
  Sparkles,
  X,
} from 'lucide-react';
import { SectionId } from '../../hooks/useActiveSection';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { SkillTechIcon } from '../skills/SkillTechIcons';

interface SkillsMomentProps {
  active?: boolean;
  onNavigate: (id: SectionId) => void;
}

interface ProjectConnection {
  name: string;
  status: 'Completed' | 'Live' | 'Active' | 'In Progress';
  usage: string;
}

interface SkillCategoryConstellation {
  id: 'full-stack' | 'ai-ml' | 'databases-apis' | 'tools-design';
  eyebrow: string;
  title: string;
  accentWord: string;
  technologies: string[];
  explanation: string;
  verificationNote: string;
  projects: ProjectConnection[];
  posClass: string;
  tiltDeg: number;
  curveSwirl: number;
  tetherPath: string;
}

const CONSTELLATION_CATEGORIES: SkillCategoryConstellation[] = [
  {
    id: 'full-stack',
    eyebrow: '01 · Architecture & UI',
    title: 'Full-Stack',
    accentWord: 'Development',
    technologies: [
      'React',
      'TypeScript',
      'JavaScript',
      'HTML',
      'CSS',
      'Tailwind CSS',
      'Node.js',
      'Express',
      'FastAPI',
    ],
    explanation:
      'Built responsive React & TypeScript interfaces paired with FastAPI and Node.js/Express backends across multi-role web applications.',
    verificationNote:
      'Verified across QueueMind AI, CivicPulse, Memory-Dumpster & OpporHub live deployment.',
    projects: [
      {
        name: 'QueueMind AI',
        status: 'Active',
        usage: 'React 19, TypeScript, Tailwind CSS & FastAPI User and Organizer portals.',
      },
      {
        name: 'CivicPulse',
        status: 'Completed',
        usage: 'React 19, TypeScript, FastAPI, Recharts analytics & OpenStreetMap mapping.',
      },
      {
        name: 'Memory-Dumpster',
        status: 'Completed',
        usage: 'React 19, JavaScript, Node.js & Express.js full-stack application.',
      },
      {
        name: 'OpporHub',
        status: 'Live',
        usage: 'React.js, Tailwind CSS, Node.js & Express.js discovery hub (live on Render).',
      },
    ],
    posClass: 'lg:left-[1%] lg:top-[2.5%] lg:w-[35.5%]',
    tiltDeg: -1.6,
    curveSwirl: -65,
    tetherPath: 'M 600 245 C 470 212, 360 152, 235 112',
  },
  {
    id: 'ai-ml',
    eyebrow: '02 · Applied Intelligence',
    title: 'AI, Machine Learning &',
    accentWord: 'Data Science',
    technologies: [
      'Python',
      'Machine Learning',
      'Scikit-learn',
      'NLP',
      'RAG',
      'Sentence Transformers',
      'Ollama',
    ],
    explanation:
      'Implemented Python ML triage using Scikit-learn (TF-IDF & Multinomial Naive Bayes), semantic similarity embeddings, RAG retrieval, and Ollama summarization.',
    verificationNote:
      'Verified directly in QueueMind AI backend AI modules (SVM excluded as classifier.py uses MultinomialNB).',
    projects: [
      {
        name: 'QueueMind AI',
        status: 'Active',
        usage:
          'Scikit-learn TfidfVectorizer + MultinomialNB ticket triage, Sentence Transformers semantic search & RAG with Ollama.',
      },
      {
        name: 'CivicPulse',
        status: 'Completed',
        usage: 'Python FastAPI backend powering automated SLA & geospatial duplicate triage.',
      },
      {
        name: 'FitProfile',
        status: 'In Progress',
        usage: 'Exploring brand size-chart matching and AI-assisted measurement workflows.',
      },
    ],
    posClass: 'lg:right-[1%] lg:top-[3%] lg:w-[35.5%]',
    tiltDeg: 1.6,
    curveSwirl: 65,
    tetherPath: 'M 600 245 C 730 212, 845 152, 965 112',
  },
  {
    id: 'databases-apis',
    eyebrow: '03 · Persistence & Access',
    title: 'Databases &',
    accentWord: 'APIs',
    technologies: [
      'MySQL',
      'SQLite',
      'MongoDB',
      'Qdrant',
      'SQLAlchemy',
      'Mongoose',
      'REST APIs',
      'Pydantic',
      'Alembic',
      'Auth & RBAC',
    ],
    explanation:
      'Structured relational schemas, Alembic migrations, MongoDB collections, Qdrant vector stores, Pydantic schemas, and JWT/bcrypt role-based access control.',
    verificationNote:
      'Verified across QueueMind AI (MySQL/Qdrant), CivicPulse (SQLite/JWT) & Memory-Dumpster (MongoDB/Mongoose).',
    projects: [
      {
        name: 'QueueMind AI',
        status: 'Active',
        usage: 'MySQL via SQLAlchemy & Alembic migrations, Pydantic validation & Qdrant vector DB.',
      },
      {
        name: 'CivicPulse',
        status: 'Completed',
        usage: 'SQLite WAL database, SQLAlchemy ORM, JWT auth, bcrypt hashing & RBAC.',
      },
      {
        name: 'Memory-Dumpster & OpporHub',
        status: 'Completed',
        usage: 'MongoDB & Mongoose schemas with Express REST API endpoints.',
      },
    ],
    posClass: 'lg:left-[2%] lg:bottom-[2.5%] lg:w-[35%]',
    tiltDeg: 1.3,
    curveSwirl: 58,
    tetherPath: 'M 600 245 C 470 282, 365 342, 240 375',
  },
  {
    id: 'tools-design',
    eyebrow: '04 · Workflow & Product Craft',
    title: 'Developer Tools &',
    accentWord: 'Product Design',
    technologies: [
      'Git',
      'GitHub',
      'Vite',
      'Render',
      'Cloudinary',
      'Postman',
      'Figma',
      'UI/UX Design',
    ],
    explanation:
      'Used Git/GitHub version control, Vite bundling, Cloudinary media pipelines, Render deployment, API testing with Postman, and user-validated UI/UX design.',
    verificationNote:
      'Git, GitHub, Vite, Cloudinary & Render verified in code/live deploy; Postman & Figma verified via resume/design workflow (Docker removed).',
    projects: [
      {
        name: 'OpporHub',
        status: 'Live',
        usage: '45+ student interviews, iterative MVP UI/UX, Vite build & live Render hosting.',
      },
      {
        name: 'Memory-Dumpster',
        status: 'Completed',
        usage: 'Git/GitHub workflow, Vite frontend build & Cloudinary media upload integration.',
      },
      {
        name: 'FitProfile',
        status: 'In Progress',
        usage: '10 user research interviews shaping shopper & seller UI/UX flows.',
      },
    ],
    posClass: 'lg:right-[2%] lg:bottom-[2.5%] lg:w-[35%]',
    tiltDeg: -1.4,
    curveSwirl: -60,
    tetherPath: 'M 600 245 C 730 282, 835 342, 960 375',
  },
];

interface FlyerItem {
  key: string;
  categoryId: SkillCategoryConstellation['id'];
  tech: string;
  curveSwirl: number;
  orderIndex: number;
}

type PreviewState = {
  id: SkillCategoryConstellation['id'];
  source: 'hover' | 'tap';
} | null;

export function SkillsMoment({ active = true, onNavigate }: SkillsMomentProps) {
  const reducedMotion = useReducedMotion();
  const [previewState, setPreviewState] = useState<PreviewState>(null);
  const [isAnimating, setIsAnimating] = useState(false);

  const wasActiveRef = useRef(false);
  const entryTimerRef = useRef<number | null>(null);
  const entryRafRef = useRef<number | null>(null);

  const stageRef = useRef<HTMLDivElement>(null);
  const constellationRef = useRef<HTMLDivElement>(null);
  const centralRingRef = useRef<HTMLDivElement>(null);
  const outerRingStrokeRef = useRef<SVGCircleElement>(null);
  const innerRingStrokeRef = useRef<SVGCircleElement>(null);
  const orbitRingRef = useRef<SVGCircleElement>(null);
  const ringCoreGlowRef = useRef<HTMLDivElement>(null);

  const panelRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const tetherRefs = useRef<Record<string, SVGPathElement | null>>({});
  const slotRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const flyerRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const cardTriggerRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const masterTlRef = useRef<gsap.core.Timeline | null>(null);
  const orbitTweenRef = useRef<gsap.core.Tween | null>(null);
  const hoverCloseTimerRef = useRef<number | null>(null);
  const lastPointerTypeRef = useRef<string>('mouse');
  const suppressedHoverIdRef = useRef<SkillCategoryConstellation['id'] | null>(null);

  const flyerItems = useMemo<FlyerItem[]>(() => {
    const items: FlyerItem[] = [];
    let counter = 0;
    const maxLen = Math.max(...CONSTELLATION_CATEGORIES.map((c) => c.technologies.length));
    for (let i = 0; i < maxLen; i += 1) {
      for (const cat of CONSTELLATION_CATEGORIES) {
        const tech = cat.technologies[i];
        if (tech) {
          items.push({
            key: `${cat.id}::${tech}`,
            categoryId: cat.id,
            tech,
            curveSwirl: cat.curveSwirl,
            orderIndex: counter,
          });
          counter += 1;
        }
      }
    }
    return items;
  }, []);

  const previewCategory = useMemo(
    () => CONSTELLATION_CATEGORIES.find((c) => c.id === previewState?.id) ?? null,
    [previewState],
  );

  const clearHoverCloseTimer = useCallback(() => {
    if (hoverCloseTimerRef.current !== null) {
      window.clearTimeout(hoverCloseTimerRef.current);
      hoverCloseTimerRef.current = null;
    }
  }, []);

  const stopAmbientMotion = useCallback(() => {
    orbitTweenRef.current?.kill();
    orbitTweenRef.current = null;
  }, []);

  const startAmbientMotion = useCallback(() => {
    if (reducedMotion || !orbitRingRef.current) return;
    stopAmbientMotion();
    orbitTweenRef.current = gsap.to(orbitRingRef.current, {
      rotation: 360,
      transformOrigin: '50% 50%',
      duration: 54,
      repeat: -1,
      ease: 'none',
    });
  }, [reducedMotion, stopAmbientMotion]);

  const clearEntrySchedule = useCallback(() => {
    if (entryTimerRef.current !== null) {
      window.clearTimeout(entryTimerRef.current);
      entryTimerRef.current = null;
    }
    if (entryRafRef.current !== null) {
      cancelAnimationFrame(entryRafRef.current);
      entryRafRef.current = null;
    }
  }, []);

  const preparePreAnimationState = useCallback(() => {
    clearEntrySchedule();
    masterTlRef.current?.kill();
    masterTlRef.current = null;
    stopAmbientMotion();
    clearHoverCloseTimer();
    suppressedHoverIdRef.current = null;
    setPreviewState(null);
    setIsAnimating(false);

    const outerStroke = outerRingStrokeRef.current;
    const innerStroke = innerRingStrokeRef.current;
    const coreGlow = ringCoreGlowRef.current;
    const allSlots = Object.values(slotRefs.current).filter(Boolean) as HTMLDivElement[];
    const allFlyers = Object.values(flyerRefs.current).filter(Boolean) as HTMLDivElement[];
    const allPanels = CONSTELLATION_CATEGORIES.map((c) => panelRefs.current[c.id]).filter(
      Boolean,
    ) as HTMLDivElement[];
    const allTethers = CONSTELLATION_CATEGORIES.map((c) => tetherRefs.current[c.id]).filter(
      Boolean,
    ) as SVGPathElement[];

    gsap.killTweensOf([
      ...allSlots,
      ...allFlyers,
      ...allPanels,
      ...allTethers,
      ...(outerStroke ? [outerStroke] : []),
      ...(innerStroke ? [innerStroke] : []),
      ...(coreGlow ? [coreGlow] : []),
    ]);

    if (reducedMotion) return;

    const outerCircumference = 2 * Math.PI * 76;
    const innerCircumference = 2 * Math.PI * 58;

    if (outerStroke) {
      gsap.set(outerStroke, {
        strokeDasharray: outerCircumference,
        strokeDashoffset: outerCircumference,
      });
    }
    if (innerStroke) {
      gsap.set(innerStroke, {
        strokeDasharray: innerCircumference,
        strokeDashoffset: innerCircumference,
      });
    }
    if (coreGlow) {
      gsap.set(coreGlow, { opacity: 0, scale: 0.55 });
    }
    gsap.set(allPanels, { opacity: 0, scale: 0.9, y: 14, clearProps: 'boxShadow' });
    gsap.set(allSlots, { opacity: 0, scale: 0.3 });
    gsap.set(allFlyers, { opacity: 0 });
    allTethers.forEach((pathEl) => {
      const len = pathEl.getTotalLength?.() || 460;
      gsap.set(pathEl, { strokeDasharray: len, strokeDashoffset: len, opacity: 0 });
    });
  }, [clearEntrySchedule, clearHoverCloseTimer, reducedMotion, stopAmbientMotion]);

  const runConstellationSequence = useCallback(() => {
    clearEntrySchedule();
    masterTlRef.current?.kill();
    masterTlRef.current = null;
    stopAmbientMotion();
    clearHoverCloseTimer();
    suppressedHoverIdRef.current = null;
    setPreviewState(null);

    const constellationEl = constellationRef.current;
    const ringEl = centralRingRef.current;
    const outerStroke = outerRingStrokeRef.current;
    const innerStroke = innerRingStrokeRef.current;
    const coreGlow = ringCoreGlowRef.current;

    const allSlots = Object.values(slotRefs.current).filter(Boolean) as HTMLDivElement[];
    const allFlyers = Object.values(flyerRefs.current).filter(Boolean) as HTMLDivElement[];
    const allPanels = CONSTELLATION_CATEGORIES.map((c) => panelRefs.current[c.id]).filter(
      Boolean,
    ) as HTMLDivElement[];
    const allTethers = CONSTELLATION_CATEGORIES.map((c) => tetherRefs.current[c.id]).filter(
      Boolean,
    ) as SVGPathElement[];

    gsap.killTweensOf([
      ...allSlots,
      ...allFlyers,
      ...allPanels,
      ...allTethers,
      ...(outerStroke ? [outerStroke] : []),
      ...(innerStroke ? [innerStroke] : []),
      ...(coreGlow ? [coreGlow] : []),
    ]);

    if (reducedMotion || !constellationEl || !ringEl) {
      gsap.set(allPanels, { opacity: 1, scale: 1, y: 0, clearProps: 'boxShadow' });
      gsap.set(allSlots, { opacity: 1, scale: 1 });
      gsap.set(allFlyers, { opacity: 0 });
      if (outerStroke) gsap.set(outerStroke, { strokeDashoffset: 0 });
      if (innerStroke) gsap.set(innerStroke, { strokeDashoffset: 0 });
      if (coreGlow) gsap.set(coreGlow, { opacity: 1, scale: 1 });
      allTethers.forEach((p) => gsap.set(p, { strokeDashoffset: 0, opacity: 0.45 }));
      setIsAnimating(false);
      return;
    }

    setIsAnimating(true);

    // Normalize panel & slot transforms before measuring exact resting slot coordinates
    gsap.set(allPanels, { opacity: 1, scale: 1, y: 0, clearProps: 'boxShadow' });
    gsap.set(allSlots, { opacity: 0, scale: 1 });

    // Measure current positions in unscaled local space of constellationEl
    const stageRect = constellationEl.getBoundingClientRect();
    const ringRect = ringEl.getBoundingClientRect();
    const scaleX = stageRect.width / (constellationEl.offsetWidth || stageRect.width || 1);
    const scaleY = stageRect.height / (constellationEl.offsetHeight || stageRect.height || 1);

    const originX = (ringRect.left + ringRect.width / 2 - stageRect.left) / scaleX;
    const originY = (ringRect.top + ringRect.height / 2 - stageRect.top) / scaleY;

    const targets: Record<
      string,
      { x: number; y: number; ctrlX: number; ctrlY: number }
    > = {};

    const stageLocalW = constellationEl.offsetWidth || stageRect.width;

    flyerItems.forEach((item, idx) => {
      const slotEl = slotRefs.current[item.key];
      if (!slotEl) return;
      const sRect = slotEl.getBoundingClientRect();
      const tx = (sRect.left + sRect.width / 2 - stageRect.left) / scaleX;
      const ty = (sRect.top + sRect.height / 2 - stageRect.top) / scaleY;

      const dx = tx - originX;
      const dy = ty - originY;
      const dist = Math.hypot(dx, dy) || 1;
      const nx = -dy / dist;
      const ny = dx / dist;
      const arcCap = Math.min(95, Math.max(36, stageLocalW * 0.24));
      const arcMagnitude =
        Math.min(arcCap, dist * 0.25) * (idx % 2 === 0 ? 1 : -0.75) + item.curveSwirl * 0.35;

      let ctrlX = originX + dx * 0.48 + nx * arcMagnitude;
      const ctrlY = originY + dy * 0.48 + ny * arcMagnitude;

      ctrlX = Math.max(18, Math.min(stageLocalW - 18, ctrlX));

      targets[item.key] = { x: tx, y: ty, ctrlX, ctrlY };
    });

    const outerCircumference = 2 * Math.PI * 76;
    const innerCircumference = 2 * Math.PI * 58;

    const tl = gsap.timeline({
      onComplete: () => {
        masterTlRef.current = null;
        setIsAnimating(false);
        startAmbientMotion();
      },
    });
    masterTlRef.current = tl;

    if (outerStroke) {
      gsap.set(outerStroke, {
        strokeDasharray: outerCircumference,
        strokeDashoffset: outerCircumference,
      });
    }
    if (innerStroke) {
      gsap.set(innerStroke, {
        strokeDasharray: innerCircumference,
        strokeDashoffset: innerCircumference,
      });
    }
    if (coreGlow) {
      gsap.set(coreGlow, { opacity: 0, scale: 0.55 });
    }
    gsap.set(allPanels, { opacity: 0, scale: 0.9, y: 14, clearProps: 'boxShadow' });
    gsap.set(allSlots, { opacity: 0, scale: 0.3 });
    gsap.set(allFlyers, { opacity: 0, scale: 0.3, x: originX, y: originY });

    allTethers.forEach((pathEl) => {
      const len = pathEl.getTotalLength?.() || 460;
      gsap.set(pathEl, { strokeDasharray: len, strokeDashoffset: len, opacity: 0 });
    });

    // 1. Central glowing antique-gold ring draws itself
    if (coreGlow) {
      tl.to(coreGlow, { opacity: 1, scale: 1, duration: 0.72, ease: 'power2.out' }, 0);
    }
    if (outerStroke) {
      tl.to(outerStroke, { strokeDashoffset: 0, duration: 0.85, ease: 'power2.inOut' }, 0.04);
    }
    if (innerStroke) {
      tl.to(innerStroke, { strokeDashoffset: 0, duration: 0.78, ease: 'power2.inOut' }, 0.14);
    }

    // 2. All four glass panels materialise around the ring & tether curves draw outward
    allPanels.forEach((panelEl, idx) => {
      tl.to(
        panelEl,
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.56,
          ease: 'power3.out',
        },
        0.44 + idx * 0.09,
      );
    });

    allTethers.forEach((pathEl, idx) => {
      tl.to(
        pathEl,
        {
          strokeDashoffset: 0,
          opacity: 0.45,
          duration: 0.65,
          ease: 'power2.out',
        },
        0.52 + idx * 0.08,
      );
    });

    // 3 & 4. Logos emerge from the centre & follow curved Bézier trajectories to sort into all 4 panels
    flyerItems.forEach((item, idx) => {
      const flyerEl = flyerRefs.current[item.key];
      const slotEl = slotRefs.current[item.key];
      const target = targets[item.key];
      if (!flyerEl || !slotEl || !target) return;

      const startAt = 0.88 + idx * 0.026;
      const flightDuration = 0.78;
      const proxy = { t: 0 };

      tl.to(
        proxy,
        {
          t: 1,
          duration: flightDuration,
          ease: 'power2.inOut',
          onStart: () => {
            gsap.set(flyerEl, { opacity: 1 });
          },
          onUpdate: () => {
            const t = proxy.t;
            const omt = 1 - t;
            const x = omt * omt * originX + 2 * omt * t * target.ctrlX + t * t * target.x;
            const y = omt * omt * originY + 2 * omt * t * target.ctrlY + t * t * target.y;
            const s = t < 0.5 ? 0.35 + t * 1.55 : 1.125 - (t - 0.5) * 0.25;
            gsap.set(flyerEl, { x, y, scale: s });
          },
          onComplete: () => {
            gsap.set(flyerEl, { opacity: 0 });
          },
        },
        startAt,
      ).to(
        slotEl,
        {
          opacity: 1,
          scale: 1,
          duration: 0.22,
          ease: 'back.out(1.6)',
        },
        startAt + flightDuration,
      );
    });

    // 5. Finish with subtle antique-gold glow across settled panels then restore clean CSS glass surface
    const finishAt = 0.88 + flyerItems.length * 0.026 + 0.78;
    tl.to(
      allPanels,
      {
        boxShadow: '0 24px 56px -14px rgba(0,0,0,0.85), 0 0 28px rgba(215,183,120,0.28)',
        duration: 0.35,
        ease: 'power2.out',
      },
      finishAt,
    ).to(
      allPanels,
      {
        boxShadow: '0 24px 56px -18px rgba(0,0,0,0.72), inset 0 1px 0 rgba(248,240,228,0.14)',
        duration: 0.55,
        ease: 'power2.inOut',
        clearProps: 'boxShadow',
      },
      finishAt + 0.36,
    );
  }, [clearEntrySchedule, clearHoverCloseTimer, flyerItems, reducedMotion, startAmbientMotion, stopAmbientMotion]);

  // Pre-hide synchronously while inactive so entering Skills never flashes settled positions;
  // replay full constellation automatically on every false -> true entry transition.
  useLayoutEffect(() => {
    if (!active) {
      wasActiveRef.current = false;
      preparePreAnimationState();
      return;
    }

    if (wasActiveRef.current) return;
    wasActiveRef.current = true;

    if (reducedMotion) {
      entryRafRef.current = requestAnimationFrame(() => {
        entryRafRef.current = null;
        runConstellationSequence();
      });
      return () => {
        clearEntrySchedule();
      };
    }

    // Allow section jump sweep & skillsLayer scale/fade settle before launching constellation flight
    entryTimerRef.current = window.setTimeout(() => {
      entryTimerRef.current = null;
      entryRafRef.current = requestAnimationFrame(() => {
        entryRafRef.current = null;
        runConstellationSequence();
      });
    }, 480);

    return () => {
      clearEntrySchedule();
    };
  }, [active, clearEntrySchedule, preparePreAnimationState, reducedMotion, runConstellationSequence]);

  useEffect(() => {
    return () => {
      clearEntrySchedule();
      clearHoverCloseTimer();
      masterTlRef.current?.kill();
      stopAmbientMotion();
    };
  }, [clearEntrySchedule, clearHoverCloseTimer, stopAmbientMotion]);

  const handleReturnToOverview = useCallback(() => {
    clearHoverCloseTimer();
    setPreviewState((curr) => {
      if (curr) {
        // Prevent immediate hover-reopen while pointer still rests over the card underneath
        suppressedHoverIdRef.current = curr.id;
        requestAnimationFrame(() => {
          cardTriggerRefs.current[curr.id]?.focus();
        });
      }
      return null;
    });
  }, [clearHoverCloseTimer]);

  // Escape key & focus restoration when a category preview is open
  useEffect(() => {
    if (!previewState) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleReturnToOverview();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleReturnToOverview, previewState]);

  const handleClusterPointerEnter = (
    id: SkillCategoryConstellation['id'],
    pointerType: string,
  ) => {
    lastPointerTypeRef.current = pointerType;
    if (pointerType !== 'mouse') return;
    if (previewState?.source === 'tap') return;
    if (suppressedHoverIdRef.current === id) return;

    suppressedHoverIdRef.current = null;
    clearHoverCloseTimer();
    setPreviewState({ id, source: 'hover' });
  };

  const scheduleHoverClose = useCallback(() => {
    clearHoverCloseTimer();
    hoverCloseTimerRef.current = window.setTimeout(() => {
      setPreviewState((curr) => (curr?.source === 'hover' ? null : curr));
    }, 150);
  }, [clearHoverCloseTimer]);

  const handleClusterPointerLeave = (
    id: SkillCategoryConstellation['id'],
    pointerType: string,
  ) => {
    if (pointerType !== 'mouse') return;
    if (suppressedHoverIdRef.current === id) {
      suppressedHoverIdRef.current = null;
    }
    if (previewState?.source !== 'hover') return;
    scheduleHoverClose();
  };

  const handleClusterClickOrTap = (id: SkillCategoryConstellation['id']) => {
    clearHoverCloseTimer();
    suppressedHoverIdRef.current = null;
    setPreviewState((curr) => {
      if (curr?.id === id && curr.source === 'tap') {
        suppressedHoverIdRef.current = id;
        return null;
      }
      return { id, source: 'tap' };
    });
  };

  return (
    <div
      ref={stageRef}
      className="maroon-canvas-surface relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#280a11] via-[#17060a] to-[#0f0306] px-3.5 pb-16 pt-[calc(3.75rem+env(safe-area-inset-top))] text-ivory sm:px-8 lg:px-12 lg:pb-6 lg:pt-16"
    >
      {/* Atmospheric Maroon & Champagne-Gold Spotlights + Back Curves for Frosted Refraction */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle 48% at 50% 52%, rgba(226, 197, 136, 0.18) 0%, rgba(146, 46, 62, 0.3) 44%, transparent 76%), radial-gradient(ellipse 38% 42% at 14% 20%, rgba(154, 48, 64, 0.34) 0%, transparent 72%), radial-gradient(ellipse 38% 42% at 86% 80%, rgba(226, 197, 136, 0.14) 0%, transparent 74%)',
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
          <linearGradient id="skillsGlassLightArc" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#efe0bb" stopOpacity="0" />
            <stop offset="38%" stopColor="#efe0bb" stopOpacity="0.32" />
            <stop offset="72%" stopColor="#e2c588" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#e2c588" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M -50 200 C 310 60, 840 360, 1250 130" stroke="url(#skillsGlassLightArc)" strokeWidth="2" />
        <path d="M -50 560 C 340 430, 820 620, 1250 470" stroke="url(#skillsGlassLightArc)" strokeWidth="1.6" />
        <circle cx="195" cy="185" r="140" fill="rgba(162, 52, 70, 0.16)" />
        <circle cx="1010" cy="525" r="150" fill="rgba(226, 197, 136, 0.08)" />
      </svg>

      {/* Header with Animated Title Reveal */}
      <div className="relative z-20 mx-auto flex w-full max-w-7xl flex-wrap items-end justify-between gap-3 border-b border-gold/25 pb-2.5">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, clipPath: 'inset(0 100% 0 0)' }}
          animate={active ? { opacity: 1, clipPath: 'inset(0 0% 0 0)' } : undefined}
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="font-display text-2xl font-bold tracking-[0.06em] text-ivory sm:text-4xl">
            MY TECHNICAL{' '}
            <span className="font-editorial-italic gold-text-glow font-medium text-gold-light">
              UNIVERSE
            </span>
          </h2>
          <p className="font-editorial-italic mt-0.5 text-sm text-gold-light/95 sm:text-base">
            A constellation of technologies, tools and ideas.
          </p>
        </motion.div>

        <button
          type="button"
          disabled={isAnimating}
          onClick={runConstellationSequence}
          className="project-glass-control paint-cta-sheen inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-ivory/90 transition-colors hover:text-gold-light disabled:opacity-50"
        >
          <RotateCcw className="h-3.5 w-3.5 text-gold-light" aria-hidden="true" />
          <span>Replay Constellation</span>
        </button>
      </div>

      {/* Main Golden Skill Constellation Stage */}
      <div className="relative z-10 mx-auto my-1 flex w-full max-w-7xl flex-1 flex-col overflow-y-auto overflow-x-hidden px-0.5 lg:justify-center lg:overflow-visible">
        <div
          ref={constellationRef}
          className="relative flex w-full flex-col items-center gap-4 py-1 lg:block lg:h-[465px] xl:h-[490px]"
        >
          {/* Desktop Curved Antique-Gold Constellation Tethers */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 490"
            fill="none"
            className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="constellationGoldTrail" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#d7b778" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#b8924a" stopOpacity="0.25" />
              </linearGradient>
            </defs>
            {CONSTELLATION_CATEGORIES.map((cat) => (
              <path
                key={cat.id}
                ref={(el) => {
                  tetherRefs.current[cat.id] = el;
                }}
                d={cat.tetherPath}
                stroke="url(#constellationGoldTrail)"
                strokeWidth="1.35"
                strokeLinecap="round"
              />
            ))}
          </svg>

          {/* CENTRAL GLOWING ANTIQUE-GOLD ENERGY RING (Clean Core Emblem Only) */}
          <div
            ref={centralRingRef}
            className="relative z-10 flex h-28 w-28 shrink-0 items-center justify-center sm:h-32 sm:w-32 lg:absolute lg:left-1/2 lg:top-1/2 lg:h-44 lg:w-44 lg:-translate-x-1/2 lg:-translate-y-1/2"
          >
            <div
              ref={ringCoreGlowRef}
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 rounded-full"
              style={{
                background:
                  'radial-gradient(circle, rgba(215,183,120,0.34) 0%, rgba(184,146,74,0.16) 44%, transparent 72%)',
              }}
            />

            <svg
              viewBox="0 0 180 180"
              fill="none"
              className="relative z-10 h-full w-full drop-shadow-[0_0_22px_rgba(215,183,120,0.45)]"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="goldRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#f5dfb0" />
                  <stop offset="50%" stopColor="#d7b778" />
                  <stop offset="100%" stopColor="#9f7734" />
                </linearGradient>
              </defs>

              <circle
                ref={orbitRingRef}
                cx="90"
                cy="90"
                r="84"
                stroke="#d7b778"
                strokeWidth="1"
                strokeOpacity="0.45"
                strokeDasharray="3 7"
              />
              <circle
                ref={outerRingStrokeRef}
                cx="90"
                cy="90"
                r="76"
                stroke="url(#goldRingGrad)"
                strokeWidth="2.6"
                strokeLinecap="round"
                transform="rotate(-90 90 90)"
              />
              <circle
                ref={innerRingStrokeRef}
                cx="90"
                cy="90"
                r="58"
                stroke="#d7b778"
                strokeWidth="1.2"
                strokeOpacity="0.72"
                strokeLinecap="round"
                transform="rotate(90 90 90)"
              />
              <path
                d="M90 8v10M90 162v10M8 90h10M162 90h10"
                stroke="#f5dfb0"
                strokeWidth="1.4"
                strokeLinecap="round"
                opacity="0.7"
              />
            </svg>

            <div className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center text-center">
              <Sparkles className="h-5 w-5 text-gold-light" aria-hidden="true" />
              <span className="font-display mt-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-ivory lg:text-xs">
                Core
              </span>
            </div>
          </div>

          {/* FOUR ASYMMETRICAL FLOATING GLASS PANELS */}
          <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2 lg:contents">
            {CONSTELLATION_CATEGORIES.map((cat) => {
              const isSelected = previewState?.id === cat.id;
              return (
                <div
                  key={cat.id}
                  ref={(el) => {
                    panelRefs.current[cat.id] = el;
                  }}
                  className={`skill-tilt-panel relative z-20 lg:absolute ${cat.posClass}`}
                  style={
                    {
                      '--skill-tilt': `${cat.tiltDeg}deg`,
                    } as React.CSSProperties
                  }
                >
                  <div
                    ref={(el) => {
                      cardTriggerRefs.current[cat.id] = el;
                    }}
                    role="button"
                    tabIndex={0}
                    aria-expanded={isSelected}
                    aria-label={`${cat.title} ${cat.accentWord} — ${cat.technologies.length} verified technologies. Hover or tap for details.`}
                    onPointerDown={(e) => {
                      lastPointerTypeRef.current = e.pointerType;
                    }}
                    onPointerEnter={(e) => handleClusterPointerEnter(cat.id, e.pointerType)}
                    onPointerLeave={(e) => handleClusterPointerLeave(cat.id, e.pointerType)}
                    onClick={() => handleClusterClickOrTap(cat.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        lastPointerTypeRef.current = 'keyboard';
                        handleClusterClickOrTap(cat.id);
                      }
                    }}
                    className={`group glass-maroon relative w-full cursor-pointer overflow-hidden rounded-2xl p-3.5 text-left transition-all duration-300 focus-visible:ring-2 focus-visible:ring-gold sm:p-4 ${
                      isSelected
                        ? 'project-glass-center scale-[1.02] ring-1 ring-gold-light/65'
                        : 'hover:scale-[1.02] hover:border-[#efe0bb]/70 hover:shadow-[0_28px_60px_-14px_rgba(0,0,0,0.88),0_0_28px_rgba(232,206,152,0.22)]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="glass-edge-reflection pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#efe0bb]/12 to-transparent"
                    />
                    {/* Panel Header */}
                    <div className="relative z-10 flex items-start justify-between gap-2 border-b border-[#efe0bb]/20 pb-2">
                      <div className="min-w-0">
                        <p className="text-[9.5px] font-bold uppercase tracking-[0.22em] text-gold-light/90">
                          {cat.eyebrow}
                        </p>
                        <h3 className="font-display mt-0.5 text-lg font-bold leading-tight text-ivory transition-colors group-hover:text-gold-light sm:text-xl">
                          {cat.title}{' '}
                          <span className="font-editorial-italic gold-text-glow font-medium text-gold-light">
                            {cat.accentWord}
                          </span>
                        </h3>
                      </div>

                      <div className="flex shrink-0 flex-col items-end gap-1">
                        <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#efe0bb]/35 bg-[#f8f0e4]/[0.07] px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.12em] text-gold-light backdrop-blur-sm">
                          <CheckCircle2 className="h-2.5 w-2.5" aria-hidden="true" />
                          <span>{cat.technologies.length} Verified</span>
                        </span>
                        <span className="text-[9.5px] font-medium text-ivory/70 lg:hidden">
                          Tap to inspect →
                        </span>
                      </div>
                    </div>

                    {/* Technology Logo Grid Inside Translucent Frosted Panel */}
                    <div className="relative z-10 mt-2.5 grid grid-cols-3 gap-1.5 sm:grid-cols-4 xl:grid-cols-5">
                      {cat.technologies.map((tech) => {
                        const slotKey = `${cat.id}::${tech}`;
                        return (
                          <div
                            key={tech}
                            ref={(el) => {
                              slotRefs.current[slotKey] = el;
                            }}
                            className="flex flex-col items-center justify-start rounded-lg border border-[#efe0bb]/18 bg-[#f8f0e4]/[0.05] px-1 py-1.5 text-center backdrop-blur-sm transition-all duration-200 group-hover:-translate-y-0.5 group-hover:border-[#efe0bb]/40 group-hover:bg-[#f8f0e4]/[0.08]"
                          >
                            <SkillTechIcon
                              name={tech}
                              className="h-5 w-5 shrink-0 drop-shadow-[0_0_8px_rgba(232,206,152,0.28)] sm:h-6 sm:w-6"
                            />
                            <span className="mt-1 w-full break-words text-[10px] font-semibold leading-[1.15] text-ivory/95 sm:text-[9.5px]">
                              {tech}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* FLYING LOGO LAYER (Curved Bézier sorting trajectories from center ring to panel slots) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-30 overflow-visible"
          >
            {flyerItems.map((item) => (
              <div
                key={item.key}
                ref={(el) => {
                  flyerRefs.current[item.key] = el;
                }}
                className="absolute left-0 top-0 -ml-4 -mt-4 flex h-8 w-8 items-center justify-center rounded-full border border-gold-light/70 bg-[#2a0b12]/90 opacity-0 shadow-[0_0_16px_rgba(215,183,120,0.65)]"
              >
                <SkillTechIcon name={item.tech} className="h-5 w-5" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Signature Navigation to Journey */}
      <div className="relative z-20 mx-auto mt-1.5 flex w-full max-w-7xl shrink-0 justify-center sm:justify-end">
        <button
          type="button"
          onClick={() => onNavigate('sketchbook')}
          className="champagne-nav-btn paint-cta-sheen group inline-flex min-h-[40px] cursor-pointer items-center gap-2.5 rounded-full px-5 py-2 text-xs font-semibold tracking-wide text-ivory transition-all duration-300 hover:-translate-y-0.5 hover:text-gold-light active:scale-95 focus-visible:ring-2 focus-visible:ring-gold"
        >
          <span className="font-editorial-italic text-sm text-gold-light sm:text-base">
            Continue My Journey
          </span>
          <ArrowRight
            className="h-3.5 w-3.5 text-gold-light transition-transform duration-300 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </button>
      </div>

      {/* Interactive Hover Preview (Desktop) & Tap Preview (Mobile / Android) */}
      <AnimatePresence>
        {previewCategory && previewState && (
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={previewState.source === 'tap' ? handleReturnToOverview : undefined}
            className={`fixed inset-0 z-50 flex items-center justify-center px-4 py-16 ${
              previewState.source === 'hover'
                ? 'pointer-events-none bg-[#0d0204]/45 backdrop-blur-[2px]'
                : 'pointer-events-auto bg-[#0d0204]/80 backdrop-blur-md'
            }`}
          >
            <motion.div
              role={previewState.source === 'tap' ? 'dialog' : 'region'}
              aria-modal={previewState.source === 'tap' ? true : undefined}
              aria-labelledby="preview-skill-title"
              initial={reducedMotion ? false : { opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onPointerEnter={(e) => {
                if (e.pointerType === 'mouse' && previewState.source === 'hover') {
                  clearHoverCloseTimer();
                }
              }}
              onPointerLeave={(e) => {
                if (e.pointerType === 'mouse' && previewState.source === 'hover') {
                  scheduleHoverClose();
                }
              }}
              onClick={(e) => e.stopPropagation()}
              className="project-glass-center pointer-events-auto relative max-h-[82dvh] w-full max-w-2xl overflow-y-auto rounded-2xl p-5 sm:p-6"
            >
              {/* Top-Left Return-to-Overview Control + Mobile Close Control */}
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2.5">
                <button
                  type="button"
                  onClick={handleReturnToOverview}
                  aria-label="Back to all skills overview"
                  className="champagne-nav-btn paint-cta-sheen group inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-wide text-gold-light transition-all hover:text-ivory active:scale-95 focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <ArrowLeft
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5"
                    aria-hidden="true"
                  />
                  <span>All Skills</span>
                </button>

                <div className="flex items-center gap-2">
                  <span className="hidden text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-light/85 sm:inline">
                    {previewCategory.eyebrow}
                  </span>
                  <button
                    type="button"
                    onClick={handleReturnToOverview}
                    aria-label="Close skill category details"
                    className="project-glass-control inline-flex min-h-[36px] min-w-[36px] cursor-pointer items-center justify-center rounded-full p-1.5 text-gold-light transition-colors hover:text-ivory active:scale-95 focus-visible:ring-2 focus-visible:ring-gold lg:hidden"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Preview Header */}
              <div className="border-b border-gold/25 pb-3.5">
                <h3
                  id="preview-skill-title"
                  className="font-display text-2xl font-semibold text-ivory sm:text-3xl"
                >
                  {previewCategory.title}{' '}
                  <span className="font-editorial-italic font-medium text-gold-light">
                    {previewCategory.accentWord}
                  </span>
                </h3>
              </div>

              {/* Concise Explanation & Verification Note */}
              <p className="mt-3.5 text-sm leading-relaxed text-ivory/92">
                {previewCategory.explanation}
              </p>
              <p className="mt-1.5 flex items-center gap-1.5 text-[11px] font-medium text-gold-light/90">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{previewCategory.verificationNote}</span>
              </p>

              {/* Relevant Technology Icons & Names */}
              <div className="mt-4">
                <h4 className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                  Verified Technologies ({previewCategory.technologies.length})
                </h4>
                <ul className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {previewCategory.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="flex items-center gap-2.5 rounded-lg border border-[#efe0bb]/22 bg-[#f8f0e4]/[0.06] px-3 py-2 backdrop-blur-sm"
                    >
                      <SkillTechIcon
                        name={tech}
                        className="h-5 w-5 shrink-0 drop-shadow-[0_0_8px_rgba(232,206,152,0.3)]"
                      />
                      <span className="text-xs font-semibold text-ivory sm:text-[13px]">{tech}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Project Connections */}
              <div className="mt-4 border-t border-gold/20 pt-3.5">
                <h4 className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-gold-light">
                  <FolderKanban className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Where Applied</span>
                </h4>
                <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {previewCategory.projects.map((proj) => (
                    <div
                      key={proj.name}
                      className="glass-maroon rounded-xl px-3.5 py-2.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-display text-sm font-bold text-gold-light">
                          {proj.name}
                        </p>
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#efe0bb]/28 bg-[#f8f0e4]/[0.07] px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.12em] text-ivory/90">
                          {proj.status === 'In Progress' && (
                            <Clock className="h-2.5 w-2.5 text-gold-light" aria-hidden="true" />
                          )}
                          <span>{proj.status}</span>
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-snug text-ivory/85">{proj.usage}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
