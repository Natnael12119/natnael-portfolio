import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { formatDisplayHost } from '../utils/portfolio';
import { TibebBand } from './EthiopianMotifs';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const EASE = [0.16, 1, 0.3, 1] as const;

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;

    closeButtonRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#173727]/60 backdrop-blur-[3px]"
          />

          {/* Modal panel */}
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.98 }}
            transition={{ duration: 0.28, ease: EASE }}
            className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#F8F6EF] border border-[#214D37]/18 shadow-2xl"
          >
            <div className="p-6 sm:p-8 pb-5 flex items-start justify-between gap-4">
              <div>
                <p className="font-mono-tech text-xs tracking-[0.08em] text-[#656960]">
                  Project {project.number} · {project.category}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-2 text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#173727]"
                >
                  {project.name}
                </h3>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#214D37]/18 text-[#173727] hover:bg-[#E6EBDD] transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <TibebBand className="opacity-70" />

            <div className="p-6 sm:p-8 space-y-6">
              {/* Interactive scrollable full-platform screenshot viewer */}
              {project.image && (
                <div>
                  <div className="rounded-xl overflow-hidden border border-[#214D37]/16 bg-[#FFFFFF] shadow-sm">
                    <div className="h-9 px-3.5 flex items-center justify-between gap-3 bg-[#E6EBDD]/65 border-b border-[#214D37]/12">
                      <div className="flex items-center gap-1.5" aria-hidden="true">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#214D37]/30" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[#B28A45]/55" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[#214D37]/20" />
                      </div>
                      <span className="font-mono-tech text-[11px] text-[#214D37] truncate">
                        {formatDisplayHost(project.liveUrl)}
                      </span>
                      <span className="font-mono-tech text-[10px] text-[#656960] whitespace-nowrap">
                        Scroll to explore
                      </span>
                    </div>
                    <div className="max-h-[420px] overflow-y-auto bg-[#FFFFFF]">
                      <img
                        src={project.image}
                        alt={`Full page capture of ${project.name}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-auto block"
                      />
                    </div>
                  </div>
                </div>
              )}

              <p className="text-base leading-[1.72] text-[#252822]">
                {project.description}
              </p>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y border-[#214D37]/12">
                <div>
                  <dt className="font-mono-tech text-[11px] tracking-[0.06em] text-[#656960]">
                    Role
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[#173727]">
                    {project.role}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono-tech text-[11px] tracking-[0.06em] text-[#656960]">
                    Deployment
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[#173727]">
                    {project.deployment ?? 'Production Web'} ({formatDisplayHost(project.liveUrl)})
                  </dd>
                </div>
              </dl>

              <div>
                <h4 className="font-mono-tech text-xs tracking-[0.06em] text-[#656960]">
                  Key Contributions &amp; Features
                </h4>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#252822]/90">
                  {project.responsibilities.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 rounded-full bg-[#B28A45] shrink-0"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-mono-tech text-xs tracking-[0.06em] text-[#656960]">
                  Stack &amp; Infrastructure
                </h4>
                <p className="mt-2 text-sm font-mono-tech text-[#173727] leading-relaxed">
                  {project.technologies.join(' · ')}
                </p>
              </div>

              <div className="pt-4 border-t border-[#214D37]/12 flex flex-wrap items-center justify-between gap-4">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#F8F6EF] bg-[#214D37] rounded-lg hover:bg-[#173727] transition-colors"
                >
                  <span>Visit live project</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 text-sm font-medium text-[#656960] hover:text-[#173727] transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
