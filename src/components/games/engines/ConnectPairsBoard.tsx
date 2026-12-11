import React, { useMemo, useState } from 'react';
import { CheckCircle2, Link2 } from 'lucide-react';
import type { ConnectPairItem } from '../../../types/games.ts';
import { shuffleArray } from '../../../utils/gameEnginesLogic.ts';

interface ConnectPairsBoardProps {
  title: string;
  instruction: string;
  items: ConnectPairItem[];
  seed?: number;
  onPairResult: (correct: boolean, explanation: string, points: number) => void;
  onComplete: () => void;
}

export const ConnectPairsBoard: React.FC<ConnectPairsBoardProps> = ({
  title,
  instruction,
  items,
  seed = 31,
  onPairResult,
  onComplete,
}) => {
  const rightOrder = useMemo(() => shuffleArray(items, seed), [items, seed]);

  const [selectedLeftId, setSelectedLeftId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [draggedLeftId, setDraggedLeftId] = useState<string | null>(null);

  const attemptLink = (leftId: string, rightId: string) => {
    if (matchedIds.includes(leftId) || matchedIds.includes(rightId)) return;

    const leftItem = items.find((i) => i.id === leftId);
    if (!leftItem) return;

    if (leftId === rightId) {
      const next = [...matchedIds, leftId];
      setMatchedIds(next);
      setSelectedLeftId(null);
      setFeedback({ ok: true, text: `¡Conexión exacta! ${leftItem.explanation}` });
      onPairResult(true, leftItem.explanation, 25);

      if (next.length === items.length) {
        window.setTimeout(() => onComplete(), 500);
      }
    } else {
      setSelectedLeftId(null);
      const errText = 'Esos elementos no corresponden entre sí. Intenta otra pareja.';
      setFeedback({ ok: false, text: errText });
      onPairResult(false, errText, 0);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900 dark:text-white">
            <Link2 className="h-4 w-4 text-purple-500" />
            <span>{title}</span>
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-300">{instruction}</p>
        </div>
        <span className="font-mono-num text-xs font-bold text-emerald-600 dark:text-emerald-400">
          Conectadas: {matchedIds.length}/{items.length}
        </span>
      </div>

      {/* Two-Column Interactive Drag & Click-Link Board */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {/* Left Concepts */}
        <div className="space-y-2.5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            1. Elige o arrastra un elemento
          </p>
          {items.map((item) => {
            const matched = matchedIds.includes(item.id);
            const selected = selectedLeftId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                draggable={!matched}
                onDragStart={() => {
                  setDraggedLeftId(item.id);
                  setSelectedLeftId(item.id);
                }}
                onDragEnd={() => setDraggedLeftId(null)}
                disabled={matched}
                onClick={() => setSelectedLeftId(selected ? null : item.id)}
                className={`flex w-full items-center justify-between gap-3 rounded-xl border p-3.5 text-left transition-all ${
                  matched
                    ? 'border-emerald-500/50 bg-emerald-50 text-emerald-950 dark:bg-emerald-500/15 dark:text-emerald-100'
                    : selected
                      ? 'border-purple-500 bg-purple-50 ring-2 ring-purple-500/25 dark:bg-purple-500/20 dark:text-white'
                      : 'border-slate-200 bg-white hover:border-purple-400 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-100'
                }`}
              >
                <div>
                  {item.leftSubtitle && (
                    <span className="block text-[11px] font-semibold text-purple-600 dark:text-purple-400">
                      {item.leftSubtitle}
                    </span>
                  )}
                  <span className="text-sm font-bold">{item.leftLabel}</span>
                </div>
                {matched ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                ) : (
                  <span className="h-3 w-3 shrink-0 rounded-full border-2 border-purple-500 bg-purple-500/20" />
                )}
              </button>
            );
          })}
        </div>

        {/* Right Targets */}
        <div className="space-y-2.5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            2. Suelta o haz clic en su correspondencia
          </p>
          {rightOrder.map((target) => {
            const matched = matchedIds.includes(target.id);
            return (
              <button
                key={target.id}
                type="button"
                disabled={matched}
                onDragOver={(e) => {
                  if (!matched) e.preventDefault();
                }}
                onDrop={(e) => {
                  e.preventDefault();
                  const sourceId = draggedLeftId || selectedLeftId;
                  if (sourceId) attemptLink(sourceId, target.id);
                  setDraggedLeftId(null);
                }}
                onClick={() => {
                  if (selectedLeftId) attemptLink(selectedLeftId, target.id);
                }}
                className={`flex w-full items-center justify-between gap-3 rounded-xl border p-3.5 text-left transition-all ${
                  matched
                    ? 'border-emerald-500/50 bg-emerald-50 text-emerald-950 dark:bg-emerald-500/15 dark:text-emerald-100'
                    : selectedLeftId
                      ? 'border-dashed border-cyan-500 bg-cyan-50/50 hover:bg-cyan-50 dark:bg-cyan-500/10 dark:text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-800 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-200'
                }`}
              >
                <span className="text-xs font-semibold leading-snug sm:text-sm">{target.rightLabel}</span>
                {matched && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />}
              </button>
            );
          })}
        </div>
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
