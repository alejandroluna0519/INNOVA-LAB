import React, { useMemo, useState } from 'react';
import { ArrowDown, ArrowUp, CheckCircle2, Layers } from 'lucide-react';
import type { ClassifyCategory, ClassifyItem, OrderStageItem } from '../../../types/games.ts';
import { shuffleArray, validateOrderSequence } from '../../../utils/gameEnginesLogic.ts';

interface CategoryModeProps {
  mode: 'classify';
  title: string;
  instruction: string;
  categories: ClassifyCategory[];
  items: ClassifyItem[];
  onResult: (correct: boolean, explanation: string, points: number) => void;
  onComplete: () => void;
}

interface OrderModeProps {
  mode: 'order';
  title: string;
  instruction: string;
  items: OrderStageItem[];
  seed?: number;
  onResult: (correct: boolean, explanation: string, points: number) => void;
  onComplete: () => void;
}

export type ClassifyOrderBoardProps = CategoryModeProps | OrderModeProps;

export const ClassifyOrderBoard: React.FC<ClassifyOrderBoardProps> = (props) => {
  if (props.mode === 'classify') {
    return <ClassifyCategoryInner {...props} />;
  }
  return <OrderSequenceInner {...props} />;
};

const ClassifyCategoryInner: React.FC<CategoryModeProps> = ({
  title,
  instruction,
  categories,
  items,
  onResult,
  onComplete,
}) => {
  const [placedMap, setPlacedMap] = useState<Record<string, string>>({});
  const [selectedItemId, setSelectedItemId] = useState<string | null>(items[0]?.id ?? null);
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const remaining = items.filter((item) => !placedMap[item.id]);

  const handleAssign = (itemId: string, catId: string) => {
    const item = items.find((i) => i.id === itemId);
    if (!item || placedMap[itemId]) return;

    if (item.categoryId === catId) {
      const nextPlaced = { ...placedMap, [itemId]: catId };
      setPlacedMap(nextPlaced);
      setFeedback({ ok: true, text: `¡Correcto! ${item.explanation}` });
      onResult(true, item.explanation, 20);

      const nextOpen = items.find((i) => !nextPlaced[i.id]);
      setSelectedItemId(nextOpen?.id ?? null);

      if (Object.keys(nextPlaced).length === items.length) {
        window.setTimeout(() => onComplete(), 500);
      }
    } else {
      const errText = `"${item.label}" pertenece a otra área estratégica. Revisa el enfoque e inténtalo de nuevo.`;
      setFeedback({ ok: false, text: errText });
      onResult(false, errText, 0);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900 dark:text-white">
            <Layers className="h-4 w-4 text-blue-500" />
            <span>{title}</span>
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-300">{instruction}</p>
        </div>
        <span className="font-mono-num text-xs font-bold text-emerald-600 dark:text-emerald-400">
          Clasificados: {Object.keys(placedMap).length}/{items.length}
        </span>
      </div>

      {/* Draggable / Selectable Items Tray */}
      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-900/50">
        <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Elementos pendientes (arrastra o selecciona uno y haz clic en su categoría)
        </p>
        <div className="flex flex-wrap gap-2">
          {remaining.map((item) => {
            const active = selectedItemId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                draggable
                onDragStart={() => {
                  setDraggedId(item.id);
                  setSelectedItemId(item.id);
                }}
                onDragEnd={() => setDraggedId(null)}
                onClick={() => setSelectedItemId(item.id)}
                className={`rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-all ${
                  active
                    ? 'border-blue-500 bg-blue-600 text-white shadow-sm'
                    : 'border-slate-200 bg-white text-slate-800 hover:border-blue-400 dark:border-slate-700 dark:bg-[#0B1733] dark:text-slate-100'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Target Categories */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        {categories.map((cat) => {
          const placedHere = items.filter((i) => placedMap[i.id] === cat.id);
          return (
            <button
              key={cat.id}
              type="button"
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                const id = draggedId || selectedItemId;
                if (id) handleAssign(id, cat.id);
                setDraggedId(null);
              }}
              onClick={() => {
                if (selectedItemId) handleAssign(selectedItemId, cat.id);
              }}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 text-left transition-colors hover:border-cyan-500 dark:border-slate-800 dark:bg-slate-900/70"
            >
              <div>
                <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
                  {cat.label}
                </p>
                <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">{cat.description}</p>
              </div>
              <div className="mt-3 space-y-1.5">
                {placedHere.map((p) => (
                  <div
                    key={p.id}
                    className="flex items-center gap-1.5 rounded-lg bg-emerald-50 px-2.5 py-1.5 text-[11px] font-semibold text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-200"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                    <span>{p.label}</span>
                  </div>
                ))}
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

const OrderSequenceInner: React.FC<OrderModeProps> = ({
  title,
  instruction,
  items,
  seed = 53,
  onResult,
  onComplete,
}) => {
  const expectedIds = useMemo(
    () => [...items].sort((a, b) => a.correctOrder - b.correctOrder).map((i) => i.id),
    [items]
  );

  const [ordered, setOrdered] = useState<OrderStageItem[]>(() => {
    const shuffled = shuffleArray(items, seed);
    // Guarantee initial sequence isn't already solved
    if (shuffled.every((it, idx) => it.id === expectedIds[idx]) && shuffled.length > 1) {
      [shuffled[0], shuffled[1]] = [shuffled[1], shuffled[0]];
    }
    return shuffled;
  });

  const [dragIdx, setDragIdx] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [verified, setVerified] = useState(false);

  const moveItem = (from: number, to: number) => {
    if (verified || to < 0 || to >= ordered.length || from === to) return;
    setFeedback(null);
    const next = [...ordered];
    const [removed] = next.splice(from, 1);
    next.splice(to, 0, removed);
    setOrdered(next);
  };

  const handleValidate = () => {
    if (verified) return;
    const res = validateOrderSequence(
      ordered.map((o) => o.id),
      expectedIds
    );
    if (res.isComplete) {
      setVerified(true);
      const msg = '¡Secuencia ordenada perfectamente de principio a fin!';
      setFeedback({ ok: true, text: msg });
      onResult(true, msg, 50);
      window.setTimeout(() => onComplete(), 550);
    } else {
      const msg = `Tienes ${res.correctPositions} de ${res.total} tarjetas en su posición exacta. Ajusta el orden y vuelve a comprobar.`;
      setFeedback({ ok: false, text: msg });
      onResult(false, msg, 0);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900 dark:text-white">
            <Layers className="h-4 w-4 text-cyan-500" />
            <span>{title}</span>
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-300">{instruction}</p>
        </div>
      </div>

      <div className="space-y-2">
        {ordered.map((item, idx) => {
          const isExact = verified || (feedback && item.id === expectedIds[idx]);
          return (
            <div
              key={item.id}
              draggable={!verified}
              onDragStart={() => setDragIdx(idx)}
              onDragOver={(e) => {
                if (!verified) e.preventDefault();
              }}
              onDrop={(e) => {
                e.preventDefault();
                if (dragIdx !== null) moveItem(dragIdx, idx);
                setDragIdx(null);
              }}
              className={`flex items-center justify-between gap-3 rounded-xl border p-3.5 transition-colors ${
                isExact
                  ? 'border-emerald-500/40 bg-emerald-50/70 dark:bg-emerald-500/15'
                  : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/70'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-100 font-mono-num text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                  {idx + 1}
                </span>
                <div>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">{item.title}</p>
                  <p className="text-xs text-slate-600 dark:text-slate-300">{item.subtitle}</p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  disabled={verified || idx === 0}
                  onClick={() => moveItem(idx, idx - 1)}
                  aria-label={`Subir ${item.title}`}
                  className="innova-btn rounded-lg border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-100 disabled:opacity-35 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  disabled={verified || idx === ordered.length - 1}
                  onClick={() => moveItem(idx, idx + 1)}
                  aria-label={`Bajar ${item.title}`}
                  className="innova-btn rounded-lg border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-100 disabled:opacity-35 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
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

      <div className="flex justify-end">
        <button
          type="button"
          disabled={verified}
          onClick={handleValidate}
          className="rounded-xl bg-cyan-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-cyan-700 disabled:opacity-50"
        >
          Comprobar orden
        </button>
      </div>
    </div>
  );
};
