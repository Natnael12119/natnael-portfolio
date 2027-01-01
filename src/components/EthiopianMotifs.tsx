import React from 'react';

interface MotifProps {
  className?: string;
}

/**
 * Subtle repeating geometric divider inspired by woven Ethiopian Tibeb textile borders.
 */
export function TibebBand({ className = '' }: MotifProps) {
  return (
    <div className={`w-full overflow-hidden ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 1200 18"
        className="w-full h-[18px] block"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <pattern
            id="tibeb-unit"
            width="48"
            height="18"
            patternUnits="userSpaceOnUse"
          >
            <line x1="0" y1="2" x2="48" y2="2" stroke="#214D37" strokeOpacity="0.2" strokeWidth="0.75" />
            <line x1="0" y1="16" x2="48" y2="16" stroke="#214D37" strokeOpacity="0.2" strokeWidth="0.75" />
            <path
              d="M24 4.5 L29 9 L24 13.5 L19 9 Z"
              stroke="#B28A45"
              strokeOpacity="0.7"
              strokeWidth="0.9"
            />
            <path
              d="M24 7 L26 9 L24 11 L22 9 Z"
              fill="#214D37"
              fillOpacity="0.65"
            />
            <path
              d="M0 9 L5 9 M43 9 L48 9"
              stroke="#214D37"
              strokeOpacity="0.32"
              strokeWidth="0.9"
            />
            <path
              d="M12 6 L14 9 L12 12 L10 9 Z"
              fill="#B28A45"
              fillOpacity="0.35"
            />
            <path
              d="M36 6 L38 9 L36 12 L34 9 Z"
              fill="#B28A45"
              fillOpacity="0.35"
            />
          </pattern>
        </defs>
        <rect width="1200" height="18" fill="url(#tibeb-unit)" />
      </svg>
    </div>
  );
}

/**
 * Architectural hero lattice inspired by Tibeb textile weaves.
 * Moves gently via CSS transform and stops automatically under prefers-reduced-motion.
 */
export function TibebHeroPattern({ className = '' }: MotifProps) {
  return (
    <div
      className={`pointer-events-none select-none overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <div className="animate-tibeb-drift w-[115%] h-[115%] -translate-x-2 -translate-y-2">
        <svg viewBox="0 0 640 640" className="w-full h-full" fill="none">
          <defs>
            <pattern
              id="tibeb-lattice"
              width="64"
              height="64"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M32 4 L60 32 L32 60 L4 32 Z"
                stroke="#214D37"
                strokeOpacity="0.09"
                strokeWidth="0.85"
              />
              <path
                d="M32 16 L48 32 L32 48 L16 32 Z"
                stroke="#B28A45"
                strokeOpacity="0.16"
                strokeWidth="0.8"
              />
              <path
                d="M32 27 L37 32 L32 37 L27 32 Z"
                fill="#214D37"
                fillOpacity="0.08"
              />
              <path
                d="M0 32 H16 M48 32 H64 M32 0 V16 M32 48 V64"
                stroke="#214D37"
                strokeOpacity="0.06"
                strokeWidth="0.7"
              />
            </pattern>
            <radialGradient id="tibeb-fade" cx="65%" cy="40%" r="60%">
              <stop offset="0%" stopColor="white" stopOpacity="1" />
              <stop offset="70%" stopColor="white" stopOpacity="0.45" />
              <stop offset="100%" stopColor="white" stopOpacity="0" />
            </radialGradient>
            <mask id="tibeb-mask">
              <rect width="640" height="640" fill="url(#tibeb-fade)" />
            </mask>
          </defs>
          <rect
            width="640"
            height="640"
            fill="url(#tibeb-lattice)"
            mask="url(#tibeb-mask)"
          />
        </svg>
      </div>
    </div>
  );
}

/**
 * Minimalist Ethiopian highlands ridge card illustration for the Hero column.
 */
export function HeroHighlandsArt({ className = '' }: MotifProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl bg-[#E6EBDD]/70 hairline-box ${className}`}
    >
      <div className="flex items-center justify-between px-6 pt-5 pb-3 border-b border-[#214D37]/10">
        <span className="font-mono-tech text-[11px] tracking-[0.08em] text-[#214D37]">
          Ethiopian Roots
        </span>
        <span className="font-mono-tech text-[11px] text-[#656960]">
          9.0054° N, 38.7636° E
        </span>
      </div>

      <svg
        viewBox="0 0 480 340"
        className="w-full h-auto block"
        fill="none"
        role="img"
        aria-label="Minimalist illustration of the Ethiopian highlands"
      >
        <defs>
          <linearGradient id="sky-warm" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F8F6EF" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#E6EBDD" stopOpacity="0.65" />
          </linearGradient>
          <linearGradient id="ridge-far" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#214D37" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#214D37" stopOpacity="0.06" />
          </linearGradient>
          <linearGradient id="ridge-mid" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#214D37" stopOpacity="0.46" />
            <stop offset="100%" stopColor="#214D37" stopOpacity="0.30" />
          </linearGradient>
          <linearGradient id="ridge-near" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#173727" stopOpacity="0.94" />
            <stop offset="100%" stopColor="#173727" stopOpacity="1" />
          </linearGradient>
        </defs>

        <rect width="480" height="340" fill="url(#sky-warm)" />

        {/* Subtle geometric contour rings */}
        <circle cx="336" cy="108" r="56" stroke="#B28A45" strokeOpacity="0.28" strokeWidth="0.9" />
        <circle cx="336" cy="108" r="36" fill="#B28A45" fillOpacity="0.2" />
        <circle cx="336" cy="108" r="20" fill="#B28A45" fillOpacity="0.42" />

        {/* Subtle meridian guides */}
        <line x1="60" y1="24" x2="60" y2="300" stroke="#214D37" strokeOpacity="0.07" strokeDasharray="3 4" />
        <line x1="240" y1="24" x2="240" y2="300" stroke="#214D37" strokeOpacity="0.07" strokeDasharray="3 4" />
        <line x1="420" y1="24" x2="420" y2="300" stroke="#214D37" strokeOpacity="0.07" strokeDasharray="3 4" />

        {/* Distant plateau (Ethiopian amba flat-topped ridge) */}
        <path
          d="M0 218 L68 176 L112 174 L148 164 L204 164 L236 186 L296 172 L346 154 L402 156 L444 178 L480 166 L480 340 L0 340 Z"
          fill="url(#ridge-far)"
        />

        {/* Mid layered escarpment */}
        <path
          d="M0 238 L52 214 L120 202 L168 212 L222 192 L286 194 L334 218 L398 198 L452 210 L480 202 L480 340 L0 340 Z"
          fill="url(#ridge-mid)"
        />

        {/* Gold ridge contour accent line */}
        <path
          d="M0 264 L72 246 L140 242 L212 222 L262 226 L318 248 L382 230 L438 240 L480 228"
          stroke="#B28A45"
          strokeOpacity="0.72"
          strokeWidth="1.25"
        />

        {/* Foreground ridge */}
        <path
          d="M0 272 L64 252 L144 250 L216 232 L274 240 L328 258 L392 238 L448 248 L480 236 L480 340 L0 340 Z"
          fill="url(#ridge-near)"
        />

        {/* Minimal Tibeb stitch along the bottom base */}
        <g stroke="#B28A45" strokeOpacity="0.62" strokeWidth="1">
          <path d="M24 316 L30 322 L24 328 L18 322 Z" />
          <path d="M48 316 L54 322 L48 328 L42 322 Z" />
          <path d="M72 316 L78 322 L72 328 L66 322 Z" />
          <line x1="90" y1="322" x2="456" y2="322" strokeOpacity="0.3" />
        </g>

        <text
          x="24"
          y="296"
          fill="#F8F6EF"
          fillOpacity="0.92"
          fontSize="11"
          fontFamily="IBM Plex Mono, monospace"
          letterSpacing="0.06em"
        >
          ADDIS ABABA · 2,355M ELEVATION
        </text>
      </svg>

      <div className="px-6 py-4 bg-[#FFFFFF]/70 border-t border-[#214D37]/10 flex items-center justify-between gap-4">
        <span className="font-ethiopic text-sm font-medium text-[#214D37]">
          የኢትዮጵያ መሠረት · ዓለም አቀፍ ምህንድስና
        </span>
        <span className="font-mono-tech text-[11px] text-[#656960] whitespace-nowrap">
          Global Engineering
        </span>
      </div>
    </div>
  );
}

/**
 * Small minimalist line-art illustration of a traditional Ethiopian jebena and cini cup.
 */
export function BunaIllustration({ className = '' }: MotifProps) {
  return (
    <svg
      viewBox="0 0 180 148"
      className={`w-44 h-auto ${className}`}
      fill="none"
      role="img"
      aria-label="Minimalist illustration of an Ethiopian jebena coffee pot and cini cup"
    >
      {/* Subtle circular backdrop */}
      <circle cx="88" cy="76" r="56" fill="#E6EBDD" fillOpacity="0.7" />
      <circle cx="88" cy="76" r="56" stroke="#214D37" strokeOpacity="0.12" strokeWidth="1" />

      {/* Delicate animated steam arcs */}
      <path
        d="M126 68 C123 61, 130 57, 127 50"
        stroke="#B28A45"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeOpacity="0.8"
        className="animate-steam-1"
      />
      <path
        d="M134 71 C131 64, 138 60, 135 54"
        stroke="#B28A45"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeOpacity="0.55"
        className="animate-steam-2"
      />

      {/* Serving tray hairline */}
      <line x1="28" y1="118" x2="152" y2="118" stroke="#214D37" strokeWidth="1.4" strokeLinecap="round" />
      <line x1="42" y1="122" x2="138" y2="122" stroke="#B28A45" strokeWidth="1" strokeLinecap="round" strokeOpacity="0.7" />

      {/* Traditional Jebena clay carafe */}
      {/* Base ring */}
      <path d="M56 118 H88" stroke="#214D37" strokeWidth="2.2" strokeLinecap="round" />
      {/* Round lower body */}
      <path
        d="M52 94 C52 74, 62 66, 65 58 L65 36 C65 32, 68 29, 72 29 C76 29, 79 32, 79 36 L79 58 C82 66, 92 74, 92 94 C92 108, 84 117, 72 117 C60 117, 52 108, 52 94 Z"
        fill="#214D37"
        fillOpacity="0.95"
        stroke="#173727"
        strokeWidth="1.4"
      />
      {/* Jebena spout */}
      <path
        d="M84 74 C92 70, 99 63, 102 52 C102.5 50, 105 50.5, 104 53 C101 66, 95 76, 87 82"
        fill="#214D37"
        stroke="#173727"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      {/* Jebena handle */}
      <path
        d="M65 50 C50 51, 43 63, 46 76 C48 84, 52 88, 56 89"
        stroke="#214D37"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      {/* Decorative woven gold neck bands */}
      <line x1="65" y1="42" x2="79" y2="42" stroke="#B28A45" strokeWidth="1.4" />
      <line x1="65" y1="53" x2="79" y2="53" stroke="#B28A45" strokeWidth="1.1" strokeOpacity="0.8" />
      <path d="M72 86 L76 90 L72 94 L68 90 Z" stroke="#B28A45" strokeWidth="1.1" />
      {/* Clay stopper lid */}
      <ellipse cx="72" cy="28" rx="6" ry="2.5" fill="#B28A45" />
      <circle cx="72" cy="24" r="2.2" fill="#214D37" />

      {/* Handleless Cini coffee cup */}
      <path
        d="M114 91 H144 L140 112 C139 115.5, 136 117.5, 132 117.5 H126 C122 117.5, 119 115.5, 118 112 L114 91 Z"
        fill="#F8F6EF"
        stroke="#214D37"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Gold & green rim bands on cini */}
      <line x1="115" y1="96" x2="143" y2="96" stroke="#B28A45" strokeWidth="1.4" />
      <line x1="116" y1="100" x2="142" y2="100" stroke="#214D37" strokeWidth="0.9" strokeOpacity="0.55" />
    </svg>
  );
}

/**
 * Wide minimalist Ethiopian highlands panorama for the footer.
 */
export function FooterHighlandsArt({ className = '' }: MotifProps) {
  return (
    <svg
      viewBox="0 0 1200 132"
      className={`w-full h-auto block ${className}`}
      fill="none"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
    >
      <circle cx="968" cy="54" r="28" fill="#B28A45" fillOpacity="0.16" />
      <circle cx="968" cy="54" r="14" fill="#B28A45" fillOpacity="0.32" />

      {/* Far highland ridge */}
      <path
        d="M0 98 L108 68 L178 72 L256 46 L340 48 L412 72 L528 54 L636 62 L748 40 L842 42 L918 68 L1026 52 L1120 74 L1200 62 L1200 132 L0 132 Z"
        fill="#E6EBDD"
        fillOpacity="0.85"
      />
      {/* Mid ridge */}
      <path
        d="M0 106 L96 86 L204 82 L292 68 L392 84 L498 76 L608 90 L708 66 L812 74 L912 92 L1018 72 L1116 86 L1200 78 L1200 132 L0 132 Z"
        fill="#214D37"
        fillOpacity="0.18"
      />
      {/* Gold crest hairline */}
      <path
        d="M0 118 L142 98 L244 96 L354 88 L468 102 L584 96 L694 86 L818 98 L938 104 L1068 88 L1200 98"
        stroke="#B28A45"
        strokeOpacity="0.6"
        strokeWidth="1.2"
      />
      {/* Foreground ridge */}
      <path
        d="M0 122 L142 102 L244 100 L354 92 L468 106 L584 100 L694 90 L818 102 L938 108 L1068 92 L1200 102 L1200 132 L0 132 Z"
        fill="#173727"
      />
    </svg>
  );
}
