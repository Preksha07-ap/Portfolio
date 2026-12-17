import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_SECTIONS, SectionId } from '../../hooks/useActiveSection';
import { PROFILE } from '../../data/profile';
import { ResumeButton } from '../common/ResumeButton';

interface ExhibitionNavProps {
  activeSection: SectionId;
  progress: number;
  onNavigate: (id: SectionId) => void;
}

export function ExhibitionNav({
  activeSection,
  progress,
  onNavigate,
}: ExhibitionNavProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (id: SectionId) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#e2c588]/30 bg-gradient-to-b from-[#3d1019]/62 to-[#1c060b]/68 pt-[env(safe-area-inset-top)] shadow-[0_12px_36px_-14px_rgba(0,0,0,0.82),inset_0_-1px_0_rgba(239,224,187,0.14)] backdrop-blur-2xl backdrop-saturate-150 transition-all duration-300">
      <nav
        aria-label="Primary portfolio navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-3.5 py-2 sm:px-6 sm:py-2.5 lg:px-8"
      >
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="group flex min-w-0 shrink-0 items-baseline gap-2 whitespace-nowrap rounded-sm px-1 py-0.5 text-ivory transition-colors hover:text-gold-light"
        >
          <span className="font-display text-base font-semibold tracking-[0.12em] sm:text-xl sm:tracking-[0.14em]">
            {PROFILE.professionalName}
          </span>
          <span className="hidden text-[11px] font-medium tracking-[0.08em] text-gold-light/85 xl:inline">
            AI &amp; Data Science
          </span>
        </a>

        {/* Desktop links — Frosted Burgundy Navigation (zero theme toggles, zero scene numbers) */}
        <div className="hidden items-center gap-0.5 lg:flex xl:gap-1">
          {NAV_SECTIONS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] transition-all duration-200 ${
                  isActive
                    ? 'border border-[#e2c588]/55 bg-[#f8f0e4]/[0.12] text-gold-light shadow-[0_0_16px_-4px_rgba(232,206,152,0.3),inset_0_1px_0_rgba(248,240,228,0.22)] backdrop-blur-md'
                    : 'text-ivory/82 hover:bg-[#f8f0e4]/[0.06] hover:text-gold-light'
                }`}
              >
                {item.label}
              </a>
            );
          })}

          <ResumeButton variant="nav" className="ml-3" />
        </div>

        {/* Mobile / Tablet menu button */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-exhibition-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-[#e2c588]/30 bg-[#3d1019]/45 p-2 text-gold-light transition-colors hover:bg-[#541824]/65 hover:text-ivory active:scale-95"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Subtle Timeline Progress Hairline */}
      <div aria-hidden="true" className="h-[2px] w-full bg-gold/15">
        <div
          className="h-full bg-gradient-to-r from-crimson via-gold-light to-crimson transition-[width] duration-75"
          style={{ width: `${Math.round(progress * 100)}%` }}
        />
      </div>

      {/* Mobile / Tablet burgundy frosted drawer */}
      {mobileOpen && (
        <div
          id="mobile-exhibition-menu"
          className="glass-maroon-strong max-h-[calc(100dvh-3.75rem-env(safe-area-inset-top))] overflow-y-auto border-b border-[#e2c588]/35 px-4 pb-5 pt-2.5 text-ivory shadow-2xl lg:hidden"
        >
          <div className="flex flex-col gap-1.5">
            {NAV_SECTIONS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-[44px] items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold uppercase tracking-[0.14em] transition-all active:scale-[0.99] ${
                    isActive
                      ? 'border border-[#e2c588]/50 bg-[#541824]/65 text-gold-light shadow-[inset_0_1px_0_rgba(248,240,228,0.2)]'
                      : 'border border-transparent text-ivory/88 hover:bg-white/5 hover:text-gold-light'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-gold-light shadow-[0_0_8px_rgba(232,206,152,0.85)]"
                    />
                  )}
                </a>
              );
            })}
            <div className="mt-2 border-t border-gold/20 px-0.5 pt-3">
              <ResumeButton variant="pill" className="w-full justify-center" />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
