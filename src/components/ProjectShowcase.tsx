import {useEffect, useRef, useState} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {ArrowUpRight, Layers} from 'lucide-react';
import {PROJECTS, type ProjectItem} from '../data/portfolio';
import {ProjectModal} from './ProjectModal';

gsap.registerPlugin(ScrollTrigger);

export function ProjectShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const previewInnerRef = useRef<HTMLDivElement>(null);
  const lastXRef = useRef<number>(0);

  const [hoveredProject, setHoveredProject] = useState<ProjectItem | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});

  const quickX = useRef<gsap.QuickToFunc | null>(null);
  const quickY = useRef<gsap.QuickToFunc | null>(null);
  const quickRotate = useRef<gsap.QuickToFunc | null>(null);
  const quickRotateY = useRef<gsap.QuickToFunc | null>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('.project-row-item', {
          y: 22,
          opacity: 0,
          duration: 0.7,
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

        if (previewRef.current) {
          quickX.current = gsap.quickTo(previewRef.current, 'x', {
            duration: 0.38,
            ease: 'power3.out',
          });
          quickY.current = gsap.quickTo(previewRef.current, 'y', {
            duration: 0.38,
            ease: 'power3.out',
          });
        }

        if (previewInnerRef.current) {
          quickRotate.current = gsap.quickTo(previewInnerRef.current, 'rotation', {
            duration: 0.45,
            ease: 'power2.out',
          });
          quickRotateY.current = gsap.quickTo(previewInnerRef.current, 'rotateY', {
            duration: 0.45,
            ease: 'power2.out',
          });
        }
      }, sectionRef);

      ScrollTrigger.refresh();
      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  // Animate floating preview appearance / disappearance
  useEffect(() => {
    const el = previewRef.current;
    const inner = previewInnerRef.current;
    if (!el || !inner) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (hoveredProject) {
      gsap.killTweensOf([el, inner]);
      gsap.to(el, {
        autoAlpha: 1,
        duration: prefersReduced ? 0.08 : 0.22,
        ease: 'power2.out',
      });
      gsap.fromTo(
        inner,
        {scale: prefersReduced ? 1 : 0.9},
        {
          scale: 1,
          duration: prefersReduced ? 0.08 : 0.34,
          ease: 'power3.out',
        }
      );
    } else {
      gsap.killTweensOf([el, inner]);
      gsap.to(el, {
        autoAlpha: 0,
        duration: prefersReduced ? 0.05 : 0.18,
        ease: 'power2.in',
      });
      gsap.to(inner, {
        scale: prefersReduced ? 1 : 0.92,
        rotation: 0,
        rotateY: 0,
        duration: prefersReduced ? 0.05 : 0.2,
        ease: 'power2.in',
      });
    }
  }, [hoveredProject]);

  const computeCoords = (clientX: number, clientY: number) => {
    const previewWidth = previewRef.current?.offsetWidth || 320;
    const previewHeight = previewRef.current?.offsetHeight || 240;
    const offsetX = 24;
    const offsetY = -(previewHeight * 0.5);

    const maxX = Math.max(16, window.innerWidth - previewWidth - 20);
    const maxY = Math.max(20, window.innerHeight - previewHeight - 24);

    const targetX = Math.max(16, Math.min(clientX + offsetX, maxX));
    const targetY = Math.max(64, Math.min(clientY + offsetY, maxY));
    return {targetX, targetY};
  };

  const handleRowMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const {targetX, targetY} = computeCoords(e.clientX, e.clientY);

    const deltaX = e.clientX - lastXRef.current;
    lastXRef.current = e.clientX;

    const tilt = Math.max(-7, Math.min(7, deltaX * 0.35));
    const perspectiveTiltY = Math.max(-8, Math.min(8, deltaX * 0.45));

    if (quickX.current && quickY.current) {
      quickX.current(targetX);
      quickY.current(targetY);
    } else if (previewRef.current) {
      previewRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
    }

    if (quickRotate.current && quickRotateY.current) {
      quickRotate.current(tilt);
      quickRotateY.current(perspectiveTiltY);
    }
  };

  const handleRowMouseEnter = (project: ProjectItem, e: React.MouseEvent<HTMLElement>) => {
    lastXRef.current = e.clientX;
    if (previewRef.current) {
      const {targetX, targetY} = computeCoords(e.clientX, e.clientY);
      gsap.set(previewRef.current, {x: targetX, y: targetY});
    }
    setHoveredProject(project);
  };

  const handleMarkImageError = (id: string) => {
    setImageErrors((prev) => ({...prev, [id]: true}));
  };

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative border-b border-white/[0.08] px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
    >
      <div className="mx-auto max-w-[1260px]">
        {/* Section Header */}
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono-tabular text-xs tracking-[0.14em] text-neutral-500">
              01 · Selected Work
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.02em] text-white sm:text-4xl">
              Featured Engineering Projects
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-neutral-400">
            Hover a project row for an architectural preview, or select any item to inspect its system design.
          </p>
        </div>

        {/* Horizontal Project Rows */}
        <div
          className="border-t border-white/[0.1]"
          onMouseLeave={() => setHoveredProject(null)}
        >
          {PROJECTS.map((project) => {
            const isHovered = hoveredProject?.id === project.id;
            const hasError = imageErrors[project.id];

            return (
              <article
                key={project.id}
                className="project-row-item group relative border-b border-white/[0.1] transition-colors duration-200 hover:border-white/[0.26] hover:bg-white/[0.025]"
                onMouseEnter={(e) => handleRowMouseEnter(project, e)}
                onMouseMove={handleRowMouseMove}
                onMouseLeave={() => {
                  setHoveredProject((current) =>
                    current?.id === project.id ? null : current
                  );
                }}
              >
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="flex w-full flex-col gap-6 py-8 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#b91c1c] lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:py-10"
                >
                  {/* Mobile Inline Preview Thumbnail (< sm) */}
                  <div className="aspect-[16/9] w-full overflow-hidden border border-white/[0.1] bg-[#141414] sm:hidden">
                    {!hasError ? (
                      <img
                        src={project.previewImage}
                        alt={project.previewAlt}
                        referrerPolicy="no-referrer"
                        onError={() => handleMarkImageError(project.id)}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-[#121212]">
                        <Layers className="h-6 w-6 text-[#b91c1c]" strokeWidth={1.4} />
                      </div>
                    )}
                  </div>

                  {/* Left: Index + Large Title + Technology Tags */}
                  <div className="flex flex-1 flex-col gap-4 lg:flex-row lg:items-baseline lg:gap-8">
                    <span
                      className={`font-mono-tabular text-xs tracking-[0.14em] transition-colors duration-200 ${
                        isHovered ? 'text-[#ef4444]' : 'text-neutral-500'
                      }`}
                    >
                      {project.number}
                    </span>

                    <div className="flex flex-1 flex-col gap-4">
                      <h3 className="font-display text-2xl font-medium tracking-[-0.02em] text-neutral-100 transition-transform duration-300 ease-out group-hover:translate-x-2 group-hover:text-white sm:text-3xl lg:text-[2.15rem] lg:leading-[1.15]">
                        {project.title}
                      </h3>

                      {/* Small Outlined Technology Tags */}
                      <div className="flex flex-wrap items-center gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="border border-white/[0.13] bg-white/[0.015] px-2.5 py-1 font-mono-tabular text-[11px] tracking-[0.02em] text-neutral-400 whitespace-nowrap transition-colors duration-200 group-hover:border-white/[0.22] group-hover:text-neutral-200"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right: Category & Year + Arrow Affordance */}
                  <div className="flex items-center justify-between gap-6 pl-0 lg:justify-end lg:pl-4">
                    <div className="flex flex-col items-start lg:items-end">
                      <span className="font-mono-tabular text-xs tracking-[0.04em] text-neutral-300 whitespace-nowrap">
                        {project.category}
                      </span>
                      <span className="mt-1 font-mono-tabular text-[11px] tracking-[0.1em] text-neutral-500">
                        {project.year}
                      </span>
                    </div>

                    <span
                      aria-hidden="true"
                      className="flex h-10 w-10 shrink-0 items-center justify-center border border-white/[0.1] text-neutral-400 transition-all duration-200 group-hover:border-[#dc2626]/70 group-hover:bg-[#b91c1c]/15 group-hover:text-white"
                    >
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.6} />
                    </span>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </div>

      {/* Floating Cursor-Following Preview Image (Desktop & Tablet Pointer) */}
      <div
        ref={previewRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-40 hidden sm:block"
        style={{perspective: '1000px', opacity: 0, visibility: 'hidden'}}
      >
        <div
          ref={previewInnerRef}
          className="w-[260px] overflow-hidden border border-white/[0.2] bg-[#111111] shadow-[0_28px_70px_rgba(0,0,0,0.85)] will-change-transform md:w-[300px] lg:w-[340px]"
        >
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#141414]">
            {PROJECTS.map((project) => {
              const isCurrent = hoveredProject?.id === project.id;
              const hasError = imageErrors[project.id];

              return (
                <div
                  key={project.id}
                  className={`absolute inset-0 transition-opacity duration-200 ${
                    isCurrent ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  {!hasError ? (
                    <img
                      src={project.previewImage}
                      alt={project.previewAlt}
                      referrerPolicy="no-referrer"
                      onError={() => handleMarkImageError(project.id)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#191010] via-[#0e0e0e] to-[#0b0b0b] p-6 text-center">
                      <Layers className="mb-3 h-7 w-7 text-[#b91c1c]" strokeWidth={1.4} />
                      <p className="font-display text-sm font-medium text-neutral-200">
                        {project.title}
                      </p>
                    </div>
                  )}

                  {/* Measured dark editorial gradient scrim */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                </div>
              );
            })}

            {/* Floating frame metadata caption */}
            {hoveredProject && (
              <div className="absolute right-0 bottom-0 left-0 flex items-center justify-between px-3.5 py-2.5">
                <span className="font-mono-tabular text-[11px] tracking-[0.08em] text-neutral-200">
                  {hoveredProject.number} · {hoveredProject.year}
                </span>
                <span className="font-mono-tabular text-[10px] tracking-[0.1em] text-neutral-300">
                  Inspect Case
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Interactive Project Detail Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
