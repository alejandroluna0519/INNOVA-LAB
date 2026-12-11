import React from 'react';
import {
  ArrowLeft,
  Clock,
  Heart,
  Pause,
  Play,
  RotateCcw,
  Trophy,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { DifficultyLevel, GameSummaryResult } from '../../../types/games.ts';
import { DIFFICULTY_CONFIGS } from '../../../utils/gameEnginesLogic.ts';

interface GameShellProps {
  title: string;
  subtitle: string;
  instructions: string[];
  accentColor: 'cyan' | 'purple' | 'blue' | 'emerald' | 'amber';
  icon: React.ReactNode;
  phase: 'title' | 'playing' | 'paused' | 'gameover';
  difficulty: DifficultyLevel;
  onSelectDifficulty: (diff: DifficultyLevel) => void;
  bestScore: number;
  score: number;
  lives: number;
  maxLives: number;
  progressCurrent: number;
  progressTotal: number;
  stageLabel?: string;
  elapsedSeconds: number;
  countdownSeconds?: number | null;
  soundEnabled: boolean;
  onToggleSound?: () => void;
  onStart: () => void;
  onPause: () => void;
  onResume: () => void;
  onRestart: () => void;
  onExit: () => void;
  summary: GameSummaryResult | null;
  children: React.ReactNode;
}

const ACCENT_STYLES: Record<
  GameShellProps['accentColor'],
  { button: string; iconBg: string; bar: string; text: string }
> = {
  cyan: {
    button: 'bg-cyan-600 hover:bg-cyan-700 text-white',
    iconBg: 'bg-cyan-500/15 text-cyan-600 dark:text-cyan-400',
    bar: 'from-cyan-500 to-blue-500',
    text: 'text-cyan-600 dark:text-cyan-400',
  },
  purple: {
    button: 'bg-purple-600 hover:bg-purple-700 text-white',
    iconBg: 'bg-purple-500/15 text-purple-600 dark:text-purple-400',
    bar: 'from-purple-500 to-blue-500',
    text: 'text-purple-600 dark:text-purple-400',
  },
  blue: {
    button: 'bg-blue-600 hover:bg-blue-700 text-white',
    iconBg: 'bg-blue-500/15 text-blue-600 dark:text-blue-400',
    bar: 'from-blue-500 to-cyan-500',
    text: 'text-blue-600 dark:text-blue-400',
  },
  emerald: {
    button: 'bg-emerald-600 hover:bg-emerald-700 text-white',
    iconBg: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400',
    bar: 'from-emerald-500 to-cyan-500',
    text: 'text-emerald-600 dark:text-emerald-400',
  },
  amber: {
    button: 'bg-amber-600 hover:bg-amber-700 text-white',
    iconBg: 'bg-amber-500/15 text-amber-600 dark:text-amber-400',
    bar: 'from-amber-500 to-orange-500',
    text: 'text-amber-600 dark:text-amber-400',
  },
};

export const GameShell: React.FC<GameShellProps> = ({
  title,
  subtitle,
  instructions,
  accentColor,
  icon,
  phase,
  difficulty,
  onSelectDifficulty,
  bestScore,
  score,
  lives,
  maxLives,
  progressCurrent,
  progressTotal,
  stageLabel,
  elapsedSeconds,
  countdownSeconds,
  soundEnabled,
  onToggleSound,
  onStart,
  onPause,
  onResume,
  onRestart,
  onExit,
  summary,
  children,
}) => {
  const styles = ACCENT_STYLES[accentColor];
  const progressPct =
    progressTotal > 0 ? Math.min(100, Math.round((progressCurrent / progressTotal) * 100)) : 0;

  const formatTime = (secs: number) => {
    const m = Math.floor(Math.max(0, secs) / 60);
    const s = Math.max(0, secs) % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <div className="relative rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-[#0B1733] sm:p-6">
      {/* Top Game Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${styles.iconBg}`}>
            {icon}
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
                {title}
              </h2>
              <span className="font-mono-num text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                · Récord: {Math.max(bestScore, score)} pts
              </span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300">{subtitle}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {onToggleSound && (
            <button
              type="button"
              onClick={onToggleSound}
              aria-label={soundEnabled ? 'Silenciar sonidos del juego' : 'Activar sonidos del juego'}
              aria-pressed={soundEnabled}
              className="innova-btn inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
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
                onClick={onPause}
                className="innova-btn inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <Pause className="h-3.5 w-3.5" />
                <span>Pausar</span>
              </button>
              <button
                type="button"
                onClick={onRestart}
                className="innova-btn inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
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
            {/* Lives */}
            <div className="flex items-center gap-1.5" aria-label={`Vidas restantes: ${lives} de ${maxLives}`}>
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">Vidas:</span>
              <div className="flex items-center gap-1">
                {Array.from({ length: maxLives }).map((_, i) => {
                  const alive = i < lives;
                  return (
                    <Heart
                      key={i}
                      className={`h-4 w-4 transition-transform duration-200 ${
                        alive
                          ? 'fill-rose-500 text-rose-500 scale-100'
                          : 'text-slate-300 dark:text-slate-700 scale-90'
                      }`}
                    />
                  );
                })}
              </div>
              <span className="ml-2 text-xs text-slate-500 dark:text-slate-400">
                · {DIFFICULTY_CONFIGS[difficulty].label}
              </span>
            </div>

            {/* Score & Clock */}
            <div className="flex flex-wrap items-center gap-4">
              {countdownSeconds !== null && countdownSeconds !== undefined ? (
                <div className="flex items-center gap-1.5 font-mono-num text-sm font-bold">
                  <Clock
                    className={`h-4 w-4 ${
                      countdownSeconds <= 10 ? 'text-rose-500' : 'text-cyan-500'
                    }`}
                  />
                  <span
                    data-testid="game-countdown"
                    className={
                      countdownSeconds <= 10
                        ? 'text-rose-600 dark:text-rose-400'
                        : 'text-slate-900 dark:text-white'
                    }
                  >
                    {formatTime(countdownSeconds)}
                  </span>
                </div>
              ) : (
                <div className="flex items-center gap-1.5 font-mono-num text-xs font-semibold text-slate-600 dark:text-slate-300">
                  <Clock className="h-3.5 w-3.5 text-cyan-500" />
                  <span>{formatTime(elapsedSeconds)}</span>
                </div>
              )}

              <div className="rounded-lg bg-white px-3 py-1 font-mono-num text-sm font-bold text-slate-900 shadow-sm dark:bg-[#0B1733] dark:text-white" data-testid="game-live-score">
                {score} pts
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="space-y-1">
            <div className="flex items-center justify-between text-[11px] font-medium text-slate-600 dark:text-slate-300">
              <span>{stageLabel || 'Progreso de la misión'}</span>
              <span className="font-mono-num font-bold">
                {progressCurrent}/{progressTotal} ({progressPct}%)
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
              <div
                className={`h-full rounded-full bg-gradient-to-r ${styles.bar} transition-all duration-300`}
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        </div>
      )}

      {/* TITLE SCREEN */}
      {phase === 'title' && (
        <div className="mx-auto max-w-2xl space-y-6 py-8">
          <div className="space-y-2 text-center">
            <p className={`text-xs font-bold uppercase tracking-wider ${styles.text}`}>
              Misión interactiva INNOVA LAB
            </p>
            <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              {title}
            </h3>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{subtitle}</p>
          </div>

          {/* Instructions Card */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900/60">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
              ¿Cómo se juega?
            </p>
            <ul className="mt-2.5 space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
              {instructions.map((line) => (
                <li key={line} className="flex items-start gap-2">
                  <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-current ${styles.text}`} />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Difficulty Selector */}
          <div className="space-y-2.5">
            <p className="text-center text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
              Elige el nivel de dificultad
            </p>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3" role="radiogroup" aria-label="Nivel de dificultad">
              {(['facil', 'medio', 'dificil'] as const).map((lvl) => {
                const cfg = DIFFICULTY_CONFIGS[lvl];
                const selected = difficulty === lvl;
                return (
                  <button
                    key={lvl}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => onSelectDifficulty(lvl)}
                    className={`innova-btn rounded-xl border p-3 text-left ${
                      selected
                        ? 'border-cyan-500 bg-cyan-50 text-slate-900 ring-1 ring-cyan-500/30 dark:bg-cyan-500/15 dark:text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display text-sm font-bold">{cfg.label}</span>
                      <span className="font-mono-num text-[11px] font-semibold text-cyan-600 dark:text-cyan-400">
                        ×{cfg.multiplier}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] opacity-80">{cfg.summary}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex justify-center pt-1">
            <button
              type="button"
              data-start="true"
              onClick={onStart}
              className={`inline-flex items-center gap-2 rounded-xl px-7 py-3 text-sm font-bold shadow-sm transition-transform hover:scale-[1.02] ${styles.button}`}
            >
              <Play className="h-4 w-4" />
              <span>Comenzar juego</span>
            </button>
          </div>
        </div>
      )}

      {/* ACTIVE GAME AREA */}
      {phase === 'playing' && <div className="mt-5">{children}</div>}

      {/* PAUSED OVERLAY */}
      {phase === 'paused' && (
        <div className="mt-5 flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 px-6 py-12 text-center dark:border-slate-800 dark:bg-slate-900/70">
          <Pause className={`h-10 w-10 ${styles.text}`} />
          <h3 className="mt-3 font-display text-2xl font-bold text-slate-900 dark:text-white">
            Juego en pausa
          </h3>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Tu puntuación actual ({score} pts) y progreso están protegidos.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={onResume}
              className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold ${styles.button}`}
            >
              <Play className="h-4 w-4" />
              <span>Reanudar</span>
            </button>
            <button
              type="button"
              onClick={onRestart}
              className="innova-btn inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Reiniciar</span>
            </button>
            <button
              type="button"
              onClick={onExit}
              className="innova-btn inline-flex items-center gap-2 rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <span>Salir</span>
            </button>
          </div>
        </div>
      )}

      {/* FINAL RESULTS SCREEN */}
      {phase === 'gameover' && summary && (
        <div className="mx-auto max-w-xl space-y-6 py-8 text-center">
          <div className={`mx-auto flex h-14 w-14 items-center justify-center rounded-2xl ${styles.iconBg}`}>
            <Trophy className="h-7 w-7" />
          </div>
          <div>
            <p className={`text-xs font-bold uppercase tracking-wider ${styles.text}`}>
              {lives > 0 ? '¡Misión completada!' : 'Fin de la partida'} · {summary.tierTitle}
            </p>
            <h3 className="mt-1 font-display text-4xl font-bold font-mono-num text-slate-900 dark:text-white">
              {summary.score} puntos
            </h3>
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
              <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">Aciertos</p>
              <p className="mt-1 font-mono-num text-lg font-bold text-cyan-600 dark:text-cyan-400">
                {summary.correctActions}/{summary.totalActions}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={onStart}
              className={`inline-flex items-center gap-2 rounded-xl px-6 py-2.5 text-sm font-bold ${styles.button}`}
            >
              <RotateCcw className="h-4 w-4" />
              <span>Volver a jugar</span>
            </button>
            <button
              type="button"
              onClick={onExit}
              className="innova-btn inline-flex items-center gap-2 rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <span>Volver al catálogo</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
