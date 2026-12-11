import React, { useState } from 'react';
import { AlertTriangle, Flame, RefreshCw, Save, Zap } from 'lucide-react';
import type { ImpossibleCompanyCase } from '../../utils/ideaLabLogic.ts';
import { IMPOSSIBLE_COMPANY_CASES } from '../../utils/ideaLabLogic.ts';

interface ImpossibleCompanyPanelProps {
  selectedCase: ImpossibleCompanyCase;
  onSelectCase: (item: ImpossibleCompanyCase) => void;
  onSubmitIdea: (payload: {
    ideaName: string;
    coreIdea: string;
    targetAudience: string;
    challengeTitle: string;
    promptSummary: string;
    problemDefinition: string;
    lateralTrigger: string;
    actionPlan: string;
  }) => void;
  onPlayClick?: () => void;
}

export const ImpossibleCompanyPanel: React.FC<ImpossibleCompanyPanelProps> = ({
  selectedCase,
  onSelectCase,
  onSubmitIdea,
  onPlayClick,
}) => {
  const [chosenShift, setChosenShift] = useState('');
  const [ideaName, setIdeaName] = useState('');
  const [coreIdea, setCoreIdea] = useState('');
  const [firstMove, setFirstMove] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleNextCase = () => {
    onPlayClick?.();
    const idx = IMPOSSIBLE_COMPANY_CASES.findIndex((c) => c.id === selectedCase.id);
    const next = IMPOSSIBLE_COMPANY_CASES[(idx + 1) % IMPOSSIBLE_COMPANY_CASES.length];
    onSelectCase(next);
    setChosenShift('');
  };

  const handlePickShift = (shift: string) => {
    setError(null);
    setChosenShift(shift);
    if (!coreIdea.trim()) {
      setCoreIdea(`${shift} → `);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ideaName.trim() || !coreIdea.trim()) {
      setError('Nombra tu jugada estratégica y describe la solución poco convencional.');
      return;
    }

    onSubmitIdea({
      ideaName: ideaName.trim(),
      coreIdea: coreIdea.trim(),
      targetAudience: `${selectedCase.companyName} · ${selectedCase.sector}`,
      challengeTitle: `Caso imposible: ${selectedCase.companyName}`,
      promptSummary: `Crisis: ${selectedCase.predicament} | Regla fija: ${selectedCase.hardConstraint}`,
      problemDefinition: selectedCase.predicament,
      lateralTrigger: chosenShift || selectedCase.hardConstraint,
      actionPlan: firstMove.trim() || 'Prueba piloto relámpago de 7 días sin romper la restricción.',
    });

    setIdeaName('');
    setCoreIdea('');
    setFirstMove('');
    setChosenShift('');
    setError(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            Empresa Imposible
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Rescata un negocio atrapado con reglas estrictas donde las soluciones tradicionales están prohibidas.
          </p>
        </div>

        <button
          type="button"
          onClick={handleNextCase}
          className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-amber-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-amber-700"
        >
          <RefreshCw className="h-4 w-4" />
          <span>Cambiar empresa en crisis</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Crisis Card */}
        <div className="space-y-4 rounded-2xl border border-amber-500/35 bg-amber-50/70 p-5 dark:bg-amber-500/10 lg:col-span-5">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
              <Flame className="h-4 w-4" />
              <span>{selectedCase.sector}</span>
            </span>
          </div>

          <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            {selectedCase.companyName}
          </h3>
          <p className="text-sm leading-relaxed text-slate-800 dark:text-slate-200">
            {selectedCase.predicament}
          </p>

          <div className="rounded-xl border border-rose-500/35 bg-rose-50 p-3.5 dark:bg-rose-500/15">
            <p className="flex items-center gap-1.5 text-xs font-bold text-rose-700 dark:text-rose-300">
              <AlertTriangle className="h-4 w-4 shrink-0" />
              <span>Regla innegociable</span>
            </p>
            <p className="mt-1 text-xs font-medium text-rose-900 dark:text-rose-100">
              {selectedCase.hardConstraint}
            </p>
          </div>

          <div className="space-y-2">
            <p className="flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-200">
              <Zap className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
              <span>Rompe-reglas (elige un giro lateral):</span>
            </p>
            <div className="space-y-1.5">
              {selectedCase.lateralShifts.map((shift) => (
                <button
                  key={shift}
                  type="button"
                  onClick={() => handlePickShift(shift)}
                  className={`w-full rounded-xl border px-3 py-2 text-left text-xs transition-colors ${
                    chosenShift === shift
                      ? 'border-amber-500 bg-amber-100 font-semibold text-amber-950 dark:bg-amber-500/25 dark:text-white'
                      : 'border-slate-200 bg-white/85 text-slate-700 hover:border-amber-400 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-300'
                  }`}
                >
                  {shift}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Disruptive Solution Composer */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col justify-between space-y-4 rounded-2xl border border-slate-200 bg-slate-50/80 p-5 dark:border-slate-800 dark:bg-slate-900/50 lg:col-span-7"
        >
          <div className="space-y-4">
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Tu jugada poco convencional
            </h3>

            <div>
              <label htmlFor="imp-name" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
                Nombre de la estrategia
              </label>
              <input
                id="imp-name"
                type="text"
                value={ideaName}
                onChange={(e) => {
                  setError(null);
                  setIdeaName(e.target.value);
                }}
                placeholder="Ej. Residencia Creativa de Lunes"
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-amber-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label htmlFor="imp-idea" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
                ¿Cómo le das la vuelta al problema sin violar la regla innegociable?
              </label>
              <textarea
                id="imp-idea"
                rows={4}
                value={coreIdea}
                onChange={(e) => {
                  setError(null);
                  setCoreIdea(e.target.value);
                }}
                placeholder="Explica la idea fuera de la caja, quién paga por ella y por qué respeta la restricción..."
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-amber-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label htmlFor="imp-move" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
                Primer experimento en 7 días (opcional)
              </label>
              <input
                id="imp-move"
                type="text"
                value={firstMove}
                onChange={(e) => setFirstMove(e.target.value)}
                placeholder="Ej. Invitar a 10 creadores locales este lunes con alianza de café"
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-amber-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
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
              <span>Guardar jugada (+pts)</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
