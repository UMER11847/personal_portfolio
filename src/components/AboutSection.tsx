import {useEffect, useRef} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {ABOUT_PRINCIPLES, PROFILE, SKILL_GROUPS} from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('.about-reveal', {
          y: 24,
          opacity: 0,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power3.out',
          immediateRender: false,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            once: true,
          },
        });
      }, sectionRef);

      ScrollTrigger.refresh();
      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative border-b border-white/[0.08] px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
    >
      <div className="mx-auto max-w-[1260px]">
        {/* Section Header */}
        <div className="about-reveal mb-14">
          <p className="font-mono-tabular text-xs tracking-[0.14em] text-neutral-500">
            02 · About &amp; Capabilities
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.02em] text-white sm:text-4xl">
            Engineering Philosophy
          </h2>
        </div>

        {/* Two-Column Editorial Bio + Structured Ledger */}
        <div className="grid grid-cols-1 gap-12 border-t border-white/[0.09] pt-12 lg:grid-cols-12 lg:gap-16">
          <div className="about-reveal space-y-6 lg:col-span-6">
            <p className="text-lg leading-relaxed text-neutral-200 sm:text-xl">
              I am {PROFILE.displayName}, a full-stack software engineer focused on building fast,
              dependable web systems augmented by practical artificial intelligence.
            </p>
            <p className="text-sm leading-[1.8] text-neutral-400 sm:text-base">
              My work lives at the intersection of clean interface engineering and applied machine
              learning—from automated GitHub pull-request inspection and academic document extraction
              to real-time computer vision pipelines. I prefer restrained architecture, legible code,
              and interfaces where every pixel serves clarity.
            </p>
          </div>

          <div className="about-reveal lg:col-span-6">
            <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {ABOUT_PRINCIPLES.map((principle) => (
                <div
                  key={principle.index}
                  className="grid grid-cols-12 gap-4 py-5 transition-colors duration-200 hover:bg-white/[0.02]"
                >
                  <span className="col-span-2 font-mono-tabular text-xs tracking-[0.12em] text-[#ef4444]">
                    {principle.index}
                  </span>
                  <div className="col-span-10 space-y-1.5">
                    <h3 className="font-display text-base font-medium text-neutral-100">
                      {principle.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-neutral-400">
                      {principle.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Technical Skills — Thin-Bordered Structural Matrix */}
        <div className="about-reveal mt-20">
          <div className="mb-8 flex items-baseline justify-between">
            <h3 className="font-display text-xl font-medium tracking-[-0.01em] text-white sm:text-2xl">
              Technical Skills
            </h3>
            <span className="font-mono-tabular text-xs text-neutral-500">
              Core Stack &amp; Tooling
            </span>
          </div>

          <div className="grid grid-cols-1 border-t border-l border-white/[0.09] sm:grid-cols-2 lg:grid-cols-4">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.index}
                className="group border-r border-b border-white/[0.09] p-6 transition-colors duration-200 hover:bg-white/[0.02]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono-tabular text-[11px] tracking-[0.12em] text-neutral-500 transition-colors group-hover:text-[#ef4444]">
                    {group.index}
                  </span>
                </div>
                <h4 className="mt-4 font-display text-base font-medium text-neutral-100">
                  {group.title}
                </h4>
                <ul className="mt-5 space-y-2.5 border-t border-white/[0.06] pt-4">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="text-sm text-neutral-400 transition-colors duration-150 group-hover:text-neutral-200"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
