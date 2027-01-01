import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { EDUCATION, EXPERIENCE } from '../data/portfolio';

const EASE = [0.16, 1, 0.3, 1] as const;

export function Experience() {
  const timelineRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 55%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="experience"
      className="py-20 md:py-28 bg-[#E6EBDD]/35 border-y border-[#214D37]/10 scroll-mt-24"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        {/* Experience timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="lg:col-span-4"
          >
            <p className="font-mono-tech text-xs tracking-[0.09em] text-[#656960]">
              04. Experience
            </p>
            <h2 className="mt-4 text-3xl md:text-4xl font-semibold leading-[1.15] tracking-[-0.025em] text-[#173727] text-balance">
              My professional journey.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#656960] max-w-xs">
              Hands-on software engineering across product teams, freelance client
              delivery, and independent web applications.
            </p>
          </motion.div>

          <div className="lg:col-span-8">
            <ol ref={timelineRef} className="relative pl-7 md:pl-10 space-y-12">
              {/* Background static track */}
              <span
                aria-hidden="true"
                className="absolute left-0 top-0 bottom-0 w-px bg-[#214D37]/15"
              />
              {/* Animated scroll-drawn forest-to-gold timeline line */}
              <motion.span
                aria-hidden="true"
                style={{ scaleY: lineScaleY }}
                className="absolute left-0 top-0 bottom-0 w-[1.5px] origin-top bg-gradient-to-b from-[#214D37] via-[#214D37] to-[#B28A45]"
              />
              {EXPERIENCE.map((item, index) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.52, delay: index * 0.08, ease: EASE }}
                  className="relative"
                >
                  {/* Diamond Tibeb-inspired timeline marker */}
                  <motion.span
                    aria-hidden="true"
                    initial={{ scale: 0, rotate: 0 }}
                    whileInView={{ scale: 1, rotate: 45 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 20, delay: index * 0.1 }}
                    className={`absolute -left-[33px] md:-left-[45px] top-1.5 h-3 w-3 border ${
                      index === 0
                        ? 'bg-[#214D37] border-[#214D37]'
                        : 'bg-[#F8F6EF] border-[#B28A45]'
                    }`}
                  />

                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5">
                    <h3 className="text-xl font-semibold tracking-[-0.015em] text-[#173727]">
                      {item.role}
                    </h3>
                    <span className="font-mono-tech text-xs text-[#656960] tabular-nums whitespace-nowrap">
                      {item.period}
                    </span>
                  </div>

                  <p className="mt-1 text-sm font-medium text-[#214D37]">
                    {item.company}
                    <span aria-hidden="true" className="mx-2 text-[#B28A45]">·</span>
                    <span className="text-[#656960] font-normal">{item.location}</span>
                  </p>

                  <p className="mt-4 text-[15px] leading-[1.68] text-[#252822]/90">
                    {item.summary}
                  </p>

                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#656960]">
                    {item.responsibilities.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 rounded-full bg-[#B28A45] shrink-0"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>

        {/* Minimal Education block */}
        <motion.div
          id="education"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="mt-20 pt-14 border-t border-[#214D37]/14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start"
        >
          <div className="lg:col-span-4">
            <p className="font-mono-tech text-xs tracking-[0.09em] text-[#656960]">
              05. Education
            </p>
          </div>

          <div className="lg:col-span-8 flex flex-col sm:flex-row sm:items-start gap-5">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFFFFF] border border-[#214D37]/14 text-[#214D37] shrink-0">
              <GraduationCap className="w-5 h-5" />
            </span>
            <div>
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 className="text-xl font-semibold tracking-[-0.015em] text-[#173727]">
                  {EDUCATION.institution}
                </h3>
                <span className="font-mono-tech text-xs text-[#656960]">
                  {EDUCATION.status}
                </span>
              </div>
              <p className="mt-1 text-sm font-medium text-[#214D37]">
                {EDUCATION.program}
              </p>
              <p className="mt-3 text-[15px] leading-[1.68] text-[#656960] max-w-2xl">
                {EDUCATION.description}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
