import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Briefcase,
  Combine,
  Dices,
  Flame,
  Footprints,
  Lightbulb,
} from 'lucide-react';
import type { IdeaActivityMode, IdeaProposal, IdeaRatings } from '../types/innova.ts';
import {
  calculateIdeaLabPoints,
  computeLabStatsFromIdeas,
  CONCEPT_POOL_LEFT,
  CONCEPT_POOL_RIGHT,
  CREATIVE_CHALLENGES,
  IMPOSSIBLE_COMPANY_CASES,
  pickRandomActivityMode,
  rollGeneratorCombo,
  rollRandomItem,
} from '../utils/ideaLabLogic.ts';
import { playTone } from '../utils/sound.ts';
import { IdeaTimerBar } from './idealab/IdeaTimerBar.tsx';
import { IdeaGeneratorPanel } from './idealab/IdeaGeneratorPanel.tsx';
import { CreativeChallengePanel } from './idealab/CreativeChallengePanel.tsx';
import { CombineConceptsPanel } from './idealab/CombineConceptsPanel.tsx';
import { ImpossibleCompanyPanel } from './idealab/ImpossibleCompanyPanel.tsx';
import { FosterFiveStepsPanel } from './idealab/FosterFiveStepsPanel.tsx';
import { IdeaPortfolioPanel } from './idealab/IdeaPortfolioPanel.tsx';

interface IdeaLabViewProps {
  savedIdeas: IdeaProposal[];
  onSaveProposal: (proposal: IdeaProposal) => void;
  onRateProposal: (id: string, ratings: IdeaRatings) => void;
  onDeleteProposal: (id: string) => void;
  soundEnabled?: boolean;
}

const MODE_CARDS: Array<{
  id: IdeaActivityMode;
  title: string;
  tagline: string;
  accent: string;
  icon: React.FC<{ className?: string }>;
}> = [
  {
    id: 'generator',
    title: 'Generador de Ideas',
    tagline: 'Producto + problema + condición',
    accent: 'border-cyan-500 bg-cyan-50 text-cyan-950 dark:bg-cyan-500/15 dark:text-white',
    icon: Dices,
  },
  {
    id: 'challenge',
    title: 'Reto Creativo',
    tagline: 'Casos reales y cotidianos',
    accent: 'border-blue-500 bg-blue-50 text-blue-950 dark:bg-blue-500/15 dark:text-white',
    icon: Lightbulb,
  },
  {
    id: 'combine',
    title: 'Combina lo Inimaginable',
    tagline: 'Fusiona 2 conceptos distintos',
    accent: 'border-purple-500 bg-purple-50 text-purple-950 dark:bg-purple-500/15 dark:text-white',
    icon: Combine,
  },
  {
    id: 'impossible',
    title: 'Empresa Imposible',
    tagline: 'Soluciones fuera de la caja',
    accent: 'border-amber-500 bg-amber-50 text-amber-950 dark:bg-amber-500/15 dark:text-white',
    icon: Flame,
  },
  {
    id: 'five-steps',
    title: 'Cinco Pasos para Crear',
    tagline: 'El método completo de Foster',
    accent: 'border-emerald-500 bg-emerald-50 text-emerald-950 dark:bg-emerald-500/15 dark:text-white',
    icon: Footprints,
  },
];

export const IdeaLabView: React.FC<IdeaLabViewProps> = ({
  savedIdeas,
  onSaveProposal,
  onRateProposal,
  onDeleteProposal,
  soundEnabled = true,
}) => {
  const [activeMode, setActiveMode] = useState<IdeaActivityMode>('generator');
  const [showRecognitions, setShowRecognitions] = useState(false);

  // Activity state (supports random surprise jumps cleanly)
  const [generatorCombo, setGeneratorCombo] = useState(() => rollGeneratorCombo());
  const [creativeChallenge, setCreativeChallenge] = useState(() => CREATIVE_CHALLENGES[0]);
  const [leftConcept, setLeftConcept] = useState(() => CONCEPT_POOL_LEFT[0]);
  const [rightConcept, setRightConcept] = useState(() => CONCEPT_POOL_RIGHT[0]);
  const [impossibleCase, setImpossibleCase] = useState(() => IMPOSSIBLE_COMPANY_CASES[0]);

  // Optional Sprint Timer state
  const [timerPreset, setTimerPreset] = useState<number>(0);
  const [timeLeft, setTimeLeft] = useState<number>(0);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);

  useEffect(() => {
    if (!timerRunning || timerPreset === 0) return;
    if (timeLeft <= 0) {
      setTimerRunning(false);
      return;
    }
    const id = window.setTimeout(() => setTimeLeft((t) => Math.max(0, t - 1)), 1000);
    return () => window.clearTimeout(id);
  }, [timerRunning, timerPreset, timeLeft]);

  const stats = useMemo(() => computeLabStatsFromIdeas(savedIdeas), [savedIdeas]);

  const handleSelectPreset = (seconds: number) => {
    playTone('click', soundEnabled);
    setTimerPreset(seconds);
    setTimeLeft(seconds);
    setTimerRunning(seconds > 0);
  };

  const handleToggleTimerRun = () => {
    playTone('click', soundEnabled);
    if (timeLeft === 0 && timerPreset > 0) {
      setTimeLeft(timerPreset);
      setTimerRunning(true);
    } else {
      setTimerRunning((r) => !r);
    }
  };

  const handleResetTimer = () => {
    playTone('click', soundEnabled);
    setTimeLeft(timerPreset);
    setTimerRunning(false);
  };

  const handleRandomChallenge = () => {
    playTone('click', soundEnabled);
    const nextMode = pickRandomActivityMode(activeMode);
    setActiveMode(nextMode);
    if (nextMode === 'generator') {
      setGeneratorCombo((prev) => rollGeneratorCombo(prev));
    } else if (nextMode === 'challenge') {
      setCreativeChallenge((prev) => rollRandomItem(CREATIVE_CHALLENGES, prev.id));
    } else if (nextMode === 'combine') {
      setLeftConcept((prev) => rollRandomItem(CONCEPT_POOL_LEFT, prev.id));
      setRightConcept((prev) => rollRandomItem(CONCEPT_POOL_RIGHT, prev.id));
    } else if (nextMode === 'impossible') {
      setImpossibleCase((prev) => rollRandomItem(IMPOSSIBLE_COMPANY_CASES, prev.id));
    }
  };

  const buildAndSaveProposal = (
    mode: IdeaActivityMode,
    payload: {
      ideaName: string;
      challengeTitle: string;
      coreIdea: string;
      problemDefinition: string;
      lateralTrigger: string;
      targetAudience: string;
      promptSummary: string;
      gatheredInsights?: string;
      restReflection?: string;
      actionPlan?: string;
    }
  ) => {
    const timedBonus = timerPreset > 0 && timeLeft > 0;
    const points = calculateIdeaLabPoints({
      mode,
      timedActive: timerPreset > 0,
      timeLeftSeconds: timeLeft,
      ideaLength: payload.coreIdea.length,
    });

    const proposal: IdeaProposal = {
      id: `idea-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      createdAt: new Date().toISOString(),
      activityMode: mode,
      ideaName: payload.ideaName,
      challengeTitle: payload.challengeTitle,
      problemDefinition: payload.problemDefinition,
      gatheredInsights: payload.gatheredInsights ?? payload.promptSummary,
      lateralTrigger: payload.lateralTrigger,
      coreIdea: payload.coreIdea,
      restReflection: payload.restReflection ?? 'Validación rápida de claridad y simplicidad.',
      actionPlan: payload.actionPlan ?? 'Prototipo ágil con primeros usuarios en 7 días.',
      targetAudience: payload.targetAudience,
      promptSummary: payload.promptSummary,
      timedBonus,
      earnedPoints: points.total,
    };

    onSaveProposal(proposal);
    if (timerPreset > 0) {
      setTimerRunning(false);
    }
  };

  return (
    <div className="mx-auto max-w-[1380px] space-y-8 px-4 py-8 sm:px-6 lg:px-8">
      {/* Compact Hero */}
      <section className="group grid grid-cols-1 items-center gap-6 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0B1733] lg:grid-cols-12 lg:p-7">
        <div className="space-y-3 lg:col-span-8">
          <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
            <Briefcase className="h-4 w-4" />
            <span className="text-xs font-bold uppercase tracking-wider">
              Laboratorio de Ideas · Inspirado en «Cómo generar ideas» de Jack Foster
            </span>
          </div>
          <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
            Gimnasio Creativo de Innovación Empresarial
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Entrena tu imaginación con retos ágiles, combinaciones inesperadas y dilemas empresariales imposibles. Guarda tus mejores ideas y califícalas en Creatividad, Utilidad y Viabilidad.
          </p>
        </div>

        <div className="lg:col-span-4">
          <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
            <img
              src="/src/assets/images/ideas_lab_studio_1796818158871.jpg"
              alt="Mesa creativa de diseño de ideas y pensamiento lateral"
              referrerPolicy="no-referrer"
              className="h-44 w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </div>
        </div>
      </section>

      {/* Rank, Optional Timer & Random Challenge Bar */}
      <IdeaTimerBar
        totalPoints={stats.totalPoints}
        rank={stats.rank}
        rankProgressPercent={stats.rankProgressPercent}
        unlockedRecognitions={stats.unlockedRecognitions}
        timerPreset={timerPreset}
        timeLeft={timeLeft}
        timerRunning={timerRunning}
        onSelectPreset={handleSelectPreset}
        onToggleTimerRun={handleToggleTimerRun}
        onResetTimer={handleResetTimer}
        onRandomChallenge={handleRandomChallenge}
        showRecognitions={showRecognitions}
        onToggleRecognitions={() => setShowRecognitions((v) => !v)}
      />

      {/* 5 Creative Mode Selector Tabs */}
      <section aria-label="Actividades del Laboratorio de Ideas" className="space-y-5">
        <div role="tablist" aria-label="Modos de entrenamiento creativo" className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {MODE_CARDS.map((card) => {
            const Icon = card.icon;
            const selected = activeMode === card.id;
            return (
              <button
                key={card.id}
                role="tab"
                aria-selected={selected}
                type="button"
                onClick={() => {
                  playTone('click', soundEnabled);
                  setActiveMode(card.id);
                }}
                className={`innova-btn group flex items-start gap-3 rounded-2xl border p-3.5 text-left ${
                  selected
                    ? `${card.accent} shadow-sm ring-1 ring-current/25`
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-800 dark:bg-[#0B1733] dark:text-slate-300 dark:hover:border-slate-700 dark:hover:bg-slate-900'
                }`}
              >
                <div className="mt-0.5 rounded-xl bg-white/80 p-2 text-slate-800 shadow-sm transition-transform duration-150 group-hover:scale-105 dark:bg-slate-900/70 dark:text-slate-100">
                  <Icon className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-display text-sm font-bold leading-snug">{card.title}</p>
                  <p className="mt-0.5 text-[11px] opacity-80">{card.tagline}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Activity Workspace */}
        <div
          role="tabpanel"
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-[#0B1733] sm:p-6"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeMode}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            >
              {activeMode === 'generator' && (
                <IdeaGeneratorPanel
                  combo={generatorCombo}
                  onChangeCombo={setGeneratorCombo}
                  onPlayClick={() => playTone('click', soundEnabled)}
                  onSubmitIdea={(payload) => buildAndSaveProposal('generator', payload)}
                />
              )}

              {activeMode === 'challenge' && (
                <CreativeChallengePanel
                  selectedChallenge={creativeChallenge}
                  onSelectChallenge={setCreativeChallenge}
                  onPlayClick={() => playTone('click', soundEnabled)}
                  onSubmitIdea={(payload) => buildAndSaveProposal('challenge', payload)}
                />
              )}

              {activeMode === 'combine' && (
                <CombineConceptsPanel
                  leftConcept={leftConcept}
                  rightConcept={rightConcept}
                  onChangePair={(left, right) => {
                    setLeftConcept(left);
                    setRightConcept(right);
                  }}
                  onPlayClick={() => playTone('click', soundEnabled)}
                  onSubmitIdea={(payload) => buildAndSaveProposal('combine', payload)}
                />
              )}

              {activeMode === 'impossible' && (
                <ImpossibleCompanyPanel
                  selectedCase={impossibleCase}
                  onSelectCase={setImpossibleCase}
                  onPlayClick={() => playTone('click', soundEnabled)}
                  onSubmitIdea={(payload) => buildAndSaveProposal('impossible', payload)}
                />
              )}

              {activeMode === 'five-steps' && (
                <FosterFiveStepsPanel
                  onPlayClick={() => playTone('click', soundEnabled)}
                  onSubmitIdea={(payload) => buildAndSaveProposal('five-steps', payload)}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Portfolio + 3-Axis Rating */}
      <IdeaPortfolioPanel
        savedIdeas={savedIdeas}
        onRateProposal={(id, ratings) => {
          playTone('click', soundEnabled);
          onRateProposal(id, ratings);
        }}
        onDeleteProposal={onDeleteProposal}
      />
    </div>
  );
};
