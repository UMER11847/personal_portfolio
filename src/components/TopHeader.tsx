import {ArrowUpRight} from 'lucide-react';
import {NAV_SECTIONS, PROFILE, type NavSectionId} from '../data/portfolio';

interface TopHeaderProps {
  activeSection: NavSectionId;
  onNavigate: (id: NavSectionId) => void;
}

export function TopHeader({activeSection, onNavigate}: TopHeaderProps) {
  return (
    <header className="fixed top-0 right-0 left-0 z-30 border-b border-white/[0.08] bg-[#0b0b0b]/85 backdrop-blur-md lg:left-16">
      <div className="mx-auto flex h-14 max-w-[1360px] items-center justify-between gap-8 px-5 sm:px-8 lg:px-12">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
          className="font-display text-base font-semibold tracking-[0.22em] text-white whitespace-nowrap shrink-0 transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b91c1c]"
        >
          {PROFILE.brand}
        </a>

        {/* Zone 2: Clean single-line text nav links */}
        <nav
          aria-label="Section navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_SECTIONS.map((section) => {
            const isActive = activeSection === section.id;
            return (
              <button
                key={section.id}
                type="button"
                onClick={() => onNavigate(section.id)}
                className={`relative py-1 text-xs font-medium tracking-[0.08em] whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b91c1c] ${
                  isActive ? 'text-white' : 'text-neutral-400 hover:text-white'
                }`}
              >
                {section.label}
                <span
                  aria-hidden="true"
                  className={`absolute right-0 -bottom-0.5 left-0 h-[1px] bg-[#dc2626] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex items-center gap-1.5 border border-white/[0.16] bg-white/[0.03] px-4 py-2 text-xs font-medium tracking-[0.04em] text-neutral-100 whitespace-nowrap shrink-0 transition-all duration-150 hover:border-[#b91c1c]/80 hover:bg-[#b91c1c]/15 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b91c1c]"
          >
            <span>Start a Conversation</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
          </button>
        </div>
      </div>
    </header>
  );
}
