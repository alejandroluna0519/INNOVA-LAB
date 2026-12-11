import React, { useState } from 'react';
import { ArrowRight, Dices, RotateCw } from 'lucide-react';
import type { WheelSegment } from '../../../types/games.ts';

interface ChallengeWheelProps {
  title: string;
  segments: WheelSegment[];
  requiredSpins: number;
  onChallengeAnswered: (correct: boolean, explanation: string, points: number) => void;
  onComplete: () => void;
}

export const ChallengeWheel: React.FC<ChallengeWheelProps> = ({
  title,
  segments,
  requiredSpins,
  onChallengeAnswered,
  onComplete,
}) => {
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [activeSegment, setActiveSegment] = useState<WheelSegment | null>(null);
  const [resolvedIds, setResolvedIds] = useState<string[]>([]);
  const [pickedOpt, setPickedOpt] = useState<number | null>(null);

  const sliceAngle = 360 / segments.length;

  const handleSpin = () => {
    if (spinning || activeSegment) return;
    const remaining = segments.filter((s) => !resolvedIds.includes(s.id));
    const pool = remaining.length > 0 ? remaining : segments;
    const targetSeg = pool[Math.floor(Math.random() * pool.length)];
    const targetIndex = segments.findIndex((s) => s.id === targetSeg.id);

    // Align target wedge center with top pointer (270 deg in SVG coords, or 0 deg top)
    const wedgeCenter = targetIndex * sliceAngle + sliceAngle / 2;
    const desiredMod = (360 - wedgeCenter) % 360;
    const currentMod = rotation % 360;
    const delta = (desiredMod - currentMod + 360) % 360;
    const nextRot = rotation + 720 + delta;

    setSpinning(true);
    setRotation(nextRot);
    setPickedOpt(null);

    window.setTimeout(() => {
      setSpinning(false);
      setActiveSegment(targetSeg);
    }, 950);
  };

  const handlePickOption = (idx: number) => {
    if (!activeSegment || pickedOpt !== null) return;
    setPickedOpt(idx);
    const chosen = activeSegment.options[idx];
    onChallengeAnswered(chosen.correct, chosen.explanation, chosen.correct ? 40 : 0);
  };

  const handleContinue = () => {
    if (!activeSegment) return;
    const nextResolved = resolvedIds.includes(activeSegment.id)
      ? resolvedIds
      : [...resolvedIds, activeSegment.id];
    setResolvedIds(nextResolved);
    setActiveSegment(null);
    setPickedOpt(null);

    if (nextResolved.length >= requiredSpins) {
      onComplete();
    }
  };

  const polarToCartesian = (cx: number, cy: number, r: number, angleDeg: number) => {
    const rad = ((angleDeg - 90) * Math.PI) / 180;
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
  };

  const describeArc = (cx: number, cy: number, r: number, startAngle: number, endAngle: number) => {
    const start = polarToCartesian(cx, cy, r, endAngle);
    const end = polarToCartesian(cx, cy, r, startAngle);
    const largeArc = endAngle - startAngle <= 180 ? '0' : '1';
    return `M ${cx} ${cy} L ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 0 ${end.x} ${end.y} Z`;
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900 dark:text-white">
            <Dices className="h-4 w-4 text-purple-500" />
            <span>{title}</span>
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            Gira la ruleta animada para sortear un desafío creativo real y elige la solución más ingeniosa.
          </p>
        </div>
        <span className="font-mono-num text-xs font-bold text-purple-600 dark:text-purple-400">
          Retos superados: {resolvedIds.length}/{requiredSpins}
        </span>
      </div>

      <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
        {/* SVG Spinning Wheel */}
        <div className="flex flex-col items-center justify-center gap-4 lg:col-span-5">
          <div className="relative flex items-center justify-center">
            {/* Top Pointer */}
            <div
              aria-hidden="true"
              className="absolute -top-2 z-10 h-0 w-0 border-x-[10px] border-t-[16px] border-x-transparent border-t-amber-400 drop-shadow"
            />
            <svg
              viewBox="0 0 240 240"
              className="h-56 w-56 select-none drop-shadow-md"
              aria-label="Ruleta de desafíos"
            >
              <g
                style={{
                  transform: `rotate(${rotation}deg)`,
                  transformOrigin: '120px 120px',
                  transition: 'transform 900ms cubic-bezier(0.15, 0.85, 0.25, 1)',
                }}
              >
                {segments.map((seg, i) => {
                  const start = i * sliceAngle;
                  const end = start + sliceAngle;
                  const mid = start + sliceAngle / 2;
                  const labelPos = polarToCartesian(120, 120, 68, mid);
                  const words = seg.label.split(' ');
                  const midSplit = Math.ceil(words.length / 2);
                  const line1 = words.slice(0, midSplit).join(' ');
                  const line2 = words.slice(midSplit).join(' ');
                  return (
                    <g key={seg.id}>
                      <path
                        d={describeArc(120, 120, 110, start, end)}
                        fill={seg.color}
                        stroke="#0f172a"
                        strokeWidth="2.5"
                        opacity={resolvedIds.includes(seg.id) ? 0.55 : 1}
                      />
                      <text
                        x={labelPos.x}
                        y={labelPos.y}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        fill="#ffffff"
                        fontFamily="system-ui, -apple-system, sans-serif"
                        fontSize="10"
                        fontWeight="700"
                        letterSpacing="0.02em"
                        transform={`rotate(${mid}, ${labelPos.x}, ${labelPos.y})`}
                      >
                        {line2 ? (
                          <>
                            <tspan x={labelPos.x} dy="-0.55em">
                              {line1}
                            </tspan>
                            <tspan x={labelPos.x} dy="1.2em">
                              {line2}
                            </tspan>
                          </>
                        ) : (
                          line1
                        )}
                      </text>
                    </g>
                  );
                })}
                <circle cx="120" cy="120" r="18" fill="#0f172a" stroke="#ffffff" strokeWidth="3" />
              </g>
            </svg>
          </div>

          <button
            type="button"
            disabled={spinning || activeSegment !== null}
            onClick={handleSpin}
            className="inline-flex items-center gap-2 rounded-xl bg-purple-600 px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-purple-700 disabled:opacity-50"
          >
            <RotateCw className={`h-4 w-4 ${spinning ? 'animate-spin' : ''}`} />
            <span>{spinning ? 'Girando ruleta...' : activeSegment ? 'Resuelve el reto' : 'Girar ruleta'}</span>
          </button>
        </div>

        {/* Active Challenge Panel */}
        <div className="lg:col-span-7">
          {!activeSegment ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-sm text-slate-600 dark:border-slate-700 dark:bg-slate-900/50 dark:text-slate-300">
              {spinning
                ? 'Seleccionando desafío aleatorio...'
                : 'Presiona "Girar ruleta" para revelar el siguiente reto creativo.'}
            </div>
          ) : (
            <div className="space-y-3 rounded-2xl border border-purple-500/35 bg-purple-50/70 p-5 dark:bg-purple-500/10">
              <p className="text-xs font-bold uppercase tracking-wider text-purple-700 dark:text-purple-300">
                {activeSegment.label}
              </p>
              <h4 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                {activeSegment.challengeTitle}
              </h4>
              <p className="text-sm text-slate-700 dark:text-slate-200">{activeSegment.challengePrompt}</p>

              <div className="space-y-2 pt-1">
                {activeSegment.options.map((opt, idx) => {
                  const isPicked = pickedOpt === idx;
                  return (
                    <button
                      key={opt.label}
                      type="button"
                      disabled={pickedOpt !== null}
                      onClick={() => handlePickOption(idx)}
                      className={`w-full rounded-xl border p-3 text-left text-xs font-semibold transition-colors ${
                        pickedOpt === null
                          ? 'border-slate-200 bg-white hover:border-purple-500 dark:border-slate-700 dark:bg-slate-900'
                          : opt.correct
                            ? 'border-emerald-500 bg-emerald-50 text-emerald-950 dark:bg-emerald-500/20 dark:text-emerald-100'
                            : isPicked
                              ? 'border-rose-500 bg-rose-50 text-rose-950 dark:bg-rose-500/20 dark:text-rose-100'
                              : 'border-slate-200 opacity-60 dark:border-slate-800'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              {pickedOpt !== null && (
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <p className="flex-1 text-xs text-slate-700 dark:text-slate-200">
                    {activeSegment.options[pickedOpt].explanation}
                  </p>
                  <button
                    type="button"
                    onClick={handleContinue}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-purple-600 px-4 py-2 text-xs font-bold text-white hover:bg-purple-700"
                  >
                    <span>
                      {resolvedIds.length + 1 >= requiredSpins ? 'Siguiente etapa' : 'Listo para otro giro'}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
