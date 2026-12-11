import React, { useMemo, useState } from 'react';
import { ArrowRight, Puzzle } from 'lucide-react';
import type { FillBlankPuzzle } from '../../../types/games.ts';
import { shuffleArray, validateFillBlanks } from '../../../utils/gameEnginesLogic.ts';

interface FillBlanksBoardProps {
  title: string;
  puzzle: FillBlankPuzzle;
  seed?: number;
  onAttempt: (correct: boolean, explanation: string, points: number) => void;
  onComplete: () => void;
}

export const FillBlanksBoard: React.FC<FillBlanksBoardProps> = ({
  title,
  puzzle,
  seed = 13,
  onAttempt,
  onComplete,
}) => {
  const tokenBank = useMemo(
    () => shuffleArray([...puzzle.expectedTokens, ...puzzle.distractorTokens], seed),
    [puzzle, seed]
  );

  const [placed, setPlaced] = useState<Array<string | null>>(
    Array(puzzle.expectedTokens.length).fill(null)
  );
  const [solved, setSolved] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const handleTokenClick = (token: string) => {
    if (solved || placed.includes(token)) return;
    const firstEmpty = placed.findIndex((p) => p === null);
    if (firstEmpty === -1) return;
    const next = [...placed];
    next[firstEmpty] = token;
    setPlaced(next);
    setFeedback(null);
  };

  const handleClearSlot = (idx: number) => {
    if (solved || placed[idx] === null) return;
    const next = [...placed];
    next[idx] = null;
    setPlaced(next);
    setFeedback(null);
  };

  const handleCheck = () => {
    if (solved) return;
    const res = validateFillBlanks(placed, puzzle.expectedTokens);
    if (res.allCorrect) {
      setSolved(true);
      setFeedback({ ok: true, text: puzzle.explanation });
      onAttempt(true, puzzle.explanation, 45);
    } else {
      const msg = `Acertaste ${res.correctCount} de ${puzzle.expectedTokens.length} espacios. Toca cualquier espacio lleno para cambiar la ficha.`;
      setFeedback({ ok: false, text: msg });
      onAttempt(false, msg, 0);
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <h3 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900 dark:text-white">
          <Puzzle className="h-4 w-4 text-emerald-500" />
          <span>{title}</span>
        </h3>
        <p className="text-xs text-slate-600 dark:text-slate-300">{puzzle.prompt}</p>
      </div>

      {/* Sentence with Interactive Slots */}
      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 text-base font-medium leading-loose text-slate-900 dark:border-slate-800 dark:bg-slate-900/60 dark:text-white">
        {puzzle.segments.map((seg, idx) => (
          <React.Fragment key={idx}>
            <span>{seg}</span>
            {idx < puzzle.expectedTokens.length && (
              <button
                type="button"
                disabled={solved}
                onClick={() => handleClearSlot(idx)}
                aria-label={
                  placed[idx]
                    ? `Espacio ${idx + 1}: ${placed[idx]}. Toca para quitar`
                    : `Espacio ${idx + 1} vacío`
                }
                className={`mx-1.5 inline-flex min-w-[104px] items-center justify-center rounded-xl border-2 px-3 py-1 font-display text-sm font-bold transition-colors ${
                  solved
                    ? 'border-emerald-500 bg-emerald-500/20 text-emerald-700 dark:text-emerald-200'
                    : placed[idx]
                      ? 'border-cyan-500 bg-cyan-50 text-cyan-900 hover:bg-rose-50 dark:bg-cyan-500/20 dark:text-cyan-100'
                      : 'border-dashed border-slate-400 bg-white text-slate-400 dark:border-slate-600 dark:bg-[#0B1733]'
                }`}
              >
                {placed[idx] ?? `___ (${idx + 1})`}
              </button>
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Draggable / Clickable Word Tiles */}
      <div className="space-y-2">
        <p className="text-xs font-bold text-slate-600 dark:text-slate-300">
          Fichas disponibles (toca para colocar en orden):
        </p>
        <div className="flex flex-wrap gap-2">
          {tokenBank.map((token) => {
            const used = placed.includes(token);
            return (
              <button
                key={token}
                type="button"
                disabled={used || solved}
                onClick={() => handleTokenClick(token)}
                className={`rounded-xl border px-4 py-2 text-xs font-bold transition-all ${
                  used
                    ? 'border-slate-200 bg-slate-100 text-slate-400 opacity-50 dark:border-slate-800 dark:bg-slate-900'
                    : 'border-emerald-500/40 bg-white text-slate-900 shadow-sm hover:border-emerald-500 hover:bg-emerald-50 dark:bg-[#0B1733] dark:text-white dark:hover:bg-emerald-500/15'
                }`}
              >
                {token}
              </button>
            );
          })}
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

      {!solved && (
        <div className="flex justify-end">
          <button
            type="button"
            disabled={placed.some((p) => p === null)}
            onClick={handleCheck}
            className="rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-45"
          >
            Validar frase
          </button>
        </div>
      )}
    </div>
  );
};
