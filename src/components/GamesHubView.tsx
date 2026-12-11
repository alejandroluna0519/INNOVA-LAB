import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Gamepad2, Trophy } from 'lucide-react';
import type { GameId } from '../types/innova.ts';
import { GAMES_CATALOG } from '../data/gamesData.ts';
import { RecybotGame } from './games/RecybotGame.tsx';
import { DetectiveGame } from './games/DetectiveGame.tsx';
import { IdeaFactoryGame } from './games/IdeaFactoryGame.tsx';
import { CeoGame } from './games/CeoGame.tsx';
import { MarketingGame } from './games/MarketingGame.tsx';
import { MenteVisualGame } from './games/MenteVisualGame.tsx';
import { TruthOrMythGame } from './games/TruthOrMythGame.tsx';

interface GamesHubViewProps {
  activeGameId: GameId | null;
  onSelectGame: (gameId: GameId | null) => void;
  highScores: Partial<Record<GameId, number>>;
  soundEnabled: boolean;
  reducedMotion?: boolean;
  onToggleSound?: () => void;
  onReturnToInnovaMenu?: () => void;
  onRecordScore: (gameId: GameId, score: number, label: string) => void;
}

export const GamesHubView: React.FC<GamesHubViewProps> = ({
  activeGameId,
  onSelectGame,
  highScores,
  soundEnabled,
  reducedMotion = false,
  onToggleSound,
  onReturnToInnovaMenu,
  onRecordScore,
}) => {
  const activeMeta = GAMES_CATALOG.find((g) => g.id === activeGameId);
  const activeStageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (activeGameId) {
      activeStageRef.current?.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  }, [activeGameId, reducedMotion]);

  return (
    <div className="mx-auto max-w-[1380px] space-y-10 px-4 py-10 sm:px-6 lg:px-8">
      {/* Header Banner */}
      <section className="group grid grid-cols-1 items-center gap-8 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0B1733] lg:grid-cols-12 lg:p-8">
        <div className="space-y-3 lg:col-span-7">
          <div className="flex items-center gap-2 text-purple-600 dark:text-purple-400">
            <Gamepad2 className="h-5 w-5" />
            <span className="text-sm font-semibold">Zona de Juegos · Aprender Haciendo</span>
          </div>
          <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
            Simulaciones y desafíos interactivos
          </h1>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Cada minijuego convierte conceptos de ciencia, reciclaje, investigación, creatividad, gerencia y mercadeo en retos prácticos con retroalimentación inmediata, puntuación récord e insignias.
          </p>
        </div>
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
            <img
              src="/src/assets/images/games_arena_banner_1796818160988.jpg"
              alt="RECYBOT y tablero interactivo de simulaciones educativas"
              referrerPolicy="no-referrer"
              className="h-52 w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </div>
        </div>
      </section>

      {/* Active Game Stage OR Catalog */}
      <AnimatePresence mode="wait">
        {activeGameId && activeMeta ? (
          <motion.div
            key={`stage-${activeGameId}`}
            ref={activeStageRef}
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
            transition={{ duration: reducedMotion ? 0 : 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="scroll-mt-24"
          >
          {activeGameId === 'recybot' && (
            <RecybotGame
              bestScore={highScores.recybot ?? 0}
              soundEnabled={soundEnabled}
              onToggleSound={onToggleSound}
              onFinish={(s) => onRecordScore('recybot', s, activeMeta.title)}
              onExit={() => onSelectGame(null)}
              onReturnToInnovaMenu={onReturnToInnovaMenu}
            />
          )}
          {activeGameId === 'detective' && (
            <DetectiveGame
              bestScore={highScores.detective ?? 0}
              soundEnabled={soundEnabled}
              onToggleSound={onToggleSound}
              onFinish={(s) => onRecordScore('detective', s, activeMeta.title)}
              onExit={() => onSelectGame(null)}
            />
          )}
          {activeGameId === 'idea-factory' && (
            <IdeaFactoryGame
              bestScore={highScores['idea-factory'] ?? 0}
              soundEnabled={soundEnabled}
              onToggleSound={onToggleSound}
              onFinish={(s) => onRecordScore('idea-factory', s, activeMeta.title)}
              onExit={() => onSelectGame(null)}
            />
          )}
          {activeGameId === 'ceo' && (
            <CeoGame
              bestScore={highScores.ceo ?? 0}
              soundEnabled={soundEnabled}
              onToggleSound={onToggleSound}
              onFinish={(s) => onRecordScore('ceo', s, activeMeta.title)}
              onExit={() => onSelectGame(null)}
            />
          )}
          {activeGameId === 'marketing' && (
            <MarketingGame
              bestScore={highScores.marketing ?? 0}
              soundEnabled={soundEnabled}
              onToggleSound={onToggleSound}
              onFinish={(s) => onRecordScore('marketing', s, activeMeta.title)}
              onExit={() => onSelectGame(null)}
            />
          )}
          {activeGameId === 'mente-visual' && (
            <MenteVisualGame
              bestScore={highScores['mente-visual'] ?? 0}
              soundEnabled={soundEnabled}
              onToggleSound={onToggleSound}
              onFinish={(s) => onRecordScore('mente-visual', s, activeMeta.title)}
              onExit={() => onSelectGame(null)}
            />
          )}
          {activeGameId === 'truth-or-myth' && (
            <TruthOrMythGame
              bestScore={highScores['truth-or-myth'] ?? 0}
              soundEnabled={soundEnabled}
              onToggleSound={onToggleSound}
              onFinish={(s) => onRecordScore('truth-or-myth', s, activeMeta.title)}
              onExit={() => onSelectGame(null)}
            />
          )}
          </motion.div>
        ) : (
          <motion.section
            key="catalog"
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
            transition={{ duration: reducedMotion ? 0 : 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
          >
            {GAMES_CATALOG.map((game) => {
              const best = highScores[game.id] ?? 0;
              return (
                <article
                  key={game.id}
                  className="innova-card group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0B1733]"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                      <span>{game.category}</span>
                      <span className="inline-flex items-center gap-1 font-mono-num font-semibold text-emerald-600 dark:text-emerald-400">
                        <Trophy className="h-3.5 w-3.5 transition-transform duration-150 group-hover:scale-110" />
                        <span>{best} pts</span>
                      </span>
                    </div>

                    <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                      {game.title}
                    </h2>
                    <p className="text-[11px] font-semibold tracking-wide text-cyan-700 dark:text-cyan-400">
                      {game.mechanicsSummary}
                    </p>
                    <p className="text-sm text-slate-600 dark:text-slate-300">{game.tagline}</p>

                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-400">
                      <p>
                        <strong className="text-slate-800 dark:text-slate-200">Objetivo educativo:</strong>{' '}
                        {game.educationalGoal}
                      </p>
                      <p className="mt-1.5">
                        <strong className="text-slate-800 dark:text-slate-200">Cómo jugar:</strong>{' '}
                        {game.instructions}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectGame(game.id)}
                    className="innova-btn mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400"
                  >
                    <Gamepad2 className="h-4 w-4 transition-transform duration-150 group-hover:scale-110" />
                    <span>Jugar {game.title}</span>
                  </button>
                </article>
              );
            })}
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
};
