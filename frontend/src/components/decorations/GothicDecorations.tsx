import { motion } from 'motion/react';
import type { ParallaxOffset } from '../../hooks/usePointerParallax';
import type { DecorationsConfig, ThemeStyle } from '../../types/bio';

interface GothicDecorationsProps {
  config: DecorationsConfig;
  theme?: ThemeStyle;
  parallax: ParallaxOffset;
  reducedMotion: boolean;
}

function FiligreeAccent({ className, winter = false }: { className?: string; winter?: boolean }) {
  const strokePrimary = winter ? '#CBE6FF' : '#ECE9EC';
  const strokeSecondary = winter ? '#7EAAD6' : '#D8D5D8';
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M4 76V20C4 11.2 11.2 4 20 4H76"
        stroke={strokePrimary}
        strokeOpacity={winter ? '0.52' : '0.45'}
        strokeWidth="1"
      />
      <path
        d="M11 54V22C11 15.9 15.9 11 22 11H54"
        stroke={strokeSecondary}
        strokeOpacity="0.2"
        strokeWidth="0.75"
      />
      <path
        d="M4 22C13 22 22 13 22 4"
        stroke={strokePrimary}
        strokeOpacity="0.45"
        strokeWidth="0.9"
      />
      <path d="M18 18L12 12" stroke={strokeSecondary} strokeOpacity="0.35" strokeWidth="0.8" />
      <circle cx="18" cy="18" r="1.5" fill={strokePrimary} fillOpacity="0.7" />
    </svg>
  );
}

function FrostSnowflakeAccent({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <g stroke="#DCEEFF" strokeOpacity="0.55" strokeWidth="1.2" strokeLinecap="round">
        <line x1="32" y1="8" x2="32" y2="56" />
        <line x1="8" y1="32" x2="56" y2="32" />
        <line x1="15" y1="15" x2="49" y2="49" />
        <line x1="49" y1="15" x2="15" y2="49" />
        <path d="M27 14L32 19L37 14" />
        <path d="M27 50L32 45L37 50" />
        <path d="M14 27L19 32L14 37" />
        <path d="M50 27L45 32L50 37" />
      </g>
      <circle cx="32" cy="32" r="3" fill="#EFF7FF" fillOpacity="0.65" />
    </svg>
  );
}

export function GothicDecorations({
  config,
  theme = 'halloween',
  parallax,
  reducedMotion,
}: GothicDecorationsProps) {
  if (!config.enabled || theme === 'none') return null;

  const px = reducedMotion ? 0 : parallax.x;
  const py = reducedMotion ? 0 : parallax.y;
  const isWinter = theme === 'winter';

  return (
    <>
      {config.filigree && (
        <>
          <motion.div
            className="pointer-events-none absolute -top-2 -left-2 z-20 hidden sm:block"
            animate={{ x: px * -3, y: py * -3 }}
            transition={{ type: 'spring', stiffness: 80, damping: 24 }}
          >
            <FiligreeAccent className="h-14 w-14" winter={isWinter} />
          </motion.div>

          <motion.div
            className="pointer-events-none absolute -right-2 -bottom-2 z-20 hidden rotate-180 sm:block"
            animate={{ x: px * 3, y: py * 3 }}
            transition={{ type: 'spring', stiffness: 80, damping: 24 }}
          >
            <FiligreeAccent className="h-14 w-14" winter={isWinter} />
          </motion.div>
        </>
      )}

      {theme === 'halloween' && (
        <motion.img
          src="./assets/decorations/web-top-right.png"
          alt=""
          aria-hidden="true"
          loading="lazy"
          animate={{ x: px * 2.5, y: py * 2 }}
          transition={{ type: 'spring', stiffness: 70, damping: 26 }}
          className="pointer-events-none absolute -top-2 -right-2 z-30 hidden h-32 w-32 object-contain opacity-55 sm:block"
        />
      )}

      {theme === 'winter' && (
        <motion.div
          animate={{ x: px * 2.5, y: py * 2 }}
          transition={{ type: 'spring', stiffness: 70, damping: 26 }}
          className="pointer-events-none absolute -top-4 -right-4 z-30 hidden sm:block"
        >
          <FrostSnowflakeAccent className="h-16 w-16 drop-shadow-[0_0_12px_rgba(190,225,255,0.45)]" />
        </motion.div>
      )}
    </>
  );
}

export function AvatarThornFrame({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="60"
        cy="60"
        r="53"
        stroke="#D8D5D8"
        strokeOpacity="0.28"
        strokeWidth="0.85"
      />
      <path d="M60 3L62 7L60 11L58 7L60 3Z" fill="#D8D5D8" fillOpacity="0.7" />
      <path d="M60 109L62 113L60 117L58 113L60 109Z" fill="#D8D5D8" fillOpacity="0.5" />
    </svg>
  );
}
