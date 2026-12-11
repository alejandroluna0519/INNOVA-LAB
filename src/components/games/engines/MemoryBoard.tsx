import React, { useEffect, useState } from 'react';
import { Atom, BarChart3, CheckCircle2, Cpu, Lightbulb, Microscope, Rocket, Shield, Target } from 'lucide-react';
import type { MemoryCard, MemoryPairDefinition } from '../../../types/games.ts';
import { createShuffledMemoryDeck, evaluateMemoryPair } from '../../../utils/gameEnginesLogic.ts';

interface MemoryBoardProps {
  title: string;
  instruction: string;
  pairs: MemoryPairDefinition[];
  maxPairs: number;
  seed?: number;
  onAttempt: (result: { matched: boolean; explanation?: string; points: number }) => void;
  onComplete: () => void;
}

const ICON_MAP = {
  atom: Atom,
  microscope: Microscope,
  lightbulb: Lightbulb,
  cpu: Cpu,
  target: Target,
  chart: BarChart3,
  shield: Shield,
  rocket: Rocket,
};

export const MemoryBoard: React.FC<MemoryBoardProps> = ({
  title,
  instruction,
  pairs,
  maxPairs,
  seed = 19,
  onAttempt,
  onComplete,
}) => {
  const [cards, setCards] = useState<MemoryCard[]>(() =>
    createShuffledMemoryDeck(pairs, maxPairs, seed)
  );
  const [selectedUids, setSelectedUids] = useState<string[]>([]);
  const [locked, setLocked] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [completedSent, setCompletedSent] = useState(false);

  const matchedPairsCount = cards.filter((c) => c.matched).length / 2;
  const totalPairs = Math.min(maxPairs, pairs.length);

  useEffect(() => {
    if (matchedPairsCount === totalPairs && totalPairs > 0 && !completedSent) {
      setCompletedSent(true);
      const t = window.setTimeout(() => onComplete(), 550);
      return () => window.clearTimeout(t);
    }
  }, [matchedPairsCount, totalPairs, completedSent, onComplete]);

  const handleCardClick = (card: MemoryCard) => {
    if (locked || card.matched || selectedUids.includes(card.uid)) return;

    const nextSelected = [...selectedUids, card.uid];
    setSelectedUids(nextSelected);

    if (nextSelected.length === 2) {
      setLocked(true);
      setAttempts((a) => a + 1);
      const [firstUid, secondUid] = nextSelected;
      const evalRes = evaluateMemoryPair(cards, firstUid, secondUid);

      if (evalRes.isMatch && evalRes.pairId) {
        const pairDef = pairs.find((p) => p.id === evalRes.pairId);
        setCards((prev) =>
          prev.map((c) =>
            c.pairId === evalRes.pairId ? { ...c, matched: true, flipped: true } : c
          )
        );
        const msg = pairDef ? `¡Pareja encontrada! ${pairDef.explanation}` : '¡Pareja correcta!';
        setFeedback({ ok: true, text: msg });
        onAttempt({ matched: true, explanation: msg, points: 25 });
        window.setTimeout(() => {
          setSelectedUids([]);
          setLocked(false);
        }, 380);
      } else {
        setFeedback({
          ok: false,
          text: 'No coinciden. Memoriza la posición de ambas tarjetas e inténtalo de nuevo.',
        });
        onAttempt({ matched: false, points: 0 });
        window.setTimeout(() => {
          setSelectedUids([]);
          setLocked(false);
        }, 720);
      }
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">{title}</h3>
          <p className="text-xs text-slate-600 dark:text-slate-300">{instruction}</p>
        </div>
        <div className="flex items-center gap-3 font-mono-num text-xs font-semibold">
          <span className="text-emerald-600 dark:text-emerald-400">
            Parejas: {matchedPairsCount}/{totalPairs}
          </span>
          <span className="text-slate-500 dark:text-slate-400">Intentos: {attempts}</span>
        </div>
      </div>

      {/* Card Grid with 3D Flip Effect */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {cards.map((card) => {
          const isOpen = card.matched || selectedUids.includes(card.uid);
          const IconComp = card.icon ? ICON_MAP[card.icon] : null;
          return (
            <button
              key={card.uid}
              type="button"
              onClick={() => handleCardClick(card)}
              disabled={card.matched}
              aria-label={
                isOpen ? `Tarjeta descubierta: ${card.label}` : 'Voltear tarjeta oculta de memoria'
              }
              className="group relative h-28 w-full perspective-[900px] focus:outline-none sm:h-32"
            >
              <div
                className={`relative h-full w-full transition-transform duration-300 [transform-style:preserve-3d] ${
                  isOpen ? '[transform:rotateY(180deg)]' : ''
                }`}
              >
                {/* Back Face */}
                <div className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-slate-300 bg-gradient-to-br from-slate-100 to-slate-200 p-3 shadow-sm [backface-visibility:hidden] group-hover:border-cyan-500 dark:border-slate-700 dark:from-slate-800 dark:to-slate-900">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-500/15 font-display text-sm font-bold text-cyan-700 dark:text-cyan-300">
                    ?
                  </div>
                  <span className="mt-1.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    {card.side === 'term' ? 'Concepto' : 'Definición'}
                  </span>
                </div>

                {/* Front Face */}
                <div
                  className={`absolute inset-0 flex flex-col items-center justify-center rounded-2xl border p-3 text-center [backface-visibility:hidden] [transform:rotateY(180deg)] ${
                    card.matched
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-950 dark:bg-emerald-500/20 dark:text-emerald-100'
                      : 'border-cyan-500 bg-white text-slate-900 dark:bg-[#0F1F44] dark:text-white'
                  }`}
                >
                  {card.matched && (
                    <CheckCircle2 className="absolute right-2 top-2 h-3.5 w-3.5 text-emerald-500" />
                  )}
                  {IconComp && <IconComp className="mb-1 h-5 w-5 text-cyan-600 dark:text-cyan-400" />}
                  <span className="text-xs font-bold leading-snug">{card.label}</span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {feedback && (
        <p
          className={`rounded-xl px-4 py-2.5 text-xs font-medium ${
            feedback.ok
              ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-200'
              : 'bg-rose-50 text-rose-800 dark:bg-rose-500/15 dark:text-rose-200'
          }`}
        >
          {feedback.text}
        </p>
      )}
    </div>
  );
};
