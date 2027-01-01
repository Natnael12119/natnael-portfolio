import React, { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { Maximize2, Pause, Play } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { formatDisplayHost } from '../utils/portfolio';

interface ProjectPlateProps {
  project: ProjectItem;
  featured?: boolean;
  onExpand?: (project: ProjectItem) => void;
}

/**
 * Framed, animated browser showcase displaying the real full-page screenshot of
 * a deployed platform with a smooth CSS scroll tour and pause/expand controls.
 */
export function ProjectPlate({
  project,
  featured = false,
  onExpand,
}: ProjectPlateProps) {
  const prefersReducedMotion = useReducedMotion();
  const [imageError, setImageError] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [scrollDistance, setScrollDistance] = useState(0);
  const [scrollDuration, setScrollDuration] = useState(20);

  const cardRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const isInView = useInView(cardRef, { amount: 0.15 });

  const measureScroll = () => {
    const viewport = viewportRef.current;
    const img = imageRef.current;
    if (!viewport || !img) return;
    const distance = Math.max(0, Math.round(img.offsetHeight - viewport.offsetHeight));
    setScrollDistance(distance);
    // Comfortable reading cadence across full height
    setScrollDuration(Math.max(12, Math.min(34, Math.round(distance / 60) * 2)));
  };

  useEffect(() => {
    measureScroll();
    window.addEventListener('resize', measureScroll);
    return () => window.removeEventListener('resize', measureScroll);
  }, [project.image]);

  if (project.image && !imageError) {
    const canScroll = scrollDistance > 24 && !prefersReducedMotion;
    const isRunning = canScroll && playing && !hovered && isInView;

    const backdropClass =
      project.motif === 'commerce'
        ? 'bg-[#173727]'
        : project.motif === 'matching'
          ? 'bg-[#214D37]'
          : 'bg-[#E6EBDD]';

    const labelClass =
      project.motif === 'learning' ? 'text-[#214D37]/80' : 'text-[#E6EBDD]/80';

    const buttonClass =
      project.motif === 'learning'
        ? 'border-[#214D37]/25 text-[#173727] hover:bg-[#214D37]/10'
        : 'border-[#E6EBDD]/25 text-[#F8F6EF] hover:bg-[#F8F6EF]/12';

    const imageStyle = canScroll
      ? ({
          '--scroll-offset': `-${scrollDistance}px`,
          animationDuration: `${scrollDuration}s`,
          animationPlayState: isRunning ? 'running' : 'paused',
        } as React.CSSProperties)
      : undefined;

    const barStyle = canScroll
      ? ({
          animationDuration: `${scrollDuration}s`,
          animationPlayState: isRunning ? 'running' : 'paused',
        } as React.CSSProperties)
      : undefined;

    return (
      <div
        ref={cardRef}
        className={`relative w-full h-full flex flex-col justify-between p-4 sm:p-6 ${backdropClass}`}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* Top editorial metadata strip */}
        <div className="mb-3 flex items-center justify-between gap-3">
          <span className={`font-mono-tech text-[11px] tracking-[0.07em] ${labelClass}`}>
            {project.number} / {project.scope === 'independent' ? 'Independent' : 'Contribution'}
          </span>
          <div className="flex items-center gap-1.5">
            {scrollDistance > 24 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setPlaying((prev) => !prev);
                }}
                aria-label={
                  playing
                    ? `Pause scroll preview for ${project.name}`
                    : `Play scroll preview for ${project.name}`
                }
                className={`inline-flex h-7 w-7 items-center justify-center rounded-md border transition-colors cursor-pointer ${buttonClass}`}
              >
                {playing ? (
                  <Pause className="w-3 h-3" />
                ) : (
                  <Play className="w-3 h-3 ml-0.5" />
                )}
              </button>
            )}
            {onExpand && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onExpand(project);
                }}
                aria-label={`Open full preview of ${project.name}`}
                className={`inline-flex h-7 w-7 items-center justify-center rounded-md border transition-colors cursor-pointer ${buttonClass}`}
              >
                <Maximize2 className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>

        {/* Framed browser mockup containing real full-page screenshot */}
        <div
          onClick={() => onExpand?.(project)}
          role={onExpand ? 'button' : undefined}
          tabIndex={onExpand ? 0 : undefined}
          onKeyDown={(e) => {
            if (onExpand && (e.key === 'Enter' || e.key === ' ')) {
              e.preventDefault();
              onExpand(project);
            }
          }}
          aria-label={onExpand ? `Inspect full ${project.name} platform screenshot` : undefined}
          className={`relative rounded-xl overflow-hidden bg-[#FFFFFF] border border-[#252822]/15 shadow-lg ${
            onExpand ? 'cursor-pointer' : ''
          }`}
        >
          {/* Minimal browser chrome bar */}
          <div className="h-8 px-3 flex items-center gap-2.5 bg-[#F8F6EF] border-b border-[#214D37]/12">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-[#214D37]/30" />
              <span className="h-2 w-2 rounded-full bg-[#B28A45]/55" />
              <span className="h-2 w-2 rounded-full bg-[#214D37]/20" />
            </div>
            <div className="flex-1 min-w-0 rounded-md bg-[#E6EBDD]/70 px-2.5 py-0.5 font-mono-tech text-[10px] text-[#214D37] truncate text-center">
              {formatDisplayHost(project.liveUrl)}
            </div>
            <span className="font-mono-tech text-[9px] uppercase tracking-[0.08em] text-[#656960] hidden sm:inline">
              Full page
            </span>
          </div>

          {/* Animated vertical scroll viewport */}
          <div
            ref={viewportRef}
            className={`relative w-full overflow-hidden bg-[#FFFFFF] ${
              featured ? 'aspect-[16/10] lg:aspect-[4/3]' : 'aspect-[16/10]'
            }`}
          >
            <img
              ref={imageRef}
              src={project.image}
              alt={`Full page screenshot of ${project.name} live platform`}
              referrerPolicy="no-referrer"
              onLoad={measureScroll}
              onError={() => setImageError(true)}
              style={imageStyle}
              className={`w-full h-auto block select-none ${
                canScroll ? 'animate-platform-scroll' : ''
              }`}
            />

            {/* Subtle bottom fade scrim */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-black/15 to-transparent"
            />

            {/* Thin progress bar synced with scroll tour */}
            {canScroll && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-[#214D37]/15"
              >
                <div
                  style={barStyle}
                  className="h-full origin-left bg-[#B28A45] animate-platform-bar"
                />
              </div>
            )}
          </div>
        </div>

        {/* Bottom quiet caption */}
        <div className="mt-3 flex items-center justify-between gap-3">
          <span className={`font-mono-tech text-[10px] ${labelClass}`}>
            {hovered
              ? 'Paused · Click to inspect full page'
              : playing && canScroll
                ? 'Scrolling full platform · Hover to pause'
                : 'Live platform capture'}
          </span>
          <span className={`font-mono-tech text-[10px] ${labelClass}`}>
            {project.deployment ?? 'Production'}
          </span>
        </div>
      </div>
    );
  }

  /* Fallback geometric plate if screenshot fails to load */
  const isLight = project.motif === 'learning';
  return (
    <div
      className={`relative w-full h-full min-h-[260px] overflow-hidden flex flex-col justify-between p-6 md:p-8 ${
        isLight ? 'bg-[#E6EBDD]' : 'bg-[#173727]'
      }`}
    >
      <div className="flex items-center justify-between gap-4">
        <span className={`font-mono-tech text-xs ${isLight ? 'text-[#214D37]/75' : 'text-[#E6EBDD]/75'}`}>
          {project.number} / {project.scope === 'independent' ? 'Independent' : 'Contribution'}
        </span>
        <span className={`font-mono-tech text-[11px] ${isLight ? 'text-[#214D37]/75' : 'text-[#E6EBDD]/75'}`}>
          {formatDisplayHost(project.liveUrl)}
        </span>
      </div>
      <div className="border-t pt-4 border-current/15">
        <p className={`text-2xl font-semibold ${isLight ? 'text-[#173727]' : 'text-[#F8F6EF]'}`}>
          {project.name}
        </p>
        <p className={`mt-1 text-xs ${isLight ? 'text-[#214D37]/75' : 'text-[#E6EBDD]/75'}`}>
          {project.category}
        </p>
      </div>
    </div>
  );
}
