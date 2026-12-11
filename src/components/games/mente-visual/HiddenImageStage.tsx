import React, { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Eye, Lightbulb, Sparkles, XCircle } from 'lucide-react';
import type { HiddenImageChallenge, VisualLevelId } from '../../../types/menteVisual.ts';
import { computeHiddenGuessScore } from '../../../utils/menteVisualLogic.ts';
import { shuffleArray } from '../../../utils/gameEnginesLogic.ts';
import { VisualArtwork } from './VisualArtwork.tsx';

interface HiddenImageStageProps {
  challenges: HiddenImageChallenge[];
  levelId: VisualLevelId;
  maxHints: number;
  hintPenalty: number;
  seed?: number;
  onResult: (correct: boolean, explanation: string, points: number) => void;
  onComplete: () => void;
}

const GRID_TILES = Array.from({ length: 16 }, (_, idx) => idx);
const REVEAL_ORDER = [5, 6, 9, 10, 1, 2, 13, 14, 4, 7, 8, 11, 0, 3, 12, 15];

export const HiddenImageStage: React.FC<HiddenImageStageProps> = ({
  challenges,
  levelId,
  maxHints,
  hintPenalty,
  seed = 19,
  onResult,
  onComplete,
}) => {
  const [challengeIdx, setChallengeIdx] = useState(0);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [pickedOption, setPickedOption] = useState<string | null>(null);
  const [resolved, setResolved] = useState(false);

  const current = challenges[challengeIdx];

  const shuffledOptions = useMemo(
    () => (current ? shuffleArray(current.options, seed + challengeIdx * 13) : []),
    [current, seed, challengeIdx]
  );

  if (!current) return null;

  const isFullyRevealed = resolved || pickedOption !== null;
  const revealStepsTotal = Math.max(1, maxHints);
  const clearRatio = isFullyRevealed ? 1 : hintsUsed / (revealStepsTotal + 1);

  // Progressive visual unmasking depending on revealMode & hintsUsed
  const blurPx = isFullyRevealed
    ? 0
    : current.revealMode === 'blur'
      ? Math.max(2, 16 - hintsUsed * 5)
      : current.revealMode === 'pixel'
        ? Math.max(1, 9 - hintsUsed * 3)
        : Math.max(0, 4 - hintsUsed * 2);

  const zoomScale = isFullyRevealed
    ? 1
    : current.revealMode === 'zoom'
      ? Math.max(1.25, 2.9 - hintsUsed * 0.65)
      : Math.max(1.05, 1.5 - hintsUsed * 0.15);

  const revealedTileCount = isFullyRevealed
    ? 16
    : current.revealMode === 'pixel'
      ? Math.min(14, 4 + hintsUsed * 4)
      : Math.min(16, Math.round(6 + clearRatio * 10));

  const visibleTileIndices = new Set(REVEAL_ORDER.slice(0, revealedTileCount));
  const potentialScore = computeHiddenGuessScore(hintsUsed, levelId, hintPenalty);

  const handleRequestHint = () => {
    if (resolved || hintsUsed >= maxHints || hintsUsed >= current.clues.length) return;
    setHintsUsed((h) => h + 1);
  };

  const handleGuess = (opt: string) => {
    if (resolved) return;
    setPickedOption(opt);
    setResolved(true);
    const correct = opt === current.targetName;
    const pts = correct ? potentialScore : 0;
    onResult(correct, current.explanation, pts);
  };

  const handleNext = () => {
    if (challengeIdx + 1 >= challenges.length) {
      onComplete();
    } else {
      setChallengeIdx((i) => i + 1);
      setHintsUsed(0);
      setPickedOption(null);
      setResolved(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900 dark:text-white">
            <Eye className="h-4 w-4 text-cyan-500" />
            <span>¿Qué esconde la imagen?</span>
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            Observa la captura {current.revealMode === 'zoom' ? 'con zoom extremo' : current.revealMode === 'pixel' ? 'pixelada y cubierta' : 'desenfocada'}. Adivina antes de revelar toda la imagen para ganar más puntos.
          </p>
        </div>
        <span className="font-mono-num text-xs font-bold text-cyan-600 dark:text-cyan-400">
          Imagen {challengeIdx + 1}/{challenges.length} · Vale +{potentialScore} pts
        </span>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Obscured / Progressive Reveal Image Stage */}
        <div className="space-y-3 lg:col-span-6">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-slate-300 bg-slate-950 shadow-sm dark:border-slate-700">
            <VisualArtwork
              asset={current.asset}
              className="h-full w-full"
              imageClassName="transition-all duration-500 ease-out"
              style={{
                filter: `blur(${blurPx}px)`,
                transform: `scale(${zoomScale})`,
              }}
            />

            {/* Progressive Pixel/Cover Tiles */}
            {!isFullyRevealed && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 grid grid-cols-4 grid-rows-4"
              >
                {GRID_TILES.map((tileIdx) => {
                  const open = visibleTileIndices.has(tileIdx);
                  return (
                    <div
                      key={tileIdx}
                      className={`border border-cyan-500/15 transition-opacity duration-300 ${
                        open
                          ? 'opacity-0'
                          : 'bg-slate-900/75 backdrop-blur-md opacity-100'
                      }`}
                    />
                  );
                })}
              </div>
            )}

            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-xl bg-slate-950/80 px-3 py-1.5 text-[11px] font-semibold text-slate-100 backdrop-blur-sm">
              <span>{current.category}</span>
              <span className="font-mono-num text-cyan-300">
                {isFullyRevealed
                  ? '¡Imagen revelada!'
                  : `Pistas usadas: ${hintsUsed}/${Math.min(maxHints, current.clues.length)}`}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              disabled={resolved || hintsUsed >= maxHints || hintsUsed >= current.clues.length}
              onClick={handleRequestHint}
              className="inline-flex items-center gap-1.5 rounded-xl border border-amber-500/40 bg-amber-50 px-3.5 py-2 text-xs font-bold text-amber-800 hover:bg-amber-100 disabled:opacity-45 dark:bg-amber-500/15 dark:text-amber-200 dark:hover:bg-amber-500/25"
            >
              <Lightbulb className="h-3.5 w-3.5" />
              <span>
                Revelar pista visual (-{hintPenalty} pts)
              </span>
            </button>
            <span className="text-[11px] text-slate-500 dark:text-slate-400">
              {current.revealMode === 'zoom'
                ? 'Modo zoom extremo'
                : current.revealMode === 'pixel'
                  ? 'Modo cuadrícula cubierta'
                  : 'Modo desenfoque'}
            </span>
          </div>
        </div>

        {/* Clues & Answer Choices */}
        <div className="flex flex-col justify-between space-y-4 lg:col-span-6">
          <div className="space-y-2.5">
            {hintsUsed > 0 && (
              <div className="space-y-1.5 rounded-xl border border-amber-500/30 bg-amber-50/70 p-3 dark:bg-amber-500/10">
                <p className="text-[11px] font-bold text-amber-800 dark:text-amber-300">
                  Pistas desbloqueadas
                </p>
                {current.clues.slice(0, hintsUsed).map((clue) => (
                  <p key={clue} className="text-xs text-slate-700 dark:text-slate-200">
                    {clue}
                  </p>
                ))}
              </div>
            )}

            <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              ¿Qué representa esta imagen?
            </p>
            <div className="grid grid-cols-1 gap-2.5">
              {shuffledOptions.map((opt) => {
                const isPicked = pickedOption === opt;
                const isCorrect = opt === current.targetName;
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={resolved}
                    onClick={() => handleGuess(opt)}
                    className={`flex items-center justify-between gap-2 rounded-xl border px-4 py-3 text-left text-xs font-semibold transition-all ${
                      !resolved
                        ? 'border-slate-200 bg-white text-slate-900 hover:border-cyan-500 hover:bg-cyan-50/50 dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:hover:bg-cyan-500/10'
                        : isCorrect
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-950 dark:bg-emerald-500/20 dark:text-emerald-100'
                          : isPicked
                            ? 'border-rose-500 bg-rose-50 text-rose-950 dark:bg-rose-500/20 dark:text-rose-100'
                            : 'border-slate-200 opacity-55 dark:border-slate-800'
                    }`}
                  >
                    <span>{opt}</span>
                    {resolved && isCorrect && (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                    )}
                    {resolved && isPicked && !isCorrect && (
                      <XCircle className="h-4 w-4 shrink-0 text-rose-500" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {resolved && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex-1 space-y-0.5 text-xs">
                <p className="flex items-center gap-1.5 font-bold text-slate-900 dark:text-white">
                  <Sparkles className="h-3.5 w-3.5 text-cyan-500" />
                  <span>{current.targetName}</span>
                </p>
                <p className="text-slate-600 dark:text-slate-300">{current.explanation}</p>
              </div>
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-600 px-4 py-2 text-xs font-bold text-white hover:bg-cyan-700"
              >
                <span>
                  {challengeIdx + 1 >= challenges.length ? 'Siguiente modalidad' : 'Siguiente imagen'}
                </span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
