import { useEffect, useState } from 'react';
import { FileText, ExternalLink, AlertCircle } from 'lucide-react';

const RESUME_PATH = '/assets/Preksha-AP-Resume.pdf';

interface ResumeButtonProps {
  variant?: 'nav' | 'pill' | 'card';
  className?: string;
}

export function ResumeButton({ variant = 'pill', className = '' }: ResumeButtonProps) {
  const [pdfAvailable, setPdfAvailable] = useState<boolean | null>(null);
  const [showMissingHint, setShowMissingHint] = useState(false);

  useEffect(() => {
    let active = true;
    fetch(RESUME_PATH, { method: 'HEAD' })
      .then((res) => {
        if (!active) return;
        const ct = res.headers.get('content-type') ?? '';
        setPdfAvailable(res.ok && ct.toLowerCase().includes('pdf'));
      })
      .catch(() => {
        if (active) setPdfAvailable(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const navClasses =
    'project-glass-control paint-cta-sheen inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-gold-light transition-all hover:text-ivory';

  const pillClasses =
    'champagne-nav-btn paint-cta-sheen inline-flex items-center gap-2 rounded-full px-4.5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-ivory transition-all hover:-translate-y-0.5 hover:text-gold-light';

  if (pdfAvailable) {
    return (
      <a
        href={RESUME_PATH}
        target="_blank"
        rel="noopener noreferrer"
        className={`${variant === 'nav' ? navClasses : pillClasses} ${className}`}
      >
        <FileText className="h-3.5 w-3.5" aria-hidden="true" />
        <span>View Resume</span>
        <ExternalLink className="h-3 w-3 opacity-80" aria-hidden="true" />
      </a>
    );
  }

  return (
    <div className={`relative inline-flex flex-col items-start ${className}`}>
      <button
        type="button"
        onClick={() => setShowMissingHint((v) => !v)}
        className={variant === 'nav' ? navClasses : pillClasses}
      >
        <FileText className="h-3.5 w-3.5" aria-hidden="true" />
        <span>View Resume</span>
      </button>

      {showMissingHint && (
        <div
          role="status"
          className="glass-maroon-strong absolute right-0 top-full z-50 mt-2 w-72 rounded-md p-3 text-left text-[11px] leading-relaxed text-ivory shadow-xl"
        >
          <div className="flex items-start gap-2">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" aria-hidden="true" />
            <div>
              <p className="font-semibold text-gold-light">Resume PDF not found in workspace</p>
              <p className="mt-0.5 text-ivory/80">
                Please place your actual resume PDF at{' '}
                <code className="rounded bg-black/30 px-1 py-0.5 text-[10px]">
                  public/assets/Preksha-AP-Resume.pdf
                </code>{' '}
                and View Resume will open it directly in a new tab.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
