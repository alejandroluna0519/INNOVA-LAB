import React, { useState } from 'react';
import { ArrowRight, Crown, TrendingDown, TrendingUp } from 'lucide-react';
import { CEO_DILEMMAS } from '../../data/gamesData.ts';
import {
  CEO_CLASSIFY_CATEGORIES,
  CEO_CLASSIFY_ITEMS,
  CEO_FILL_PLAN,
  CEO_SPOT_SCENE,
} from '../../data/transformedGamesData.ts';
import { GameShell } from './engines/GameShell.tsx';
import { ClassifyOrderBoard } from './engines/ClassifyOrderBoard.tsx';
import { SpotErrorStage } from './engines/SpotErrorStage.tsx';
import { FillBlanksBoard } from './engines/FillBlanksBoard.tsx';
import { useGameSession } from './engines/useGameSession.ts';

interface CeoGameProps {
  bestScore: number;
  soundEnabled: boolean;
  onToggleSound?: () => void;
  onFinish: (score: number) => void;
  onExit: () => void;
}

interface CompanyMetrics {
  capital: number;
  innovation: number;
  talent: number;
  reputation: number;
}

const INITIAL_METRICS: CompanyMetrics = {
  capital: 60,
  innovation: 55,
  talent: 60,
  reputation: 60,
};

const LEVEL_LABELS = [
  'Nivel 1 · Jefatura de Área: Organiza decisiones clave',
  'Nivel 2 · Dirección Táctica: Auditoría visual del tablero',
  'Nivel 3 · Dirección Estratégica: Plan maestro sostenible',
  'Nivel 4 · Presidencia Ejecutiva: Crisis corporativa bajo presión',
];

export const CeoGame: React.FC<CeoGameProps> = ({
  bestScore,
  soundEnabled,
  onToggleSound,
  onFinish,
  onExit,
}) => {
  const [metrics, setMetrics] = useState<CompanyMetrics>(INITIAL_METRICS);
  const [lastDelta, setLastDelta] = useState<Partial<CompanyMetrics> | null>(null);
  const [dilemmaIdx, setDilemmaIdx] = useState(0);
  const [dilemmaFeedback, setDilemmaFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const session = useGameSession({
    totalStages: 4,
    soundEnabled,
    onFinish,
    countdownByDifficulty: { facil: null, medio: 240, dificil: 180 },
  });

  const clamp = (n: number) => Math.max(0, Math.min(100, n));

  const applyMetricDelta = (delta: Partial<CompanyMetrics>) => {
    setLastDelta(delta);
    setMetrics((prev) => {
      const next: CompanyMetrics = {
        capital: clamp(prev.capital + (delta.capital ?? 0)),
        innovation: clamp(prev.innovation + (delta.innovation ?? 0)),
        talent: clamp(prev.talent + (delta.talent ?? 0)),
        reputation: clamp(prev.reputation + (delta.reputation ?? 0)),
      };
      return next;
    });
  };

  const handleStart = () => {
    setMetrics(INITIAL_METRICS);
    setLastDelta(null);
    setDilemmaIdx(0);
    setDilemmaFeedback(null);
    session.start();
  };

  const classifySlice =
    session.difficulty === 'facil' ? CEO_CLASSIFY_ITEMS.slice(0, 4) : CEO_CLASSIFY_ITEMS;
  const dilemmaLimit = session.difficulty === 'facil' ? 2 : session.difficulty === 'medio' ? 3 : 4;
  const currentDilemma = CEO_DILEMMAS[dilemmaIdx];

  const handleExecutiveDecision = (choiceIdx: number) => {
    if (!currentDilemma || dilemmaFeedback !== null) return;
    const choice = currentDilemma.choices[choiceIdx];
    const netPositive =
      choice.effects.capital +
        choice.effects.innovation +
        choice.effects.talent +
        choice.effects.reputation >
      0;

    applyMetricDelta(choice.effects);
    setDilemmaFeedback({ ok: netPositive, text: choice.feedback });
    session.recordAction(netPositive, netPositive ? 45 : 0, !netPositive);
  };

  const handleNextDilemma = () => {
    setDilemmaFeedback(null);
    if (dilemmaIdx + 1 >= dilemmaLimit) {
      session.advanceStage();
    } else {
      setDilemmaIdx((i) => i + 1);
    }
  };

  return (
    <GameShell
      title="CEO por un día"
      subtitle="Asciende por 4 niveles gerenciales cuidando Capital, Innovación, Talento y Reputación."
      instructions={[
        'Nivel 1: Clasifica decisiones de talento, mercadeo y finanzas en su departamento correcto.',
        'Nivel 2: Audita el tablero de gerencia y detecta la decisión que destruye la empresa.',
        'Nivel 3: Completa la fórmula estratégica para escalar sin colapsar operaciones.',
        'Nivel 4: Asume la Presidencia y resuelve dilemas reales con impacto directo en los 4 indicadores.',
      ]}
      accentColor="blue"
      icon={<Crown className="h-6 w-6" />}
      phase={session.phase}
      difficulty={session.difficulty}
      onSelectDifficulty={session.setDifficulty}
      bestScore={bestScore}
      score={session.score}
      lives={session.lives}
      maxLives={session.maxLives}
      progressCurrent={session.stageIdx + 1}
      progressTotal={4}
      stageLabel={LEVEL_LABELS[session.stageIdx]}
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
      <div className="space-y-5" key={session.runKey}>
        {/* Live 4-KPI Company Health Panel */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { key: 'capital' as const, label: 'Capital', val: metrics.capital, bar: 'bg-blue-500' },
            { key: 'innovation' as const, label: 'Innovación', val: metrics.innovation, bar: 'bg-cyan-500' },
            { key: 'talent' as const, label: 'Talento', val: metrics.talent, bar: 'bg-emerald-500' },
            { key: 'reputation' as const, label: 'Reputación', val: metrics.reputation, bar: 'bg-purple-500' },
          ].map((kpi) => {
            const delta = lastDelta?.[kpi.key];
            return (
              <div
                key={kpi.key}
                className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-900/60"
              >
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span>{kpi.label}</span>
                  <span className="flex items-center gap-1 font-mono-num">
                    {delta !== undefined && delta !== 0 && (
                      <span
                        className={`inline-flex items-center text-[10px] font-bold ${
                          delta > 0 ? 'text-emerald-500' : 'text-rose-500'
                        }`}
                      >
                        {delta > 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                        {delta > 0 ? `+${delta}` : delta}
                      </span>
                    )}
                    <span>{kpi.val}%</span>
                  </span>
                </div>
                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                  <div
                    className={`h-full ${kpi.val <= 20 ? 'bg-rose-500' : kpi.bar} transition-all duration-300`}
                    style={{ width: `${kpi.val}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Stage 0: Classify Decisions */}
        {session.stageIdx === 0 && (
          <ClassifyOrderBoard
            mode="classify"
            title="Nivel 1 · Asigna cada iniciativa a su área directiva"
            instruction="Arrastra o selecciona cada acción gerencial y ubícala en Talento, Mercadeo o Finanzas."
            categories={CEO_CLASSIFY_CATEGORIES}
            items={classifySlice}
            onResult={(ok, _exp, pts) => {
              applyMetricDelta(
                ok
                  ? { talent: 4, innovation: 4, capital: 4, reputation: 4 }
                  : { capital: -6, reputation: -6 }
              );
              session.recordAction(ok, pts, !ok);
            }}
            onComplete={session.advanceStage}
          />
        )}

        {/* Stage 1: Spot the error in dashboard */}
        {session.stageIdx === 1 && (
          <SpotErrorStage
            scene={CEO_SPOT_SCENE}
            onInspectResult={(ok, _exp, pts) => {
              applyMetricDelta(ok ? { reputation: 10, capital: 8 } : { capital: -8 });
              session.recordAction(ok, pts, !ok);
            }}
            onComplete={session.advanceStage}
          />
        )}

        {/* Stage 2: Fill Strategic Plan */}
        {session.stageIdx === 2 && (
          <FillBlanksBoard
            title="Nivel 3 · Arma la regla de oro operativa"
            puzzle={CEO_FILL_PLAN}
            seed={41 + session.runKey}
            onAttempt={(ok, _exp, pts) => {
              applyMetricDelta(ok ? { innovation: 10, talent: 8 } : { innovation: -6 });
              session.recordAction(ok, pts, !ok);
            }}
            onComplete={session.advanceStage}
          />
        )}

        {/* Stage 3: Presidency Dilemmas */}
        {session.stageIdx === 3 && currentDilemma && (
          <div className="space-y-4">
            <div className="rounded-2xl border border-blue-500/30 bg-blue-50/70 p-5 dark:bg-blue-500/10">
              <p className="font-mono-num text-xs font-bold text-blue-700 dark:text-cyan-400">
                Nivel 4 · Decisión {dilemmaIdx + 1} de {dilemmaLimit} ({currentDilemma.quarter})
              </p>
              <h3 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-white">
                {currentDilemma.title}
              </h3>
              <p className="mt-1 text-sm text-slate-700 dark:text-slate-200">{currentDilemma.scenario}</p>
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {currentDilemma.choices.map((choice, idx) => (
                <button
                  key={choice.label}
                  type="button"
                  disabled={dilemmaFeedback !== null}
                  onClick={() => handleExecutiveDecision(idx)}
                  className="rounded-xl border border-slate-200 bg-white p-4 text-left text-sm font-semibold text-slate-900 transition-colors hover:border-blue-500 disabled:opacity-75 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
                >
                  {choice.label}
                </button>
              ))}
            </div>

            {dilemmaFeedback && (
              <div
                className={`flex flex-wrap items-center justify-between gap-3 rounded-xl px-4 py-3 text-xs font-medium ${
                  dilemmaFeedback.ok
                    ? 'bg-emerald-50 text-emerald-900 dark:bg-emerald-500/15 dark:text-emerald-100'
                    : 'bg-rose-50 text-rose-900 dark:bg-rose-500/15 dark:text-rose-100'
                }`}
              >
                <span className="flex-1">{dilemmaFeedback.text}</span>
                <button
                  type="button"
                  onClick={handleNextDilemma}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-700"
                >
                  <span>
                    {dilemmaIdx + 1 >= dilemmaLimit ? 'Cerrar año fiscal' : 'Siguiente trimestre'}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </GameShell>
  );
};
