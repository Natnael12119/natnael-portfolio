import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, Download } from 'lucide-react';
import { SITE_PROFILE } from '../data/portfolio';
import { downloadCvFile } from '../utils/downloadCv';
import { HeroHighlandsArt, TibebHeroPattern } from './EthiopianMotifs';

const EASE = [0.16, 1, 0.3, 1] as const;

interface HeroProps {
  ready?: boolean;
}

export function Hero({ ready = true }: HeroProps) {
  const [activeGreeting, setActiveGreeting] = useState<'amharic' | 'english'>('amharic');
  const [portraitError, setPortraitError] = useState(false);
  const [downloadingCv, setDownloadingCv] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  const handleDownloadCv = async () => {
    setDownloadingCv(true);
    try {
      await downloadCvFile(SITE_PROFILE.cvPath, SITE_PROFILE.cvDownloadName);
    } finally {
      window.setTimeout(() => setDownloadingCv(false), 900);
    }
  };

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 36]);
  const patternY = useTransform(scrollYProgress, [0, 1], [0, -24]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveGreeting((prev) => (prev === 'amharic' ? 'english' : 'amharic'));
    }, 2800);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      ref={heroRef}
      id="top"
      className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24 lg:pt-40 lg:pb-28"
    >
      {/* Subtle animated Tibeb geometric lattice with scroll depth */}
      <motion.div
        style={{ y: patternY }}
        className="pointer-events-none absolute -top-12 -right-24 w-[460px] h-[460px] md:w-[680px] md:h-[680px] opacity-90"
      >
        <TibebHeroPattern className="w-full h-full" />
      </motion.div>

      <div className="relative z-10 mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
          {/* Left editorial column */}
          <div className="lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="font-mono-tech text-[12px] tracking-[0.09em] text-[#214D37] flex flex-wrap items-center gap-x-2.5 gap-y-1"
            >
              <span>Software Engineer</span>
              <span aria-hidden="true" className="text-[#B28A45]">·</span>
              <span>{SITE_PROFILE.location}</span>
            </motion.p>

            {/* Kinetic masked header text with bilingual ሰላም · Hello greeting */}
            <h1 className="mt-6 text-[clamp(2.45rem,5.1vw,4.15rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#173727] text-balance">
              <span className="block overflow-hidden pb-1">
                <motion.span
                  initial={{ y: '108%', opacity: 0 }}
                  animate={ready ? { y: '0%', opacity: 1 } : { y: '108%', opacity: 0 }}
                  transition={{ duration: 0.65, delay: 0.06, ease: EASE }}
                  className="inline-flex flex-wrap items-baseline gap-x-3 gap-y-1"
                >
                  <span
                    className={`relative font-ethiopic font-semibold transition-colors duration-500 ${
                      activeGreeting === 'amharic' ? 'text-[#214D37]' : 'text-[#656960]'
                    }`}
                  >
                    {SITE_PROFILE.heroHeadingAmharic}
                    {activeGreeting === 'amharic' && (
                      <motion.span
                        layoutId="hero-greeting-underline"
                        transition={{ duration: 0.45, ease: EASE }}
                        className="absolute inset-x-0 -bottom-0.5 h-[3px] rounded-full bg-[#B28A45]"
                      />
                    )}
                  </span>

                  <span
                    aria-hidden="true"
                    className="font-light text-[#B28A45]/75 text-[0.78em]"
                  >
                    /
                  </span>

                  <span
                    className={`relative transition-colors duration-500 ${
                      activeGreeting === 'english' ? 'text-[#214D37]' : 'text-[#656960]'
                    }`}
                  >
                    {SITE_PROFILE.heroHeadingEnglish},
                    {activeGreeting === 'english' && (
                      <motion.span
                        layoutId="hero-greeting-underline"
                        transition={{ duration: 0.45, ease: EASE }}
                        className="absolute inset-x-0 -bottom-0.5 h-[3px] rounded-full bg-[#B28A45]"
                      />
                    )}
                  </span>
                </motion.span>
              </span>

              <span className="block overflow-hidden pb-1 mt-1">
                <motion.span
                  initial={{ y: '108%', opacity: 0 }}
                  animate={ready ? { y: '0%', opacity: 1 } : { y: '108%', opacity: 0 }}
                  transition={{ duration: 0.68, delay: 0.16, ease: EASE }}
                  className="block"
                >
                  {SITE_PROFILE.heroHeadingMain}
                </motion.span>
              </span>
            </h1>

            <div className="overflow-hidden mt-2.5">
              <motion.p
                initial={{ y: '100%', opacity: 0 }}
                animate={ready ? { y: '0%', opacity: 1 } : { y: '100%', opacity: 0 }}
                transition={{ duration: 0.62, delay: 0.25, ease: EASE }}
                className="text-[clamp(1.6rem,3vw,2.4rem)] font-medium leading-[1.16] tracking-[-0.02em] text-[#656960] text-balance"
              >
                {SITE_PROFILE.heroHeadingSub}
              </motion.p>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ duration: 0.55, delay: 0.34, ease: EASE }}
              className="mt-7 max-w-xl text-base md:text-[17px] leading-[1.68] text-[#252822]/85"
            >
              {SITE_PROFILE.heroSupporting}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ duration: 0.5, delay: 0.42, ease: EASE }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <motion.a
                href="#projects"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.18, ease: EASE }}
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-medium text-[#F8F6EF] bg-[#214D37] rounded-lg hover:bg-[#173727] transition-colors duration-200 whitespace-nowrap"
              >
                <span>Explore my work</span>
                <ArrowDownRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </motion.a>

              <motion.button
                type="button"
                onClick={handleDownloadCv}
                disabled={downloadingCv}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.18, ease: EASE }}
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-medium text-[#173727] bg-transparent border border-[#214D37]/28 rounded-lg hover:border-[#214D37] hover:bg-[#E6EBDD]/60 transition-colors duration-200 whitespace-nowrap cursor-pointer disabled:opacity-70"
              >
                <Download className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5" />
                <span>{downloadingCv ? 'Downloading CV…' : 'Download CV'}</span>
              </motion.button>
            </motion.div>

            {/* Quiet availability and roots line */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={ready ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.52, ease: EASE }}
              className="mt-10 pt-6 border-t border-[#214D37]/12 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-x-3.5 gap-y-1.5 text-xs text-[#656960] font-mono-tech"
            >
              <span className="text-[#214D37] font-medium whitespace-nowrap">
                {SITE_PROFILE.availability}
              </span>
              <span aria-hidden="true" className="hidden sm:inline text-[#B28A45]">·</span>
              <span className="whitespace-nowrap">Muya Technologies</span>
              <span aria-hidden="true" className="hidden sm:inline text-[#B28A45]">·</span>
              <span className="whitespace-nowrap">{SITE_PROFILE.tagline}</span>
            </motion.div>
          </div>

          {/* Right animated illustrated portrait card */}
          <motion.div
            style={{ y: portraitY }}
            initial={{ opacity: 0, y: 26, scale: 0.96 }}
            animate={
              ready
                ? { opacity: 1, y: 0, scale: 1 }
                : { opacity: 0, y: 26, scale: 0.96 }
            }
            transition={{ duration: 0.75, delay: 0.22, ease: EASE }}
            className="lg:col-span-5"
          >
            {!portraitError ? (
              <div className="relative mx-auto max-w-[390px] lg:ml-auto lg:mr-0">
                {/* Offset geometric gold accent frame */}
                <div
                  aria-hidden="true"
                  className="animate-gentle-float absolute -inset-2.5 rounded-[22px] border border-[#B28A45]/35 pointer-events-none"
                />

                <div className="group relative overflow-hidden rounded-2xl bg-[#E6EBDD] border border-[#214D37]/14 shadow-sm">
                  <div className="flex items-center justify-between px-5 py-3 border-b border-[#214D37]/10 bg-[#F8F6EF]/80">
                    <span className="font-mono-tech text-[11px] tracking-[0.06em] text-[#214D37]">
                      Natnael Tewodros
                    </span>
                    <span className="font-mono-tech text-[11px] text-[#656960]">
                      Addis Ababa, ET
                    </span>
                  </div>

                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#E6EBDD]">
                    <img
                      src={SITE_PROFILE.portraitImage}
                      alt={SITE_PROFILE.portraitAlt}
                      referrerPolicy="no-referrer"
                      onError={() => setPortraitError(true)}
                      className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                    {/* Minimal highlands contour silhouette along lower edge */}
                    <svg
                      viewBox="0 0 360 44"
                      className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-auto"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M0 32 L54 18 L112 22 L176 12 L238 24 L298 14 L360 22 L360 44 L0 44 Z"
                        fill="#173727"
                        fillOpacity="0.88"
                      />
                      <path
                        d="M0 32 L54 18 L112 22 L176 12 L238 24 L298 14 L360 22"
                        stroke="#B28A45"
                        strokeOpacity="0.72"
                        strokeWidth="1.2"
                      />
                    </svg>
                  </div>

                  <div className="px-5 py-3.5 bg-[#173727] text-[#F8F6EF] flex items-center justify-between gap-3">
                    <span className="font-ethiopic text-xs sm:text-[13px] text-[#E6EBDD]">
                      የኢትዮጵያ መሠረት · ዓለም አቀፍ ምህንድስና
                    </span>
                    <span className="font-mono-tech text-[10px] text-[#D7BA7A] whitespace-nowrap">
                      9.0054° N
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <HeroHighlandsArt />
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
