import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github, Layers } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import {
  filterProjects,
  getProjectCounts,
  type ProjectFilter,
} from '../utils/portfolio';
import { ProjectPlate } from './ProjectPlate';
import { ProjectModal } from './ProjectModal';

const EASE = [0.16, 1, 0.3, 1] as const;

const FILTER_OPTIONS: { value: ProjectFilter; label: string }[] = [
  { value: 'all', label: 'All Work' },
  { value: 'independent', label: 'Independent' },
  { value: 'contributed', label: 'Contributed' },
];

export function Projects() {
  const [filter, setFilter] = useState<ProjectFilter>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const counts = getProjectCounts(PROJECTS);
  const visibleProjects = filterProjects(PROJECTS, filter);

  return (
    <section id="projects" className="py-20 md:py-28 scroll-mt-24">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        {/* Section header + interactive segmented filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="max-w-xl"
          >
            <p className="font-mono-tech text-xs tracking-[0.09em] text-[#656960]">
              03. Selected Work
            </p>
            <h2 className="mt-4 text-3xl md:text-4xl font-semibold leading-[1.15] tracking-[-0.025em] text-[#173727] text-balance">
              Things I&apos;ve built.
            </h2>
          </motion.div>

          <div
            role="tablist"
            aria-label="Filter projects by scope"
            className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#E6EBDD]/75 border border-[#214D37]/10 self-start md:self-auto"
          >
            {FILTER_OPTIONS.map((option) => {
              const active = filter === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(option.value)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#FFFFFF] text-[#173727] shadow-xs'
                      : 'text-[#656960] hover:text-[#173727]'
                  }`}
                >
                  {option.label}{' '}
                  <span className="font-mono-tech text-[11px] opacity-75">
                    ({counts[option.value]})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Project showcase grid */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {visibleProjects.map((project, index) => {
            const isFeatured = filter === 'all' && index === 0;
            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.5, delay: index * 0.06, ease: EASE }}
                whileHover={{ y: -4 }}
                className={`group rounded-2xl bg-[#FFFFFF] border border-[#214D37]/12 overflow-hidden transition-colors duration-200 hover:border-[#214D37]/30 flex flex-col ${
                  isFeatured ? 'lg:col-span-2 lg:grid lg:grid-cols-12 lg:items-stretch' : ''
                }`}
              >
                {/* Live full-page animated browser showcase */}
                <div className={isFeatured ? 'lg:col-span-7' : ''}>
                  <ProjectPlate
                    project={project}
                    featured={isFeatured}
                    onExpand={setSelectedProject}
                  />
                </div>

                {/* Editorial content body */}
                <div
                  className={`flex flex-col justify-between p-7 md:p-8 ${
                    isFeatured ? 'lg:col-span-5 lg:p-9' : 'flex-1'
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#656960] font-mono-tech">
                      <span className="text-[#214D37] font-medium">
                        {project.category}
                      </span>
                      <span aria-hidden="true" className="text-[#B28A45]">·</span>
                      <span>{project.role}</span>
                    </div>

                    <h3 className="mt-3 text-2xl md:text-[26px] font-semibold tracking-[-0.02em] text-[#173727]">
                      {project.name}
                    </h3>

                    <p className="mt-3 text-[15px] leading-[1.68] text-[#252822]/85">
                      {project.summary}
                    </p>

                    <ul className="mt-5 space-y-2 text-sm text-[#656960]">
                      {project.responsibilities.slice(0, isFeatured ? 4 : 3).map((item) => (
                        <li key={item} className="flex items-start gap-2.5 leading-relaxed">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 rounded-full bg-[#B28A45] shrink-0"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 pt-5 border-t border-[#214D37]/10">
                    {/* Zero-pill technology metadata */}
                    <p className="text-xs font-mono-tech text-[#656960] leading-relaxed">
                      {project.technologies.join(' · ')}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center gap-3.5">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/link inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium text-[#F8F6EF] bg-[#214D37] rounded-lg hover:bg-[#173727] transition-colors duration-200 whitespace-nowrap"
                      >
                        <span>View project</span>
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                      </a>

                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        aria-label={`Read details about ${project.name}`}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium text-[#173727] border border-[#214D37]/25 rounded-lg hover:border-[#214D37] hover:bg-[#E6EBDD]/50 transition-colors duration-200 whitespace-nowrap cursor-pointer"
                      >
                        <Layers className="w-3.5 h-3.5" />
                        <span>Full preview</span>
                      </button>

                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#656960] hover:text-[#173727] transition-colors whitespace-nowrap"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>Source</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        <p className="mt-8 text-xs text-[#656960] font-mono-tech">
          Actual captures from the live deployed platforms. Hover any frame to pause its auto-scroll, or click Full preview to scroll the entire page manually.
        </p>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
