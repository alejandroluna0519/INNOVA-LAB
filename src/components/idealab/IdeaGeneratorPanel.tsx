import React, { useState } from 'react';
import { Dices, Lock, RefreshCw, Save, Sparkles, Unlock } from 'lucide-react';
import type { GeneratorCombo } from '../../utils/ideaLabLogic.ts';
import { rollGeneratorCombo } from '../../utils/ideaLabLogic.ts';

interface IdeaGeneratorPanelProps {
  combo: GeneratorCombo;
  onChangeCombo: (next: GeneratorCombo) => void;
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

const SPARK_CHIPS = [
  'Modelo por suscripción mensual',
  'Usa QR sin instalar app',
  'Alianza con comercios del barrio',
  'Recompensa inmediata por devolver o compartir',
];

export const IdeaGeneratorPanel: React.FC<IdeaGeneratorPanelProps> = ({
  combo,
  onChangeCombo,
  onSubmitIdea,
  onPlayClick,
}) => {
  const [locks, setLocks] = useState({ product: false, problem: false, condition: false });
  const [spinning, setSpinning] = useState(false);
  const [ideaName, setIdeaName] = useState('');
  const [coreIdea, setCoreIdea] = useState('');
  const [targetAudience, setTargetAudience] = useState('');
  const [error, setError] = useState<string | null>(null);

  const triggerRoll = (slotLocks: typeof locks) => {
    onPlayClick?.();
    setSpinning(true);
    onChangeCombo(rollGeneratorCombo(combo, slotLocks));
    window.setTimeout(() => setSpinning(false), 320);
  };

  const handleRollAll = () => {
    triggerRoll(locks);
  };

  const handleRollSingle = (slot: 'product' | 'problem' | 'condition') => {
    const tempLocks = {
      product: slot !== 'product',
      problem: slot !== 'problem',
      condition: slot !== 'condition',
    };
    triggerRoll(tempLocks);
  };

  const handleAppendSpark = (chip: string) => {
    setError(null);
    setCoreIdea((prev) => (prev.trim() ? `${prev.trim()} — ${chip}.` : `${chip}: `));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ideaName.trim() || !coreIdea.trim()) {
      setError('Escribe un nombre corto y tu solución creativa para la combinación.');
      return;
    }

    onSubmitIdea({
      ideaName: ideaName.trim(),
      coreIdea: coreIdea.trim(),
      targetAudience: targetAudience.trim() || 'Público urbano y comercios locales',
      challengeTitle: `${combo.product.label} + ${combo.problem.label}`,
      promptSummary: `Producto: ${combo.product.label} · Problema: ${combo.problem.label} · Condición: ${combo.condition.label}`,
      problemDefinition: combo.problem.label,
      lateralTrigger: combo.condition.label,
    });

    setIdeaName('');
    setCoreIdea('');
    setTargetAudience('');
    setError(null);
  };

  const slots: Array<{
    key: 'product' | 'problem' | 'condition';
    label: string;
    item: GeneratorCombo['product'];
    accentClass: string;
  }> = [
    {
      key: 'product',
      label: 'Producto o formato',
      item: combo.product,
      accentClass: 'border-cyan-500/40 bg-cyan-50/70 dark:bg-cyan-500/10',
    },
    {
      key: 'problem',
      label: 'Problema real',
      item: combo.problem,
      accentClass: 'border-purple-500/40 bg-purple-50/70 dark:bg-purple-500/10',
    },
    {
      key: 'condition',
      label: 'Condición creativa',
      item: combo.condition,
      accentClass: 'border-emerald-500/40 bg-emerald-50/70 dark:bg-emerald-500/10',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header + Spin All */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            Generador de Ideas 3×3
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Bloquea cualquier carta que te guste y gira las demás hasta encontrar una combinación chispeante.
          </p>
        </div>
        <button
          type="button"
          onClick={handleRollAll}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-cyan-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm transition-colors hover:bg-cyan-700"
        >
          <Dices className={`h-4 w-4 ${spinning ? 'animate-spin' : ''}`} />
          <span>Girar combinación</span>
        </button>
      </div>

      {/* 3 Slot Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {slots.map((slot) => {
          const isLocked = locks[slot.key];
          return (
            <div
              key={slot.key}
              className={`flex flex-col justify-between rounded-2xl border p-4 transition-all ${slot.accentClass} ${
                spinning && !isLocked ? 'scale-[0.98] opacity-75' : 'scale-100 opacity-100'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                    {slot.label}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => setLocks((prev) => ({ ...prev, [slot.key]: !prev[slot.key] }))}
                      aria-label={`${isLocked ? 'Desbloquear' : 'Bloquear'} ${slot.label}`}
                      aria-pressed={isLocked}
                      className={`rounded-lg p-1.5 text-xs transition-colors ${
                        isLocked
                          ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                          : 'bg-white/80 text-slate-600 hover:bg-white dark:bg-slate-900/60 dark:text-slate-300'
                      }`}
                    >
                      {isLocked ? <Lock className="h-3.5 w-3.5" /> : <Unlock className="h-3.5 w-3.5" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRollSingle(slot.key)}
                      disabled={isLocked}
                      aria-label={`Cambiar solo ${slot.label}`}
                      className="rounded-lg bg-white/80 p-1.5 text-slate-600 transition-colors hover:bg-white disabled:opacity-40 dark:bg-slate-900/60 dark:text-slate-300"
                    >
                      <RefreshCw className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
                <p className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-white">
                  {slot.item.label}
                </p>
              </div>
              <p className="mt-2 text-xs text-slate-600 dark:text-slate-300">{slot.item.hint}</p>
            </div>
          );
        })}
      </div>

      {/* Fast Pitch Composer */}
      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50/80 p-5 dark:border-slate-800 dark:bg-slate-900/50"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-slate-100">
            <Sparkles className="h-4 w-4 text-emerald-500" />
            <span>¿Qué invento resuelve este trío?</span>
          </span>
          <div className="flex flex-wrap gap-1.5">
            {SPARK_CHIPS.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => handleAppendSpark(chip)}
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-700 hover:border-cyan-400 hover:text-cyan-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:text-cyan-300"
              >
                + {chip}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="gen-idea-name" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
              Nombre de tu solución
            </label>
            <input
              id="gen-idea-name"
              type="text"
              value={ideaName}
              onChange={(e) => {
                setError(null);
                setIdeaName(e.target.value);
              }}
              placeholder="Ej. CaféTurno QR"
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
          </div>
          <div>
            <label htmlFor="gen-audience" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
              ¿Quién lo usaría primero? (opcional)
            </label>
            <input
              id="gen-audience"
              type="text"
              value={targetAudience}
              onChange={(e) => setTargetAudience(e.target.value)}
              placeholder="Ej. Estudiantes y cafeterías locales"
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
          </div>
        </div>

        <div>
          <label htmlFor="gen-core-idea" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
            Explica tu idea en 2 líneas (cumpliendo la condición)
          </label>
          <textarea
            id="gen-core-idea"
            rows={3}
            value={coreIdea}
            onChange={(e) => {
              setError(null);
              setCoreIdea(e.target.value);
            }}
            placeholder="Describe cómo funciona el producto/servicio y por qué sorprende al usuario..."
            className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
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
            <span>Guardar en portafolio (+pts)</span>
          </button>
        </div>
      </form>
    </div>
  );
};
