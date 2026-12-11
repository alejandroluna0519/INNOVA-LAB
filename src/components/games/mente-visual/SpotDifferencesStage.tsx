import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Lightbulb, Search } from 'lucide-react';
import type { DifferenceSceneSpec, DifferenceSpot } from '../../../types/menteVisual.ts';
import { registerDifferenceHit } from '../../../utils/menteVisualLogic.ts';
import { SpotDifferencesSceneSvg } from './SpotDifferencesSceneSvg.tsx';

interface SpotDifferencesStageProps {
  spec: DifferenceSceneSpec;
  onResult: (correct: boolean, explanation: string, points: number) => void;
  onComplete: () => void;
}

export const SpotDifferencesStage: React.FC<SpotDifferencesStageProps> = ({
  spec,
  onResult,
  onComplete,
}) => {
  const [foundIds, setFoundIds] = useState<string[]>([]);
  const [hintSpotId, setHintSpotId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const totalSpots = spec.spots.length;
  const allFound = foundIds.length >= totalSpots;

  const handleSpotHit = (spot: DifferenceSpot) => {
    const res = registerDifferenceHit(foundIds, spot.id, totalSpots);
    if (!res.added) {
      // Already counted — show gentle reminder without double scoring
      setFeedback({ ok: true, text: `Ya encontraste esa zona: ${spot.label}.` });
      return;
    }

    setFoundIds(res.nextFoundIds);
    if (hintSpotId === spot.id) setHintSpotId(null);
    setFeedback({ ok: true, text: spot.explanation });
    onResult(true, spot.explanation, 35);
  };

  const handleMissClick = () => {
    if (allFound) return;
    const msg = 'Esa zona es idéntica en ambas imágenes. Observa detalles de color, posición o elementos faltantes.';
    setFeedback({ ok: false, text: msg });
    onResult(false, msg, 0);
  };

  const handleHint = () => {
    const remaining = spec.spots.find((s) => !foundIds.includes(s.id));
    if (!remaining) return;
    setHintSpotId(remaining.id);
    setFeedback({
      ok: true,
      text: `Pista visual activada: revisa el círculo punteado amarillo en ambas escenas.`,
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900 dark:text-white">
            <Search className="h-4 w-4 text-emerald-500" />
            <span>Encuentra las diferencias · {spec.title}</span>
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-300">{spec.subtitle}</p>
        </div>

        <div className="flex items-center gap-2">
          {!allFound && (
            <button
              type="button"
              onClick={handleHint}
              className="inline-flex items-center gap-1 rounded-lg border border-amber-500/40 bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-800 hover:bg-amber-100 dark:bg-amber-500/15 dark:text-amber-200 dark:hover:bg-amber-500/25"
            >
              <Lightbulb className="h-3.5 w-3.5" />
              <span>Señalar pista</span>
            </button>
          )}
          <span className="font-mono-num text-xs font-bold text-emerald-600 dark:text-emerald-400">
            Diferencias: {foundIds.length}/{totalSpots}
          </span>
        </div>
      </div>

      <SpotDifferencesSceneSvg
        spec={spec}
        foundIds={foundIds}
        hintSpotId={hintSpotId}
        onSpotHit={handleSpotHit}
        onMissClick={handleMissClick}
      />

      {feedback && (
        <div
          className={`flex flex-wrap items-center justify-between gap-3 rounded-xl px-4 py-3 text-xs font-medium ${
            feedback.ok
              ? 'bg-emerald-50 text-emerald-900 dark:bg-emerald-500/15 dark:text-emerald-100'
              : 'bg-rose-50 text-rose-900 dark:bg-rose-500/15 dark:text-rose-100'
          }`}
        >
          <span className="flex items-center gap-2">
            {feedback.ok && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />}
            <span>{feedback.text}</span>
          </span>
          {allFound && (
            <button
              type="button"
              onClick={onComplete}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700"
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
