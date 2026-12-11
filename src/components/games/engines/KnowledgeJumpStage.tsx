import React, { useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import type { JumpQuestion } from '../../../types/games.ts';

interface KnowledgeJumpStageProps {
  title: string;
  questions: JumpQuestion[];
  onAnswer: (correct: boolean, explanation: string, points: number) => void;
  onComplete: () => void;
}

export const KnowledgeJumpStage: React.FC<KnowledgeJumpStageProps> = ({
  title,
  questions,
  onAnswer,
  onComplete,
}) => {
  const [qIdx, setQIdx] = useState(0);
  const [pickedIdx, setPickedIdx] = useState<number | null>(null);
  const [heroPos, setHeroPos] = useState<'start' | 'platform-0' | 'platform-1' | 'platform-2' | 'fall'>('start');

  const current = questions[qIdx];

  const handleJumpTo = (idx: number) => {
    if (!current || pickedIdx !== null) return;
    setPickedIdx(idx);
    const chosen = current.platforms[idx];

    if (chosen.correct) {
      setHeroPos(`platform-${idx}` as 'platform-0' | 'platform-1' | 'platform-2');
      onAnswer(true, chosen.explanation, 35);
    } else {
      setHeroPos('fall');
      onAnswer(false, chosen.explanation, 0);
    }
  };

  const handleNext = () => {
    if (qIdx + 1 >= questions.length) {
      onComplete();
    } else {
      setQIdx((i) => i + 1);
      setPickedIdx(null);
      setHeroPos('start');
    }
  };

  if (!current) return null;

  // Map hero horizontal & vertical CSS offset smoothly for parabolic jump feel
  const heroCoords = (() => {
    if (heroPos === 'start') return { x: 46, y: 122 };
    if (heroPos === 'fall') return { x: 185, y: 175 };
    const lane = Number(heroPos.split('-')[1]);
    if (lane === 0) return { x: 158, y: 42 };
    if (lane === 1) return { x: 266, y: 74 };
    return { x: 360, y: 108 };
  })();

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">{title}</h3>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            Haz saltar al explorador sobre la plataforma con la respuesta correcta. ¡Cuidado con caer al vacío!
          </p>
        </div>
        <span className="font-mono-num text-xs font-bold text-cyan-600 dark:text-cyan-400">
          Salto {qIdx + 1}/{questions.length}
        </span>
      </div>

      {/* Interactive 2D Platformer SVG Arena */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-b from-slate-900 to-[#09152E] p-4 text-white">
        <p className="mb-3 text-sm font-bold text-cyan-100">{current.prompt}</p>

        <svg viewBox="0 0 430 200" className="h-44 w-full select-none" aria-hidden="true">
          {/* Sky Grid */}
          <defs>
            <linearGradient id="jumpBg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0f2347" />
              <stop offset="100%" stopColor="#071124" />
            </linearGradient>
          </defs>
          <rect x="0" y="0" width="430" height="200" rx="14" fill="url(#jumpBg)" />

          {/* Hazard floor */}
          <rect x="0" y="182" width="430" height="18" fill="#f43f5e" fillOpacity="0.22" />
          <path d="M0 182 Q215 174 430 182" stroke="#fb7185" strokeWidth="1.5" fill="none" />

          {/* Starting ledge */}
          <rect x="16" y="148" width="76" height="16" rx="6" fill="#334155" stroke="#64748b" />
          <text x="54" y="160" textAnchor="middle" fill="#cbd5e1" fontSize="9" fontWeight="700">
            INICIO
          </text>

          {/* 3 Answer Platforms */}
          {[
            { x: 112, y: 68, num: '1' },
            { x: 220, y: 100, num: '2' },
            { x: 320, y: 134, num: '3' },
          ].map((plat, idx) => {
            const opt = current.platforms[idx];
            const isPicked = pickedIdx === idx;
            const fill =
              pickedIdx === null
                ? '#1e3a8a'
                : opt.correct
                  ? '#059669'
                  : isPicked
                    ? '#be123c'
                    : '#1e293b';
            const stroke =
              pickedIdx === null
                ? '#38bdf8'
                : opt.correct
                  ? '#34d399'
                  : isPicked
                    ? '#fb7185'
                    : '#475569';

            return (
              <g key={plat.num}>
                <rect
                  x={plat.x}
                  y={plat.y}
                  width="92"
                  height="18"
                  rx="7"
                  fill={fill}
                  stroke={stroke}
                  strokeWidth="2"
                />
                <text
                  x={plat.x + 46}
                  y={plat.y + 12}
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="10"
                  fontWeight="700"
                >
                  Plataforma {plat.num}
                </text>
              </g>
            );
          })}

          {/* Animated Explorer Character */}
          <g
            style={{
              transform: `translate(${heroCoords.x}px, ${heroCoords.y}px)`,
              transition: 'transform 380ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            <g transform="translate(-14, -22)">
              {/* Visor helmet */}
              <rect x="4" y="2" width="20" height="16" rx="7" fill="#38bdf8" />
              <rect x="8" y="6" width="12" height="7" rx="3" fill="#0f172a" />
              <circle cx="12" cy="9.5" r="1.5" fill="#22d3ee" />
              <circle cx="16" cy="9.5" r="1.5" fill="#22d3ee" />
              {/* Body */}
              <rect x="7" y="18" width="14" height="10" rx="4" fill="#6366f1" />
            </g>
          </g>
        </svg>

        {/* Platform Action Buttons */}
        <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          {current.platforms.map((opt, idx) => {
            const isPicked = pickedIdx === idx;
            return (
              <button
                key={opt.label}
                type="button"
                disabled={pickedIdx !== null}
                onClick={() => handleJumpTo(idx)}
                className={`flex items-start gap-2.5 rounded-xl border p-3 text-left text-xs font-semibold transition-all ${
                  pickedIdx === null
                    ? 'border-cyan-500/40 bg-slate-800/80 text-white hover:border-cyan-400 hover:bg-slate-800'
                    : opt.correct
                      ? 'border-emerald-400 bg-emerald-500/25 text-emerald-100'
                      : isPicked
                        ? 'border-rose-400 bg-rose-500/25 text-rose-100'
                        : 'border-slate-700 bg-slate-900/50 text-slate-400 opacity-60'
                }`}
              >
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-cyan-500/25 font-mono-num text-[11px] font-bold text-cyan-300">
                  {idx + 1}
                </span>
                <span className="leading-snug">{opt.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {pickedIdx !== null && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-900">
          <p className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-200">
            <Sparkles className="h-4 w-4 shrink-0 text-cyan-500" />
            <span>{current.platforms[pickedIdx].explanation}</span>
          </p>
          <button
            type="button"
            onClick={handleNext}
            className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-600 px-4 py-2 text-xs font-bold text-white hover:bg-cyan-700"
          >
            <span>{qIdx + 1 >= questions.length ? 'Completar etapa' : 'Siguiente salto'}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  );
};
