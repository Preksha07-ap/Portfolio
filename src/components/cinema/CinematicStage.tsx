import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getMomentFromProgress, SectionId } from '../../hooks/useActiveSection';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { GalleryOpening } from '../gallery/GalleryOpening';
import { AboutMoment } from './AboutMoment';
import { ProjectsMoment } from './ProjectsMoment';
import { SkillsMoment } from './SkillsMoment';
import { JourneyTimeline } from './JourneyTimeline';
import { ContactMoment } from './ContactMoment';
import { ClosingMoment } from './ClosingMoment';

gsap.registerPlugin(ScrollTrigger);

interface CinematicStageProps {
  activeSection: SectionId;
  onProgressChange: (progress: number, section: SectionId) => void;
  onNavigate: (id: SectionId) => void;
}

export function CinematicStage({
  activeSection,
  onProgressChange,
  onNavigate,
}: CinematicStageProps) {
  const reducedMotion = useReducedMotion();
  const scrollTrackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const openingLayerRef = useRef<HTMLDivElement>(null);
  const aboutLayerRef = useRef<HTMLDivElement>(null);
  const wipeLayerRef = useRef<HTMLDivElement>(null);
  const projectsLayerRef = useRef<HTMLDivElement>(null);
  const skillsLayerRef = useRef<HTMLDivElement>(null);
  const sketchbookLayerRef = useRef<HTMLDivElement>(null);
  const contactLayerRef = useRef<HTMLDivElement>(null);
  const closingLayerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = scrollTrackRef.current;
    const stage = stageRef.current;
    if (!track || !stage) return;

    const ctx = gsap.context(() => {
      gsap.set(openingLayerRef.current, { autoAlpha: 1, scale: 1 });
      gsap.set(
        [
          aboutLayerRef.current,
          projectsLayerRef.current,
          skillsLayerRef.current,
          sketchbookLayerRef.current,
          contactLayerRef.current,
          closingLayerRef.current,
        ],
        { autoAlpha: 0 },
      );
      gsap.set(wipeLayerRef.current, { xPercent: 105, autoAlpha: 0 });

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: track,
          start: 'top top',
          end: 'bottom bottom',
          scrub: reducedMotion ? false : 0.14,
          onUpdate: (self) => {
            const p = self.progress;
            onProgressChange(p, getMomentFromProgress(p));
          },
        },
      });

      tl.to({}, { duration: 100 }, 0);

      if (reducedMotion) {
        tl.to(openingLayerRef.current, { autoAlpha: 0, duration: 2 }, 13)
          .to(aboutLayerRef.current, { autoAlpha: 1, duration: 2 }, 14)
          .to(aboutLayerRef.current, { autoAlpha: 0, duration: 2 }, 31)
          .to(projectsLayerRef.current, { autoAlpha: 1, duration: 2 }, 32)
          .to(projectsLayerRef.current, { autoAlpha: 0, duration: 2 }, 55)
          .to(skillsLayerRef.current, { autoAlpha: 1, duration: 2 }, 56)
          .to(skillsLayerRef.current, { autoAlpha: 0, duration: 2 }, 71)
          .to(sketchbookLayerRef.current, { autoAlpha: 1, duration: 2 }, 72)
          .to(sketchbookLayerRef.current, { autoAlpha: 0, duration: 2 }, 84)
          .to(contactLayerRef.current, { autoAlpha: 1, duration: 2 }, 85)
          .to(contactLayerRef.current, { autoAlpha: 0, duration: 2 }, 93)
          .to(closingLayerRef.current, { autoAlpha: 1, duration: 2 }, 94);
        return;
      }

      // 1. Opening -> About
      tl.to(
        openingLayerRef.current,
        { scale: 1.32, autoAlpha: 0, duration: 8, ease: 'power2.in' },
        11,
      )
        .fromTo(
          aboutLayerRef.current,
          { autoAlpha: 0, scale: 0.92 },
          { autoAlpha: 1, scale: 1, duration: 7, ease: 'power2.out' },
          13,
        )
        .fromTo(
          '.about-portrait',
          { x: -44, opacity: 0 },
          { x: 0, opacity: 1, duration: 6, ease: 'power2.out' },
          14,
        )
        .fromTo(
          '.about-editorial',
          { x: 34, opacity: 0 },
          { x: 0, opacity: 1, duration: 6, ease: 'power2.out' },
          15,
        );

      // 2. About -> Five Hanging Project Exhibits
      tl.to(
        aboutLayerRef.current,
        { x: -64, scale: 0.95, autoAlpha: 0, duration: 6, ease: 'power2.in' },
        30,
      )
        .fromTo(
          wipeLayerRef.current,
          { xPercent: 105, autoAlpha: 1 },
          { xPercent: -105, duration: 8, ease: 'power2.inOut', immediateRender: false },
          29,
        )
        .set(wipeLayerRef.current, { autoAlpha: 0 }, 38)
        .fromTo(
          projectsLayerRef.current,
          { autoAlpha: 0, scale: 1.04 },
          { autoAlpha: 1, scale: 1, duration: 6, ease: 'power2.out' },
          33,
        );

      // 3. Projects -> Technical World (Skills)
      tl.to(
        projectsLayerRef.current,
        { scale: 0.94, y: -18, autoAlpha: 0, duration: 3, ease: 'power2.in' },
        53,
      ).fromTo(
        skillsLayerRef.current,
        { autoAlpha: 0, scale: 0.95 },
        { autoAlpha: 1, scale: 1, duration: 3, ease: 'power2.out' },
        56.2,
      );

      // 4. Skills -> Journey (strictly non-overlapping so Skills never ghosts behind Journey)
      tl.to(
        skillsLayerRef.current,
        { scale: 1.03, autoAlpha: 0, duration: 2.5, ease: 'power2.in' },
        69,
      ).fromTo(
        sketchbookLayerRef.current,
        { autoAlpha: 0, y: 16, scale: 0.96 },
        { autoAlpha: 1, y: 0, scale: 1, duration: 2.8, ease: 'power2.out' },
        72,
      );

      // 5. Journey -> Contact (Personal Invitation)
      tl.to(
        sketchbookLayerRef.current,
        { scale: 0.96, autoAlpha: 0, duration: 2.5, ease: 'power2.in' },
        82,
      ).fromTo(
        contactLayerRef.current,
        { autoAlpha: 0, scale: 1.02 },
        { autoAlpha: 1, scale: 1, duration: 2.8, ease: 'power2.out' },
        85,
      );

      // 6. Contact -> Final Closing (The Last Canvas)
      tl.to(
        contactLayerRef.current,
        { scale: 0.96, autoAlpha: 0, duration: 2.4, ease: 'power2.in' },
        91.5,
      ).fromTo(
        closingLayerRef.current,
        { autoAlpha: 0, scale: 1.02 },
        { autoAlpha: 1, scale: 1, duration: 2.6, ease: 'power2.out' },
        94.2,
      );
    }, scrollTrackRef);

    return () => ctx.revert();
  }, [reducedMotion, onProgressChange]);

  return (
    <div ref={scrollTrackRef} className="relative w-full" style={{ height: '760vh' }}>
      {/* Single Fixed Full-Viewport Cinematic Stage */}
      <div
        ref={stageRef}
        className="fixed inset-0 h-[100dvh] w-screen overflow-hidden bg-[#16070a]"
      >
        {/* Opening */}
        <section
          id="home"
          aria-hidden={activeSection !== 'home'}
          className={`absolute inset-0 h-full w-full ${
            activeSection === 'home' ? 'pointer-events-auto z-20' : 'pointer-events-none z-10'
          }`}
        >
          <div ref={openingLayerRef} className="h-full w-full origin-center will-change-transform">
            <GalleryOpening active={activeSection === 'home'} onNavigate={onNavigate} />
          </div>
        </section>

        {/* About */}
        <section
          id="about"
          aria-hidden={activeSection !== 'about'}
          className={`absolute inset-0 h-full w-full ${
            activeSection === 'about' ? 'pointer-events-auto z-20' : 'pointer-events-none z-10'
          }`}
        >
          <div ref={aboutLayerRef} className="invisible opacity-0 h-full w-full will-change-transform">
            <AboutMoment active={activeSection === 'about'} onNavigate={onNavigate} />
          </div>
        </section>

        {/* Maroon & Gold Brushstroke Wipe Curtain */}
        <div
          ref={wipeLayerRef}
          aria-hidden="true"
          className="invisible opacity-0 pointer-events-none absolute inset-0 z-30 flex items-center justify-center bg-gradient-to-r from-[#3b1116] via-maroon to-[#231210] shadow-2xl"
        >
          <div className="glass-warm rounded-xl px-10 py-6 text-center">
            <p className="font-display text-xs uppercase tracking-[0.35em] text-gold-light">
              Curated Product Exhibits
            </p>
            <p className="font-editorial-italic mt-1 text-3xl text-ivory sm:text-4xl">
              Projects &amp; Builds
            </p>
          </div>
        </div>

        {/* Projects — Five Hanging Canvases */}
        <section
          id="projects"
          aria-hidden={activeSection !== 'projects'}
          className={`absolute inset-0 h-full w-full ${
            activeSection === 'projects' ? 'pointer-events-auto z-20' : 'pointer-events-none z-10'
          }`}
        >
          <div ref={projectsLayerRef} className="invisible opacity-0 h-full w-full will-change-transform">
            <ProjectsMoment onNavigate={onNavigate} />
          </div>
        </section>

        {/* Skills — Organic Scattered Technical World */}
        <section
          id="skills"
          aria-hidden={activeSection !== 'skills'}
          className={`isolate absolute inset-0 h-full w-full ${
            activeSection === 'skills'
              ? 'pointer-events-auto visible z-20'
              : 'pointer-events-none invisible z-0'
          }`}
        >
          <div ref={skillsLayerRef} className="invisible opacity-0 h-full w-full will-change-transform">
            <SkillsMoment active={activeSection === 'skills'} onNavigate={onNavigate} />
          </div>
        </section>

        {/* Journey — Curved Sequential Milestone Experience */}
        <section
          id="sketchbook"
          aria-hidden={activeSection !== 'sketchbook'}
          className={`isolate absolute inset-0 h-full w-full bg-[#16070a] ${
            activeSection === 'sketchbook'
              ? 'pointer-events-auto visible z-20'
              : 'pointer-events-none invisible z-0'
          }`}
        >
          <div ref={sketchbookLayerRef} className="invisible opacity-0 h-full w-full bg-[#16070a] will-change-transform">
            <JourneyTimeline active={activeSection === 'sketchbook'} onNavigate={onNavigate} />
          </div>
        </section>

        {/* Contact — Personal Invitation */}
        <section
          id="contact"
          aria-hidden={activeSection !== 'contact'}
          className={`absolute inset-0 h-full w-full ${
            activeSection === 'contact' ? 'pointer-events-auto z-20' : 'pointer-events-none z-10'
          }`}
        >
          <div ref={contactLayerRef} className="invisible opacity-0 h-full w-full will-change-transform">
            <ContactMoment active={activeSection === 'contact'} onNavigate={onNavigate} />
          </div>
        </section>

        {/* Closing — The Last Canvas */}
        <section
          id="closing"
          aria-hidden={activeSection !== 'closing'}
          className={`absolute inset-0 h-full w-full ${
            activeSection === 'closing' ? 'pointer-events-auto z-20' : 'pointer-events-none z-10'
          }`}
        >
          <div ref={closingLayerRef} className="invisible opacity-0 h-full w-full will-change-transform">
            <ClosingMoment active={activeSection === 'closing'} onNavigate={onNavigate} />
          </div>
        </section>
      </div>
    </div>
  );
}
