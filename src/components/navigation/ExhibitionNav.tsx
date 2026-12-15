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
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#e2c588]/30 bg-gradient-to-b from-[#3d1019]/52 to-[#1c060b]/58 shadow-[0_12px_36px_-14px_rgba(0,0,0,0.82),inset_0_-1px_0_rgba(239,224,187,0.14)] backdrop-blur-2xl backdrop-saturate-150 transition-all duration-300">
      <nav
        aria-label="Primary portfolio navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6 lg:px-8"
      >
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="group flex shrink-0 items-baseline gap-2.5 whitespace-nowrap rounded-sm px-1 py-0.5 text-ivory transition-colors hover:text-gold-light"
        >
          <span className="font-display text-lg font-semibold tracking-[0.14em] sm:text-xl">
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
            className="inline-flex items-center justify-center rounded-md p-2 text-ivory transition-colors hover:bg-white/10"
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
          className="glass-maroon-strong border-b border-[#e2c588]/35 px-4 pb-5 pt-2 text-ivory shadow-2xl lg:hidden"
        >
          <div className="flex flex-col gap-1">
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
                  className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium tracking-wider transition-colors ${
                    isActive ? 'bg-maroon/70 text-gold-light' : 'text-ivory/85 hover:bg-white/5'
                  }`}
                >
                  <span>{item.label}</span>
                </a>
              );
            })}
            <div className="mt-2 px-1">
              <ResumeButton variant="pill" />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
