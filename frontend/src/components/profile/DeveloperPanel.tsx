import { motion } from 'motion/react';
import type { AboutSection } from '../../types/bio';
import { CloseCrossIcon } from '../icons/GothicIcons';

interface DeveloperPanelProps {
  about: AboutSection;
  onClose: () => void;
  reducedMotion: boolean;
}

export function DeveloperPanel({
  about,
  onClose,
  reducedMotion,
}: DeveloperPanelProps) {
  return (
    <motion.aside
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, x: -12 }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      style={{ willChange: 'transform, opacity' }}
      className="relative flex w-full max-w-[440px] flex-col overflow-hidden rounded-2xl border border-white/[0.11] bg-[#09090B]/94 shadow-[0_24px_70px_rgba(0,0,0,0.82)] lg:w-[460px] lg:max-w-none"
      aria-label="О разработчике"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[1px]"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.22) 50%, transparent 100%)',
        }}
      />

      <div className="flex shrink-0 items-center justify-between border-b border-white/[0.07] px-5 py-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="font-display text-[13px] font-medium tracking-tight text-[#F5F3F5]">
            {about.role}
          </span>
          {about.languages && (
            <span className="rounded-full border border-white/12 bg-white/[0.05] px-2.5 py-0.5 font-mono text-[10.5px] text-[#C8C3CA]">
              {about.languages}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Закрыть раздел"
          className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[#8A838E] transition-colors hover:bg-white/10 hover:text-white"
        >
          <CloseCrossIcon className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="flex flex-1 flex-col justify-between gap-5 p-5">
        <div className="space-y-4">
          <div className="space-y-2">
            <span className="text-[10.5px] font-medium tracking-[0.14em] text-[#777078] uppercase">
              Направления
            </span>
            <p className="text-[13.5px] leading-relaxed text-[#E2DFE4]">
              {about.summary}
            </p>
          </div>

          {about.extra && (
            <div className="space-y-2 border-t border-white/[0.07] pt-4">
              <span className="text-[10.5px] font-medium tracking-[0.14em] text-[#777078] uppercase">
                Инфраструктура и дизайн
              </span>
              <p className="text-[13px] leading-relaxed text-[#A7A0A8]">
                {about.extra}
              </p>
            </div>
          )}

          {about.stack.length > 0 && (
            <div className="space-y-2.5 border-t border-white/[0.07] pt-4">
              <span className="text-[10.5px] font-medium tracking-[0.14em] text-[#777078] uppercase">
                Стек
              </span>
              <div className="flex flex-wrap gap-2">
                {about.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/[0.09] bg-white/[0.04] px-2.5 py-1 text-[12px] font-medium text-[#ECE9EC]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {about.availability && (
          <div className="space-y-1.5 border-t border-white/[0.07] pt-4">
            <span className="text-[10.5px] font-medium tracking-[0.14em] text-[#777078] uppercase">
              Заказы
            </span>
            <p className="text-[13px] leading-relaxed text-[#E2DFE4]">
              {about.availability}
            </p>
          </div>
        )}
      </div>
    </motion.aside>
  );
}
