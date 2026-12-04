import { useEffect, useRef } from 'react';

interface Snowflake {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  speedX: number;
  opacity: number;
  swayAmplitude: number;
  swayFrequency: number;
  phase: number;
}

/**
 * Lightweight, 60fps canvas snowfall overlay for the Home Page.
 * - pointer-events-none so it never blocks clicks, inputs, or scrolling
 * - Respects prefers-reduced-motion: reduce
 * - Pauses automatically when the browser tab is hidden
 * - Uses a subtle emerald-tinted shadow so flakes read cleanly over both
 *   the dark emerald hero and light property sections
 */
export function SeasonalSnowfall() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let flakes: Snowflake[] = [];

    const createFlake = (randomY = false): Snowflake => {
      const layer = Math.random();
      const radius = layer < 0.5 ? 1.4 + Math.random() * 1.1 : layer < 0.85 ? 2.4 + Math.random() * 1.2 : 3.5 + Math.random() * 1.1;
      const speedY = layer < 0.5 ? 0.45 + Math.random() * 0.45 : layer < 0.85 ? 0.75 + Math.random() * 0.55 : 1.1 + Math.random() * 0.65;
      const opacity = layer < 0.5 ? 0.35 + Math.random() * 0.25 : layer < 0.85 ? 0.55 + Math.random() * 0.25 : 0.72 + Math.random() * 0.23;

      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -10 - Math.random() * 40,
        radius,
        speedY,
        speedX: (Math.random() - 0.5) * 0.25,
        opacity,
        swayAmplitude: 0.25 + Math.random() * 0.55,
        swayFrequency: 0.008 + Math.random() * 0.012,
        phase: Math.random() * Math.PI * 2,
      };
    };

    const initFlakes = () => {
      const targetCount = width < 640 ? 32 : width < 1024 ? 48 : 65;
      flakes = Array.from({ length: targetCount }, () => createFlake(true));
    };

    const resizeCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initFlakes();
    };

    let tick = 0;
    const render = () => {
      if (!document.hidden) {
        tick += 1;
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < flakes.length; i++) {
          const f = flakes[i];
          f.y += f.speedY;
          f.x += f.speedX + Math.sin(tick * f.swayFrequency + f.phase) * f.swayAmplitude;

          if (f.y > height + 12) {
            flakes[i] = createFlake(false);
            continue;
          }
          if (f.x > width + 10) f.x = -10;
          if (f.x < -10) f.x = width + 10;

          ctx.beginPath();
          ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${f.opacity})`;
          ctx.shadowColor = 'rgba(16, 61, 44, 0.16)';
          ctx.shadowBlur = 4;
          ctx.fill();
        }
      }
      animationFrameId = window.requestAnimationFrame(render);
    };

    resizeCanvas();
    animationFrameId = window.requestAnimationFrame(render);

    window.addEventListener('resize', resizeCanvas, { passive: true });
    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-20 pointer-events-none select-none"
    />
  );
}
