import React from 'react';
import { motion } from 'framer-motion';
import { SITE_PROFILE } from '../data/portfolio';
import { BunaIllustration } from './EthiopianMotifs';

const EASE = [0.16, 1, 0.3, 1] as const;

export function About() {
  return (
    <section id="about" className="py-20 md:py-28 scroll-mt-24">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left heading & cultural coffee illustration */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="lg:col-span-5"
          >
            <p className="font-mono-tech text-xs tracking-[0.09em] text-[#656960]">
              01. About Me
            </p>
            <h2 className="mt-4 text-3xl md:text-4xl font-semibold leading-[1.15] tracking-[-0.025em] text-[#173727] text-balance">
              Building with curiosity and purpose.
            </h2>

            <p className="mt-4 font-ethiopic text-base text-[#214D37]">
              {SITE_PROFILE.aboutAmharic}
            </p>

            {/* Minimalist Ethiopian coffee illustration block */}
            <figure className="mt-10 pt-8 border-t border-[#214D37]/12 flex flex-col items-start">
              <BunaIllustration />
              <figcaption className="mt-4 text-sm italic text-[#656960] max-w-xs leading-relaxed">
                {SITE_PROFILE.bunaCaption}
              </figcaption>
            </figure>
          </motion.div>

          {/* Right narrative prose & factual engineering facts */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.1, ease: EASE }}
            className="lg:col-span-7 lg:pt-9"
          >
            <div className="space-y-6 text-base md:text-[17px] leading-[1.75] text-[#252822]/90 max-w-2xl">
              {SITE_PROFILE.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Clean unboxed editorial summary row (strictly factual, no fake metrics) */}
            <dl className="mt-12 pt-8 border-t border-[#214D37]/12 grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <dt className="font-mono-tech text-[11px] tracking-[0.06em] text-[#656960]">
                  Current Role
                </dt>
                <dd className="mt-1.5 text-sm font-semibold text-[#173727]">
                  Muya Technologies
                </dd>
              </div>
              <div>
                <dt className="font-mono-tech text-[11px] tracking-[0.06em] text-[#656960]">
                  Experience
                </dt>
                <dd className="mt-1.5 text-sm font-semibold text-[#173727] tabular-nums">
                  2+ Years Full-Stack
                </dd>
              </div>
              <div>
                <dt className="font-mono-tech text-[11px] tracking-[0.06em] text-[#656960]">
                  Based In
                </dt>
                <dd className="mt-1.5 text-sm font-semibold text-[#173727]">
                  Addis Ababa, ET
                </dd>
              </div>
            </dl>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
