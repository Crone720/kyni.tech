import { useEffect, useState } from 'react';

export interface ParallaxOffset {
  x: number;
  y: number;
}

export function usePointerParallax(disabled: boolean): ParallaxOffset {
  const [offset, setOffset] = useState<ParallaxOffset>({ x: 0, y: 0 });

  useEffect(() => {
    if (disabled) {
      setOffset({ x: 0, y: 0 });
      return;
    }

    let rafId: number | null = null;
    let targetX = 0;
    let targetY = 0;

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      const nx = (event.clientX / window.innerWidth - 0.5) * 2;
      const ny = (event.clientY / window.innerHeight - 0.5) * 2;
      targetX = Math.max(-1, Math.min(1, nx));
      targetY = Math.max(-1, Math.min(1, ny));

      if (rafId === null) {
        rafId = window.requestAnimationFrame(() => {
          rafId = null;
          setOffset({ x: targetX, y: targetY });
        });
      }
    };

    const handleLeave = () => {
      setOffset({ x: 0, y: 0 });
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [disabled]);

  return offset;
}
