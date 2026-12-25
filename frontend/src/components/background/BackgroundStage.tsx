import type { ThemeStyle } from '../../types/bio';
import { WinterEffects } from './WinterEffects';

const DEFAULT_BG_IMAGE_URL =
  'https://i.pinimg.com/736x/85/63/1f/85631f2dd801b2e0788c795dbea7d6e1.jpg';

interface BackgroundStageProps {
  backgroundUrl?: string | null;
  theme?: ThemeStyle;
  reducedMotion?: boolean;
}

export function BackgroundStage({
  backgroundUrl,
  theme = 'halloween',
  reducedMotion = false,
}: BackgroundStageProps) {
  const effectiveBg = backgroundUrl || DEFAULT_BG_IMAGE_URL;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#050505]"
      aria-hidden="true"
    >
      <img
        src={effectiveBg}
        alt=""
        className="absolute inset-0 h-full w-full scale-[1.05] object-cover object-center opacity-70 blur-[4px] brightness-[0.55] contrast-[1.06] saturate-[0.85]"
      />

      <div
        className="absolute inset-0"
        style={{
          background:
            theme === 'winter'
              ? 'linear-gradient(180deg, rgba(6, 10, 18, 0.56) 0%, rgba(8, 12, 20, 0.46) 50%, rgba(5, 8, 14, 0.8) 100%)'
              : 'linear-gradient(180deg, rgba(5, 5, 6, 0.58) 0%, rgba(8, 8, 10, 0.48) 50%, rgba(5, 5, 6, 0.82) 100%)',
        }}
      />

      <div className="paper-texture-layer absolute inset-0 opacity-35" />

      <div className="film-grain-layer absolute -inset-[6%] opacity-[0.065]" />

      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 72% 72% at 50% 50%, transparent 38%, rgba(5, 5, 6, 0.84) 100%)',
        }}
      />

      {theme === 'halloween' && (
        <>
          <img
            src="./assets/decorations/web-top-left.png"
            alt=""
            loading="lazy"
            className="web-drift-slow absolute -top-2 -left-2 h-64 w-64 object-contain opacity-[0.42] sm:h-88 sm:w-88 lg:h-[420px] lg:w-[420px]"
          />
          <img
            src="./assets/decorations/web-top-right.png"
            alt=""
            loading="lazy"
            className="web-drift-alt absolute -top-2 -right-2 h-60 w-60 object-contain opacity-[0.44] sm:h-84 sm:w-84 lg:h-[400px] lg:w-[400px]"
          />
          <img
            src="./assets/decorations/web-bottom-right.png"
            alt=""
            loading="lazy"
            className="web-drift-slow absolute -right-3 -bottom-3 h-56 w-56 object-contain opacity-[0.38] sm:h-76 sm:w-76 lg:h-[360px] lg:w-[360px]"
          />
        </>
      )}

      {theme === 'winter' && <WinterEffects reducedMotion={reducedMotion} />}
    </div>
  );
}
