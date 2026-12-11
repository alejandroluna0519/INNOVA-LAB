import React from 'react';
import { Award, Dices, Pause, Play, RotateCcw, Timer, Trophy } from 'lucide-react';
import type { CreativeRankInfo } from '../../utils/ideaLabLogic.ts';
import { IDEA_LAB_RECOGNITIONS } from '../../utils/ideaLabLogic.ts';

interface IdeaTimerBarProps {
  totalPoints: number;
  rank: CreativeRankInfo;
  rankProgressPercent: number;
  unlockedRecognitions: string[];
  timerPreset: number; // 0 = Sin límite, else seconds (60, 90, 120)
  timeLeft: number;
  timerRunning: boolean;
  onSelectPreset: (seconds: number) => void;
  onToggleTimerRun: () => void;
  onResetTimer: () => void;
  onRandomChallenge: () => void;
  showRecognitions: boolean;
  onToggleRecognitions: () => void;
}

const PRESETS = [
  { label: 'Sin límite', seconds: 0 },
  { label: '60s', seconds: 60 },
  { label: '90s', seconds: 90 },
  { label: '120s', seconds: 120 },
];

export const IdeaTimerBar: React.FC<IdeaTimerBarProps> = ({
  totalPoints,
  rank,
  rankProgressPercent,
  unlockedRecognitions,
  timerPreset,
  timeLeft,
  timerRunning,
  onSelectPreset,
  onToggleTimerRun,
  onResetTimer,
  onRandomChallenge,
  showRecognitions,
  onToggleRecognitions,
}) => {
  const formatClock = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const isLowTime = timerPreset > 0 && timeLeft > 0 && timeLeft <= 15;

  return (
    <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-[#0B1733] sm:p-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        {/* Left: Rank & Creative Score */}
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
              <Trophy className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Rango creativo · <span className="font-semibold text-slate-800 dark:text-slate-100">{rank.title}</span>
              </p>
              <div className="mt-1 flex items-center gap-3">
                <span className="font-mono-num text-base font-bold text-slate-900 dark:text-white" data-testid="lab-total-points">
                  {totalPoints} pts
                </span>
                <div className="h-2 w-28 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 transition-all duration-300"
                    style={{ width: `${rankProgressPercent}%` }}
                  />
                </div>
                {rank.nextPoints !== null && (
                  <span className="font-mono-num text-[11px] text-slate-500 dark:text-slate-400">
                    Meta {rank.nextPoints}
                  </span>
                )}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onToggleRecognitions}
            aria-expanded={showRecognitions}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-purple-500/30 bg-purple-50 px-3.5 py-2 text-xs font-semibold text-purple-800 transition-colors hover:bg-purple-100 dark:bg-purple-500/15 dark:text-purple-200 dark:hover:bg-purple-500/25 sm:w-auto"
          >
            <Award className="h-4 w-4 text-purple-600 dark:text-purple-400" />
            <span>Reconocimientos ({unlockedRecognitions.length}/{IDEA_LAB_RECOGNITIONS.length})</span>
          </button>
        </div>

        {/* Right: Optional Timer + Random Challenge */}
        <div className="flex w-full flex-wrap items-center gap-2.5 lg:w-auto lg:justify-end">
          <div className="flex w-full flex-wrap items-center justify-between gap-1.5 rounded-xl border border-slate-200 bg-slate-50 p-1.5 dark:border-slate-800 dark:bg-slate-900/70 sm:w-auto sm:justify-start">
            <span className="flex items-center gap-1 px-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
              <Timer className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
              <span>Reloj</span>
            </span>
            <div className="flex flex-wrap items-center gap-1">
              {PRESETS.map((preset) => {
                const active = timerPreset === preset.seconds;
                return (
                  <button
                    key={preset.seconds}
                    type="button"
                    onClick={() => onSelectPreset(preset.seconds)}
                    className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                      active
                        ? 'bg-cyan-600 text-white shadow-sm'
                        : 'text-slate-600 hover:bg-slate-200/70 dark:text-slate-300 dark:hover:bg-slate-800'
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>

            {timerPreset > 0 && (
              <div className="ml-1 flex items-center gap-1.5 border-l border-slate-300 pl-2 dark:border-slate-700">
                <span
                  data-testid="lab-timer-clock"
                  className={`font-mono-num text-sm font-bold ${
                    timeLeft === 0
                      ? 'text-amber-600 dark:text-amber-400'
                      : isLowTime
                        ? 'text-rose-600 dark:text-rose-400'
                        : 'text-cyan-700 dark:text-cyan-300'
                  }`}
                >
                  {formatClock(timeLeft)}
                </span>
                <button
                  type="button"
                  onClick={onToggleTimerRun}
                  aria-label={timerRunning ? 'Pausar temporizador' : 'Iniciar temporizador'}
                  className="rounded-lg bg-slate-200 p-1.5 text-slate-800 hover:bg-slate-300 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
                >
                  {timerRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                </button>
                <button
                  type="button"
                  onClick={onResetTimer}
                  aria-label="Reiniciar temporizador"
                  className="rounded-lg bg-slate-200 p-1.5 text-slate-800 hover:bg-slate-300 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onRandomChallenge}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm transition-transform hover:scale-[1.02] hover:from-blue-500 hover:to-purple-500 active:scale-[0.99] sm:w-auto"
          >
            <Dices className="h-4 w-4" />
            <span>Desafío aleatorio</span>
          </button>
        </div>
      </div>

      {/* Expandable Recognitions Strip */}
      {showRecognitions && (
        <div className="grid grid-cols-1 gap-3 border-t border-slate-200 pt-4 dark:border-slate-800 sm:grid-cols-2 lg:grid-cols-3">
          {IDEA_LAB_RECOGNITIONS.map((rec) => {
            const unlocked = unlockedRecognitions.includes(rec.id);
            return (
              <div
                key={rec.id}
                className={`flex items-start gap-3 rounded-xl border p-3 transition-colors ${
                  unlocked
                    ? 'border-emerald-500/40 bg-emerald-50/70 dark:bg-emerald-500/10'
                    : 'border-slate-200 bg-slate-50/70 opacity-65 dark:border-slate-800 dark:bg-slate-900/50'
                }`}
              >
                <Award
                  className={`mt-0.5 h-5 w-5 shrink-0 ${
                    unlocked ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400'
                  }`}
                />
                <div>
                  <p className="text-xs font-bold text-slate-900 dark:text-white">
                    {rec.title} {unlocked ? '· Desbloqueado' : ''}
                  </p>
                  <p className="mt-0.5 text-[11px] leading-snug text-slate-600 dark:text-slate-300">
                    {rec.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
