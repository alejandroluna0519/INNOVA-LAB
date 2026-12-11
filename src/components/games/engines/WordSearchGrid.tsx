import React, { useMemo, useState } from 'react';
import { CheckCircle2, Search } from 'lucide-react';
import {
  checkWordSearchSelection,
  generateWordSearchGrid,
  getLineCells,
} from '../../../utils/gameEnginesLogic.ts';

interface WordSearchGridProps {
  title: string;
  instruction: string;
  entries: Array<{ word: string; hint: string }>;
  gridSize: number;
  seed?: number;
  onWordFound: (word: string) => void;
  onWrongSwipe: () => void;
  onComplete: () => void;
}

export const WordSearchGrid: React.FC<WordSearchGridProps> = ({
  title,
  instruction,
  entries,
  gridSize,
  seed = 77,
  onWordFound,
  onWrongSwipe,
  onComplete,
}) => {
  const puzzle = useMemo(
    () => generateWordSearchGrid(entries, gridSize, seed),
    [entries, gridSize, seed]
  );

  const [foundWords, setFoundWords] = useState<string[]>([]);
  const [dragStart, setDragStart] = useState<{ row: number; col: number } | null>(null);
  const [dragEnd, setDragEnd] = useState<{ row: number; col: number } | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [clickAnchor, setClickAnchor] = useState<{ row: number; col: number } | null>(null);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const foundCellSet = useMemo(() => {
    const set = new Set<string>();
    for (const placement of puzzle.placements) {
      if (foundWords.includes(placement.word)) {
        for (const c of placement.cells) {
          set.add(`${c.row}-${c.col}`);
        }
      }
    }
    return set;
  }, [puzzle.placements, foundWords]);

  const activeCellsSet = useMemo(() => {
    const set = new Set<string>();
    if (dragStart && dragEnd) {
      for (const c of getLineCells(dragStart, dragEnd)) {
        set.add(`${c.row}-${c.col}`);
      }
    } else if (clickAnchor) {
      set.add(`${clickAnchor.row}-${clickAnchor.col}`);
    }
    return set;
  }, [dragStart, dragEnd, clickAnchor]);

  const evaluatePair = (start: { row: number; col: number }, end: { row: number; col: number }) => {
    if (start.row === end.row && start.col === end.col) return;
    const res = checkWordSearchSelection(start, end, puzzle, foundWords);
    if (res.matchedWord) {
      const nextFound = [...foundWords, res.matchedWord];
      setFoundWords(nextFound);
      setFeedback({ ok: true, text: `¡Palabra encontrada: ${res.matchedWord}!` });
      onWordFound(res.matchedWord);
      if (nextFound.length === puzzle.placements.length) {
        window.setTimeout(() => onComplete(), 500);
      }
    } else {
      setFeedback({ ok: false, text: 'Esa selección no corresponde a una palabra de la lista.' });
      onWrongSwipe();
    }
  };

  const handlePointerDown = (row: number, col: number) => {
    setDragStart({ row, col });
    setDragEnd({ row, col });
    setIsDragging(true);
  };

  const handlePointerEnter = (row: number, col: number) => {
    if (!isDragging) return;
    setDragEnd({ row, col });
  };

  const handlePointerUp = (row: number, col: number) => {
    if (!isDragging || !dragStart) return;
    setIsDragging(false);

    if (dragStart.row === row && dragStart.col === col) {
      // Accessibility & mobile tap-to-tap fallback
      if (!clickAnchor) {
        setClickAnchor({ row, col });
      } else {
        evaluatePair(clickAnchor, { row, col });
        setClickAnchor(null);
      }
    } else {
      setClickAnchor(null);
      evaluatePair(dragStart, { row, col });
    }
    setDragStart(null);
    setDragEnd(null);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900 dark:text-white">
            <Search className="h-4 w-4 text-cyan-500" />
            <span>{title}</span>
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-300">{instruction}</p>
        </div>
        <span className="font-mono-num text-xs font-bold text-emerald-600 dark:text-emerald-400">
          Encontradas: {foundWords.length}/{puzzle.placements.length}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Letter Grid */}
        <div
          className="flex items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-900/60 lg:col-span-7"
          onPointerLeave={() => {
            if (isDragging) {
              setIsDragging(false);
              setDragStart(null);
              setDragEnd(null);
            }
          }}
        >
          <div
            role="grid"
            aria-label="Cuadrícula de sopa de letras"
            className="grid select-none touch-none gap-1"
            style={{
              gridTemplateColumns: `repeat(${puzzle.size}, minmax(0, 1fr))`,
            }}
          >
            {puzzle.grid.map((rowArr, r) =>
              rowArr.map((letter, c) => {
                const key = `${r}-${c}`;
                const isFound = foundCellSet.has(key);
                const isActive = activeCellsSet.has(key);
                return (
                  <button
                    key={key}
                    type="button"
                    data-testid={`ws-cell-${r}-${c}`}
                    onPointerDown={(e) => {
                      e.preventDefault();
                      handlePointerDown(r, c);
                    }}
                    onPointerEnter={() => handlePointerEnter(r, c)}
                    onPointerUp={() => handlePointerUp(r, c)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        if (!clickAnchor) {
                          setClickAnchor({ row: r, col: c });
                        } else {
                          evaluatePair(clickAnchor, { row: r, col: c });
                          setClickAnchor(null);
                        }
                      }
                    }}
                    aria-label={`Fila ${r + 1} columna ${c + 1}: letra ${letter}`}
                    className={`flex h-8 w-8 items-center justify-center rounded-lg font-mono-num text-sm font-bold transition-colors sm:h-9 sm:w-9 ${
                      isActive
                        ? 'bg-cyan-500 text-white shadow-sm'
                        : isFound
                          ? 'bg-emerald-500/25 text-emerald-900 ring-1 ring-emerald-500/50 dark:text-emerald-200'
                          : 'bg-white text-slate-800 hover:bg-slate-100 dark:bg-[#0B1733] dark:text-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    {letter}
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Word Bank */}
        <div className="space-y-2.5 lg:col-span-5">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
            Palabras por descubrir
          </p>
          <div className="space-y-2">
            {puzzle.placements.map((p) => {
              const found = foundWords.includes(p.word);
              return (
                <div
                  key={p.word}
                  className={`flex items-start justify-between gap-2 rounded-xl border p-3 transition-colors ${
                    found
                      ? 'border-emerald-500/40 bg-emerald-50/70 dark:bg-emerald-500/15'
                      : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/60'
                  }`}
                >
                  <div>
                    <p
                      className={`font-mono-num text-sm font-bold ${
                        found
                          ? 'text-emerald-700 line-through dark:text-emerald-300'
                          : 'text-slate-900 dark:text-white'
                      }`}
                    >
                      {p.word}
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-300">{p.hint}</p>
                  </div>
                  {found && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />}
                </div>
              );
            })}
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Consejo: arrastra de la primera a la última letra, o toca la primera letra y luego la última.
          </p>
        </div>
      </div>

      {feedback && (
        <p
          className={`rounded-xl px-4 py-2 text-xs font-semibold ${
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
