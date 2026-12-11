import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Flame, ShieldAlert, ShieldCheck, XCircle } from 'lucide-react';
import { TRUTH_OR_MYTH_ITEMS } from '../../data/gamesData.ts';
import { TRUTH_VISUAL_TRAPS } from '../../data/transformedGamesData.ts';
import { GameShell } from './engines/GameShell.tsx';
import { SpotErrorStage } from './engines/SpotErrorStage.tsx';
import { useGameSession } from './engines/useGameSession.ts';

interface TruthOrMythGameProps {
  bestScore: number;
  soundEnabled: boolean;
  onToggleSound?: () => void;
  onFinish: (score: number) => void;
  onExit: () => void;
}

type RoundEntry =
  | { kind: 'claim'; id: string; category: string; claim: string; isTrue: boolean; explanation: string }
  | { kind: 'visual'; id: string; sceneIndex: number };

const MIXED_ROUNDS: RoundEntry[] = [
  { kind: 'claim', ...TRUTH_OR_MYTH_ITEMS[0] },
  { kind: 'claim', ...TRUTH_OR_MYTH_ITEMS[1] },
  { kind: 'visual', id: 'vis-1', sceneIndex: 0 },
  { kind: 'claim', ...TRUTH_OR_MYTH_ITEMS[2] },
  { kind: 'claim', ...TRUTH_OR_MYTH_ITEMS[3] },
  { kind: 'visual', id: 'vis-2', sceneIndex: 1 },
  { kind: 'claim', ...TRUTH_OR_MYTH_ITEMS[4] },
  { kind: 'claim', ...TRUTH_OR_MYTH_ITEMS[5] },
];

export const TruthOrMythGame: React.FC<TruthOrMythGameProps> = ({
  bestScore,
  soundEnabled,
  onToggleSound,
  onFinish,
  onExit,
}) => {
  const [streak, setStreak] = useState(0);
  const [claimDecision, setClaimDecision] = useState<boolean | null>(null);

  const session = useGameSession({
    totalStages: MIXED_ROUNDS.length,
    soundEnabled,
    onFinish,
    countdownByDifficulty: { facil: 120, medio: 90, dificil: 65 },
  });

  const handleStart = () => {
    setStreak(0);
    setClaimDecision(null);
    session.start();
  };

  const currentRound = MIXED_ROUNDS[session.stageIdx];

  const handleClaimAnswer = (userSaysTrue: boolean) => {
    if (!currentRound || currentRound.kind !== 'claim' || claimDecision !== null) return;
    setClaimDecision(userSaysTrue);
    const correct = userSaysTrue === currentRound.isTrue;
    const nextStreak = correct ? streak + 1 : 0;
    setStreak(nextStreak);
    const bonus = correct ? 25 + Math.min(20, (nextStreak - 1) * 5) : 0;
    session.recordAction(correct, bonus, !correct);
  };

  const handleNextRound = () => {
    setClaimDecision(null);
    session.advanceStage();
  };

  return (
    <GameShell
      title="¿Verdad o engaño?"
      subtitle="Rondas contrarreloj de verificación científica e inspección visual de gráficas y noticias falsas."
      instructions={[
        'Decide rápido si cada afirmación de ciencia, IA o estadística es Verdad verificable o Engaño.',
        'Mantén rachas de aciertos consecutivos para multiplicar tus puntos antes de que acabe el reloj.',
        'En las rondas visuales, inspecciona la gráfica o noticia y haz clic sobre la trampa escondida.',
      ]}
      accentColor="emerald"
      icon={<ShieldCheck className="h-6 w-6" />}
      phase={session.phase}
      difficulty={session.difficulty}
      onSelectDifficulty={session.setDifficulty}
      bestScore={bestScore}
      score={session.score}
      lives={session.lives}
      maxLives={session.maxLives}
      progressCurrent={session.stageIdx + 1}
      progressTotal={MIXED_ROUNDS.length}
      stageLabel={`Ronda contrarreloj ${session.stageIdx + 1} de ${MIXED_ROUNDS.length}`}
      elapsedSeconds={session.elapsedSeconds}
      countdownSeconds={session.countdownSeconds}
      soundEnabled={soundEnabled}
      onToggleSound={onToggleSound}
      onStart={handleStart}
      onPause={session.pause}
      onResume={session.resume}
      onRestart={handleStart}
      onExit={onExit}
      summary={session.summary}
    >
      <div className="space-y-4" key={session.runKey}>
        {/* Streak Indicator */}
        <div className="flex items-center justify-between text-xs">
          <span className="flex items-center gap-1.5 font-bold text-amber-600 dark:text-amber-400">
            <Flame className="h-4 w-4" />
            <span>Racha actual: {streak} {streak >= 2 ? '· Bono combo activo' : ''}</span>
          </span>
        </div>

        {currentRound?.kind === 'claim' && (
          <div className="space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900/60">
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                Verificación · {currentRound.category}
              </p>
              <p className="mt-2 font-display text-xl font-bold leading-snug text-slate-900 dark:text-white">
                «{currentRound.claim}»
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                disabled={claimDecision !== null}
                onClick={() => handleClaimAnswer(true)}
                className={`flex items-center justify-center gap-2.5 rounded-2xl border p-4 font-display text-base font-bold transition-transform hover:scale-[1.01] ${
                  claimDecision === null
                    ? 'border-emerald-500/40 bg-emerald-50 text-emerald-900 hover:bg-emerald-100 dark:bg-emerald-500/15 dark:text-emerald-200'
                    : currentRound.isTrue
                      ? 'border-emerald-500 bg-emerald-500 text-white'
                      : claimDecision === true
                        ? 'border-rose-500 bg-rose-500 text-white'
                        : 'border-slate-200 opacity-50 dark:border-slate-800'
                }`}
              >
                <CheckCircle2 className="h-5 w-5" />
                <span>VERDAD VERIFICABLE</span>
              </button>

              <button
                type="button"
                disabled={claimDecision !== null}
                onClick={() => handleClaimAnswer(false)}
                className={`flex items-center justify-center gap-2.5 rounded-2xl border p-4 font-display text-base font-bold transition-transform hover:scale-[1.01] ${
                  claimDecision === null
                    ? 'border-rose-500/40 bg-rose-50 text-rose-900 hover:bg-rose-100 dark:bg-rose-500/15 dark:text-rose-200'
                    : !currentRound.isTrue
                      ? 'border-emerald-500 bg-emerald-500 text-white'
                      : claimDecision === false
                        ? 'border-rose-500 bg-rose-500 text-white'
                        : 'border-slate-200 opacity-50 dark:border-slate-800'
                }`}
              >
                {claimDecision === false && currentRound.isTrue ? (
                  <XCircle className="h-5 w-5" />
                ) : (
                  <ShieldAlert className="h-5 w-5" />
                )}
                <span>ENGAÑO / MITO</span>
              </button>
            </div>

            {claimDecision !== null && (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
                <p className="flex-1 text-xs text-slate-700 dark:text-slate-200">
                  {currentRound.explanation}
                </p>
                <button
                  type="button"
                  onClick={handleNextRound}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700"
                >
                  <span>
                    {session.stageIdx + 1 >= MIXED_ROUNDS.length ? 'Ver resultado' : 'Siguiente ronda'}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>
        )}

        {currentRound?.kind === 'visual' && (
          <SpotErrorStage
            key={currentRound.id}
            scene={TRUTH_VISUAL_TRAPS[currentRound.sceneIndex]}
            onInspectResult={(ok, _exp, pts) => {
              setStreak((s) => (ok ? s + 1 : 0));
              session.recordAction(ok, pts, !ok);
            }}
            onComplete={handleNextRound}
          />
        )}
      </div>
    </GameShell>
  );
};
