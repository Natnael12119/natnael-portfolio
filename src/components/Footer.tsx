import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { SITE_PROFILE } from '../data/portfolio';
import { getCopyrightYear } from '../utils/portfolio';
import { FooterHighlandsArt, TibebBand } from './EthiopianMotifs';
import { BrandMark } from './BrandMark';

const EASE = [0.16, 1, 0.3, 1] as const;

export function Footer() {
  const year = getCopyrightYear();

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative pt-6 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, ease: EASE }}
      >
        <FooterHighlandsArt />
      </motion.div>

      <div className="bg-[#173727] text-[#F8F6EF]">
        <TibebBand className="opacity-55" />

        <div className="mx-auto max-w-6xl px-6 md:px-10 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <BrandMark variant="dark" compact />
            <span className="text-base font-bold tracking-[-0.03em] text-[#F8F6EF]">
              natnael<span className="text-[#D7BA7A]">.</span>
            </span>
            <span aria-hidden="true" className="text-[#D7BA7A]/60">·</span>
            <p className="text-sm text-[#E6EBDD]/82">{SITE_PROFILE.footerNote}</p>
            <span aria-hidden="true" className="text-[#D7BA7A]/60">·</span>
            <p className="font-mono-tech text-xs text-[#E6EBDD]/70 tabular-nums">
              © {year} {SITE_PROFILE.fullName}
            </p>
          </div>

          <button
            type="button"
            onClick={handleBackToTop}
            aria-label="Back to top"
            className="group inline-flex items-center gap-2 text-xs font-mono-tech tracking-[0.06em] text-[#E6EBDD] hover:text-[#D7BA7A] transition-colors whitespace-nowrap cursor-pointer"
          >
            <span>Back to top</span>
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#E6EBDD]/25 group-hover:border-[#D7BA7A] transition-colors">
              <ArrowUp className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
