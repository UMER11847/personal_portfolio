import {ArrowUpRight} from 'lucide-react';
import {PROFILE} from '../data/portfolio';

export function BottomBar() {
  return (
    <footer className="relative z-30 border-t border-white/[0.08] bg-[#0b0b0b]/95 backdrop-blur-md lg:fixed lg:right-0 lg:bottom-0 lg:left-16">
      <div className="mx-auto flex max-w-[1360px] flex-col gap-3 px-5 py-3.5 sm:px-8 lg:h-11 lg:flex-row lg:items-center lg:justify-between lg:py-0 lg:px-12">
        {/* Left: Availability & Location */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono-tabular text-[11px] tracking-[0.04em] text-neutral-400">
          <span className="text-neutral-300">{PROFILE.availability}</span>
          <span aria-hidden="true" className="text-neutral-600">
            ·
          </span>
          <span>{PROFILE.location}</span>
        </div>

        {/* Right: Social Links */}
        <div className="flex items-center gap-6">
          {PROFILE.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target={social.href.startsWith('http') ? '_blank' : undefined}
              rel={social.href.startsWith('http') ? 'noreferrer noopener' : undefined}
              className="group inline-flex items-center gap-1 font-mono-tabular text-[11px] tracking-[0.06em] text-neutral-400 whitespace-nowrap transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b91c1c]"
            >
              <span>{social.label}</span>
              <ArrowUpRight
                className="h-3 w-3 text-neutral-500 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#ef4444]"
                strokeWidth={1.6}
              />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
