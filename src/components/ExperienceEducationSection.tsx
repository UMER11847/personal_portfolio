import {useEffect, useRef} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {EDUCATION, EXPERIENCES} from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

export function ExperienceEducationSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('.exp-reveal', {
          y: 22,
          opacity: 0,
          duration: 0.75,
          stagger: 0.09,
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
      id="experience"
      ref={sectionRef}
      className="relative border-b border-white/[0.08] px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
    >
      <div className="mx-auto max-w-[1260px]">
        {/* Section Header */}
        <div className="exp-reveal mb-14">
          <p className="font-mono-tabular text-xs tracking-[0.14em] text-neutral-500">
            03 · Background
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.02em] text-white sm:text-4xl">
            Experience &amp; Education
          </h2>
        </div>

        {/* Experience Timeline */}
        <div className="exp-reveal">
          <div className="mb-6 flex items-baseline justify-between">
            <h3 className="font-display text-lg font-medium text-neutral-200">
              Experience
            </h3>
            <span className="font-mono-tabular text-xs text-neutral-500">
              2022 — Present
            </span>
          </div>

          <div className="divide-y divide-white/[0.09] border-y border-white/[0.09]">
            {EXPERIENCES.map((item) => (
              <div
                key={`${item.period}-${item.role}`}
                className="group grid grid-cols-1 gap-4 py-8 transition-colors duration-200 hover:bg-white/[0.02] lg:grid-cols-12 lg:gap-8"
              >
                <div className="lg:col-span-3">
                  <p className="font-mono-tabular text-xs tracking-[0.06em] text-neutral-400">
                    {item.period}
                  </p>
                  <p className="mt-1.5 font-mono-tabular text-[11px] text-neutral-500">
                    {item.location}
                  </p>
                </div>

                <div className="lg:col-span-9">
                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                    <h4 className="font-display text-xl font-medium tracking-[-0.01em] text-white">
                      {item.role}
                    </h4>
                    <span className="font-mono-tabular text-xs text-neutral-400">
                      {item.organization}
                    </span>
                  </div>

                  <p className="mt-3 max-w-3xl text-sm leading-relaxed text-neutral-400">
                    {item.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-white/[0.12] px-2.5 py-0.5 font-mono-tabular text-[11px] text-neutral-400 transition-colors group-hover:border-white/[0.2] group-hover:text-neutral-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Education Timeline */}
        <div className="exp-reveal mt-16">
          <div className="mb-6 flex items-baseline justify-between">
            <h3 className="font-display text-lg font-medium text-neutral-200">
              Education
            </h3>
            <span className="font-mono-tabular text-xs text-neutral-500">
              Academic Foundation
            </span>
          </div>

          <div className="divide-y divide-white/[0.09] border-y border-white/[0.09]">
            {EDUCATION.map((edu) => (
              <div
                key={edu.degree}
                className="grid grid-cols-1 gap-4 py-8 transition-colors duration-200 hover:bg-white/[0.02] lg:grid-cols-12 lg:gap-8"
              >
                <div className="lg:col-span-3">
                  <p className="font-mono-tabular text-xs tracking-[0.06em] text-neutral-400">
                    {edu.period}
                  </p>
                  <p className="mt-1.5 font-mono-tabular text-[11px] text-neutral-500">
                    {edu.location}
                  </p>
                </div>

                <div className="lg:col-span-9">
                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                    <h4 className="font-display text-xl font-medium tracking-[-0.01em] text-white">
                      {edu.degree}
                    </h4>
                    <span className="font-mono-tabular text-xs text-neutral-400">
                      {edu.institution}
                    </span>
                  </div>
                  <p className="mt-3 max-w-3xl text-sm leading-relaxed text-neutral-400">
                    {edu.focus}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
