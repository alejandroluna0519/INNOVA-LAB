import React, { useState } from 'react';
import { AlertCircle, ArrowRight, CheckCircle2, Eye } from 'lucide-react';
import type { SpotErrorHotspot, SpotErrorScene } from '../../../types/games.ts';

interface SpotErrorStageProps {
  scene: SpotErrorScene;
  onInspectResult: (isErrorFound: boolean, explanation: string, points: number) => void;
  onComplete: () => void;
}

export const SpotErrorStage: React.FC<SpotErrorStageProps> = ({
  scene,
  onInspectResult,
  onComplete,
}) => {
  const [clickedId, setClickedId] = useState<string | null>(null);
  const [solved, setSolved] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const handleHotspotClick = (hs: SpotErrorHotspot) => {
    if (solved) return;
    setClickedId(hs.id);

    if (hs.isError) {
      setSolved(true);
      setFeedback({ ok: true, text: hs.explanation });
      onInspectResult(true, hs.explanation, 45);
    } else {
      setFeedback({ ok: false, text: `Ese elemento está correcto: ${hs.explanation}` });
      onInspectResult(false, hs.explanation, 0);
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <h3 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900 dark:text-white">
          <Eye className="h-4 w-4 text-amber-500" />
          <span>{scene.title}</span>
        </h3>
        <p className="text-xs text-slate-600 dark:text-slate-300">{scene.prompt}</p>
      </div>

      {/* Interactive SVG Diagram with Clickable Hotspots */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 p-4 text-white">
        <div className="relative mx-auto max-w-2xl">
          <svg viewBox="0 0 420 210" className="w-full select-none" aria-hidden="true">
            <rect x="0" y="0" width="420" height="210" rx="14" fill="#0b1733" stroke="#1e293b" />
            {/* Decorative scene context lines */}
            {scene.sceneType === 'lab' && (
              <g stroke="#38bdf8" strokeOpacity="0.25" strokeWidth="1.5">
                <line x1="20" y1="192" x2="400" y2="192" />
                <circle cx="80" cy="56" r="14" fill="#f59e0b" fillOpacity="0.2" />
              </g>
            )}
            {scene.sceneType === 'chart' && (
              <g stroke="#38bdf8" strokeOpacity="0.3" strokeWidth="2" fill="none">
                <polyline points="42,165 80,140 120,104 160,96" />
              </g>
            )}

            {scene.hotspots.map((hs) => {
              const isClicked = clickedId === hs.id;
              const stroke =
                solved && hs.isError
                  ? '#10b981'
                  : isClicked && !hs.isError
                    ? '#f43f5e'
                    : '#38bdf8';
              const fill =
                solved && hs.isError
                  ? '#065f46'
                  : isClicked && !hs.isError
                    ? '#881337'
                    : '#13254d';

              return (
                <g key={hs.id}>
                  <rect
                    x={hs.x}
                    y={hs.y}
                    width={hs.width}
                    height={hs.height}
                    rx="10"
                    fill={fill}
                    fillOpacity="0.75"
                    stroke={stroke}
                    strokeWidth="2"
                  />
                  <foreignObject x={hs.x + 6} y={hs.y + 6} width={hs.width - 12} height={hs.height - 12}>
                    <div className="flex h-full w-full items-center justify-center text-center text-[11px] font-semibold leading-tight text-slate-100">
                      {hs.label}
                    </div>
                  </foreignObject>
                </g>
              );
            })}
          </svg>

          {/* Accessible interactive hotspot overlay buttons */}
          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
            {scene.hotspots.map((hs) => {
              const picked = clickedId === hs.id;
              return (
                <button
                  key={hs.id}
                  type="button"
                  disabled={solved}
                  onClick={() => handleHotspotClick(hs)}
                  className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-left text-xs font-semibold transition-colors ${
                    solved && hs.isError
                      ? 'border-emerald-400 bg-emerald-500/20 text-emerald-100'
                      : picked && !hs.isError
                        ? 'border-rose-400 bg-rose-500/20 text-rose-100'
                        : 'border-cyan-500/35 bg-slate-800/80 text-white hover:border-cyan-400 hover:bg-slate-800'
                  }`}
                >
                  <span className="leading-snug">{hs.label}</span>
                  {solved && hs.isError ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                  ) : picked && !hs.isError ? (
                    <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {feedback && (
        <div
          className={`flex flex-wrap items-center justify-between gap-3 rounded-xl px-4 py-3 text-xs font-medium ${
            feedback.ok
              ? 'bg-emerald-50 text-emerald-900 dark:bg-emerald-500/15 dark:text-emerald-100'
              : 'bg-rose-50 text-rose-900 dark:bg-rose-500/15 dark:text-rose-100'
          }`}
        >
          <span className="flex-1">{feedback.text}</span>
          {solved && (
            <button
              type="button"
              onClick={onComplete}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700"
            >
              <span>Continuar</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      )}
    </div>
  );
};
