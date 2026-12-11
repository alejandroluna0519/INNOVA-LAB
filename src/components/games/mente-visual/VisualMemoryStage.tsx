import React, { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Grid2X2, Sparkles } from 'lucide-react';
import type { VisualMemoryCard, VisualMemoryPair } from '../../../types/menteVisual.ts';
import { buildVisualMemoryDeck, evaluateVisualMemoryPair } from '../../../utils/menteVisualLogic.ts';
import { VisualArtwork } from './VisualArtwork.tsx';

interface VisualMemoryStageProps {
  pairs: VisualMemoryPair[];
  mode: 'image-image' | 'image-concept';
  seed?: number;
  onResult: (correct: boolean, explanation: string, points: number) => void;
  onComplete: () => void;
}

export const VisualMemoryStage: React.FC<VisualMemoryStageProps> = ({
  pairs,
  mode,
  seed = 91,
  onResult,
  onComplete,
}) => {
  const deck = useMemo(() => buildVisualMemoryDeck(pairs, mode, seed), [pairs, mode, seed]);

  const [flippedUids, setFlippedUids] = useState<string[]>([]);
  const [matchedPairIds, setMatchedPairIds] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [locked, setLocked] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const handleFlip = (card: VisualMemoryCard) => {
    if (locked || flippedUids.includes(card.uid) || matchedPairIds.includes(card.pairId)) return;
    const nextFlipped = [...flippedUids, card.uid];
    setFlippedUids(nextFlipped);

    if (nextFlipped.length === 2) {
      setMoves((m) => m + 1);
      const first = deck.find((c) => c.uid === nextFlipped[0]);
      const second = deck.find((c) => c.uid === nextFlipped[1]);
      if (!first || !second) return;

      if (evaluateVisualMemoryPair(first, second)) {
        const nextMatched = [...matchedPairIds, first.pairId];
        setMatchedPairIds(nextMatched);
        setFlippedUids([]);
        setFeedback({ ok: true, text: `¡Pareja visual encontrada! ${first.explanation}` });
        onResult(true, first.explanation, 25);
      } else {
        setLocked(true);
        setFeedback({ ok: false, text: 'No coinciden. Memoriza su ubicación y vuelve a intentar.' });
        onResult(false, 'Pareja incorrecta en memoria visual.', 0);
        window.setTimeout(() => {
          setFlippedUids([]);
          setLocked(false);
        }, 720);
      }
    }
  };

  const allMatched = matchedPairIds.length >= pairs.length;
  const gridColsClass =
    deck.length <= 8
      ? 'grid-cols-2 sm:grid-cols-4'
      : deck.length <= 12
        ? 'grid-cols-3 sm:grid-cols-4'
        : 'grid-cols-4';

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900 dark:text-white">
            <Grid2X2 className="h-4 w-4 text-cyan-500" />
            <span>
              Memoria visual ({mode === 'image-image' ? 'Imágenes iguales' : 'Imagen ↔ Concepto'})
            </span>
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            Voltea dos tarjetas por turno para emparejar las {pairs.length} parejas ({deck.length} cartas).
          </p>
        </div>

        <div className="flex items-center gap-4 font-mono-num text-xs font-bold">
          <span className="text-slate-600 dark:text-slate-300">Movimientos: {moves}</span>
          <span className="text-emerald-600 dark:text-emerald-400">
            Parejas: {matchedPairIds.length}/{pairs.length}
          </span>
        </div>
      </div>

      <div className={`grid gap-3 ${gridColsClass}`}>
        {deck.map((card) => {
          const isMatched = matchedPairIds.includes(card.pairId);
          const isFlipped = isMatched || flippedUids.includes(card.uid);

          return (
            <button
              key={card.uid}
              type="button"
              disabled={isMatched}
              aria-label={isFlipped ? `${card.label}` : 'Tarjeta oculta de memoria visual'}
              onClick={() => handleFlip(card)}
              className="group h-32 w-full [perspective:900px]"
            >
              <div
                className={`relative h-full w-full transition-transform duration-300 [transform-style:preserve-3d] ${
                  isFlipped ? '[transform:rotateY(180deg)]' : ''
                }`}
              >
                {/* Card Back */}
                <div className="absolute inset-0 flex flex-col items-center justify-center rounded-xl border border-cyan-500/30 bg-gradient-to-br from-[#10244d] to-[#081229] text-cyan-300 shadow-sm [backface-visibility:hidden] group-hover:border-cyan-400">
                  <Sparkles className="h-5 w-5" />
                  <span className="mt-1 text-[10px] font-bold uppercase tracking-wider text-cyan-200/80">
                    Mente Visual
                  </span>
                </div>

                {/* Card Front */}
                <div
                  className={`absolute inset-0 flex flex-col justify-between overflow-hidden rounded-xl border p-1.5 [backface-visibility:hidden] [transform:rotateY(180deg)] ${
                    isMatched
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-950 dark:bg-emerald-950/60 dark:text-emerald-100'
                      : 'border-cyan-400 bg-white text-slate-900 dark:bg-slate-900 dark:text-white'
                  }`}
                >
                  {card.cardKind === 'image' ? (
                    <>
                      <VisualArtwork asset={card.asset} className="h-20 w-full rounded-lg" />
                      <div className="flex items-center justify-between gap-1 px-1 pt-1">
                        <span className="truncate text-[10px] font-bold">{card.label}</span>
                        {isMatched && <CheckCircle2 className="h-3 w-3 shrink-0 text-emerald-500" />}
                      </div>
                    </>
                  ) : (
                    <div className="flex h-full flex-col items-center justify-center p-2 text-center">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                        Concepto
                      </span>
                      <p className="mt-1 text-xs font-bold leading-snug">{card.conceptText}</p>
                    </div>
                  )}
                </div>
              </div>
            </button>
          );
        })}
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
          {allMatched && (
            <button
              type="button"
              onClick={onComplete}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700"
            >
              <span>Finalizar nivel</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      )}
    </div>
  );
};
