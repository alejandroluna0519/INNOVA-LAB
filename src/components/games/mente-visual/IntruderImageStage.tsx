import React, { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Shapes, XCircle } from 'lucide-react';
import type { IntruderItem, IntruderRound } from '../../../types/menteVisual.ts';
import { shuffleArray } from '../../../utils/gameEnginesLogic.ts';
import { VisualArtwork } from './VisualArtwork.tsx';

interface IntruderImageStageProps {
  round: IntruderRound;
  seed?: number;
  onResult: (correct: boolean, explanation: string, points: number) => void;
  onComplete: () => void;
}

export const IntruderImageStage: React.FC<IntruderImageStageProps> = ({
  round,
  seed = 51,
  onResult,
  onComplete,
}) => {
  const orderedItems = useMemo(() => shuffleArray(round.items, seed), [round, seed]);
  const [pickedId, setPickedId] = useState<string | null>(null);
  const [resolved, setResolved] = useState(false);

  const handlePick = (item: IntruderItem) => {
    if (resolved) return;
    setPickedId(item.id);
    setResolved(true);
    onResult(item.isIntruder, round.explanation, item.isIntruder ? 45 : 0);
  };

  return (
    <div className="space-y-4">
      <div>
        <h3 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900 dark:text-white">
          <Shapes className="h-4 w-4 text-amber-500" />
          <span>{round.title}</span>
        </h3>
        <p className="text-xs text-slate-600 dark:text-slate-300">{round.prompt}</p>
      </div>

      <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4">
        {orderedItems.map((item) => {
          const isPicked = pickedId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              disabled={resolved}
              onClick={() => handlePick(item)}
              className={`group flex flex-col overflow-hidden rounded-2xl border p-2.5 text-left transition-all ${
                !resolved
                  ? 'border-slate-200 bg-white hover:-translate-y-0.5 hover:border-amber-500 dark:border-slate-800 dark:bg-slate-900'
                  : item.isIntruder
                    ? 'border-emerald-500 bg-emerald-50 ring-2 ring-emerald-500/30 dark:bg-emerald-500/20'
                    : isPicked
                      ? 'border-rose-500 bg-rose-50 dark:bg-rose-500/20'
                      : 'border-slate-200 opacity-65 dark:border-slate-800'
              }`}
            >
              <VisualArtwork asset={item.asset} className="aspect-[4/3] w-full rounded-xl" />
              <div className="mt-2.5 flex items-center justify-between gap-1.5">
                <span className="font-display text-xs font-bold text-slate-900 dark:text-white">
                  {item.label}
                </span>
                {resolved && item.isIntruder && (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                )}
                {resolved && isPicked && !item.isIntruder && (
                  <XCircle className="h-4 w-4 shrink-0 text-rose-500" />
                )}
              </div>
            </button>
          );
        })}
      </div>

      {resolved && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex-1 space-y-0.5 text-xs">
            <p className="font-bold text-slate-900 dark:text-white">
              {orderedItems.find((i) => i.id === pickedId)?.isIntruder
                ? '¡Imagen intrusa detectada!'
                : 'Esa imagen sí pertenece al grupo principal'}
            </p>
            <p className="text-slate-600 dark:text-slate-300">{round.explanation}</p>
          </div>
          <button
            type="button"
            onClick={onComplete}
            className="inline-flex items-center gap-1.5 rounded-xl bg-amber-600 px-4 py-2 text-xs font-bold text-white hover:bg-amber-700"
          >
            <span>Siguiente modalidad</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  );
};
