import React from 'react';
import { motion } from 'framer-motion';

interface BrandMarkProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
  ready?: boolean;
}

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Custom Ethiopian-minimalist brand identity lockup:
 * a woven Tibeb-inspired diamond seal enclosing the NT monogram paired with
 * crisp editorial "natnael." wordmark lettering.
 */
export function BrandMark({
  variant = 'light',
  compact = false,
  ready = true,
}: BrandMarkProps) {
  const isDark = variant === 'dark';

  return (
    <motion.a
      href="#top"
      aria-label="Natnael Tewodros home"
      initial={{ opacity: 0, y: -8 }}
      animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: -8 }}
      transition={{ duration: 0.45, ease: EASE }}
      className="group inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2"
    >
      {/* Rotating Tibeb diamond emblem */}
      <span className="relative inline-flex h-9 w-9 items-center justify-center shrink-0">
        <svg
          viewBox="0 0 40 40"
          className="absolute inset-0 h-full w-full transition-transform duration-500 ease-out group-hover:rotate-45"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="6.5"
            y="6.5"
            width="27"
            height="27"
            rx="5"
            transform="rotate(45 20 20)"
            fill={isDark ? '#214D37' : '#173727'}
            stroke={isDark ? '#D7BA7A' : '#B28A45'}
            strokeWidth="1.25"
          />
          <rect
            x="10.5"
            y="10.5"
            width="19"
            height="19"
            rx="3"
            transform="rotate(45 20 20)"
            stroke={isDark ? '#E6EBDD' : '#F8F6EF'}
            strokeOpacity="0.28"
            strokeWidth="0.75"
          />
        </svg>
        <span
          className={`relative z-10 text-[11px] font-bold tracking-[-0.04em] leading-none ${
            isDark ? 'text-[#F8F6EF]' : 'text-[#F8F6EF]'
          }`}
        >
          NT
        </span>
      </span>

      {/* Distinctive editorial wordmark */}
      {!compact && (
        <span className="inline-flex items-baseline gap-0.5 text-[18px] font-bold tracking-[-0.035em] leading-none">
          <span className={isDark ? 'text-[#F8F6EF]' : 'text-[#173727]'}>
            natnael
          </span>
          <span
            className={`inline-block h-1.5 w-1.5 rounded-full ml-0.5 mb-[2px] transition-transform duration-300 group-hover:scale-125 ${
              isDark ? 'bg-[#D7BA7A]' : 'bg-[#B28A45]'
            }`}
            aria-hidden="true"
          />
          <span
            className={`ml-1.5 hidden sm:inline font-ethiopic text-[11px] font-medium tracking-normal transition-colors duration-200 ${
              isDark
                ? 'text-[#D7BA7A]/80 group-hover:text-[#D7BA7A]'
                : 'text-[#656960] group-hover:text-[#214D37]'
            }`}
          >
            ናትናኤል
          </span>
        </span>
      )}
    </motion.a>
  );
}
