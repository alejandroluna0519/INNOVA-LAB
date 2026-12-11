import React, { useState } from 'react';
import { Plus, RefreshCw, Save, Sparkles } from 'lucide-react';
import type { ConceptToken } from '../../utils/ideaLabLogic.ts';
import { CONCEPT_POOL_LEFT, CONCEPT_POOL_RIGHT, rollRandomItem } from '../../utils/ideaLabLogic.ts';
import { ConceptEmblemSvg } from './ConceptEmblemSvg.tsx';

interface CombineConceptsPanelProps {
  leftConcept: ConceptToken;
  rightConcept: ConceptToken;
  onChangePair: (left: ConceptToken, right: ConceptToken) => void;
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

export const CombineConceptsPanel: React.FC<CombineConceptsPanelProps> = ({
  leftConcept,
  rightConcept,
  onChangePair,
  onSubmitIdea,
  onPlayClick,
}) => {
  const [hybridName, setHybridName] = useState('');
  const [coreIdea, setCoreIdea] = useState('');
  const [targetAudience, setTargetAudience] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleShuffleBoth = () => {
    onPlayClick?.();
    onChangePair(
      rollRandomItem(CONCEPT_POOL_LEFT, leftConcept.id),
      rollRandomItem(CONCEPT_POOL_RIGHT, rightConcept.id)
    );
  };

  const handleShuffleLeft = () => {
    onPlayClick?.();
    onChangePair(rollRandomItem(CONCEPT_POOL_LEFT, leftConcept.id), rightConcept);
  };

  const handleShuffleRight = () => {
    onPlayClick?.();
    onChangePair(leftConcept, rollRandomItem(CONCEPT_POOL_RIGHT, rightConcept.id));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!hybridName.trim() || !coreIdea.trim()) {
      setError('Bautiza tu invento híbrido y explica cómo combina ambos conceptos.');
      return;
    }

    onSubmitIdea({
      ideaName: hybridName.trim(),
      coreIdea: coreIdea.trim(),
      targetAudience: targetAudience.trim() || 'Adoptantes tempranos e innovadores urbanos',
      challengeTitle: `${leftConcept.name} × ${rightConcept.name}`,
      promptSummary: `Fusión inimaginable: ${leftConcept.name} (${leftConcept.domain}) + ${rightConcept.name} (${rightConcept.domain})`,
      problemDefinition: `Unir ${leftConcept.name} con ${rightConcept.name} en un nuevo producto o servicio`,
      lateralTrigger: 'Principio de Jack Foster: una idea es una nueva combinación de elementos viejos',
    });

    setHybridName('');
    setCoreIdea('');
    setTargetAudience('');
    setError(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            Combina lo Inimaginable
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Jack Foster afirma que crear es conectar dos mundos que nunca habían conversado. Inventa un producto o servicio que fusione esta pareja.
          </p>
        </div>

        <button
          type="button"
          onClick={handleShuffleBoth}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-purple-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-purple-700"
        >
          <RefreshCw className="h-4 w-4" />
          <span>Mezclar ambos conceptos</span>
        </button>
      </div>

      {/* Visual Fusion Arena */}
      <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-11">
        {/* Concept A */}
        <div className="flex items-center justify-between gap-4 rounded-2xl border border-cyan-500/35 bg-cyan-50/70 p-4 dark:bg-cyan-500/10 md:col-span-5">
          <div className="flex items-center gap-3.5">
            <ConceptEmblemSvg emblem={leftConcept.emblem} accent={leftConcept.accent} className="h-14 w-14 shrink-0" />
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-700 dark:text-cyan-300">
                Elemento A · {leftConcept.domain}
              </span>
              <p className="mt-0.5 font-display text-lg font-bold text-slate-900 dark:text-white">
                {leftConcept.name}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleShuffleLeft}
            aria-label="Cambiar Elemento A"
            className="innova-btn rounded-xl bg-white p-2 text-slate-700 shadow-sm hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <RefreshCw className="h-4 w-4" />
          </button>
        </div>

        {/* Fusion Plus Sign */}
        <div className="flex items-center justify-center md:col-span-1">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-purple-500/40 bg-purple-500/15 text-purple-600 dark:text-purple-300">
            <Plus className="h-5 w-5" />
          </div>
        </div>

        {/* Concept B */}
        <div className="flex items-center justify-between gap-4 rounded-2xl border border-purple-500/35 bg-purple-50/70 p-4 dark:bg-purple-500/10 md:col-span-5">
          <div className="flex items-center gap-3.5">
            <ConceptEmblemSvg emblem={rightConcept.emblem} accent={rightConcept.accent} className="h-14 w-14 shrink-0" />
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-purple-700 dark:text-purple-300">
                Elemento B · {rightConcept.domain}
              </span>
              <p className="mt-0.5 font-display text-lg font-bold text-slate-900 dark:text-white">
                {rightConcept.name}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleShuffleRight}
            aria-label="Cambiar Elemento B"
            className="innova-btn rounded-xl bg-white p-2 text-slate-700 shadow-sm hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <RefreshCw className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Fusion Composer */}
      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50/80 p-5 dark:border-slate-800 dark:bg-slate-900/50"
      >
        <div className="flex items-center gap-2 text-xs font-bold text-purple-700 dark:text-purple-300">
          <Sparkles className="h-4 w-4" />
          <span>
            Resultado de la fusión: ¿Qué producto o servicio nace de unir {leftConcept.name} + {rightConcept.name}?
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="combine-name" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
              Nombre del producto o servicio híbrido
            </label>
            <input
              id="combine-name"
              type="text"
              value={hybridName}
              onChange={(e) => {
                setError(null);
                setHybridName(e.target.value);
              }}
              placeholder="Ej. EcoCicla DroneGuide"
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-purple-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
          </div>
          <div>
            <label htmlFor="combine-audience" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
              ¿A quién le cambiaría el día? (opcional)
            </label>
            <input
              id="combine-audience"
              type="text"
              value={targetAudience}
              onChange={(e) => setTargetAudience(e.target.value)}
              placeholder="Ej. Mensajeros y ciclistas nocturnos"
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-purple-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
          </div>
        </div>

        <div>
          <label htmlFor="combine-idea" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
            ¿Cómo funciona y qué problema resuelve esta fusión?
          </label>
          <textarea
            id="combine-idea"
            rows={3}
            value={coreIdea}
            onChange={(e) => {
              setError(null);
              setCoreIdea(e.target.value);
            }}
            placeholder="Explica la mecánica principal del híbrido y cómo lo usaría una persona real..."
            className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-purple-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          />
        </div>

        {error && (
          <p role="alert" className="rounded-lg bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 dark:bg-rose-500/15 dark:text-rose-300">
            {error}
          </p>
        )}

        <div className="flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-emerald-700"
          >
            <Save className="h-4 w-4" />
            <span>Guardar fusión (+pts)</span>
          </button>
        </div>
      </form>
    </div>
  );
};
