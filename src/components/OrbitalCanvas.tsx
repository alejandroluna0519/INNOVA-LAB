import React, { useEffect, useRef, useState } from 'react';
import type { SectionId } from '../types/innova.ts';

interface OrbitalCanvasProps {
  onSelectTheme: (section: SectionId) => void;
  isDark: boolean;
  reducedMotion?: boolean;
}

interface OrbitNode {
  id: SectionId;
  label: string;
  sublabel: string;
  angleOffset: number;
  radiusRatio: number;
  color: string;
}

const NODES: OrbitNode[] = [
  { id: 'ciencia', label: 'Ciencia', sublabel: 'Leyes y descubrimiento', angleOffset: 0.2, radiusRatio: 0.34, color: '#06B6D4' },
  { id: 'investigacion', label: 'Investigación', sublabel: 'Método y evidencia', angleOffset: 1.45, radiusRatio: 0.34, color: '#8B5CF6' },
  { id: 'tecnologia', label: 'Tecnología', sublabel: 'IA y transformación', angleOffset: 2.7, radiusRatio: 0.34, color: '#3B82F6' },
  { id: 'ideas', label: 'Creatividad', sublabel: 'Método Jack Foster', angleOffset: 3.95, radiusRatio: 0.34, color: '#10B981' },
  { id: 'actualidad', label: 'Empresa & Mercadeo', sublabel: 'Estrategia real', angleOffset: 5.2, radiusRatio: 0.34, color: '#60A5FA' },
];

export const OrbitalCanvas: React.FC<OrbitalCanvasProps> = ({
  onSelectTheme,
  isDark,
  reducedMotion: reducedMotionProp = false,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [activeNode, setActiveNode] = useState<OrbitNode>(NODES[0]);
  const hoveredRef = useRef<string | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion =
      reducedMotionProp || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let startTime = performance.now();

    const draw = (now: number) => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(280, Math.floor(rect.width));
      const height = Math.max(280, Math.floor(rect.height));

      if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
        canvas.width = width * dpr;
        canvas.height = height * dpr;
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      const elapsed = reducedMotion ? 0 : (now - startTime) * 0.00045;
      const baseR = Math.min(width, height);

      // Subtle concentric rings
      ctx.strokeStyle = isDark ? 'rgba(56, 189, 248, 0.16)' : 'rgba(37, 99, 235, 0.16)';
      ctx.lineWidth = 1;
      [0.2, 0.34, 0.44].forEach((ratio) => {
        ctx.beginPath();
        ctx.arc(cx, cy, baseR * ratio, 0, Math.PI * 2);
        ctx.stroke();
      });

      // Compute node positions
      const positions = NODES.map((node) => {
        const angle = node.angleOffset + elapsed;
        const r = baseR * node.radiusRatio;
        return {
          node,
          x: cx + Math.cos(angle) * r,
          y: cy + Math.sin(angle) * r,
        };
      });

      // Connecting mesh lines
      positions.forEach((p, idx) => {
        const next = positions[(idx + 1) % positions.length];
        ctx.strokeStyle = isDark ? 'rgba(99, 102, 241, 0.28)' : 'rgba(37, 99, 235, 0.2)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(p.x, p.y);
        ctx.lineTo(next.x, next.y);
        ctx.stroke();
      });

      // Central core
      const coreGrad = ctx.createRadialGradient(cx, cy, 4, cx, cy, 38);
      coreGrad.addColorStop(0, '#38BDF8');
      coreGrad.addColorStop(0.6, '#2563EB');
      coreGrad.addColorStop(1, 'rgba(37, 99, 235, 0)');
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, 38, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = isDark ? '#F8FAFC' : '#0F172A';
      ctx.font = '600 12px "Outfit", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('INNOVA', cx, cy);

      // Draw orbiting nodes
      positions.forEach(({ node, x, y }) => {
        const isHovered = hoveredRef.current === node.id;
        const radius = isHovered ? 11 : 8;

        ctx.fillStyle = node.color;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = isDark ? '#0A1628' : '#FFFFFF';
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = isDark ? '#E2E8F0' : '#0F172A';
        ctx.font = '600 12px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(node.label, x, y - 16);
      });

      ctx.restore();
      if (!reducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, [isDark, reducedMotionProp]);

  return (
    <div className="relative flex flex-col items-center justify-center rounded-2xl border border-slate-200/80 bg-white/80 p-4 dark:border-slate-800/80 dark:bg-[#0A1733]/85">
      <div className="relative h-[300px] w-full sm:h-[330px]">
        <canvas
          ref={canvasRef}
          aria-label="Simulación orbital interactiva de Ciencia, Investigación, Tecnología, Creatividad y Empresa"
          className="h-full w-full"
        />
      </div>

      {/* Accessible interactive node selector bar */}
      <div className="mt-2 flex w-full flex-wrap items-center justify-center gap-1.5 border-t border-slate-200 pt-3 dark:border-slate-800">
        {NODES.map((node) => (
          <button
            key={node.id}
            type="button"
            onMouseEnter={() => {
              hoveredRef.current = node.id;
              setActiveNode(node);
            }}
            onMouseLeave={() => {
              hoveredRef.current = null;
            }}
            onClick={() => onSelectTheme(node.id)}
            className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              activeNode.id === node.id
                ? 'bg-blue-600 text-white dark:bg-cyan-500 dark:text-slate-950'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800/80 dark:text-slate-300 dark:hover:bg-slate-700'
            }`}
          >
            {node.label}
          </button>
        ))}
      </div>
      <p className="mt-2 text-center text-xs text-slate-600 dark:text-slate-400">
        {activeNode.label}: {activeNode.sublabel} · Haz clic para explorar
      </p>
    </div>
  );
};
