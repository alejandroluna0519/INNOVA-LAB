import React, { useMemo, useState } from 'react';
import { ArrowRight, HelpCircle, Lightbulb } from 'lucide-react';
import type { GuessConceptPuzzle } from '../../../types/games.ts';
import { shuffleArray } from '../../../utils/gameEnginesLogic.ts';

interface GuessConceptStageProps {
  title: string;
  puzzles: GuessConceptPuzzle[];
  seed?: number;
  onResult: (correct: boolean, explanation: string, points: number) => void;
  onComplete: () => void;
}

export const GuessConceptStage: React.FC<GuessConceptStageProps> = ({
  title,
  puzzles,
  seed = 23,
  onResult,
  onComplete,
}) => {
  const [pIdx, setPIdx] = useState(0);
  const [revealedCount, setRevealedCount] = useState(1);
  const [pickedOption, setPickedOption] = useState<string | null>(null);

  const current = puzzles[pIdx];

  const shuffledOptions = useMemo(
    () => (current ? shuffleArray(current.options, seed + pIdx) : []),
    [current, seed, pIdx]
  );

  if (!current) return null;

  const currentStake = revealedCount === 1 ? 60 : revealedCount === 2 ? 45 : 30;

  const handlePick = (opt: string) => {
    if (pickedOption !== null) return;
    setPickedOption(opt);
    const ok = opt === current.answer;
    onResult(ok, current.explanation, ok ? currentStake : 0);
  };

  const handleNext = () => {
    if (pIdx + 1 >= puzzles.length) {
      onComplete();
    } else {
      setPIdx((i) => i + 1);
      setRevealedCount(1);
      setPickedOption(null);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900 dark:text-white">
            <HelpCircle className="h-4 w-4 text-cyan-500" />
            <span>{title}</span>
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            Adivina el concepto con la menor cantidad de pistas para ganar más puntos.
          </p>
        </div>
        <span className="font-mono-num text-xs font-bold text-amber-600 dark:text-amber-400">
          Premio actual: +{currentStake} pts · Reto {pIdx + 1}/{puzzles.length}
        </span>
      </div>

      {/* Progressive Clues */}
      <div className="space-y-2">
        {current.clues.slice(0, revealedCount).map((clue, idx) => (
          <div
            key={clue}
            className="flex items-start gap-2.5 rounded-xl border border-cyan-500/30 bg-cyan-50/70 p-3 text-xs font-medium text-slate-800 dark:bg-cyan-500/10 dark:text-cyan-100"
          >
            <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-cyan-600 dark:text-cyan-400" />
            <span>
              <strong>Pista {idx + 1}:</strong> {clue.replace(/^Pista \d+ \([^)]+\): /, '')}
            </span>
          </div>
        ))}

        {revealedCount < 3 && pickedOption === null && (
          <button
            type="button"
            onClick={() => setRevealedCount((c) => Math.min(3, c + 1))}
            className="text-xs font-bold text-purple-600 hover:underline dark:text-purple-400"
          >
            + Revelar siguiente pista (reduce premio a {revealedCount === 1 ? 45 : 30} pts)
          </button>
        )}
      </div>

      {/* Candidate Concepts */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {shuffledOptions.map((opt) => {
          const isPicked = pickedOption === opt;
          const isAnswer = opt === current.answer;
          return (
            <button
              key={opt}
              type="button"
              disabled={pickedOption !== null}
              onClick={() => handlePick(opt)}
              className={`rounded-xl border p-3.5 text-left font-display text-sm font-bold transition-colors ${
                pickedOption === null
                  ? 'border-slate-200 bg-white hover:border-cyan-500 dark:border-slate-800 dark:bg-slate-900'
                  : isAnswer
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-950 dark:bg-emerald-500/20 dark:text-emerald-100'
                    : isPicked
                      ? 'border-rose-500 bg-rose-50 text-rose-950 dark:bg-rose-500/20 dark:text-rose-100'
                      : 'border-slate-200 opacity-55 dark:border-slate-800'
              }`}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {pickedOption !== null && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-900">
          <p className="flex-1 text-xs text-slate-700 dark:text-slate-200">{current.explanation}</p>
          <button
            type="button"
            onClick={handleNext}
            className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-600 px-4 py-2 text-xs font-bold text-white hover:bg-cyan-700"
          >
            <span>{pIdx + 1 >= puzzles.length ? 'Siguiente etapa' : 'Siguiente concepto'}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  );
};
