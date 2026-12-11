import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Play,
  RotateCcw,
  Target,
  Trophy,
} from 'lucide-react';
import type {
  MachineStage,
  RecybotCategory,
  RecybotCompartmentCounts,
  RecybotCompartmentLevels,
  RecybotWasteItem,
} from '../../../types/recybot.ts';
import {
  CATEGORY_META,
  TIMED_CHALLENGE_SECONDS,
  applyCompartmentDeposit,
  calculateAccuracyPercent,
  calculateTimedRoundResult,
  classifyTimedPerformance,
  createInitialCounts,
  createInitialLevels,
  pickRandomWasteItem,
} from '../../../utils/recybotLogic.ts';
import { playTone } from '../../../utils/sound.ts';
import { RecybotMachineSvg } from './RecybotMachineSvg.tsx';
import { WasteVisualIcon } from './WasteVisualIcon.tsx';

interface RecybotTimedModeProps {
  bestScore: number;
  soundEnabled: boolean;
  onFinishRun: (score: number) => void;
}

export const RecybotTimedMode: React.FC<RecybotTimedModeProps> = ({
  bestScore,
  soundEnabled,
  onFinishRun,
}) => {
  const [phase, setPhase] = useState<'ready' | 'playing' | 'finished'>('ready');
  const [timeLeft, setTimeLeft] = useState(TIMED_CHALLENGE_SECONDS);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [attemptsCount, setAttemptsCount] = useState(0);
  const [currentItem, setCurrentItem] = useState<RecybotWasteItem>(() =>
    pickRandomWasteItem()
  );
  const [stage, setStage] = useState<MachineStage>('idle');
  const [routedCategory, setRoutedCategory] = useState<RecybotCategory | null>(null);
  const [binState, setBinState] = useState<{
    levels: RecybotCompartmentLevels;
    counts: RecybotCompartmentCounts;
  }>(() => ({
    levels: createInitialLevels(),
    counts: createInitialCounts(),
  }));
  const [lastFeedback, setLastFeedback] = useState<{ ok: boolean; text: string } | null>(
    null
  );

  const reportedRef = useRef(false);
  const scoreRef = useRef(0);
  const animTimerRef = useRef<number | null>(null);

  useEffect(() => {
    scoreRef.current = score;
  }, [score]);

  useEffect(() => {
    return () => {
      if (animTimerRef.current) window.clearTimeout(animTimerRef.current);
    };
  }, []);

  const startChallenge = useCallback(() => {
    if (animTimerRef.current) window.clearTimeout(animTimerRef.current);
    reportedRef.current = false;
    setTimeLeft(TIMED_CHALLENGE_SECONDS);
    setScore(0);
    scoreRef.current = 0;
    setStreak(0);
    setCorrectCount(0);
    setAttemptsCount(0);
    setBinState({
      levels: createInitialLevels(),
      counts: createInitialCounts(),
    });
    setCurrentItem(pickRandomWasteItem());
    setStage('scanning');
    setRoutedCategory(null);
    setLastFeedback(null);
    setPhase('playing');
    playTone('click', soundEnabled);
  }, [soundEnabled]);

  const finishChallenge = useCallback(() => {
    setPhase('finished');
    setStage('idle');
    if (!reportedRef.current) {
      reportedRef.current = true;
      onFinishRun(scoreRef.current);
    }
  }, [onFinishRun]);

  // 60-second countdown loop
  useEffect(() => {
    if (phase !== 'playing') return;
    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase]);

  useEffect(() => {
    if (phase === 'playing' && timeLeft === 0) {
      finishChallenge();
    }
  }, [finishChallenge, phase, timeLeft]);

  const handleSelectGate = useCallback(
    (category: RecybotCategory) => {
      if (phase !== 'playing') return;

      const outcome = calculateTimedRoundResult({
        currentScore: score,
        currentStreak: streak,
        correctCount,
        attemptsCount,
        item: currentItem,
        selectedCategory: category,
      });

      setScore(outcome.nextScore);
      scoreRef.current = outcome.nextScore;
      setStreak(outcome.nextStreak);
      setCorrectCount(outcome.nextCorrectCount);
      setAttemptsCount(outcome.nextAttemptsCount);
      setLastFeedback({ ok: outcome.isCorrect, text: outcome.feedbackText });

      if (outcome.isCorrect) {
        playTone('catch', soundEnabled);
        setStage('routing');
        setRoutedCategory(category);
        setBinState((prev) => {
          const resetIfFull =
            prev.levels[category] >= 100 ? { ...prev.levels, [category]: 0 } : prev.levels;
          const { nextLevels, nextCounts } = applyCompartmentDeposit(
            resetIfFull,
            prev.counts,
            category
          );
          return { levels: nextLevels, counts: nextCounts };
        });
      } else {
        playTone('error', soundEnabled);
        setStage('error');
        setRoutedCategory(category);
      }

      const nextWaste = pickRandomWasteItem(currentItem.id);
      setCurrentItem(nextWaste);

      if (animTimerRef.current) window.clearTimeout(animTimerRef.current);
      animTimerRef.current = window.setTimeout(() => {
        setStage('scanning');
      }, 280);
    },
    [attemptsCount, correctCount, currentItem, phase, score, soundEnabled, streak]
  );

  // Keyboard shortcuts 1-3 while playing
  useEffect(() => {
    if (phase !== 'playing') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === '1') handleSelectGate('plastico');
      if (e.key === '2') handleSelectGate('papel');
      if (e.key === '3') handleSelectGate('organicos');
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleSelectGate, phase]);

  const accuracyPct = calculateAccuracyPercent(correctCount, attemptsCount);
  const tier = classifyTimedPerformance(score, accuracyPct);

  return (
    <div className="space-y-6">
      {/* Live Arcade HUD */}
      <div className="grid grid-cols-2 gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#0B1733] sm:grid-cols-4">
        <div>
          <p className="text-xs text-slate-500 dark:text-slate-400">Tiempo restante</p>
          <p
            className={`mt-0.5 inline-flex items-center gap-1.5 font-mono-num text-2xl font-bold ${
              timeLeft <= 10 && phase === 'playing'
                ? 'text-rose-600 dark:text-rose-400'
                : 'text-slate-900 dark:text-white'
            }`}
          >
            <Clock className="h-5 w-5 text-cyan-500" />
            <span>{timeLeft}s</span>
          </p>
        </div>

        <div>
          <p className="text-xs text-slate-500 dark:text-slate-400">Puntuación</p>
          <p className="mt-0.5 font-mono-num text-2xl font-bold text-emerald-600 dark:text-emerald-400">
            {score} pts
          </p>
        </div>

        <div>
          <p className="text-xs text-slate-500 dark:text-slate-400">Precisión</p>
          <p className="mt-0.5 inline-flex items-center gap-1.5 font-mono-num text-2xl font-bold text-blue-600 dark:text-cyan-300">
            <Target className="h-5 w-5" />
            <span>{accuracyPct}%</span>
          </p>
        </div>

        <div>
          <p className="text-xs text-slate-500 dark:text-slate-400">Racha / Récord</p>
          <p className="mt-0.5 font-mono-num text-xl font-bold text-purple-600 dark:text-purple-300">
            x{streak} · {Math.max(bestScore, score)}
          </p>
        </div>
      </div>

      {phase === 'ready' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-[#0B1733]">
          <div className="mx-auto max-w-xl space-y-4">
            <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              Desafío Contrarreloj de 60 segundos
            </h3>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Recibirás residuos aleatorios en la abertura única de RECYBOT. Envía cada residuo a{' '}
              <strong>Plástico (1)</strong>, <strong>Papel (2)</strong> u{' '}
              <strong>Orgánicos (3)</strong>. Cada acierto suma +25 pts (más bono por racha); cada
              error resta 15 pts.
            </p>
            <button
              type="button"
              onClick={startChallenge}
              data-start="true"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors"
            >
              <Play className="h-4 w-4" />
              <span>Iniciar desafío (60 s)</span>
            </button>
          </div>
        </div>
      )}

      {phase === 'playing' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Interactive Machine Cutaway */}
          <div className="lg:col-span-7">
            <RecybotMachineSvg
              stage={stage}
              activeItem={currentItem}
              routedCategory={routedCategory}
              levels={binState.levels}
              counts={binState.counts}
              statusHeadline={`Residuo en abertura: ${currentItem.name}`}
              statusDetail="Pulsa un compartimento abajo o las teclas 1, 2 o 3 para clasificarlo."
              onCompartmentClick={handleSelectGate}
            />
          </div>

          {/* Right Fast-Response Sorting Deck */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0B1733] space-y-4">
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span>Residuo entrante</span>
                <span className="font-mono-num">
                  {correctCount} aciertos / {attemptsCount} intentos
                </span>
              </div>

              <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/70">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-white dark:bg-[#0B1733] border border-slate-200 dark:border-slate-700">
                  <WasteVisualIcon visualType={currentItem.visualType} className="h-12 w-12" />
                </div>
                <div>
                  <h4 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    {currentItem.name}
                  </h4>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {currentItem.shortHint}
                  </p>
                </div>
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Activar compuerta hacia:
                </p>
                {(['plastico', 'papel', 'organicos'] as RecybotCategory[]).map((cat) => {
                  const meta = CATEGORY_META[cat];
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => handleSelectGate(cat)}
                      className={`flex w-full items-center justify-between rounded-xl border-2 px-4 py-3.5 text-left transition-transform active:scale-[0.98] ${
                        cat === 'plastico'
                          ? 'border-cyan-500 bg-cyan-50 text-cyan-900 hover:bg-cyan-100 dark:bg-cyan-500/15 dark:text-cyan-200 dark:hover:bg-cyan-500/25'
                          : cat === 'papel'
                            ? 'border-purple-500 bg-purple-50 text-purple-900 hover:bg-purple-100 dark:bg-purple-500/15 dark:text-purple-200 dark:hover:bg-purple-500/25'
                            : 'border-emerald-500 bg-emerald-50 text-emerald-900 hover:bg-emerald-100 dark:bg-emerald-500/15 dark:text-emerald-200 dark:hover:bg-emerald-500/25'
                      }`}
                    >
                      <div>
                        <p className="font-display text-base font-bold">{meta.label}</p>
                        <p className="text-xs opacity-80">{meta.description}</p>
                      </div>
                      <span className="ml-3 shrink-0 rounded-md bg-white/80 px-2.5 py-1 font-mono-num text-xs font-bold text-slate-800 dark:bg-slate-900 dark:text-slate-200">
                        Tecla {meta.keyHint}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex justify-end pt-1">
                <button
                  type="button"
                  onClick={finishChallenge}
                  className="text-xs font-semibold text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white"
                >
                  Terminar ronda ahora
                </button>
              </div>
            </div>

            {lastFeedback && (
              <div
                role="status"
                className={`flex items-start gap-2.5 rounded-xl border p-3.5 text-xs font-medium ${
                  lastFeedback.ok
                    ? 'border-emerald-500/40 bg-emerald-50 text-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-200'
                    : 'border-rose-500/40 bg-rose-50 text-rose-800 dark:bg-rose-500/10 dark:text-rose-200'
                }`}
              >
                {lastFeedback.ok ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                ) : (
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
                )}
                <span>{lastFeedback.text}</span>
              </div>
            )}
          </div>
        </div>
      )}

      {phase === 'finished' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-[#0B1733]">
          <div className="mx-auto max-w-lg space-y-5">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300">
              <Trophy className="h-6 w-6" />
            </div>

            <div>
              <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                Tiempo completado · Clasificación de desempeño
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white">
                {tier.title}
              </h3>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">{tier.summary}</p>
            </div>

            <div className="grid grid-cols-3 gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/60">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Puntos finales</p>
                <p className="mt-1 font-mono-num text-xl font-bold text-emerald-600 dark:text-emerald-400">
                  {score}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Precisión</p>
                <p className="mt-1 font-mono-num text-xl font-bold text-blue-600 dark:text-cyan-300">
                  {accuracyPct}%
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Aciertos</p>
                <p className="mt-1 font-mono-num text-xl font-bold text-slate-900 dark:text-white">
                  {correctCount}/{attemptsCount}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={startChallenge}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Intentar de nuevo (60 s)</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
