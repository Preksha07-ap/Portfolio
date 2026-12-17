import { FileText, ExternalLink } from 'lucide-react';

const RESUME_PATH = '/resume.pdf';

interface ResumeButtonProps {
  variant?: 'nav' | 'pill' | 'card';
  className?: string;
}

export function ResumeButton({ variant = 'pill', className = '' }: ResumeButtonProps) {
  const navClasses =
    'project-glass-control paint-cta-sheen inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-gold-light transition-all hover:text-ivory';

  const pillClasses =
    'champagne-nav-btn paint-cta-sheen inline-flex items-center gap-2 rounded-full px-4.5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-ivory transition-all hover:-translate-y-0.5 hover:text-gold-light';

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
