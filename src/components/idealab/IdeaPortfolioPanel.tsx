import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Star, Trash2, Zap } from 'lucide-react';
import type { IdeaActivityMode, IdeaProposal, IdeaRatings } from '../../types/innova.ts';
import { evaluateIdeaRatings, getActivityModeLabel } from '../../utils/ideaLabLogic.ts';

interface IdeaPortfolioPanelProps {
  savedIdeas: IdeaProposal[];
  onRateProposal: (id: string, ratings: IdeaRatings) => void;
  onDeleteProposal: (id: string) => void;
}

const FILTER_OPTIONS: Array<{ id: 'all' | IdeaActivityMode; label: string }> = [
  { id: 'all', label: 'Todas' },
  { id: 'generator', label: 'Generador' },
  { id: 'challenge', label: 'Reto Creativo' },
  { id: 'combine', label: 'Combina' },
  { id: 'impossible', label: 'Empresa Imposible' },
  { id: 'five-steps', label: '5 Pasos' },
];

const CRITERIA_CONFIG: Array<{
  key: keyof IdeaRatings;
  label: string;
  accentClass: string;
}> = [
  { key: 'creativity', label: 'Creatividad', accentClass: 'text-purple-500' },
  { key: 'utility', label: 'Utilidad', accentClass: 'text-cyan-500' },
  { key: 'viability', label: 'Viabilidad', accentClass: 'text-emerald-500' },
];

export const IdeaPortfolioPanel: React.FC<IdeaPortfolioPanelProps> = ({
  savedIdeas,
  onRateProposal,
  onDeleteProposal,
}) => {
  const [filterMode, setFilterMode] = useState<'all' | IdeaActivityMode>('all');
  const [sortBy, setSortBy] = useState<'recent' | 'top-rated'>('recent');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const visibleIdeas = useMemo(() => {
    const filtered =
      filterMode === 'all'
        ? savedIdeas
        : savedIdeas.filter((idea) => (idea.activityMode ?? 'five-steps') === filterMode);

    if (sortBy === 'top-rated') {
      return [...filtered].sort((a, b) => {
        const scoreA = evaluateIdeaRatings(a.ratings).average;
        const scoreB = evaluateIdeaRatings(b.ratings).average;
        return scoreB - scoreA;
      });
    }
    return filtered;
  }, [savedIdeas, filterMode, sortBy]);

  const handleSetCriterion = (
    idea: IdeaProposal,
    criterion: keyof IdeaRatings,
    value: number
  ) => {
    const current: IdeaRatings = idea.ratings ?? { creativity: 0, utility: 0, viability: 0 };
    onRateProposal(idea.id, {
      ...current,
      [criterion]: value,
    });
  };

  return (
    <section className="space-y-5" aria-labelledby="portfolio-heading">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 id="portfolio-heading" className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Portafolio y Calificación de Propuestas ({savedIdeas.length})
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Consulta tus propuestas guardadas localmente y evalúa su Creatividad, Utilidad y Viabilidad.
          </p>
        </div>

        {savedIdeas.length > 0 && (
          <div className="flex items-center gap-2">
            <label htmlFor="portfolio-sort" className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              Ordenar:
            </label>
            <select
              id="portfolio-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'recent' | 'top-rated')}
              className="rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 dark:border-slate-700 dark:bg-[#0B1733] dark:text-slate-100"
            >
              <option value="recent">Más recientes</option>
              <option value="top-rated">Mejor calificadas</option>
            </select>
          </div>
        )}
      </div>

      {/* Mode Filter Buttons */}
      {savedIdeas.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {FILTER_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setFilterMode(opt.id)}
              className={`innova-btn rounded-xl px-3 py-1.5 text-xs font-semibold ${
                filterMode === opt.id
                  ? 'bg-slate-900 text-white dark:bg-cyan-600'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-[#0B1733] dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}

      {visibleIdeas.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-[#0B1733] dark:text-slate-400">
          {savedIdeas.length === 0
            ? 'Aún no has guardado propuestas. Explora cualquiera de las cinco actividades arriba y guarda tu primera idea.'
            : 'No hay propuestas registradas en esta categoría todavía.'}
        </div>
      ) : (
        <div
          className={`grid grid-cols-1 gap-5 ${
            visibleIdeas.length > 1 ? 'lg:grid-cols-2' : 'max-w-3xl'
          }`}
        >
          {visibleIdeas.map((idea) => {
            const ratings: IdeaRatings = idea.ratings ?? { creativity: 0, utility: 0, viability: 0 };
            const evalInfo = evaluateIdeaRatings(ratings);
            const isExpanded = expandedId === idea.id;
            const modeLabel = getActivityModeLabel(idea.activityMode);
            const displayTitle = idea.ideaName || idea.challengeTitle;

            return (
              <article
                key={idea.id}
                data-testid={`saved-idea-card-${idea.id}`}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-[#0B1733]"
              >
                <div className="space-y-3">
                  {/* Top Metadata + Delete */}
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                        <span className="font-semibold text-blue-600 dark:text-cyan-400">{modeLabel}</span>
                        <span>·</span>
                        <span>{new Date(idea.createdAt).toLocaleDateString('es-CO')}</span>
                        {idea.timedBonus && (
                          <>
                            <span>·</span>
                            <span className="inline-flex items-center gap-0.5 font-semibold text-amber-600 dark:text-amber-400">
                              <Zap className="h-3 w-3" />
                              Sprint
                            </span>
                          </>
                        )}
                      </p>
                      <h3 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-white">
                        {displayTitle}
                      </h3>
                    </div>

                    <div className="flex items-center gap-2">
                      <span
                        data-testid={`idea-score-${idea.id}`}
                        className={`rounded-xl px-2.5 py-1 font-mono-num text-xs font-bold ${
                          evalInfo.hasAnyRating
                            ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                            : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                        }`}
                      >
                        {evalInfo.hasAnyRating ? `${evalInfo.average} / 5` : 'Sin nota'}
                      </span>
                      <button
                        type="button"
                        onClick={() => onDeleteProposal(idea.id)}
                        aria-label={`Eliminar propuesta ${displayTitle}`}
                        className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-500/10"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {idea.promptSummary && (
                    <p className="rounded-xl bg-slate-50 px-3 py-2 text-xs text-slate-600 dark:bg-slate-900/70 dark:text-slate-300">
                      {idea.promptSummary}
                    </p>
                  )}

                  <p className="text-sm leading-relaxed text-slate-800 dark:text-slate-100">
                    {idea.coreIdea}
                  </p>

                  {/* Expandable Details */}
                  <div>
                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? null : idea.id)}
                      aria-expanded={isExpanded}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline dark:text-cyan-400"
                    >
                      <span>{isExpanded ? 'Ocultar ficha completa' : 'Consultar ficha completa'}</span>
                      {isExpanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                    </button>

                    {isExpanded && (
                      <div className="mt-2.5 space-y-1.5 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300">
                        <p><strong>Reto / Problema:</strong> {idea.problemDefinition}</p>
                        {idea.lateralTrigger && <p><strong>Ángulo o condición:</strong> {idea.lateralTrigger}</p>}
                        {idea.actionPlan && <p><strong>Acción / Piloto:</strong> {idea.actionPlan}</p>}
                        {idea.targetAudience && <p><strong>Público:</strong> {idea.targetAudience}</p>}
                      </div>
                    )}
                  </div>
                </div>

                {/* 3-Criteria Rating Bar */}
                <div className="space-y-2.5 border-t border-slate-200 pt-3.5 dark:border-slate-800">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-700 dark:text-slate-200">
                      Califica esta idea
                    </span>
                    <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      {evalInfo.verdict}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {CRITERIA_CONFIG.map((criterion) => {
                      const val = ratings[criterion.key];
                      return (
                        <div
                          key={criterion.key}
                          className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-900/60 sm:flex-col sm:items-start sm:gap-1.5"
                        >
                          <div className="flex w-full items-center justify-between gap-2">
                            <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                              {criterion.label}
                            </span>
                            <span className="font-mono-num text-[11px] font-bold text-slate-500 dark:text-slate-400">
                              {val > 0 ? `${val}/5` : '—'}
                            </span>
                          </div>
                          <div className="flex items-center gap-0.5" role="group" aria-label={`Calificar ${criterion.label} de ${displayTitle}`}>
                            {[1, 2, 3, 4, 5].map((star) => {
                              const active = star <= val;
                              return (
                                <button
                                  key={star}
                                  type="button"
                                  onClick={() => handleSetCriterion(idea, criterion.key, star)}
                                  aria-label={`${criterion.label}: ${star} de 5 para ${displayTitle}`}
                                  aria-pressed={val === star}
                                  className="rounded p-0.5 transition-transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                                >
                                  <Star
                                    className={`h-4 w-4 ${
                                      active
                                        ? `${criterion.accentClass} fill-current`
                                        : 'text-slate-300 dark:text-slate-600'
                                    }`}
                                  />
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};
