import React, { useMemo, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUp, CheckCircle2, ListOrdered } from 'lucide-react';
import type { VisualSequenceRound, VisualSequenceStep } from '../../../types/menteVisual.ts';
import { shuffleArray } from '../../../utils/gameEnginesLogic.ts';
import { evaluateVisualSequence } from '../../../utils/menteVisualLogic.ts';
import { VisualArtwork } from './VisualArtwork.tsx';

interface VisualSequenceStageProps {
  round: VisualSequenceRound;
  seed?: number;
  onResult: (correct: boolean, explanation: string, points: number) => void;
  onComplete: () => void;
}

export const VisualSequenceStage: React.FC<VisualSequenceStageProps> = ({
  round,
  seed = 73,
  onResult,
  onComplete,
}) => {
  const expectedIds = useMemo(
    () => [...round.steps].sort((a, b) => a.correctOrder - b.correctOrder).map((s) => s.id),
    [round]
  );

  const [ordered, setOrdered] = useState<VisualSequenceStep[]>(() => {
    const shuffled = shuffleArray(round.steps, seed);
    if (shuffled.every((s, idx) => s.id === expectedIds[idx]) && shuffled.length > 1) {
      [shuffled[0], shuffled[1]] = [shuffled[1], shuffled[0]];
    }
    return shuffled;
  });

  const [dragIdx, setDragIdx] = useState<number | null>(null);
  const [solved, setSolved] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const moveStep = (from: number, to: number) => {
    if (solved || to < 0 || to >= ordered.length || from === to) return;
    const copy = [...ordered];
    const [moved] = copy.splice(from, 1);
    copy.splice(to, 0, moved);
    setOrdered(copy);
  };

  const handleCheck = () => {
    if (solved) return;
    const res = evaluateVisualSequence(
      ordered.map((s) => s.id),
      expectedIds
    );
    if (res.allCorrect) {
      setSolved(true);
      setFeedback({ ok: true, text: `¡Secuencia perfecta! ${round.explanation}` });
      onResult(true, round.explanation, 50);
    } else {
      const msg = `Tienes ${res.exactPositions} de ${expectedIds.length} pasos en su posición correcta. Ajusta el orden y vuelve a comprobar.`;
      setFeedback({ ok: false, text: msg });
      onResult(false, msg, 0);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900 dark:text-white">
            <ListOrdered className="h-4 w-4 text-blue-500" />
            <span>Ordena la secuencia visual · {round.title}</span>
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-300">{round.instruction}</p>
        </div>
        <span className="font-mono-num text-xs font-bold text-blue-600 dark:text-blue-400">
          {ordered.length} etapas visuales
        </span>
      </div>

      <div className="space-y-2.5">
        {ordered.map((step, idx) => (
          <div
            key={step.id}
            draggable={!solved}
            onDragStart={() => setDragIdx(idx)}
            onDragOver={(e) => e.preventDefault()}
            onDrop={() => {
              if (dragIdx !== null) moveStep(dragIdx, idx);
              setDragIdx(null);
            }}
            className={`flex items-center justify-between gap-3 rounded-2xl border p-3 transition-colors ${
              solved
                ? 'border-emerald-500/50 bg-emerald-50/70 dark:bg-emerald-500/15'
                : 'cursor-grab border-slate-200 bg-white hover:border-blue-400 dark:border-slate-800 dark:bg-slate-900/70'
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-500/15 font-mono-num text-xs font-bold text-blue-700 dark:text-cyan-400">
                {idx + 1}
              </span>
              <VisualArtwork
                asset={step.asset}
                className="h-14 w-20 shrink-0 rounded-xl border border-slate-700/50"
              />
              <div>
                <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
                  {step.title}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-300">{step.detail}</p>
              </div>
            </div>

            {!solved && (
              <div className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  disabled={idx === 0}
                  aria-label={`Mover ${step.title} antes`}
                  onClick={() => moveStep(idx, idx - 1)}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 disabled:opacity-35 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <ArrowUp className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  disabled={idx === ordered.length - 1}
                  aria-label={`Mover ${step.title} después`}
                  onClick={() => moveStep(idx, idx + 1)}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 disabled:opacity-35 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <ArrowDown className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        {!solved ? (
          <button
            type="button"
            onClick={handleCheck}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-blue-700"
          >
            <CheckCircle2 className="h-4 w-4" />
            <span>Verificar secuencia visual</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={onComplete}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-emerald-700"
          >
            <span>Siguiente modalidad</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        )}

        {feedback && (
          <p
            className={`flex-1 rounded-xl px-3.5 py-2 text-xs font-medium ${
              feedback.ok
                ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-200'
                : 'bg-rose-50 text-rose-800 dark:bg-rose-500/15 dark:text-rose-200'
            }`}
          >
            {feedback.text}
          </p>
        )}
      </div>
    </div>
  );
};
