import React, { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Link2, Sparkles } from 'lucide-react';
import type { ImageConceptRound } from '../../../types/menteVisual.ts';
import { shuffleArray } from '../../../utils/gameEnginesLogic.ts';
import { VisualArtwork } from './VisualArtwork.tsx';

interface ImageConceptMatchStageProps {
  round: ImageConceptRound;
  seed?: number;
  onResult: (correct: boolean, explanation: string, points: number) => void;
  onComplete: () => void;
}

export const ImageConceptMatchStage: React.FC<ImageConceptMatchStageProps> = ({
  round,
  seed = 37,
  onResult,
  onComplete,
}) => {
  const rightOrder = useMemo(() => shuffleArray(round.pairs, seed), [round, seed]);

  const [selectedLeftId, setSelectedLeftId] = useState<string | null>(null);
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [recentMatchId, setRecentMatchId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const attemptMatch = (leftId: string, rightId: string) => {
    if (matchedIds.includes(leftId) || matchedIds.includes(rightId)) return;
    const item = round.pairs.find((p) => p.id === leftId);
    if (!item) return;

    if (leftId === rightId) {
      const next = [...matchedIds, leftId];
      setMatchedIds(next);
      setSelectedLeftId(null);
      setRecentMatchId(leftId);
      window.setTimeout(() => setRecentMatchId(null), 650);
      setFeedback({ ok: true, text: `¡Asociación correcta! ${item.explanation}` });
      onResult(true, item.explanation, 30);
    } else {
      setSelectedLeftId(null);
      const err = 'Esa imagen corresponde a otro concepto. Observa los detalles visuales e inténtalo de nuevo.';
      setFeedback({ ok: false, text: err });
      onResult(false, err, 0);
    }
  };

  const allDone = matchedIds.length >= round.pairs.length;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900 dark:text-white">
            <Link2 className="h-4 w-4 text-purple-500" />
            <span>Une la imagen con su concepto · {round.title}</span>
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-300">{round.instruction}</p>
        </div>
        <span className="font-mono-num text-xs font-bold text-purple-600 dark:text-purple-400">
          Asociadas: {matchedIds.length}/{round.pairs.length}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {/* Left: Draggable Visual Cards */}
        <div className="space-y-2.5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            1. Arrastra o selecciona una imagen
          </p>
          <div className="grid grid-cols-2 gap-3">
            {round.pairs.map((item) => {
              const matched = matchedIds.includes(item.id);
              const selected = selectedLeftId === item.id;
              const pulsed = recentMatchId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  draggable={!matched}
                  disabled={matched}
                  aria-label={`Imagen: ${item.asset.alt}`}
                  onDragStart={() => {
                    setDraggedId(item.id);
                    setSelectedLeftId(item.id);
                  }}
                  onDragEnd={() => setDraggedId(null)}
                  onClick={() => setSelectedLeftId(selected ? null : item.id)}
                  className={`group relative overflow-hidden rounded-xl border p-2 text-left transition-all ${
                    pulsed ? 'scale-[1.03]' : ''
                  } ${
                    matched
                      ? 'border-emerald-500/60 bg-emerald-50/70 opacity-75 dark:bg-emerald-500/15'
                      : selected
                        ? 'border-purple-500 bg-purple-50 ring-2 ring-purple-500/30 dark:bg-purple-500/20'
                        : 'border-slate-200 bg-white hover:border-purple-400 dark:border-slate-800 dark:bg-slate-900/70'
                  }`}
                >
                  <VisualArtwork asset={item.asset} className="aspect-[4/3] w-full rounded-lg" />
                  <div className="mt-1.5 flex items-center justify-between gap-1 text-[11px] font-semibold text-slate-700 dark:text-slate-200">
                    <span className="truncate">{item.asset.alt}</span>
                    {matched && <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-500" />}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Concept Drop Targets */}
        <div className="space-y-2.5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            2. Suelta o toca el concepto correspondiente
          </p>
          <div className="space-y-2.5">
            {rightOrder.map((target) => {
              const matched = matchedIds.includes(target.id);
              const pulsed = recentMatchId === target.id;
              return (
                <button
                  key={target.id}
                  type="button"
                  disabled={matched}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    const src = draggedId || selectedLeftId;
                    if (src) attemptMatch(src, target.id);
                    setDraggedId(null);
                  }}
                  onClick={() => {
                    if (selectedLeftId) attemptMatch(selectedLeftId, target.id);
                  }}
                  className={`flex w-full items-center justify-between gap-3 rounded-xl border p-3.5 text-left transition-all ${
                    pulsed ? 'scale-[1.02]' : ''
                  } ${
                    matched
                      ? 'border-emerald-500/50 bg-emerald-50 text-emerald-950 dark:bg-emerald-500/15 dark:text-emerald-100'
                      : selectedLeftId
                        ? 'border-cyan-500/60 bg-cyan-50/40 hover:bg-cyan-50 dark:bg-cyan-500/10 dark:text-white dark:hover:bg-cyan-500/20'
                        : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-100'
                  }`}
                >
                  <div>
                    <p className="font-display text-sm font-bold">{target.conceptTitle}</p>
                    <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                      {target.conceptDescription}
                    </p>
                  </div>
                  {matched ? (
                    <Sparkles className="h-4 w-4 shrink-0 text-emerald-500" />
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
          <span>{feedback.text}</span>
          {allDone && (
            <button
              type="button"
              onClick={onComplete}
              className="inline-flex items-center gap-1.5 rounded-xl bg-purple-600 px-4 py-2 text-xs font-bold text-white hover:bg-purple-700"
            >
              <span>Siguiente modalidad</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      )}
    </div>
  );
};
