import {useEffect, useState} from 'react';
import {ArrowUpRight, Layers, X} from 'lucide-react';
import type {ProjectItem} from '../data/portfolio';

interface ProjectModalProps {
  project: ProjectItem;
  onClose: () => void;
}

export function ProjectModal({project, onClose}: ProjectModalProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-white/[0.14] bg-[#0e0e0e] text-neutral-100 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/[0.09] bg-[#0e0e0e]/95 px-6 py-4 backdrop-blur-md">
          <div className="flex items-center gap-3 font-mono-tabular text-xs tracking-[0.1em] text-neutral-400">
            <span className="text-[#ef4444]">{project.number}</span>
            <span aria-hidden="true">/</span>
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span>{project.year}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="flex h-9 w-9 items-center justify-center border border-white/[0.12] text-neutral-300 transition-colors hover:border-white/30 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b91c1c]"
          >
            <X className="h-4 w-4" strokeWidth={1.6} />
          </button>
        </div>

        {/* Visual Mockup Banner */}
        <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/[0.09] bg-[#141414]">
          {!imgFailed ? (
            <img
              src={project.previewImage}
              alt={project.previewAlt}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#191010] via-[#0e0e0e] to-[#0b0b0b] p-8 text-center">
              <Layers className="mb-3 h-8 w-8 text-[#b91c1c]" strokeWidth={1.4} />
              <p className="font-display text-base font-medium text-neutral-200">
                {project.title}
              </p>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e0e] via-transparent to-transparent" />
        </div>

        {/* Modal Body */}
        <div className="space-y-8 p-6 sm:p-8">
          <div>
            <h3
              id="project-modal-title"
              className="font-display text-2xl font-semibold tracking-[-0.02em] text-white sm:text-3xl"
            >
              {project.title}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-neutral-300 sm:text-base">
              {project.summary}
            </p>
          </div>

          <div className="border-t border-white/[0.08] pt-6">
            <h4 className="font-mono-tabular text-xs tracking-[0.12em] text-neutral-400">
              System Architecture
            </h4>
            <p className="mt-3 text-sm leading-relaxed text-neutral-300">
              {project.architecture}
            </p>
          </div>

          <div className="border-t border-white/[0.08] pt-6">
            <h4 className="font-mono-tabular text-xs tracking-[0.12em] text-neutral-400">
              Engineering Highlights
            </h4>
            <ul className="mt-4 space-y-2.5">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-relaxed text-neutral-300"
                >
                  <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 bg-[#dc2626]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-5 border-t border-white/[0.08] pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="border border-white/[0.14] px-2.5 py-1 font-mono-tabular text-[11px] text-neutral-300"
                >
                  {tech}
                </span>
              ))}
            </div>

            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center justify-center gap-2 border border-white/20 bg-white/[0.04] px-5 py-2.5 text-xs font-medium tracking-[0.04em] text-white whitespace-nowrap shrink-0 transition-colors hover:border-[#dc2626] hover:bg-[#b91c1c]/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b91c1c]"
            >
              <span>{project.liveLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
