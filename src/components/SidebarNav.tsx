import {Briefcase, Home, Layers, Mail, User} from 'lucide-react';
import {NAV_SECTIONS, type NavSectionId} from '../data/portfolio';

interface SidebarNavProps {
  activeSection: NavSectionId;
  onNavigate: (id: NavSectionId) => void;
}

const SECTION_ICONS: Record<NavSectionId, typeof Home> = {
  home: Home,
  about: User,
  work: Layers,
  experience: Briefcase,
  contact: Mail,
};

export function SidebarNav({activeSection, onNavigate}: SidebarNavProps) {
  return (
    <aside
      aria-label="Primary vertical navigation"
      className="fixed top-0 left-0 z-40 hidden h-screen w-16 flex-col items-center justify-between border-r border-white/[0.08] bg-[#0b0b0b]/90 py-5 backdrop-blur-md lg:flex"
    >
      {/* Top index marker aligned with header height */}
      <button
        type="button"
        onClick={() => onNavigate('home')}
        aria-label="Scroll to top"
        className="flex h-10 w-10 items-center justify-center font-mono-tabular text-[11px] tracking-[0.2em] text-neutral-400 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b91c1c]"
      >
        MU
      </button>

      {/* Vertical navigation icon rail */}
      <nav className="flex flex-col items-center gap-3">
        {NAV_SECTIONS.map((item) => {
          const Icon = SECTION_ICONS[item.id];
          const isActive = activeSection === item.id;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              aria-label={item.label}
              aria-current={isActive ? 'location' : undefined}
              className={`group relative flex h-11 w-11 items-center justify-center border transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b91c1c] ${
                isActive
                  ? 'border-[#b91c1c]/60 bg-[#b91c1c]/10 text-white'
                  : 'border-transparent text-neutral-500 hover:border-white/[0.12] hover:bg-white/[0.03] hover:text-neutral-200'
              }`}
            >
              {/* Active left hairline indicator */}
              <span
                aria-hidden="true"
                className={`absolute -left-[11px] h-5 w-[2px] bg-[#dc2626] transition-opacity duration-200 ${
                  isActive ? 'opacity-100' : 'opacity-0'
                }`}
              />

              <Icon className="h-[17px] w-[17px]" strokeWidth={1.5} />

              {/* Hover slide-out label */}
              <span
                role="tooltip"
                className="pointer-events-none absolute left-14 translate-x-[-4px] whitespace-nowrap border border-white/[0.12] bg-[#121212] px-2.5 py-1 font-mono-tabular text-[11px] tracking-wider text-neutral-200 opacity-0 transition-all duration-150 group-hover:translate-x-0 group-hover:opacity-100"
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Bottom vertical rule mark */}
      <div className="flex flex-col items-center gap-2 pb-1">
        <span className="h-8 w-[1px] bg-white/[0.12]" aria-hidden="true" />
        <span className="font-mono-tabular text-[10px] tracking-[0.2em] text-neutral-500 [writing-mode:vertical-rl]">
          2025
        </span>
      </div>
    </aside>
  );
}
