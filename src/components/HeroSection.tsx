import {useEffect, useRef, useState} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {ArrowDownRight, Check, Copy} from 'lucide-react';
import {PROFILE, type NavSectionId} from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  onNavigate: (id: NavSectionId) => void;
}

export function HeroSection({onNavigate}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('.hero-stagger', {
          y: 28,
          opacity: 0,
          duration: 0.9,
          stagger: 0.11,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });

        gsap.from('.hero-rule', {
          scaleX: 0,
          transformOrigin: 'left center',
          duration: 1.05,
          delay: 0.25,
          ease: 'power3.inOut',
        });

        if (contentRef.current && sectionRef.current) {
          gsap.to(contentRef.current, {
            y: -48,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.6,
            },
          });
        }
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[calc(100vh-3.5rem)] flex-col justify-between border-b border-white/[0.08] px-5 pt-24 pb-16 sm:px-8 lg:px-12 lg:pt-32 lg:pb-24"
    >
      <div
        ref={contentRef}
        className="mx-auto flex w-full max-w-[1260px] flex-1 flex-col justify-center"
      >
        {/* Kicker metadata row — clean unboxed typography */}
        <div className="hero-stagger mb-8 flex flex-wrap items-center gap-3 font-mono-tabular text-xs tracking-[0.14em] text-neutral-400">
          <span className="text-neutral-200">00</span>
          <span aria-hidden="true" className="text-neutral-600">
            /
          </span>
          <span>Portfolio</span>
          <span aria-hidden="true" className="text-neutral-600">
            ·
          </span>
          <span>Selected Works 2024–2025</span>
        </div>

        {/* Display Name */}
        <h1 className="hero-stagger font-display text-[clamp(2.75rem,7.2vw,6.25rem)] font-semibold leading-[0.95] tracking-[-0.03em] text-white text-balance">
          {PROFILE.fullName}
        </h1>

        {/* Hairline divider */}
        <div
          aria-hidden="true"
          className="hero-rule my-7 h-[1px] w-full max-w-3xl bg-gradient-to-r from-[#dc2626]/70 via-white/[0.14] to-transparent"
        />

        {/* Role & Editorial Statement */}
        <div className="grid max-w-4xl grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
          <div className="hero-stagger md:col-span-5">
            <p className="font-display text-lg font-medium tracking-[-0.01em] text-neutral-100 sm:text-xl">
              {PROFILE.role}
            </p>
          </div>

          <div className="hero-stagger md:col-span-7">
            <blockquote className="text-base leading-relaxed text-neutral-400 sm:text-lg">
              &ldquo;{PROFILE.statement}&rdquo;
            </blockquote>
          </div>
        </div>

        {/* Interactive Actions */}
        <div className="hero-stagger mt-12 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => onNavigate('work')}
            className="group inline-flex items-center gap-2.5 border border-white/20 bg-white/[0.04] px-6 py-3 text-xs font-medium tracking-[0.06em] text-white whitespace-nowrap transition-all duration-200 hover:border-[#dc2626] hover:bg-[#b91c1c]/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b91c1c]"
          >
            <span>Explore Selected Work</span>
            <ArrowDownRight
              className="h-4 w-4 text-neutral-300 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-white"
              strokeWidth={1.6}
            />
          </button>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-2 border border-white/[0.1] bg-transparent px-5 py-3 font-mono-tabular text-xs text-neutral-300 whitespace-nowrap transition-colors duration-150 hover:border-white/[0.25] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b91c1c]"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#ef4444]" strokeWidth={1.75} />
                <span>Copied {PROFILE.email}</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-neutral-500" strokeWidth={1.6} />
                <span>{PROFILE.email}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Bottom Hero Scroll Cue */}
      <div className="hero-stagger mx-auto flex w-full max-w-[1260px] items-center justify-between pt-12 font-mono-tabular text-[11px] tracking-[0.12em] text-neutral-500">
        <span>Scroll to inspect projects</span>
        <span aria-hidden="true" className="hidden sm:inline">
          01 — 04
        </span>
      </div>
    </section>
  );
}
