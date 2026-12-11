import React, { useEffect, useRef } from 'react';

interface AmbientTechBackdropProps {
  isDark: boolean;
  reducedMotion: boolean;
}

interface ParticleNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  hue: 'cyan' | 'blue' | 'purple';
}

export const AmbientTechBackdrop: React.FC<AmbientTechBackdropProps> = ({
  isDark,
  reducedMotion,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const systemReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const disableAnimation = reducedMotion || systemReduced;

    const nodeCount = 24;
    const nodes: ParticleNode[] = Array.from({ length: nodeCount }, (_, idx) => {
      const seedA = ((idx * 73 + 19) % 97) / 97;
      const seedB = ((idx * 41 + 31) % 89) / 89;
      const hues: ParticleNode['hue'][] = ['cyan', 'blue', 'purple'];
      return {
        x: seedA,
        y: seedB,
        vx: (((idx % 5) - 2) * 0.00012) || 0.00009,
        vy: ((((idx + 2) % 5) - 2) * 0.0001) || -0.00008,
        r: idx % 3 === 0 ? 2.1 : 1.4,
        hue: hues[idx % hues.length],
      };
    });

    let rafId = 0;
    let lastFrameTime = 0;

    const drawFrame = (now: number, stepMotion: boolean) => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      if (canvas.width !== Math.floor(width * dpr) || canvas.height !== Math.floor(height * dpr)) {
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
      }

      if (stepMotion && !document.hidden) {
        for (const n of nodes) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0.02 || n.x > 0.98) n.vx *= -1;
          if (n.y < 0.02 || n.y > 0.98) n.vy *= -1;
        }
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      // Subtle connecting filaments between nearby particles
      const maxDist = Math.min(180, width * 0.16);
      for (let i = 0; i < nodes.length; i++) {
        const ax = nodes[i].x * width;
        const ay = nodes[i].y * height;
        for (let j = i + 1; j < nodes.length; j++) {
          const bx = nodes[j].x * width;
          const by = nodes[j].y * height;
          const dx = ax - bx;
          const dy = ay - by;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * (isDark ? 0.09 : 0.06);
            ctx.strokeStyle = isDark
              ? `rgba(56, 189, 248, ${alpha.toFixed(3)})`
              : `rgba(37, 99, 235, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(ax, ay);
            ctx.lineTo(bx, by);
            ctx.stroke();
          }
        }
      }

      // Soft tech particles
      for (const n of nodes) {
        const px = n.x * width;
        const py = n.y * height;
        const color =
          n.hue === 'cyan'
            ? isDark
              ? 'rgba(34, 211, 238, 0.24)'
              : 'rgba(14, 165, 233, 0.18)'
            : n.hue === 'purple'
              ? isDark
                ? 'rgba(168, 85, 247, 0.2)'
                : 'rgba(139, 92, 246, 0.14)'
              : isDark
                ? 'rgba(59, 130, 246, 0.22)'
                : 'rgba(37, 99, 235, 0.16)';

        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(px, py, n.r, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
      lastFrameTime = now;
    };

    drawFrame(performance.now(), false);

    if (disableAnimation) {
      const onResize = () => drawFrame(performance.now(), false);
      window.addEventListener('resize', onResize, { passive: true });
      return () => window.removeEventListener('resize', onResize);
    }

    const loop = (now: number) => {
      // Cap background canvas refresh ~30fps to preserve battery and game performance
      if (now - lastFrameTime >= 33) {
        drawFrame(now, true);
      }
      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [isDark, reducedMotion]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Architectural hairline grid & soft radial glows */}
      <div
        className={`absolute inset-0 ${
          isDark
            ? 'bg-[radial-gradient(circle_at_15%_18%,rgba(14,165,233,0.08),transparent_42%),radial-gradient(circle_at_85%_78%,rgba(139,92,246,0.07),transparent_44%)]'
            : 'bg-[radial-gradient(circle_at_15%_18%,rgba(37,99,235,0.05),transparent_42%),radial-gradient(circle_at_85%_78%,rgba(14,165,233,0.045),transparent_44%)]'
        }`}
      />
      <canvas ref={canvasRef} className="h-full w-full opacity-90" />
    </div>
  );
};
