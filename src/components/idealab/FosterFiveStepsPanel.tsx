import React, { useEffect, useState } from 'react';
import { CheckCircle2, Coffee, RefreshCw, Save, Sparkles } from 'lucide-react';
import {
  FOSTER_CHALLENGES,
  FOSTER_FIVE_STEPS,
  LATERAL_TRIGGERS,
} from '../../data/learningContent.ts';

interface FosterFiveStepsPanelProps {
  onSubmitIdea: (payload: {
    ideaName: string;
    challengeTitle: string;
    problemDefinition: string;
    gatheredInsights: string;
    lateralTrigger: string;
    coreIdea: string;
    restReflection: string;
    actionPlan: string;
    targetAudience: string;
    promptSummary: string;
  }) => void;
  onPlayClick?: () => void;
}

export const FosterFiveStepsPanel: React.FC<FosterFiveStepsPanelProps> = ({
  onSubmitIdea,
  onPlayClick,
}) => {
  const [selectedChallengeId, setSelectedChallengeId] = useState(FOSTER_CHALLENGES[0].id);
  const [customChallengeTitle, setCustomChallengeTitle] = useState('');
  const [activeStep, setActiveStep] = useState(1);
  const [triggerIndex, setTriggerIndex] = useState(0);
  const [stepInputs, setStepInputs] = useState<Record<number, string>>({
    1: '',
    2: '',
    3: '',
    4: '',
    5: '',
  });
  const [targetAudience, setTargetAudience] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);

  // Interactive 10s creative incubation timer for Step 4
  const [restActive, setRestActive] = useState(false);
  const [restSeconds, setRestSeconds] = useState(10);
  const [restDone, setRestDone] = useState(false);

  useEffect(() => {
    if (!restActive) return;
    if (restSeconds <= 0) {
      setRestActive(false);
      setRestDone(true);
      return;
    }
    const id = window.setTimeout(() => setRestSeconds((s) => s - 1), 1000);
    return () => window.clearTimeout(id);
  }, [restActive, restSeconds]);

  const selectedChallenge =
    FOSTER_CHALLENGES.find((c) => c.id === selectedChallengeId) ?? FOSTER_CHALLENGES[0];
  const stepInfo = FOSTER_FIVE_STEPS.find((s) => s.step === activeStep) ?? FOSTER_FIVE_STEPS[0];

  const effectiveChallengeTitle =
    selectedChallengeId === 'custom'
      ? customChallengeTitle.trim() || 'Reto propio de innovación'
      : selectedChallenge.title;

  const handleStartRest = () => {
    onPlayClick?.();
    setRestDone(false);
    setRestSeconds(10);
    setRestActive(true);
  };

  const handleLoadExample = () => {
    onPlayClick?.();
    setValidationError(null);
    setStepInputs({
      1: '¿Cómo reducir en un 50% el cartón descartado en entregas urbanas de comercio electrónico sin subir el precio?',
      2: 'El 70% de los envíos urbanos viajan menos de 8 km; en botellones retornables la logística inversa ya es rentable.',
      3: 'Bolsa textil retornable con código QR de depósito reembolsable en la siguiente compra o puntos de barrio.',
      4: 'El repartidor recoge la bolsa vacía en el siguiente pedido sin formularios para el usuario.',
      5: 'Piloto de 30 días con 3 tiendas locales midiendo tasa de retorno y ahorro por despacho.',
    });
    setTargetAudience('Tiendas urbanas en línea y compradores frecuentes');
    setRestDone(true);
    setRestActive(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const missing = FOSTER_FIVE_STEPS.filter((s) => !(stepInputs[s.step] ?? '').trim());
    if (missing.length > 0) {
      setValidationError(
        `Completa el paso ${missing[0].step} (${missing[0].title}) antes de guardar tu recorrido.`
      );
      setActiveStep(missing[0].step);
      return;
    }

    onSubmitIdea({
      ideaName: effectiveChallengeTitle,
      challengeTitle: effectiveChallengeTitle,
      problemDefinition: stepInputs[1].trim(),
      gatheredInsights: stepInputs[2].trim(),
      lateralTrigger: LATERAL_TRIGGERS[triggerIndex],
      coreIdea: stepInputs[3].trim(),
      restReflection: stepInputs[4].trim(),
      actionPlan: stepInputs[5].trim(),
      targetAudience: targetAudience.trim() || 'Mercado local y clientes tempranos',
      promptSummary: `Método Foster (5 etapas) · Disparador: ${LATERAL_TRIGGERS[triggerIndex]}`,
    });

    setStepInputs({ 1: '', 2: '', 3: '', 4: '', 5: '' });
    setTargetAudience('');
    setActiveStep(1);
    setRestDone(false);
    setRestActive(false);
    setRestSeconds(10);
    setValidationError(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            Cinco Pasos para Crear (Jack Foster)
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Recorre paso a paso el método completo: definir, reunir, buscar, incubar en reposo y ejecutar.
          </p>
        </div>

        <button
          type="button"
          onClick={handleLoadExample}
          className="inline-flex shrink-0 items-center justify-center rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          Cargar ejemplo rápido
        </button>
      </div>

      {/* Compact Challenge Picker + Lateral Spark */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-900/50 lg:col-span-4">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
            Base del proyecto
          </p>
          <div className="space-y-2">
            {FOSTER_CHALLENGES.map((ch) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => setSelectedChallengeId(ch.id)}
                className={`innova-btn w-full rounded-xl border p-2.5 text-left ${
                  selectedChallengeId === ch.id
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-950 dark:bg-emerald-500/15 dark:text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                <p className="text-xs font-bold">{ch.title}</p>
              </button>
            ))}
          </div>

          {selectedChallengeId === 'custom' && (
            <div>
              <label htmlFor="foster-custom-title" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
                Nombre de tu reto:
              </label>
              <input
                id="foster-custom-title"
                type="text"
                value={customChallengeTitle}
                onChange={(e) => setCustomChallengeTitle(e.target.value)}
                placeholder="Ej. Digitalizar tienda escolar"
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900"
              />
            </div>
          )}

          <div className="rounded-xl border border-purple-500/30 bg-purple-50/70 p-3 dark:bg-purple-500/10">
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-1 text-[11px] font-bold text-purple-700 dark:text-purple-300">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Chispa lateral</span>
              </span>
              <button
                type="button"
                onClick={() => setTriggerIndex((i) => (i + 1) % LATERAL_TRIGGERS.length)}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-purple-700 hover:underline dark:text-purple-300"
              >
                <RefreshCw className="h-3 w-3" />
                <span>Otra</span>
              </button>
            </div>
            <p className="mt-1.5 text-xs leading-snug text-slate-800 dark:text-slate-100">
              {LATERAL_TRIGGERS[triggerIndex]}
            </p>
          </div>
        </div>

        {/* Visual 5-Stage Track */}
        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50/80 p-5 dark:border-slate-800 dark:bg-slate-900/50 lg:col-span-8"
        >
          {/* Stepper Pills */}
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
            {FOSTER_FIVE_STEPS.map((s) => {
              const filled = Boolean((stepInputs[s.step] ?? '').trim());
              const current = activeStep === s.step;
              return (
                <button
                  key={s.step}
                  type="button"
                  onClick={() => setActiveStep(s.step)}
                  className={`innova-btn flex flex-col rounded-xl border p-2.5 text-left ${
                    current
                      ? 'border-blue-500 bg-blue-50 text-blue-950 dark:bg-blue-500/15 dark:text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] font-mono-num">
                    <span>0{s.step}</span>
                    {filled && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />}
                  </div>
                  <span className="mt-1 text-xs font-semibold leading-tight">{s.title}</span>
                </button>
              );
            })}
          </div>

          {/* Active Stage Card */}
          <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#0B1733]">
            <div>
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                {stepInfo.step}. {stepInfo.title}
              </h3>
              <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">{stepInfo.subtitle}</p>
            </div>

            <p className="rounded-xl bg-slate-50 p-3 text-xs leading-relaxed text-slate-700 dark:bg-slate-900/70 dark:text-slate-300">
              <strong className="text-blue-700 dark:text-cyan-400">Clave de Foster:</strong>{' '}
              {stepInfo.fosterAdvice}
            </p>

            {/* Step 4 Interactive Incubation Visualizer */}
            {activeStep === 4 && (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-cyan-500/35 bg-cyan-50/70 p-3.5 dark:bg-cyan-500/10">
                <div className="flex items-center gap-3">
                  <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-cyan-500/20 text-cyan-700 dark:text-cyan-300">
                    <Coffee className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900 dark:text-white">
                      {restActive
                        ? `Incubando idea... suelta la pantalla (${restSeconds}s)`
                        : restDone
                          ? '¡Mente fresca! Ahora mira qué sobra en tu idea.'
                          : 'Pausa interactiva de incubación (10s)'}
                    </p>
                    <p className="text-[11px] text-slate-600 dark:text-slate-300">
                      Cuando te desconectas unos segundos, el subconsciente depura la mejor versión.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleStartRest}
                  className="rounded-lg bg-cyan-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-cyan-700"
                >
                  {restActive ? `${restSeconds}s` : restDone ? 'Repetir pausa' : 'Iniciar pausa 10s'}
                </button>
              </div>
            )}

            <div>
              <label
                htmlFor={`foster-stage-${activeStep}`}
                className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
              >
                {stepInfo.promptLabel}
              </label>
              <textarea
                id={`foster-stage-${activeStep}`}
                rows={3}
                value={stepInputs[activeStep] ?? ''}
                onChange={(e) => {
                  setValidationError(null);
                  setStepInputs((prev) => ({ ...prev, [activeStep]: e.target.value }));
                }}
                placeholder={stepInfo.placeholder}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
            </div>

            {activeStep === 5 && (
              <div>
                <label
                  htmlFor="foster-stage-audience"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  Público o mercado de prueba (opcional)
                </label>
                <input
                  id="foster-stage-audience"
                  type="text"
                  value={targetAudience}
                  onChange={(e) => setTargetAudience(e.target.value)}
                  placeholder="Ej. Comercios locales y jóvenes universitarios"
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
              </div>
            )}
          </div>

          {validationError && (
            <p role="alert" className="rounded-lg bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 dark:bg-rose-500/15 dark:text-rose-300">
              {validationError}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex gap-2">
              <button
                type="button"
                disabled={activeStep <= 1}
                onClick={() => setActiveStep((s) => Math.max(1, s - 1))}
                className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                Anterior
              </button>
              {activeStep < 5 && (
                <button
                  type="button"
                  onClick={() => setActiveStep((s) => Math.min(5, s + 1))}
                  className="rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-600 dark:bg-slate-800 dark:hover:bg-blue-500"
                >
                  Siguiente etapa
                </button>
              )}
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-emerald-700"
            >
              <Save className="h-4 w-4" />
              <span>Guardar recorrido (+pts)</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
