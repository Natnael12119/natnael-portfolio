import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

interface LoadingScreenProps {
  onComplete: () => void;
}

const CURTAIN_EASE = [0.76, 0, 0.24, 1] as const;
const TEXT_EASE = [0.16, 1, 0.3, 1] as const;

type CeremonyStage = 0 | 1 | 2 | 3;

const STAGES: {
  id: CeremonyStage;
  step: string;
  label: string;
  devLabel: string;
  amharic: string;
  slogan: string;
}[] = [
  {
    id: 0,
    step: '01',
    label: 'Roast',
    devLabel: 'Compile',
    amharic: 'መቁላት',
    slogan: 'Compiling green beans into fresh ideas…',
  },
  {
    id: 1,
    step: '02',
    label: 'Incense',
    devLabel: 'Debug',
    amharic: 'ዕጣን',
    slogan: 'Burning frankincense to banish stubborn bugs…',
  },
  {
    id: 2,
    step: '03',
    label: 'Brew',
    devLabel: 'Build',
    amharic: 'ማፍላት',
    slogan: 'Simmering scalable APIs inside the clay jebena…',
  },
  {
    id: 3,
    step: '04',
    label: 'Pour',
    devLabel: 'Deploy',
    amharic: 'መቅዳት',
    slogan: 'Deploying Abol · Tona · Baraka straight to prod.',
  },
];

/**
 * Playful, full 4-stage Ethiopian Coffee Ceremony loading screen fused with
 * software engineering motifs, culminating in a warm animated welcome beat:
 * 1. Roast / Compile — roasting green beans with rising code glyphs
 * 2. Incense / Debug — clearing bugs with frankincense smoke
 * 3. Brew / Build — simmering architecture in the clay jebena
 * 4. Pour / Deploy — high ceremonial pour into three cini cups
 * 5. Welcome — kinetic ሰላም · Welcome finale before revealing the portfolio
 */
export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    const params = new URLSearchParams(window.location.search);
    return params.get('autostart') !== '1';
  });
  const [progress, setProgress] = useState(0);
  const [showWelcome, setShowWelcome] = useState(false);

  const finishImmediately = () => {
    setVisible(false);
    document.body.style.overflow = '';
    onComplete();
  };

  useEffect(() => {
    if (!visible || prefersReducedMotion) {
      setVisible(false);
      onComplete();
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    let lastTime = performance.now();
    let elapsed = 0;
    const duration = 6800;
    let rafId = 0;
    let welcomeTimer = 0;
    let doneTimer = 0;

    const tick = (now: number) => {
      const delta = Math.max(0, Math.min(60, now - lastTime));
      lastTime = now;
      elapsed += delta;
      const t = Math.min(1, elapsed / duration);
      setProgress(Math.round(t * 100));

      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        welcomeTimer = window.setTimeout(() => {
          setShowWelcome(true);
          doneTimer = window.setTimeout(() => {
            setVisible(false);
            document.body.style.overflow = previousOverflow;
            onComplete();
          }, 1600);
        }, 260);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(welcomeTimer);
      window.clearTimeout(doneTimer);
      document.body.style.overflow = previousOverflow;
    };
  }, [visible, prefersReducedMotion, onComplete]);

  const stage: CeremonyStage =
    progress < 25 ? 0 : progress < 50 ? 1 : progress < 75 ? 2 : 3;
  const current = STAGES[stage];

  // Cini fill percentage during stage 4 (75% -> 100%)
  const pourProgress = Math.max(0, Math.min(1, (progress - 75) / 23));
  const ciniLiquidHeight = Math.round(pourProgress * 24);
  const ciniLiquidY = 164 - ciniLiquidHeight;

  // Bean roasting color transition during stage 1 (green -> golden -> dark roast)
  const roastFactor = Math.max(0, Math.min(1, progress / 25));
  const beanColor =
    roastFactor < 0.45
      ? '#6D8C5B'
      : roastFactor < 0.8
        ? '#B28A45'
        : '#3E2212';

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label="Loading portfolio"
          initial={{ y: 0 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.72, ease: CURTAIN_EASE },
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#173727] text-[#F8F6EF] px-6 select-none overflow-hidden"
        >
          {/* Subtle woven Tibeb geometric diamond frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 0.22, scale: 1 }}
            transition={{ duration: 0.8, ease: TEXT_EASE }}
            className="pointer-events-none absolute w-[400px] h-[400px] sm:w-[490px] sm:h-[490px]"
          >
            <svg viewBox="0 0 360 360" className="w-full h-full" fill="none" aria-hidden="true">
              <circle cx="180" cy="180" r="144" stroke="#B28A45" strokeOpacity="0.4" strokeWidth="0.85" strokeDasharray="3 6" />
              <path d="M180 12 L348 180 L180 348 L12 180 Z" stroke="#E6EBDD" strokeOpacity="0.24" strokeWidth="0.8" />
            </svg>
          </motion.div>

          {!showWelcome ? (
            <motion.div
              key="ceremony-view"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: TEXT_EASE }}
              className="relative z-10 flex w-full max-w-md flex-col items-center"
            >
              {/* Persistent witty developer-coffee motto */}
              <p className="font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#D7BA7A]/90 mb-3">
                Where caffeine compiles into code
              </p>

            {/* Full Ethiopian Coffee Ceremony SVG Stage */}
            <svg
              viewBox="0 0 340 205"
              className="w-72 sm:w-[340px] h-auto overflow-visible"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                <radialGradient id="ceremony-glow" cx="50%" cy="68%" r="44%">
                  <stop offset="0%" stopColor="#B28A45" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#173727" stopOpacity="0" />
                </radialGradient>
                <clipPath id="cini-center-clip">
                  <path d="M188 139 H218 L214 162 C213 165.5, 210 167, 206 167 H200 C196 167, 193 165.5, 192 162 Z" />
                </clipPath>
              </defs>

              <ellipse cx="170" cy="138" rx="140" ry="62" fill="url(#ceremony-glow)" />

              {/* Decorative fresh qetema grass blades along the floor */}
              <g stroke="#5F8764" strokeOpacity="0.7" strokeWidth="1.3" strokeLinecap="round">
                <path d="M40 176 Q44 166 36 158" />
                <path d="M52 176 Q58 164 56 156" />
                <path d="M286 176 Q280 166 286 158" />
                <path d="M298 176 Q296 165 304 159" />
              </g>

              {/* Ceremony mat base & Tibeb diamond accent */}
              <line x1="34" y1="176" x2="306" y2="176" stroke="#E6EBDD" strokeOpacity="0.5" strokeWidth="2" strokeLinecap="round" />
              <line x1="68" y1="182" x2="272" y2="182" stroke="#B28A45" strokeOpacity="0.82" strokeWidth="1.3" strokeLinecap="round" />
              <path d="M170 185 L175 190 L170 195 L165 190 Z" fill="#B28A45" fillOpacity="0.85" />

              {/* === STAGE 1: Roasting green beans on menkeshkesh pan === */}
              {stage === 0 && (
                <motion.g
                  key="stage-roast"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22, ease: TEXT_EASE }}
                >
                    {/* Glowing charcoal brazier (midija) */}
                    <path d="M126 168 L136 146 H204 L214 168 Z" fill="#0E2419" stroke="#E6EBDD" strokeOpacity="0.75" strokeWidth="1.5" />
                    <ellipse cx="170" cy="146" rx="34" ry="5" fill="#7D351E" fillOpacity="0.85" />
                    <circle cx="154" cy="146" r="4" fill="#D97A36" fillOpacity="0.9" />
                    <circle cx="170" cy="144" r="5" fill="#E89D4A" fillOpacity="0.9" />
                    <circle cx="187" cy="146" r="4" fill="#D97A36" fillOpacity="0.85" />

                    {/* Gently shaking menkeshkesh roasting pan */}
                    <motion.g
                      animate={{ x: [0, 5, -5, 4, -3, 0], rotate: [0, 2, -2, 1.5, -1, 0] }}
                      transition={{ duration: 1.05, repeat: Infinity, ease: 'easeInOut' }}
                      style={{ originX: '170px', originY: '126px' }}
                    >
                      <line x1="210" y1="126" x2="264" y2="112" stroke="#B28A45" strokeWidth="3.2" strokeLinecap="round" />
                      <path
                        d="M128 118 H212 L202 134 C198 137, 192 138, 170 138 C148 138, 142 137, 138 134 Z"
                        fill="#10291D"
                        stroke="#E6EBDD"
                        strokeWidth="1.6"
                        strokeLinejoin="round"
                      />
                      {/* Tumbling coffee beans shifting from green -> golden -> dark roast */}
                      {[
                        { cx: 146, cy: 112, delay: 0 },
                        { cx: 162, cy: 108, delay: 0.12 },
                        { cx: 178, cy: 111, delay: 0.24 },
                        { cx: 194, cy: 113, delay: 0.08 },
                        { cx: 154, cy: 116, delay: 0.18 },
                        { cx: 170, cy: 116, delay: 0.3 },
                        { cx: 186, cy: 116, delay: 0.2 },
                      ].map((bean, i) => (
                        <motion.ellipse
                          key={i}
                          cx={bean.cx}
                          cy={bean.cy}
                          rx="6.2"
                          ry="4"
                          fill={beanColor}
                          stroke="#173727"
                          strokeWidth="0.9"
                          animate={{
                            y: [0, -10, 0],
                            rotate: [0, i % 2 === 0 ? 18 : -18, 0],
                          }}
                          transition={{
                            duration: 0.72,
                            delay: bean.delay,
                            repeat: Infinity,
                            ease: 'easeInOut',
                          }}
                        />
                      ))}
                    </motion.g>

                    {/* Fragrant aroma curls + subtle rising code glyphs */}
                    <motion.path
                      d="M150 96 C145 84, 158 78, 152 66"
                      stroke="#D7BA7A"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      animate={{ opacity: [0.15, 0.85, 0], y: [4, -14] }}
                      transition={{ duration: 1.2, repeat: Infinity, ease: 'easeOut' }}
                    />
                    <motion.path
                      d="M188 94 C182 82, 195 76, 190 64"
                      stroke="#E6EBDD"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      animate={{ opacity: [0.15, 0.7, 0], y: [4, -16] }}
                      transition={{ duration: 1.25, delay: 0.35, repeat: Infinity, ease: 'easeOut' }}
                    />
                    <motion.text
                      x="130"
                      y="82"
                      fill="#D7BA7A"
                      fontSize="10"
                      fontFamily="monospace"
                      animate={{ opacity: [0, 0.8, 0], y: [6, -12] }}
                      transition={{ duration: 1.1, repeat: Infinity, ease: 'easeOut' }}
                    >
                      {'{ }'}
                    </motion.text>
                    <motion.text
                      x="196"
                      y="76"
                      fill="#E6EBDD"
                      fontSize="9.5"
                      fontFamily="monospace"
                      animate={{ opacity: [0, 0.72, 0], y: [6, -12] }}
                      transition={{ duration: 1.15, delay: 0.3, repeat: Infinity, ease: 'easeOut' }}
                    >
                      {'</>'}
                    </motion.text>
                  </motion.g>
                )}

                {/* === STAGE 2: Incense burner (etan) + freshly roasted beans === */}
                {stage === 1 && (
                  <motion.g
                    key="stage-incense"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.22, ease: TEXT_EASE }}
                  >
                    {/* Small traditional bowl of roasted beans (left) */}
                    <path d="M84 156 H142 L134 170 H92 Z" fill="#0E2419" stroke="#E6EBDD" strokeOpacity="0.85" strokeWidth="1.5" />
                    <ellipse cx="113" cy="154" rx="22" ry="6" fill="#3E2212" />
                    <ellipse cx="105" cy="152" rx="5" ry="3" fill="#5A331C" />
                    <ellipse cx="121" cy="152" rx="5" ry="3" fill="#5A331C" />
                    <ellipse cx="113" cy="149" rx="5" ry="3" fill="#6F3F20" />

                    {/* Traditional incense burner (etans / girgira) (right) */}
                    <g>
                      <path d="M196 172 H242 L233 158 H205 Z" fill="#0E2419" stroke="#E6EBDD" strokeOpacity="0.85" strokeWidth="1.5" />
                      <path d="M214 158 L211 140 H227 L224 158 Z" fill="#214D37" stroke="#B28A45" strokeWidth="1.3" />
                      <path d="M198 128 H240 L232 140 H206 Z" fill="#0E2419" stroke="#E6EBDD" strokeOpacity="0.9" strokeWidth="1.5" />
                      {/* Glowing frankincense coal */}
                      <circle cx="219" cy="126" r="6" fill="#D97A36" fillOpacity="0.85" />
                      <circle cx="219" cy="124" r="3.5" fill="#F2C88B" />
                      {/* Graceful swirling frankincense smoke */}
                      <motion.path
                        d="M219 118 C206 102, 232 90, 214 70 C200 54, 224 44, 218 28"
                        stroke="#E6EBDD"
                        strokeOpacity="0.78"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: [0, 1, 1], opacity: [0, 0.85, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeOut' }}
                      />
                      <motion.path
                        d="M225 118 C236 104, 214 92, 230 74"
                        stroke="#D7BA7A"
                        strokeOpacity="0.65"
                        strokeWidth="1.35"
                        strokeLinecap="round"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: [0, 1, 1], opacity: [0, 0.75, 0] }}
                        transition={{ duration: 1.4, delay: 0.35, repeat: Infinity, ease: 'easeOut' }}
                      />
                      {/* Bug-clearing debug spark dissolving in incense smoke */}
                      <motion.text
                        x="176"
                        y="72"
                        fill="#D7BA7A"
                        fontSize="9.5"
                        fontFamily="monospace"
                        animate={{ opacity: [0, 0.82, 0], y: [6, -12] }}
                        transition={{ duration: 1.2, repeat: Infinity, ease: 'easeOut' }}
                      >
                        {'// fixed'}
                      </motion.text>
                      <motion.text
                        x="239"
                        y="94"
                        fill="#E6EBDD"
                        fontSize="9"
                        fontFamily="monospace"
                        animate={{ opacity: [0, 0.68, 0], y: [4, -10] }}
                        transition={{ duration: 1.1, delay: 0.25, repeat: Infinity, ease: 'easeOut' }}
                      >
                        {'!bug'}
                      </motion.text>
                    </g>
                  </motion.g>
                )}

                {/* === STAGE 3: Jebena simmering on charcoal embers === */}
                {stage === 2 && (
                  <motion.g
                    key="stage-brew"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.22, ease: TEXT_EASE }}
                  >
                    {/* Glowing brazier beneath jebena */}
                    <path d="M132 172 L140 154 H200 L208 172 Z" fill="#0E2419" stroke="#E6EBDD" strokeOpacity="0.8" strokeWidth="1.5" />
                    <ellipse cx="170" cy="154" rx="30" ry="4.5" fill="#9E3F1E" fillOpacity="0.85" />
                    <motion.circle
                      cx="162"
                      cy="153"
                      r="4"
                      fill="#E89D4A"
                      animate={{ opacity: [0.6, 1, 0.6] }}
                      transition={{ duration: 0.7, repeat: Infinity }}
                    />
                    <motion.circle
                      cx="178"
                      cy="153"
                      r="4"
                      fill="#D97A36"
                      animate={{ opacity: [0.8, 0.5, 0.8] }}
                      transition={{ duration: 0.7, repeat: Infinity }}
                    />

                    {/* Simmering Jebena clay pot */}
                    <motion.g
                      animate={{ rotate: [0, -1.5, 1.5, -1, 0] }}
                      transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
                      style={{ originX: '170px', originY: '148px' }}
                    >
                      <path
                        d="M144 126 C144 104, 157 93, 161 81 L161 56 C161 51, 165 47, 170 47 C175 47, 179 51, 179 56 L179 81 C183 93, 196 104, 196 126 C196 143, 185 153, 170 153 C155 153, 144 143, 144 126 Z"
                        fill="#0E2419"
                        stroke="#E6EBDD"
                        strokeWidth="1.8"
                      />
                      <path
                        d="M188 100 C198 94, 206 84, 211 70 C212 67, 215 68, 214 72 C210 88, 202 101, 192 109"
                        fill="#0E2419"
                        stroke="#E6EBDD"
                        strokeWidth="1.5"
                      />
                      <path
                        d="M161 72 C143 74, 134 88, 138 104 C140 113, 145 118, 149 119"
                        stroke="#E6EBDD"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                      <line x1="161" y1="63" x2="179" y2="63" stroke="#D7BA7A" strokeWidth="2.1" />
                      <line x1="161" y1="77" x2="179" y2="77" stroke="#B28A45" strokeWidth="1.5" />
                      <path d="M170 116 L176 123 L170 130 L164 123 Z" stroke="#D7BA7A" strokeWidth="1.4" />
                      <ellipse cx="170" cy="45" rx="8" ry="3" fill="#B28A45" />
                      <circle cx="170" cy="40" r="2.8" fill="#D7BA7A" />
                    </motion.g>

                    {/* Rising hot steam puffs & build tokens from spout */}
                    <motion.path
                      d="M214 62 C210 50, 224 44, 218 30"
                      stroke="#D7BA7A"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      animate={{ opacity: [0, 0.9, 0], y: [4, -14] }}
                      transition={{ duration: 0.95, repeat: Infinity, ease: 'easeOut' }}
                    />
                    <motion.path
                      d="M222 60 C228 48, 214 40, 222 24"
                      stroke="#E6EBDD"
                      strokeOpacity="0.7"
                      strokeWidth="1.3"
                      strokeLinecap="round"
                      animate={{ opacity: [0, 0.75, 0], y: [4, -16] }}
                      transition={{ duration: 1.05, delay: 0.3, repeat: Infinity, ease: 'easeOut' }}
                    />
                    <motion.text
                      x="230"
                      y="54"
                      fill="#D7BA7A"
                      fontSize="9.5"
                      fontFamily="monospace"
                      animate={{ opacity: [0, 0.85, 0], y: [6, -12] }}
                      transition={{ duration: 1.05, repeat: Infinity, ease: 'easeOut' }}
                    >
                      {'API()'}
                    </motion.text>
                    <motion.text
                      x="118"
                      y="64"
                      fill="#E6EBDD"
                      fontSize="9"
                      fontFamily="monospace"
                      animate={{ opacity: [0, 0.68, 0], y: [5, -10] }}
                      transition={{ duration: 1.15, delay: 0.25, repeat: Infinity, ease: 'easeOut' }}
                    >
                      {'[ok]'}
                    </motion.text>
                  </motion.g>
                )}

                {/* === STAGE 4: Iconic high ceremonial pour into rekebot tray of 3 cini cups === */}
                {stage === 3 && (
                  <motion.g
                    key="stage-pour"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.22, ease: TEXT_EASE }}
                  >
                    {/* Wooden rekebot tray */}
                    <rect x="150" y="168" width="108" height="6" rx="2" fill="#0E2419" stroke="#B28A45" strokeWidth="1.2" />

                    {/* Three cini cups (Abol, Tona, Baraka) */}
                    {/* Back left cup */}
                    <g opacity="0.88">
                      <path
                        d="M158 144 H182 L178 164 C177.5 166.5, 175 167.5, 172 167.5 H168 C165 167.5, 162.5 166.5, 162 164 Z"
                        fill="#F8F6EF"
                        stroke="#E6EBDD"
                        strokeWidth="1.2"
                      />
                      <line x1="159" y1="150" x2="181" y2="150" stroke="#B28A45" strokeWidth="1.3" />
                    </g>

                    {/* Back right cup */}
                    <g opacity="0.88">
                      <path
                        d="M224 144 H248 L244 164 C243.5 166.5, 241 167.5, 238 167.5 H234 C231 167.5, 228.5 166.5, 228 164 Z"
                        fill="#F8F6EF"
                        stroke="#E6EBDD"
                        strokeWidth="1.2"
                      />
                      <line x1="225" y1="150" x2="247" y2="150" stroke="#B28A45" strokeWidth="1.3" />
                    </g>

                    {/* Pouring stream locked precisely to rotated jebena spout tip (142, 85) */}
                    <motion.path
                      d="M142 85 Q180 94 201 139 Q203 148 203 160"
                      stroke="#6F3F20"
                      strokeWidth="3.8"
                      strokeLinecap="round"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 0.3, ease: 'easeOut' }}
                    />
                    <motion.path
                      d="M142 85 Q180 94 201 139 Q203 148 203 160"
                      stroke="#D7BA7A"
                      strokeWidth="1.15"
                      strokeLinecap="round"
                      strokeOpacity="0.72"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 0.85 }}
                      transition={{ duration: 0.34, ease: 'easeOut' }}
                    />

                    {/* Center foreground cini cup filling smoothly */}
                    <g>
                      <path
                        d="M188 139 H218 L214 162 C213 165.5, 210 167, 206 167 H200 C196 167, 193 165.5, 192 162 Z"
                        fill="#F8F6EF"
                      />
                      <g clipPath="url(#cini-center-clip)">
                        <rect
                          x="186"
                          y={ciniLiquidY}
                          width="34"
                          height={ciniLiquidHeight + 6}
                          fill="#3E2212"
                        />
                        {pourProgress > 0.05 && (
                          <rect
                            x="186"
                            y={ciniLiquidY}
                            width="34"
                            height="3"
                            fill="#B28A45"
                            fillOpacity="0.85"
                          />
                        )}
                      </g>
                      <path
                        d="M188 139 H218 L214 162 C213 165.5, 210 167, 206 167 H200 C196 167, 193 165.5, 192 162 Z"
                        stroke="#E6EBDD"
                        strokeWidth="1.5"
                      />
                      <line x1="190" y1="145" x2="216" y2="145" stroke="#B28A45" strokeWidth="1.5" />
                      {/* Warm steam */}
                      <motion.path
                        d="M200 132 C196 122, 206 116, 202 106"
                        stroke="#D7BA7A"
                        strokeWidth="1.3"
                        strokeLinecap="round"
                        animate={{ opacity: [0, 0.85, 0], y: [4, -10] }}
                        transition={{ duration: 0.9, repeat: Infinity }}
                      />
                      {pourProgress > 0.45 && (
                        <motion.text
                          x="218"
                          y="128"
                          fill="#D7BA7A"
                          fontSize="9.5"
                          fontFamily="monospace"
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 0.92, y: 0 }}
                          transition={{ duration: 0.25 }}
                        >
                          {'200 OK'}
                        </motion.text>
                      )}
                    </g>

                    {/* High tilted Jebena using exact SVG coordinate rotation around (104, 72) */}
                    <motion.g
                      initial={{ y: -8, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.25, ease: TEXT_EASE }}
                    >
                      <g transform="rotate(42 104 72)">
                        <path
                          d="M82 102 C82 82, 93 72, 96 62 L96 40 C96 36, 99 33, 104 33 C109 33, 112 36, 112 40 L112 62 C115 72, 126 82, 126 102 C126 117, 117 127, 104 127 C91 127, 82 117, 82 102 Z"
                          fill="#0E2419"
                          stroke="#E6EBDD"
                          strokeWidth="1.7"
                        />
                        <path
                          d="M119 80 C128 75, 134 66, 139 54 C140 52, 142 52.5, 141 56 C137 69, 131 81, 122 88"
                          fill="#0E2419"
                          stroke="#E6EBDD"
                          strokeWidth="1.4"
                        />
                        <path
                          d="M96 54 C80 56, 72 68, 76 82 C78 90, 82 95, 86 96"
                          stroke="#E6EBDD"
                          strokeWidth="2.8"
                          strokeLinecap="round"
                        />
                        <line x1="96" y1="47" x2="112" y2="47" stroke="#D7BA7A" strokeWidth="1.8" />
                        <path d="M104 94 L109 100 L104 106 L99 100 Z" stroke="#D7BA7A" strokeWidth="1.3" />
                        <ellipse cx="104" cy="31" rx="7" ry="2.6" fill="#B28A45" />
                      </g>
                    </motion.g>
                  </motion.g>
              )}
            </svg>

            {/* Relatable creative software-engineer coffee slogan */}
            <div className="mt-3 flex min-h-[46px] items-center justify-center">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.18, ease: TEXT_EASE }}
                className="text-center"
              >
                <p className="text-sm sm:text-[15px] font-medium text-[#F8F6EF]">
                  {current.slogan}
                </p>
                <p className="mt-1 font-ethiopic text-xs text-[#D7BA7A]/85">
                  {current.amharic}
                </p>
              </motion.div>
            </div>

            {/* 4-stage ceremony × engineering progress indicator */}
            <div className="mt-6 w-full max-w-[348px]">
              <div className="h-[2px] w-full overflow-hidden rounded-full bg-[#E6EBDD]/15">
                <div
                  className="h-full bg-[#D7BA7A] transition-[width] duration-75 ease-linear"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <div className="mt-3 grid grid-cols-4 gap-1 text-center font-mono-tech">
                {STAGES.map((s) => {
                  const active = s.id === stage;
                  const done = s.id < stage;
                  return (
                    <div
                      key={s.id}
                      className={`transition-colors duration-200 ${
                        active
                          ? 'text-[#D7BA7A]'
                          : done
                            ? 'text-[#E6EBDD]/75'
                            : 'text-[#E6EBDD]/35'
                      }`}
                    >
                      <div className={`text-[10.5px] sm:text-[11px] ${active ? 'font-medium' : ''}`}>
                        {s.step} {s.label}
                      </div>
                      <div className={`text-[9.5px] mt-0.5 ${active ? 'text-[#F8F6EF]/90' : 'opacity-65'}`}>
                        {s.devLabel}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            </motion.div>
          ) : (
            /* === WELCOME FINALE ANIMATION === */
            <motion.div
              key="welcome-finale"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, ease: TEXT_EASE }}
              className="relative z-10 flex flex-col items-center text-center"
            >
              {/* Small steaming cini emblem bursting in with a Tibeb halo */}
              <div className="relative mb-5 flex h-16 w-16 items-center justify-center">
                <motion.div
                  initial={{ scale: 0.6, opacity: 0, rotate: -25 }}
                  animate={{ scale: 1, opacity: 0.65, rotate: 45 }}
                  transition={{ duration: 0.65, ease: TEXT_EASE }}
                  className="absolute inset-0 rounded-[4px] border border-[#B28A45]"
                />
                <svg viewBox="0 0 48 48" className="relative h-9 w-9" fill="none" aria-hidden="true">
                  <path
                    d="M11 22 H37 L33.5 36.5 C33 38.5, 31 39.5, 28.5 39.5 H19.5 C17 39.5, 15 38.5, 14.5 36.5 Z"
                    fill="#F8F6EF"
                    stroke="#E6EBDD"
                    strokeWidth="1.2"
                  />
                  <line x1="12.5" y1="26.5" x2="35.5" y2="26.5" stroke="#B28A45" strokeWidth="1.8" />
                  <motion.path
                    d="M21 17 C19 13, 23 11, 21 7"
                    stroke="#D7BA7A"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    initial={{ opacity: 0, y: 3 }}
                    animate={{ opacity: [0, 0.9, 0.3], y: [3, -4, -6] }}
                    transition={{ duration: 1.0, repeat: Infinity, ease: 'easeOut' }}
                  />
                  <motion.path
                    d="M27.5 17 C29.5 13, 25.5 11, 27.5 7"
                    stroke="#E6EBDD"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                    initial={{ opacity: 0, y: 3 }}
                    animate={{ opacity: [0, 0.75, 0.2], y: [3, -4, -6] }}
                    transition={{ duration: 1.05, delay: 0.2, repeat: Infinity, ease: 'easeOut' }}
                  />
                </svg>
              </div>

              {/* Masked kinetic greeting: ሰላም · Welcome */}
              <div className="overflow-hidden pb-1">
                <motion.p
                  initial={{ y: 36, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.5, ease: TEXT_EASE }}
                  className="flex flex-wrap items-baseline justify-center gap-3 text-4xl sm:text-5xl font-semibold tracking-tight"
                >
                  <span className="font-ethiopic text-[#D7BA7A]">ሰላም</span>
                  <span className="text-[#E6EBDD]/40 font-light">·</span>
                  <span className="text-[#F8F6EF]">Welcome</span>
                </motion.p>
              </div>

              {/* Animated gold Tibeb underline */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.55, delay: 0.18, ease: TEXT_EASE }}
                className="mt-2 h-[2px] w-44 origin-center rounded-full bg-[#B28A45]"
              />

              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.28, ease: TEXT_EASE }}
                className="mt-4 text-sm sm:text-[15px] text-[#E6EBDD]/85"
              >
                Buna is ready — pull up a chair and explore my work.
              </motion.p>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.42 }}
                className="mt-2 font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#D7BA7A]/80"
              >
                Natnael Tewodros · Addis Ababa
              </motion.p>
            </motion.div>
          )}

          {/* Discreet Skip button */}
          <button
            type="button"
            onClick={finishImmediately}
            className="absolute bottom-6 right-6 z-20 font-mono-tech text-[11px] tracking-[0.06em] text-[#E6EBDD]/65 hover:text-[#D7BA7A] transition-colors cursor-pointer"
          >
            Skip intro →
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
