import React from 'react';
import { motion } from 'framer-motion';
import { Cloud, Database, Layout, Server, Wrench } from 'lucide-react';
import { SKILL_GROUPS, TOOLS_WORKFLOW } from '../data/portfolio';

const EASE = [0.16, 1, 0.3, 1] as const;

const GROUP_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  frontend: Layout,
  backend: Server,
  databases: Database,
  cloud: Cloud,
};

export function Expertise() {
  return (
    <section
      id="expertise"
      className="py-20 md:py-28 bg-[#E6EBDD]/45 border-y border-[#214D37]/10 scroll-mt-24"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="max-w-2xl"
        >
          <p className="font-mono-tech text-xs tracking-[0.09em] text-[#656960]">
            02. What I Do
          </p>
          <h2 className="mt-4 text-3xl md:text-4xl font-semibold leading-[1.15] tracking-[-0.025em] text-[#173727] text-balance">
            From interface to infrastructure.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#656960]">
            Practical tools and technologies I work with across frontend applications,
            backend services, relational databases, and production deployments.
          </p>
        </motion.div>

        {/* Four distinct skill categories (no progress bars, no percentages) */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {SKILL_GROUPS.map((group, index) => {
            const Icon = GROUP_ICONS[group.id] ?? Layout;
            return (
              <motion.article
                key={group.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.06, ease: EASE }}
                className="group rounded-2xl bg-[#FFFFFF] border border-[#214D37]/12 p-7 md:p-8 transition-colors duration-200 hover:border-[#214D37]/30"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#E6EBDD] text-[#214D37] transition-colors duration-200 group-hover:bg-[#214D37] group-hover:text-[#F8F6EF]">
                      <Icon className="w-5 h-5" />
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold tracking-[-0.015em] text-[#173727]">
                        {group.title}
                      </h3>
                    </div>
                  </div>
                  <span className="font-mono-tech text-xs text-[#656960] pt-1">
                    {group.number}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#656960]">
                  {group.subtitle}
                </p>

                <ul
                  aria-label={`${group.title} technologies`}
                  className="mt-6 pt-5 border-t border-[#214D37]/10 grid grid-cols-2 gap-x-4 gap-y-2.5"
                >
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="text-sm text-[#252822] flex items-center gap-2 transition-colors duration-150 hover:text-[#214D37]"
                    >
                      <span
                        aria-hidden="true"
                        className="h-1 w-1 rounded-full bg-[#B28A45] shrink-0"
                      />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>

        {/* Tools & workflow strip */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.15, ease: EASE }}
          className="mt-10 pt-8 border-t border-[#214D37]/14 flex flex-col md:flex-row md:items-center justify-between gap-5"
        >
          <div className="flex items-center gap-2.5 text-[#173727]">
            <Wrench className="w-4 h-4 text-[#B28A45]" />
            <span className="font-mono-tech text-xs tracking-[0.06em] font-medium">
              Tools & AI-Assisted Workflow
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-[#252822]">
            {TOOLS_WORKFLOW.map((tool, idx) => (
              <React.Fragment key={tool}>
                <span className="transition-colors duration-150 hover:text-[#214D37]">
                  {tool}
                </span>
                {idx < TOOLS_WORKFLOW.length - 1 && (
                  <span aria-hidden="true" className="text-[#B28A45]/75">
                    ·
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
