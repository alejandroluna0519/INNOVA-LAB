import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Eye,
  Heart,
  Lock,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Trophy,
  Unlock,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type {
  MenteVisualSummary,
  MenteVisualUnlocks,
  VisualLevelId,
  VisualModalityId,
} from '../../types/menteVisual.ts';
import {
  DIFFERENCE_SCENES,
  HIDDEN_IMAGE_CHALLENGES,
  IMAGE_CONCEPT_ROUNDS,
  INTRUDER_ROUNDS,
  VISUAL_MEMORY_POOLS,
  VISUAL_MODALITIES_META,
  VISUAL_SEQUENCE_ROUNDS,
} from '../../data/menteVisualData.ts';
import {
  VISUAL_LEVELS,
  computeMenteVisualSummary,
  loadVisualUnlocks,
  saveVisualUnlocks,
  unlockVisualLevelProgress,
} from '../../utils/menteVisualLogic.ts';
import { playTone } from '../../utils/sound.ts';
import { HiddenImageStage } from './mente-visual/HiddenImageStage.tsx';
import { SpotDifferencesStage } from './mente-visual/SpotDifferencesStage.tsx';
import { ImageConceptMatchStage } from './mente-visual/ImageConceptMatchStage.tsx';
import { IntruderImageStage } from './mente-visual/IntruderImageStage.tsx';
import { VisualSequenceStage } from './mente-visual/VisualSequenceStage.tsx';
import { VisualMemoryStage } from './mente-visual/VisualMemoryStage.tsx';

interface MenteVisualGameProps {
  bestScore: number;
  soundEnabled: boolean;
  onToggleSound?: () => void;
  onFinish: (score: number) => void;
  onExit: () => void;
}

const MODALITY_SEQUENCE: VisualModalityId[] = [
  'hidden',
  'differences',
  'match',
  'intruder',
  'sequence',
  'memory',
];

export const MenteVisualGame: React.FC<MenteVisualGameProps> = ({
  bestScore,
  soundEnabled,
  onToggleSound,
  onFinish,
  onExit,
}) => {
  const [unlocks, setUnlocks] = useState<MenteVisualUnlocks>(() => loadVisualUnlocks());
  const [selectedLevel, setSelectedLevel] = useState<VisualLevelId>(1);
  const [playMode, setPlayMode] = useState<'circuit' | VisualModalityId>('circuit');

  const [phase, setPhase] = useState<'title' | 'playing' | 'paused' | 'gameover'>('title');
  const [stageIdx, setStageIdx] = useState(0);
  const [runKey, setRunKey] = useState(0);

  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(5);
  const [correctActions, setCorrectActions] = useState(0);
  const [totalActions, setTotalActions] = useState(0);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [countdownSeconds, setCountdownSeconds] = useState(260);
  const [summary, setSummary] = useState<MenteVisualSummary | null>(null);

  const levelCfg = VISUAL_LEVELS[selectedLevel];
  const activeModalities: VisualModalityId[] =
    playMode === 'circuit' ? MODALITY_SEQUENCE : [playMode];
  const currentModality = activeModalities[stageIdx] ?? 'hidden';

  const finishGame = (
    finalRawScore: number,
    finalCorrect: number,
    finalTotal: number,
    finalLives: number,
    finalElapsed: number,
    finalCountdown: number
  ) => {
    const clearedFullLevel = playMode === 'circuit' && finalLives > 0;
    let newlyUnlockedLevel: VisualLevelId | null = null;

    let prelimSummary = computeMenteVisualSummary({
      levelId: selectedLevel,
      rawScore: finalRawScore,
      correctActions: finalCorrect,
      totalActions: finalTotal,
      elapsedSeconds: finalElapsed,
      countdownRemaining: finalCountdown,
      livesRemaining: finalLives,
      newlyUnlockedLevel: null,
    });

    if (clearedFullLevel) {
      const unlockRes = unlockVisualLevelProgress(unlocks, selectedLevel, prelimSummary.score);
      newlyUnlockedLevel = unlockRes.newlyUnlockedLevel;
      setUnlocks(unlockRes.next);
      saveVisualUnlocks(unlockRes.next);
      prelimSummary = { ...prelimSummary, newlyUnlockedLevel };
    }

    setSummary(prelimSummary);
    setScore(prelimSummary.score);
    setPhase('gameover');
    playTone(finalLives > 0 ? 'levelup' : 'error', soundEnabled);
    onFinish(prelimSummary.score);
  };

  const rootRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef({
    score,
    correctActions,
    totalActions,
    elapsedSeconds,
    finishGame,
  });
  stateRef.current = { score, correctActions, totalActions, elapsedSeconds, finishGame };

  useEffect(() => {
    rootRef.current?.scrollIntoView({ behavior: 'auto', block: 'start' });
  }, [phase, stageIdx]);

  useEffect(() => {
    if (phase !== 'playing') return;
    const id = window.setInterval(() => {
      setElapsedSeconds((e) => e + 1);
      setCountdownSeconds((c) => {
        if (c <= 1) {
          const st = stateRef.current;
          st.finishGame(st.score, st.correctActions, st.totalActions, 0, st.elapsedSeconds + 1, 0);
          return 0;
        }
        return c - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase]);

  const startLevelRun = (levelOverride?: VisualLevelId, modeOverride?: 'circuit' | VisualModalityId) => {
    const lvl = levelOverride ?? selectedLevel;
    const cfg = VISUAL_LEVELS[lvl];
    if (levelOverride) setSelectedLevel(levelOverride);
    if (modeOverride) setPlayMode(modeOverride);

    setPhase('playing');
    setStageIdx(0);
    setScore(0);
    setLives(cfg.maxLives);
    setCorrectActions(0);
    setTotalActions(0);
    setElapsedSeconds(0);
    setCountdownSeconds(modeOverride && modeOverride !== 'circuit' ? 110 : cfg.countdownSeconds);
    setSummary(null);
    setRunKey((k) => k + 1);
  };

  const handleStageAction = (correct: boolean, _explanation: string, points: number) => {
    const nextCorrect = correct ? correctActions + 1 : correctActions;
    const nextTotal = totalActions + 1;
    const nextScore = score + (correct ? points : 0);
    const nextLives = correct ? lives : Math.max(0, lives - 1);

    setCorrectActions(nextCorrect);
    setTotalActions(nextTotal);
    setScore(nextScore);
    setLives(nextLives);
    playTone(correct ? 'success' : 'error', soundEnabled);

    if (nextLives <= 0) {
      finishGame(nextScore, nextCorrect, nextTotal, 0, elapsedSeconds, countdownSeconds);
    }
  };

  const handleStageComplete = () => {
    if (stageIdx + 1 >= activeModalities.length) {
      finishGame(score, correctActions, totalActions, lives, elapsedSeconds, countdownSeconds);
    } else {
      setStageIdx((s) => s + 1);
    }
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(Math.max(0, secs) / 60);
    const s = Math.max(0, secs) % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const hiddenChallenges = HIDDEN_IMAGE_CHALLENGES.filter((c) => c.level === selectedLevel);
  const diffScene =
    DIFFERENCE_SCENES.find((d) => d.level === selectedLevel) ?? DIFFERENCE_SCENES[0];
  const matchRound =
    IMAGE_CONCEPT_ROUNDS.find((r) => r.level === selectedLevel) ?? IMAGE_CONCEPT_ROUNDS[0];
  const intruderRound =
    INTRUDER_ROUNDS.find((r) => r.level === selectedLevel) ?? INTRUDER_ROUNDS[0];
  const sequenceRound =
    VISUAL_SEQUENCE_ROUNDS.find((r) => r.level === selectedLevel) ?? VISUAL_SEQUENCE_ROUNDS[0];
  const memoryPairs = VISUAL_MEMORY_POOLS[selectedLevel];

  const progressPct = Math.min(
    100,
    Math.round(((stageIdx + 1) / Math.max(1, activeModalities.length)) * 100)
  );

  return (
    <div
      ref={rootRef}
      className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-[#0B1733] sm:p-6"
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-600 dark:text-cyan-400">
            <Eye className="h-6 w-6" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
                Mente Visual: Descifra la Imagen
              </h2>
              <span className="font-mono-num text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                · Récord: {Math.max(bestScore, score)} pts
              </span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Observación, reconocimiento visual, diferencias, secuencias y memoria en 3 niveles progresivos.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {onToggleSound && (
            <button
              type="button"
              onClick={onToggleSound}
              aria-label={soundEnabled ? 'Silenciar sonidos del juego' : 'Activar sonidos del juego'}
              aria-pressed={soundEnabled}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {soundEnabled ? (
                <Volume2 className="h-3.5 w-3.5 text-emerald-500" />
              ) : (
                <VolumeX className="h-3.5 w-3.5 text-slate-400" />
              )}
              <span className="hidden sm:inline">{soundEnabled ? 'Sonido' : 'Silencio'}</span>
            </button>
          )}

          {phase === 'playing' && (
            <>
              <button
                type="button"
                onClick={() => setPhase('paused')}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <Pause className="h-3.5 w-3.5" />
                <span>Pausar</span>
              </button>
              <button
                type="button"
                onClick={() => startLevelRun()}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Reiniciar</span>
              </button>
            </>
          )}

          {phase !== 'gameover' && (
            <button
              type="button"
              onClick={onExit}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Volver al catálogo</span>
            </button>
          )}
        </div>
      </div>

      {/* Live Playing HUD */}
      {(phase === 'playing' || phase === 'paused') && (
        <div className="mt-4 space-y-2.5 rounded-2xl border border-slate-200 bg-slate-50/90 p-3.5 dark:border-slate-800 dark:bg-slate-900/60">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1.5" aria-label={`Vidas restantes: ${lives} de ${levelCfg.maxLives}`}>
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">Vidas:</span>
              <div className="flex items-center gap-1">
                {Array.from({ length: levelCfg.maxLives }).map((_, i) => (
                  <Heart
                    key={i}
                    className={`h-4 w-4 ${
                      i < lives
                        ? 'fill-rose-500 text-rose-500'
                        : 'text-slate-300 dark:text-slate-700'
                    }`}
                  />
                ))}
              </div>
              <span className="ml-2 text-xs text-slate-500 dark:text-slate-400">
                · {levelCfg.name}
              </span>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5 font-mono-num text-sm font-bold">
                <Clock
                  className={`h-4 w-4 ${
                    countdownSeconds <= 15 ? 'text-rose-500' : 'text-cyan-500'
                  }`}
                />
                <span
                  data-testid="mv-countdown"
                  className={
                    countdownSeconds <= 15
                      ? 'text-rose-600 dark:text-rose-400'
                      : 'text-slate-900 dark:text-white'
                  }
                >
                  {formatTime(countdownSeconds)}
                </span>
              </div>

              <div
                data-testid="mv-live-score"
                className="rounded-lg bg-white px-3 py-1 font-mono-num text-sm font-bold text-slate-900 shadow-sm dark:bg-[#0B1733] dark:text-white"
              >
                {score} pts
              </div>
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex items-center justify-between text-[11px] font-medium text-slate-600 dark:text-slate-300">
              <span>
                {VISUAL_MODALITIES_META.find((m) => m.id === currentModality)?.title}
              </span>
              <span className="font-mono-num font-bold">
                {stageIdx + 1}/{activeModalities.length} ({progressPct}%)
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        </div>
      )}

      {/* TITLE / LEVEL SELECTOR SCREEN */}
      {phase === 'title' && (
        <div className="mx-auto max-w-4xl space-y-6 py-6">
          <div className="space-y-1 text-center">
            <p className="text-xs font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
              Entrenamiento visual interactivo · 6 modalidades
            </p>
            <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              Elige tu nivel y modalidad de exploración
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Completa el circuito de 6 retos en cada nivel para desbloquear el siguiente rango visual.
            </p>
          </div>

          {/* 3 Progressive Unlockable Levels */}
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3" role="radiogroup" aria-label="Niveles progresivos">
            {([1, 2, 3] as VisualLevelId[]).map((lvlId) => {
              const cfg = VISUAL_LEVELS[lvlId];
              const unlocked = lvlId <= unlocks.maxUnlockedLevel;
              const cleared = unlocks.clearedLevels.includes(lvlId);
              const selected = selectedLevel === lvlId;
              const bestLvlScore = unlocks.bestByLevel[lvlId] ?? 0;

              return (
                <button
                  key={lvlId}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  disabled={!unlocked}
                  onClick={() => setSelectedLevel(lvlId)}
                  className={`flex flex-col justify-between rounded-2xl border p-4 text-left transition-all ${
                    !unlocked
                      ? 'cursor-not-allowed border-slate-200 bg-slate-100/70 opacity-60 dark:border-slate-800 dark:bg-slate-900/40'
                      : selected
                        ? 'border-cyan-500 bg-cyan-50/70 ring-2 ring-cyan-500/25 dark:bg-cyan-500/15'
                        : 'border-slate-200 bg-white hover:border-cyan-400 dark:border-slate-800 dark:bg-slate-900/70'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className="font-mono-num text-cyan-700 dark:text-cyan-400">
                        ×{cfg.multiplier} pts
                      </span>
                      {cleared ? (
                        <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          <span>Superado</span>
                        </span>
                      ) : unlocked ? (
                        <span className="inline-flex items-center gap-1 text-cyan-600 dark:text-cyan-400">
                          <Unlock className="h-3.5 w-3.5" />
                          <span>Desbloqueado</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-slate-500">
                          <Lock className="h-3.5 w-3.5" />
                          <span>Bloqueado</span>
                        </span>
                      )}
                    </div>
                    <h4 className="mt-1.5 font-display text-base font-bold text-slate-900 dark:text-white">
                      {cfg.name}
                    </h4>
                    <p className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                      {cfg.subtitle}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {cfg.description}
                    </p>
                  </div>
                  {bestLvlScore > 0 && (
                    <p className="mt-3 font-mono-num text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                      Mejor marca: {bestLvlScore} pts
                    </p>
                  )}
                </button>
              );
            })}
          </div>

          {/* Circuit or Direct Modality Selector */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/60">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                Modalidades disponibles en {levelCfg.name}
              </p>
              <button
                type="button"
                onClick={() => setPlayMode('circuit')}
                className={`rounded-lg px-3 py-1 text-xs font-bold transition-colors ${
                  playMode === 'circuit'
                    ? 'bg-cyan-600 text-white'
                    : 'border border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                Circuito completo (6 modalidades)
              </button>
            </div>

            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {VISUAL_MODALITIES_META.map((mod) => {
                const active = playMode === mod.id;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => setPlayMode(mod.id)}
                    className={`rounded-xl border p-3 text-left transition-colors ${
                      active
                        ? 'border-cyan-500 bg-cyan-50 text-slate-900 dark:bg-cyan-500/20 dark:text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-cyan-400 dark:border-slate-800 dark:bg-[#0B1733] dark:text-slate-300'
                    }`}
                  >
                    <p className="text-xs font-bold">{mod.title}</p>
                    <p className="mt-1 text-[11px] opacity-80">{mod.description}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex justify-center">
            <button
              type="button"
              data-start="true"
              onClick={() => startLevelRun()}
              className="inline-flex items-center gap-2 rounded-xl bg-cyan-600 px-7 py-3 text-sm font-bold text-white shadow-sm hover:bg-cyan-700"
            >
              <Play className="h-4 w-4" />
              <span>
                {playMode === 'circuit'
                  ? `Comenzar ${levelCfg.name}`
                  : `Jugar ${VISUAL_MODALITIES_META.find((m) => m.id === playMode)?.shortLabel}`}
              </span>
            </button>
          </div>
        </div>
      )}

      {/* PLAYING STAGE */}
      {phase === 'playing' && (
        <div className="mt-5" key={`${runKey}-${selectedLevel}-${stageIdx}`}>
          {currentModality === 'hidden' && (
            <HiddenImageStage
              challenges={hiddenChallenges}
              levelId={selectedLevel}
              maxHints={levelCfg.maxHiddenHints}
              hintPenalty={levelCfg.hintPenalty}
              seed={17 + runKey + selectedLevel * 5}
              onResult={handleStageAction}
              onComplete={handleStageComplete}
            />
          )}

          {currentModality === 'differences' && (
            <SpotDifferencesStage
              spec={diffScene}
              onResult={handleStageAction}
              onComplete={handleStageComplete}
            />
          )}

          {currentModality === 'match' && (
            <ImageConceptMatchStage
              round={matchRound}
              seed={31 + runKey + selectedLevel * 7}
              onResult={handleStageAction}
              onComplete={handleStageComplete}
            />
          )}

          {currentModality === 'intruder' && (
            <IntruderImageStage
              round={intruderRound}
              seed={47 + runKey + selectedLevel * 11}
              onResult={handleStageAction}
              onComplete={handleStageComplete}
            />
          )}

          {currentModality === 'sequence' && (
            <VisualSequenceStage
              round={sequenceRound}
              seed={67 + runKey + selectedLevel * 13}
              onResult={handleStageAction}
              onComplete={handleStageComplete}
            />
          )}

          {currentModality === 'memory' && (
            <VisualMemoryStage
              pairs={memoryPairs}
              mode={levelCfg.memoryMode}
              seed={83 + runKey + selectedLevel * 17}
              onResult={handleStageAction}
              onComplete={handleStageComplete}
            />
          )}
        </div>
      )}

      {/* PAUSED OVERLAY */}
      {phase === 'paused' && (
        <div className="mt-5 flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 px-6 py-12 text-center dark:border-slate-800 dark:bg-slate-900/70">
          <Pause className="h-10 w-10 text-cyan-500" />
          <h3 className="mt-3 font-display text-2xl font-bold text-slate-900 dark:text-white">
            Misión visual en pausa
          </h3>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Llevas {score} pts en {levelCfg.name}.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => setPhase('playing')}
              className="inline-flex items-center gap-2 rounded-xl bg-cyan-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-cyan-700"
            >
              <Play className="h-4 w-4" />
              <span>Reanudar</span>
            </button>
            <button
              type="button"
              onClick={() => startLevelRun()}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Reiniciar</span>
            </button>
            <button
              type="button"
              onClick={() => setPhase('title')}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <span>Cambiar nivel</span>
            </button>
          </div>
        </div>
      )}

      {/* FINAL RESULTS SCREEN */}
      {phase === 'gameover' && summary && (
        <div className="mx-auto max-w-xl space-y-6 py-8 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-500/15 text-cyan-600 dark:text-cyan-400">
            <Trophy className="h-7 w-7" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
              {lives > 0 ? '¡Misión completada!' : 'Tiempo o vidas agotadas'} · {summary.levelName}
            </p>
            <h3 className="mt-1 font-display text-4xl font-bold font-mono-num text-slate-900 dark:text-white">
              {summary.score} puntos
            </h3>
            {summary.newlyUnlockedLevel && (
              <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                <Sparkles className="h-4 w-4" />
                <span>¡Desbloqueaste {VISUAL_LEVELS[summary.newlyUnlockedLevel].name}!</span>
              </p>
            )}
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-900/60">
              <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">Precisión</p>
              <p className="mt-1 font-mono-num text-lg font-bold text-emerald-600 dark:text-emerald-400">
                {summary.accuracyPercent}%
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-900/60">
              <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">Tiempo</p>
              <p className="mt-1 font-mono-num text-lg font-bold text-slate-900 dark:text-white">
                {formatTime(summary.elapsedSeconds)}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-900/60">
              <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">Bono rapidez</p>
              <p className="mt-1 font-mono-num text-lg font-bold text-cyan-600 dark:text-cyan-400">
                +{summary.speedBonus} pts
              </p>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-3 pt-2">
            {summary.newlyUnlockedLevel && (
              <button
                type="button"
                onClick={() => startLevelRun(summary.newlyUnlockedLevel!, 'circuit')}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-bold text-white hover:bg-emerald-700"
              >
                <Unlock className="h-4 w-4" />
                <span>Jugar Nivel {summary.newlyUnlockedLevel}</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => startLevelRun()}
              className="inline-flex items-center gap-2 rounded-xl bg-cyan-600 px-6 py-2.5 text-sm font-bold text-white hover:bg-cyan-700"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Volver a jugar</span>
            </button>
            <button
              type="button"
              onClick={onExit}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <span>Volver al catálogo</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
