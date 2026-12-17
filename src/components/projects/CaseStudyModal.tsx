import { useEffect } from 'react';
import { ExternalLink, Film, Github, ImagePlus, Layers, X } from 'lucide-react';
import { ProjectRecord } from '../../data/projects';

interface CaseStudyModalProps {
  project: ProjectRecord | null;
  onClose: () => void;
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className="fixed inset-0 z-[80] flex items-center justify-center bg-[#1c0f0e]/85 p-3 backdrop-blur-md sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="paper-texture relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-lg border border-gold/50 bg-ivory text-ink shadow-2xl">
        {/* Sticky header */}
        <div className="flex items-start justify-between gap-4 border-b border-gold/30 bg-parchment/90 px-5 py-4 sm:px-8 sm:py-5">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-maroon">
                {project.category}
              </span>
              <span className="rounded-full border border-maroon/25 bg-maroon/10 px-2.5 py-0.5 text-[11px] font-semibold text-maroon">
                {project.status}
              </span>
            </div>
            <h3
              id="case-study-title"
              className="mt-1 font-serif text-2xl font-semibold text-mahogany sm:text-3xl"
            >
              {project.title} — Case Study
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="rounded-full border border-maroon/25 bg-ivory p-2 text-mahogany transition-colors hover:bg-maroon hover:text-ivory"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="overflow-y-auto px-5 py-6 sm:px-8 sm:py-8">
          {project.attributionNote && (
            <div className="mb-6 rounded-md border border-gold/50 bg-parchment/80 px-4 py-3 text-xs text-ink-muted">
              <strong className="text-mahogany">Attribution Note:</strong> {project.attributionNote}
            </div>
          )}

          {/* Crisp Visual Screen / Demo Video / Intentional Screenshot Slot */}
          <div className="mb-8">
            {project.screenshots.length > 0 ? (
              <div className="space-y-4">
                {project.screenshots.map((src, i) => (
                  <figure
                    key={src}
                    className="overflow-hidden rounded-md border border-mahogany/20 bg-mahogany p-2 shadow-lg"
                  >
                    <img
                      src={src}
                      alt={`${project.title} software interface screen ${i + 1}`}
                      className="w-full rounded-xs object-contain"
                    />
                  </figure>
                ))}
              </div>
            ) : project.demoVideo ? (
              <div className="space-y-4">
                <div className="overflow-hidden rounded-md border border-mahogany/20 bg-mahogany p-2 shadow-lg">
                  <div className="mb-2 flex items-center justify-between px-2 pt-1 text-xs text-gold-light">
                    <span className="inline-flex items-center gap-1.5 font-medium">
                      <Film className="h-3.5 w-3.5" aria-hidden="true" />
                      Supplied Project Demonstration Recording
                    </span>
                    <span className="opacity-80">MP4 Walkthrough</span>
                  </div>
                  <video
                    controls
                    preload="metadata"
                    className="aspect-video w-full rounded-xs bg-black"
                  >
                    <source src={project.demoVideo} type="video/mp4" />
                    Your browser does not support video playback.
                  </video>
                </div>
                <div className="flex items-center gap-3 rounded-md border border-dashed border-gold/60 bg-parchment/70 px-4 py-3 text-xs text-ink-muted">
                  <ImagePlus className="h-4 w-4 shrink-0 text-maroon" aria-hidden="true" />
                  <span>
                    Optional static screenshot slot: ready for a dedicated dashboard image in{' '}
                    <code className="rounded bg-parchment-deep px-1 py-0.5 text-[11px]">
                      src/data/projects.ts
                    </code>
                    .
                  </span>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center rounded-md border border-dashed border-gold/60 bg-parchment/70 px-6 py-12 text-center">
                <ImagePlus className="h-8 w-8 text-maroon/70" aria-hidden="true" />
                <p className="mt-3 font-serif text-lg font-medium text-mahogany">
                  Interface Visual Pending
                </p>
                <p className="mt-1 max-w-md text-xs text-ink-muted">
                  {project.screenshotPlaceholderLabel ??
                    'Screenshot slot ready — add an image path in src/data/projects.ts when available.'}
                </p>
              </div>
            )}
          </div>

          {/* Quick Jump Anchors for Recruiters */}
          <div className="mb-6 flex flex-wrap gap-2 border-b border-gold/25 pb-4">
            {project.caseStudySections.map((sec) => (
              <a
                key={sec.key}
                href={`#cs-${project.id}-${sec.key}`}
                className="rounded-full border border-gold/35 bg-parchment/70 px-3 py-1 text-[11px] font-medium text-mahogany hover:border-maroon hover:text-maroon"
              >
                {sec.label}
              </a>
            ))}
          </div>

          {/* Structured Case Study Sections */}
          <div className="space-y-6">
            {project.caseStudySections.map((sec) => (
              <section
                key={sec.key}
                id={`cs-${project.id}-${sec.key}`}
                className="rounded-md border border-gold/25 bg-white/55 p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-serif text-xl font-semibold text-maroon">{sec.label}</h4>
                  {sec.isPlaceholder && (
                    <span className="rounded-full border border-dashed border-gold/70 bg-parchment px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
                      Editable Placeholder
                    </span>
                  )}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-[15px]">
                  {sec.content}
                </p>
              </section>
            ))}
          </div>

          {/* Technology Stack */}
          <div className="mt-8 rounded-md border border-gold/30 bg-parchment/80 p-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-mahogany">
              <Layers className="h-4 w-4 text-maroon" aria-hidden="true" />
              <span>Technology Stack</span>
            </div>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-maroon/20 bg-ivory px-3 py-1 text-xs font-medium text-mahogany"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer links */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gold/30 bg-parchment/90 px-5 py-4 sm:px-8">
          <div className="flex flex-wrap items-center gap-3">
            {project.repository && (
              <a
                href={project.repository}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-mahogany px-4 py-2 text-xs font-semibold tracking-wider text-ivory transition-colors hover:bg-maroon"
              >
                <Github className="h-4 w-4 text-gold-light" aria-hidden="true" />
                <span>GitHub Repository</span>
              </a>
            )}
            {project.liveDemo && (
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-maroon/40 bg-ivory px-4 py-2 text-xs font-semibold tracking-wider text-maroon transition-colors hover:bg-maroon hover:text-ivory"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>Open Live Site</span>
              </a>
            )}
          </div>
          {project.repositoryNote && (
            <span className="text-xs text-ink-muted">{project.repositoryNote}</span>
          )}
        </div>
      </div>
    </div>
  );
}
