import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Award, BookmarkCheck, CheckCircle2, Info, Sparkles, Trophy, X } from 'lucide-react';
import type { CelebrationEvent } from '../types/innova.ts';

interface ToastCelebrationProps {
  events: CelebrationEvent[];
  onDismiss: (id: string) => void;
  reducedMotion?: boolean;
}

export const ToastCelebration: React.FC<ToastCelebrationProps> = ({
  events,
  onDismiss,
  reducedMotion = false,
}) => {
  return (
    <div
      aria-live="polite"
      aria-label="Notificaciones de progreso y logros"
      className="pointer-events-none fixed top-20 right-4 z-50 flex w-[calc(100vw-2rem)] max-w-sm flex-col gap-2.5 sm:right-6"
    >
      <AnimatePresence initial={false}>
        {events.map((event) => {
          const isAchievement = Boolean(event.badgeUnlocked) || event.kind === 'achievement';
          const isLevelUp = Boolean(event.leveledUpTo) || event.kind === 'level';
          const isScore = event.kind === 'score';
          const isInfo = event.kind === 'info';

          const borderTone = isAchievement
            ? 'border-emerald-500/50 dark:border-emerald-400/50'
            : isLevelUp
              ? 'border-purple-500/50 dark:border-purple-400/50'
              : isInfo
                ? 'border-blue-500/40 dark:border-cyan-500/40'
                : 'border-cyan-500/45 dark:border-cyan-400/45';

          const iconTone = isAchievement
            ? 'bg-emerald-500/15 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-300'
            : isLevelUp
              ? 'bg-purple-500/15 text-purple-600 dark:bg-purple-500/20 dark:text-purple-300'
              : isScore
                ? 'bg-blue-500/15 text-blue-600 dark:bg-cyan-500/20 dark:text-cyan-300'
                : isInfo
                  ? 'bg-slate-200/80 text-slate-700 dark:bg-slate-800 dark:text-cyan-300'
                  : 'bg-emerald-500/15 text-emerald-600 dark:bg-cyan-500/15 dark:text-cyan-300';

          return (
            <motion.div
              key={event.id}
              role="status"
              data-testid="innova-toast"
              layout={!reducedMotion}
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, x: 24, scale: 0.96 }}
              transition={{ duration: reducedMotion ? 0 : 0.2, ease: [0.16, 1, 0.3, 1] }}
              className={`pointer-events-auto overflow-hidden rounded-xl border bg-white/95 p-3.5 shadow-xl backdrop-blur-md dark:bg-[#0D1B38]/95 ${borderTone}`}
            >
              <div className="flex items-start gap-3">
                <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${iconTone}`}>
                  {isAchievement ? (
                    <Award className="h-4.5 w-4.5" />
                  ) : isLevelUp ? (
                    <Sparkles className="h-4.5 w-4.5" />
                  ) : isScore ? (
                    <Trophy className="h-4.5 w-4.5" />
                  ) : event.kind === 'saved' ? (
                    <BookmarkCheck className="h-4.5 w-4.5" />
                  ) : isInfo ? (
                    <Info className="h-4.5 w-4.5" />
                  ) : (
                    <CheckCircle2 className="h-4.5 w-4.5" />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="font-display text-sm font-bold leading-snug text-slate-900 dark:text-white">
                    {event.title}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                    {event.subtitle}
                  </p>
                  {event.xpEarned > 0 && (
                    <p className="mt-1 font-mono-num text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                      +{event.xpEarned} XP ganados
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onDismiss(event.id)}
                  aria-label="Cerrar notificación"
                  className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};
