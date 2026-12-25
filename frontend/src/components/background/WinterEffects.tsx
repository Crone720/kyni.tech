import { useEffect, useRef } from 'react';

interface Snowflake {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  driftAmp: number;
  driftFreq: number;
  phase: number;
  opacity: number;
  layer: 0 | 1 | 2;
}

interface WinterEffectsProps {
  reducedMotion?: boolean;
}

export function WinterEffects({ reducedMotion = false }: WinterEffectsProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const count = Math.min(130, Math.max(55, Math.floor((width * height) / 14500)));
    const flakes: Snowflake[] = Array.from({ length: count }, (_, idx) => {
      const layer = (idx % 3) as 0 | 1 | 2;
      const radius =
        layer === 0
          ? 0.9 + Math.random() * 1.1
          : layer === 1
            ? 1.7 + Math.random() * 1.5
            : 2.8 + Math.random() * 2.1;
      const speedY =
        layer === 0
          ? 0.28 + Math.random() * 0.35
          : layer === 1
            ? 0.65 + Math.random() * 0.55
            : 1.05 + Math.random() * 0.75;
      const opacity =
        layer === 0
          ? 0.24 + Math.random() * 0.22
          : layer === 1
            ? 0.42 + Math.random() * 0.3
            : 0.58 + Math.random() * 0.3;

      return {
        x: Math.random() * width,
        y: Math.random() * height,
        radius,
        speedY,
        driftAmp: 0.25 + Math.random() * 0.55,
        driftFreq: 0.004 + Math.random() * 0.008,
        phase: Math.random() * Math.PI * 2,
        opacity,
        layer,
      };
    });

    let rafId = 0;
    let tick = 0;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      tick += 1;

      for (const f of flakes) {
        if (!reducedMotion) {
          f.y += f.speedY;
          f.x += Math.sin(tick * f.driftFreq + f.phase) * f.driftAmp;

          if (f.y > height + 10) {
            f.y = -10;
            f.x = Math.random() * width;
          }
          if (f.x > width + 10) f.x = -10;
          if (f.x < -10) f.x = width + 10;
        }

        const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.radius * 1.9);
        grad.addColorStop(0, `rgba(235, 246, 255, ${f.opacity})`);
        grad.addColorStop(0.55, `rgba(196, 224, 248, ${f.opacity * 0.55})`);
        grad.addColorStop(1, 'rgba(180, 215, 245, 0)');

        ctx.beginPath();
        ctx.fillStyle = grad;
        ctx.arc(f.x, f.y, f.radius * 1.9, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  return (
    <>
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(168, 212, 255, 0.09) 0%, transparent 65%), linear-gradient(180deg, transparent 70%, rgba(185, 218, 248, 0.1) 100%)',
        }}
      />

      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      />

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 overflow-hidden sm:h-44">
        <svg
          viewBox="0 0 1440 190"
          preserveAspectRatio="none"
          className="h-full w-full"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="snowBack" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#CBE0F5" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#89A8C7" stopOpacity="0.14" />
            </linearGradient>
            <linearGradient id="snowMid" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#DCEBFB" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#9AB9D6" stopOpacity="0.24" />
            </linearGradient>
            <linearGradient id="snowFront" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#EFF7FF" stopOpacity="0.52" />
              <stop offset="55%" stopColor="#C4DCF0" stopOpacity="0.38" />
              <stop offset="100%" stopColor="#8EAEC9" stopOpacity="0.34" />
            </linearGradient>
            <radialGradient id="snowballGrad" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.88" />
              <stop offset="55%" stopColor="#CBE2F6" stopOpacity="0.68" />
              <stop offset="100%" stopColor="#7C9AB8" stopOpacity="0.45" />
            </radialGradient>
          </defs>

          <path
            d="M0 120 Q 190 78, 390 112 T 820 104 T 1210 92 T 1440 116 L 1440 190 L 0 190 Z"
            fill="url(#snowBack)"
          />

          <path
            d="M0 142 Q 240 98, 520 132 T 1040 118 T 1440 136 L 1440 190 L 0 190 Z"
            fill="url(#snowMid)"
          />

          <path
            d="M0 156 Q 160 124, 340 150 T 720 146 T 1120 134 T 1440 152 L 1440 190 L 0 190 Z"
            fill="url(#snowFront)"
          />

          <path
            d="M0 156 Q 160 124, 340 150 T 720 146 T 1120 134 T 1440 152"
            fill="none"
            stroke="#F4FAFF"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />

          <circle cx="98" cy="162" r="20" fill="url(#snowballGrad)" />
          <circle cx="132" cy="168" r="16" fill="url(#snowballGrad)" />
          <circle cx="116" cy="144" r="14" fill="url(#snowballGrad)" />
          <circle cx="66" cy="172" r="13" fill="url(#snowballGrad)" />

          <circle cx="385" cy="168" r="12" fill="url(#snowballGrad)" />
          <circle cx="408" cy="173" r="9" fill="url(#snowballGrad)" />

          <circle cx="1040" cy="166" r="11" fill="url(#snowballGrad)" />
          <circle cx="1062" cy="172" r="8.5" fill="url(#snowballGrad)" />

          <circle cx="1335" cy="164" r="21" fill="url(#snowballGrad)" />
          <circle cx="1300" cy="170" r="15" fill="url(#snowballGrad)" />
          <circle cx="1319" cy="145" r="14" fill="url(#snowballGrad)" />
          <circle cx="1370" cy="172" r="14" fill="url(#snowballGrad)" />
        </svg>
      </div>
    </>
  );
}
