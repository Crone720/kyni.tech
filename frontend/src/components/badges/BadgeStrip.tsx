import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import type { ProfileBadge } from '../../types/bio';

interface BadgeStripProps {
  badges: ProfileBadge[];
  reducedMotion: boolean;
}

const SIZE_CLASSES: Record<ProfileBadge['size'], { box: string; img: string }> = {
  sm: { box: 'h-7 w-7', img: 'h-4 w-4' },
  md: { box: 'h-8 w-8', img: 'h-5 w-5' },
  lg: { box: 'h-9 w-9', img: 'h-5.5 w-5.5' },
};

export function BadgeStrip({ badges, reducedMotion }: BadgeStripProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  if (badges.length === 0) return null;

  const sorted = [...badges].sort((a, b) => a.order - b.order);

  return (
    <div
      className="inline-flex flex-wrap items-center gap-1 rounded-full border border-white/[0.11] bg-[#121116]/95 px-2 py-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
      role="list"
      aria-label="Profile badges"
    >
      {sorted.map((badge, idx) => {
        const sizeStyle = SIZE_CLASSES[badge.size] ?? SIZE_CLASSES.md;
        const isHovered = hoveredId === badge.id;
        const isNearRightEdge = idx >= sorted.length - 2;
        const tooltipAlign = isNearRightEdge
          ? 'right-0'
          : 'left-1/2 -translate-x-1/2';

        return (
          <div
            key={badge.id}
            role="listitem"
            className="relative"
            onMouseEnter={() => setHoveredId(badge.id)}
            onMouseLeave={() => setHoveredId((prev) => (prev === badge.id ? null : prev))}
          >
            <button
              type="button"
              onFocus={() => setHoveredId(badge.id)}
              onBlur={() => setHoveredId((prev) => (prev === badge.id ? null : prev))}
              aria-label={`${badge.label}: ${badge.description}`}
              className={`flex ${sizeStyle.box} cursor-pointer items-center justify-center rounded-full transition-transform duration-150 hover:-translate-y-0.5 hover:scale-110 hover:bg-white/[0.08] focus:outline-none`}
            >
              {badge.icon_url ? (
                <img
                  src={badge.icon_url}
                  alt={badge.label}
                  loading="lazy"
                  className={`${sizeStyle.img} object-contain drop-shadow-[0_2px_6px_rgba(0,0,0,0.65)]`}
                />
              ) : (
                <span className="h-2.5 w-2.5 rounded-full bg-[#A7A0A8]" />
              )}
            </button>

            <AnimatePresence>
              {isHovered && (
                <motion.div
                  initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 3 }}
                  transition={{ duration: 0.14, ease: 'easeOut' }}
                  role="tooltip"
                  className={`pointer-events-none absolute bottom-full z-50 mb-2.5 w-max max-w-[200px] rounded-xl border border-white/14 bg-[#0D0C10]/98 px-3 py-2 text-center shadow-[0_14px_32px_rgba(0,0,0,0.9)] ${tooltipAlign}`}
                >
                  <p className="text-xs font-medium whitespace-nowrap text-[#F5F3F5]">
                    {badge.label}
                  </p>
                  <p className="mt-0.5 text-[11px] leading-snug text-[#8C858F]">
                    {badge.description}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
