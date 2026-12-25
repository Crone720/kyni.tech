import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import type { LrcLine } from '../../types/bio';
import { formatTime } from '../../utils/lrc';
import { CloseCrossIcon } from '../icons/GothicIcons';

interface LyricsPanelProps {
  lines: LrcLine[];
  activeIndex: number;
  currentTime: number;
  onSeek: (time: number) => void;
  onClose: () => void;
  reducedMotion: boolean;
}

export function LyricsPanel({
  lines,
  activeIndex,
  currentTime,
  onSeek,
  onClose,
  reducedMotion,
}: LyricsPanelProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const lineRefs = useRef<Map<number, HTMLButtonElement>>(new Map());
  const manualScrollUntilRef = useRef<number>(0);
  const [isManualScrolling, setIsManualScrolling] = useState(false);

  const visibleLines = lines
    .map((line, index) => ({ line, index }))
    .filter(({ line }) => !line.isBreak);

  useEffect(() => {
    if (activeIndex < 0) return;
    if (Date.now() < manualScrollUntilRef.current) return;

    const container = containerRef.current;
    const activeEl = lineRefs.current.get(activeIndex);
    if (!container || !activeEl) return;

    const targetTop =
      activeEl.offsetTop - container.clientHeight / 2 + activeEl.clientHeight / 2;

    container.scrollTo({
      top: Math.max(0, targetTop),
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  }, [activeIndex, reducedMotion]);

  const markManualScroll = () => {
    manualScrollUntilRef.current = Date.now() + 3800;
    setIsManualScrolling(true);
  };

  useEffect(() => {
    if (!isManualScrolling) return;
    const timer = window.setInterval(() => {
      if (Date.now() >= manualScrollUntilRef.current) {
        setIsManualScrolling(false);
      }
    }, 600);
    return () => window.clearInterval(timer);
  }, [isManualScrolling]);

  const recenterActive = () => {
    manualScrollUntilRef.current = 0;
    setIsManualScrolling(false);
    const container = containerRef.current;
    const activeEl = lineRefs.current.get(activeIndex);
    if (!container || !activeEl) return;
    const targetTop =
      activeEl.offsetTop - container.clientHeight / 2 + activeEl.clientHeight / 2;
    container.scrollTo({
      top: Math.max(0, targetTop),
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <motion.aside
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, x: -12 }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
      style={{ willChange: 'transform, opacity' }}
      className="relative flex w-full max-w-[440px] flex-col overflow-hidden rounded-2xl border border-white/[0.11] bg-[#09090B]/94 shadow-[0_24px_70px_rgba(0,0,0,0.82)] lg:h-[610px] lg:w-[460px] lg:max-w-none"
      aria-label="Synchronized Lyrics"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[1px]"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.22) 50%, transparent 100%)',
        }}
      />

      <div className="flex shrink-0 items-center justify-between px-5 pt-4 pb-3">
        <div className="flex items-center gap-2.5">
          <span className="font-display text-[11px] font-medium tracking-[0.14em] text-[#ECE9EC] uppercase">
            Текст песни
          </span>
          <span className="font-mono text-[10.5px] text-[#8A838E]">
            {formatTime(currentTime)}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          {isManualScrolling && activeIndex >= 0 && (
            <button
              type="button"
              onClick={recenterActive}
              className="cursor-pointer rounded-full border border-white/15 px-2.5 py-0.5 text-[10px] text-[#D8D5D8] transition-colors hover:border-white/35"
            >
              К строке
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть текст"
            className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[#8A838E] transition-colors hover:bg-white/10 hover:text-white"
          >
            <CloseCrossIcon className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div
        ref={containerRef}
        onWheel={markManualScroll}
        onTouchMove={markManualScroll}
        className="gothic-scroll relative max-h-72 flex-1 overflow-y-auto px-5 py-8 lg:max-h-none"
        style={{
          maskImage:
            'linear-gradient(to bottom, transparent 0%, black 12%, black 88%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0%, black 12%, black 88%, transparent 100%)',
        }}
      >
        {visibleLines.length === 0 ? (
          <p className="py-10 text-center text-xs text-[#777078]">Загрузка…</p>
        ) : (
          <div className="space-y-3.5">
            {visibleLines.map(({ line, index }) => {
              const isActive = index === activeIndex;
              const isPast = activeIndex >= 0 && index < activeIndex;

              return (
                <button
                  key={`${index}-${line.time}`}
                  ref={(el) => {
                    if (el) lineRefs.current.set(index, el);
                    else lineRefs.current.delete(index);
                  }}
                  type="button"
                  onClick={() => {
                    manualScrollUntilRef.current = 0;
                    setIsManualScrolling(false);
                    onSeek(line.time);
                  }}
                  className={`block w-full cursor-pointer text-left transition-[transform,opacity,color] duration-200 focus:outline-none ${
                    isActive
                      ? 'translate-x-1 text-white opacity-100'
                      : isPast
                        ? 'text-[#C8C3CA] opacity-35 hover:opacity-80'
                        : 'text-[#C8C3CA] opacity-45 hover:opacity-85'
                  }`}
                >
                  <span
                    className={`block ${
                      isActive
                        ? 'text-[16px] leading-snug font-semibold'
                        : 'text-[13.5px] leading-snug font-normal'
                    }`}
                  >
                    {line.text}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </motion.aside>
  );
}
