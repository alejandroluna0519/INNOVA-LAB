import React, { useState } from 'react';
import { Lightbulb, RefreshCw, Save, Sparkles } from 'lucide-react';
import type { CreativeChallengeItem } from '../../utils/ideaLabLogic.ts';
import { CREATIVE_CHALLENGES } from '../../utils/ideaLabLogic.ts';

interface CreativeChallengePanelProps {
  selectedChallenge: CreativeChallengeItem;
  onSelectChallenge: (challenge: CreativeChallengeItem) => void;
  onSubmitIdea: (payload: {
    ideaName: string;
    coreIdea: string;
    targetAudience: string;
    challengeTitle: string;
    promptSummary: string;
    problemDefinition: string;
    lateralTrigger: string;
  }) => void;
  onPlayClick?: () => void;
}

export const CreativeChallengePanel: React.FC<CreativeChallengePanelProps> = ({
  selectedChallenge,
  onSelectChallenge,
  onSubmitIdea,
  onPlayClick,
}) => {
  const [filterCat, setFilterCat] = useState<'Todos' | 'Cotidiano' | 'Empresarial'>('Todos');
  const [ideaName, setIdeaName] = useState('');
  const [coreIdea, setCoreIdea] = useState('');
  const [selectedAngle, setSelectedAngle] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  const visibleList =
    filterCat === 'Todos'
      ? CREATIVE_CHALLENGES
      : CREATIVE_CHALLENGES.filter((c) => c.category === filterCat);

  const handleNextChallenge = () => {
    onPlayClick?.();
    const idx = visibleList.findIndex((c) => c.id === selectedChallenge.id);
    const next = visibleList[(idx + 1) % visibleList.length] ?? visibleList[0];
    onSelectChallenge(next);
    setSelectedAngle('');
  };

  const handleCategoryChange = (cat: 'Todos' | 'Cotidiano' | 'Empresarial') => {
    setFilterCat(cat);
    const matching = cat === 'Todos' ? CREATIVE_CHALLENGES : CREATIVE_CHALLENGES.filter((c) => c.category === cat);
    if (!matching.some((c) => c.id === selectedChallenge.id) && matching[0]) {
      onSelectChallenge(matching[0]);
      setSelectedAngle('');
    }
  };

  const handlePickAngle = (angle: string) => {
    setError(null);
    setSelectedAngle(angle);
    if (!coreIdea.trim()) {
      setCoreIdea(`${angle}: `);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ideaName.trim() || !coreIdea.trim()) {
      setError('Dale un título a tu propuesta y describe cómo resuelve este reto.');
      return;
    }

    onSubmitIdea({
      ideaName: ideaName.trim(),
      coreIdea: coreIdea.trim(),
      targetAudience:
        selectedChallenge.category === 'Empresarial'
          ? 'Equipos de negocio y clientes del sector'
          : 'Ciudadanos y usuarios diarios',
      challengeTitle: selectedChallenge.title,
      promptSummary: `Reto ${selectedChallenge.category}: ${selectedChallenge.targetGoal}`,
      problemDefinition: selectedChallenge.scenario,
      lateralTrigger: selectedAngle || selectedChallenge.sparkAngles[0],
    });

    setIdeaName('');
    setCoreIdea('');
    setSelectedAngle('');
    setError(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            Reto Creativo
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Situaciones reales de la vida diaria y empresarial listas para rediseñarse con pensamiento fresco.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(['Todos', 'Cotidiano', 'Empresarial'] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => handleCategoryChange(cat)}
              className={`innova-btn rounded-xl px-3 py-1.5 text-xs font-semibold ${
                filterCat === cat
                  ? 'bg-blue-600 text-white'
                  : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Scenario Selector + Card */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-4 rounded-2xl border border-blue-500/30 bg-blue-50/70 p-5 dark:bg-blue-500/10 lg:col-span-5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-300">
              Escenario · {selectedChallenge.category}
            </span>
            <button
              type="button"
              onClick={handleNextChallenge}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-blue-700 shadow-sm hover:bg-blue-50 dark:bg-slate-900 dark:text-blue-300"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>Siguiente reto</span>
            </button>
          </div>

          <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            {selectedChallenge.title}
          </h3>
          <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
            {selectedChallenge.scenario}
          </p>

          <div className="rounded-xl border border-blue-200 bg-white/80 p-3.5 dark:border-blue-500/20 dark:bg-slate-900/70">
            <p className="flex items-center gap-1.5 text-xs font-bold text-blue-700 dark:text-cyan-400">
              <Lightbulb className="h-4 w-4" />
              <span>Objetivo del reto</span>
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              {selectedChallenge.targetGoal}
            </p>
          </div>

          <div className="space-y-2">
            <p className="flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-200">
              <Sparkles className="h-3.5 w-3.5 text-purple-500" />
              <span>Chispas sugeridas (haz clic para inspirarte):</span>
            </p>
            <div className="flex flex-col gap-1.5">
              {selectedChallenge.sparkAngles.map((angle) => (
                <button
                  key={angle}
                  type="button"
                  onClick={() => handlePickAngle(angle)}
                  className={`rounded-xl border px-3 py-2 text-left text-xs transition-colors ${
                    selectedAngle === angle
                      ? 'border-purple-500 bg-purple-100 font-semibold text-purple-950 dark:bg-purple-500/25 dark:text-white'
                      : 'border-slate-200 bg-white/80 text-slate-700 hover:border-purple-400 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-300'
                  }`}
                >
                  {angle}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Proposal Composer */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col justify-between space-y-4 rounded-2xl border border-slate-200 bg-slate-50/80 p-5 dark:border-slate-800 dark:bg-slate-900/50 lg:col-span-7"
        >
          <div className="space-y-4">
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Tu propuesta innovadora
            </h3>

            <div>
              <label htmlFor="cc-idea-name" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
                Título breve de tu propuesta
              </label>
              <input
                id="cc-idea-name"
                type="text"
                value={ideaName}
                onChange={(e) => {
                  setError(null);
                  setIdeaName(e.target.value);
                }}
                placeholder="Ej. Hora Silenciosa Creativa"
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label htmlFor="cc-core-idea" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
                ¿Cómo funciona y qué valor nuevo genera?
              </label>
              <textarea
                id="cc-core-idea"
                rows={5}
                value={coreIdea}
                onChange={(e) => {
                  setError(null);
                  setCoreIdea(e.target.value);
                }}
                placeholder="Describe la experiencia para el usuario, cómo se sostiene económicamente y por qué rompe con lo habitual..."
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
            </div>

            {error && (
              <p role="alert" className="rounded-lg bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 dark:bg-rose-500/15 dark:text-rose-300">
                {error}
              </p>
            )}
          </div>

          <div className="flex justify-end border-t border-slate-200 pt-4 dark:border-slate-800">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-emerald-700"
            >
              <Save className="h-4 w-4" />
              <span>Guardar propuesta (+pts)</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
