import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Atom,
  Award,
  Cpu,
  Crown,
  Eye,
  Lightbulb,
  Microscope,
  Recycle,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Trophy,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import type { BadgeDefinition, GamificationState, LevelDefinition } from '../types/innova.ts';
import { BADGES, getLevelProgressPercent } from '../utils/gamification.ts';
import { GAMES_CATALOG } from '../data/gamesData.ts';

interface ProgressDrawerProps {
  open: boolean;
  onClose: () => void;
  state: GamificationState;
  level: LevelDefinition;
  onToggleSound: () => void;
  onToggleReducedMotion: () => void;
  onResetProgress: () => void;
}

function renderBadgeIcon(iconName: BadgeDefinition['iconName'], unlocked: boolean) {
  const cls = unlocked ? 'h-5 w-5' : 'h-5 w-5 opacity-40';
  switch (iconName) {
    case 'atom':
      return <Atom className={cls} />;
    case 'microscope':
      return <Microscope className={cls} />;
    case 'cpu':
      return <Cpu className={cls} />;
    case 'lightbulb':
      return <Lightbulb className={cls} />;
    case 'recycle':
      return <Recycle className={cls} />;
    case 'crown':
      return <Crown className={cls} />;
    case 'shield':
      return <ShieldCheck className={cls} />;
    case 'eye':
      return <Eye className={cls} />;
    case 'sparkles':
      return <Sparkles className={cls} />;
    case 'trophy':
      return <Trophy className={cls} />;
  }
}

export const ProgressDrawer: React.FC<ProgressDrawerProps> = ({
  open,
  onClose,
  state,
  level,
  onToggleSound,
  onToggleReducedMotion,
  onResetProgress,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const progressPct = getLevelProgressPercent(state.xp);
  const reduced = state.reducedMotion;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={reduced ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0 : 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex justify-end bg-slate-950/60 backdrop-blur-xs"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="progress-drawer-title"
            initial={reduced ? { x: 0 } : { x: '100%' }}
            animate={{ x: 0 }}
            exit={reduced ? { opacity: 0 } : { x: '100%' }}
            transition={{ duration: reduced ? 0 : 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-md flex-col border-l border-slate-200 bg-white text-slate-900 shadow-2xl dark:border-slate-800 dark:bg-[#081229] dark:text-slate-100"
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 dark:border-slate-800">
              <div>
                <h2 id="progress-drawer-title" className="font-display text-lg font-bold">
                  Tu Progreso en INNOVA LAB
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Guardado automáticamente en este dispositivo
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar panel de progreso"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-6 overflow-y-auto px-6 py-5">
              {/* Level Card */}
              <section className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/70">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-blue-600 dark:text-cyan-400">
                      Nivel {level.level}
                    </p>
                    <h3 className="font-display text-xl font-bold">{level.title}</h3>
                  </div>
                  <div className="text-right">
                    <span className="font-mono-num text-2xl font-bold text-slate-900 dark:text-white">
                      {state.xp}
                    </span>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {level.nextXp ? `Meta: ${level.nextXp} XP` : 'Nivel máximo alcanzado'}
                    </p>
                  </div>
                </div>

                <div className="mt-4">
                  <div className="mb-1.5 flex items-center justify-between text-xs text-slate-600 dark:text-slate-400">
                    <span>Avance del nivel</span>
                    <span className="font-mono-num font-semibold">{progressPct}%</span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-400 transition-all duration-300"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-3 gap-2 border-t border-slate-200 pt-3 text-center dark:border-slate-800">
                  <div>
                    <p className="font-mono-num text-lg font-bold">{state.completedActivities.length}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Retos</p>
                  </div>
                  <div>
                    <p className="font-mono-num text-lg font-bold">
                      {state.unlockedBadges.length}/{BADGES.length}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Insignias</p>
                  </div>
                  <div>
                    <p className="font-mono-num text-lg font-bold">{state.savedIdeas.length}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Ideas</p>
                  </div>
                </div>
              </section>

              {/* Badges */}
              <section>
                <div className="mb-3 flex items-center gap-2">
                  <Award className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                  <h3 className="font-display text-sm font-bold">Insignias por logros</h3>
                </div>
                <div className="grid grid-cols-1 gap-2.5">
                  {BADGES.map((badge) => {
                    const unlocked = state.unlockedBadges.includes(badge.id);
                    return (
                      <div
                        key={badge.id}
                        className={`flex items-start gap-3 rounded-xl border p-3 transition-colors ${
                          unlocked
                            ? 'border-emerald-500/40 bg-emerald-50/70 dark:border-emerald-500/30 dark:bg-emerald-500/10'
                            : 'border-slate-200 bg-white opacity-70 dark:border-slate-800 dark:bg-slate-900/40'
                        }`}
                      >
                        <div
                          className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                            unlocked
                              ? 'bg-emerald-600 text-white dark:bg-emerald-500'
                              : 'bg-slate-200 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                          }`}
                        >
                          {renderBadgeIcon(badge.iconName, unlocked)}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <p className="text-sm font-semibold">{badge.title}</p>
                            <span className="text-xs text-slate-500 dark:text-slate-400">
                              {unlocked ? 'Desbloqueada' : 'Pendiente'}
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                            {badge.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* High Scores */}
              <section>
                <h3 className="mb-3 font-display text-sm font-bold">Mejores puntuaciones</h3>
                <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 dark:divide-slate-800 dark:border-slate-800">
                  {GAMES_CATALOG.map((game) => {
                    const score = state.highScores[game.id] ?? 0;
                    return (
                      <div key={game.id} className="flex items-center justify-between px-3.5 py-2.5 text-sm">
                        <span className="truncate pr-2 text-slate-700 dark:text-slate-300">{game.title}</span>
                        <span className="font-mono-num font-semibold text-blue-600 dark:text-cyan-400">
                          {score} pts
                        </span>
                      </div>
                    );
                  })}
                </div>
              </section>
            </div>

            {/* Footer Accessibility & Sound Controls */}
            <div className="space-y-2.5 border-t border-slate-200 px-6 py-4 dark:border-slate-800">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={onToggleSound}
                  aria-pressed={state.soundEnabled}
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium transition-colors hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800 whitespace-nowrap"
                >
                  {state.soundEnabled ? (
                    <Volume2 className="h-4 w-4 text-emerald-500" />
                  ) : (
                    <VolumeX className="h-4 w-4 text-slate-400" />
                  )}
                  <span>{state.soundEnabled ? 'Sonido activo' : 'Sonido silenciado'}</span>
                </button>

                <button
                  type="button"
                  role="switch"
                  aria-checked={state.reducedMotion}
                  onClick={onToggleReducedMotion}
                  data-testid="toggle-reduced-motion"
                  className={`flex flex-1 items-center justify-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                    state.reducedMotion
                      ? 'border-cyan-500 bg-cyan-50 text-cyan-900 dark:bg-cyan-500/20 dark:text-cyan-200'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800'
                  }`}
                >
                  <Sparkles className="h-3.5 w-3.5 shrink-0" />
                  <span>{state.reducedMotion ? 'Animación reducida' : 'Reducir animaciones'}</span>
                </button>
              </div>

              <button
                type="button"
                onClick={onResetProgress}
                className="flex w-full items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium text-rose-600 transition-colors hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-500/10"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reiniciar progreso</span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
