import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Compass, FlaskConical, Microscope } from 'lucide-react';
import {
  RESEARCH_DAILY_VS_SCIENTIFIC,
  RESEARCH_DECISION_CASES,
  SCIENTIFIC_METHOD_STEPS,
} from '../data/learningContent.ts';

interface ResearchViewProps {
  completedActivities: string[];
  onCompleteActivity: (activityId: string, xpReward: number, label: string, badgeId?: string) => void;
}

export const ResearchView: React.FC<ResearchViewProps> = ({
  completedActivities,
  onCompleteActivity,
}) => {
  const [activeStep, setActiveStep] = useState(1);
  const [classifyAnswers, setClassifyAnswers] = useState<Record<string, 'cotidiana' | 'cientifica'>>({});
  const [caseAnswers, setCaseAnswers] = useState<Record<string, string>>({});

  // Interactive Hypothesis Builder state
  const [variableIndep, setVariableIndep] = useState('el precio transparente desde el inicio');
  const [variableDep, setVariableDep] = useState('la tasa de finalización de compra');
  const [hypoEffect, setHypoEffect] = useState('aumentará en al menos un 15%');

  const currentMethod = SCIENTIFIC_METHOD_STEPS.find((s) => s.step === activeStep) ?? SCIENTIFIC_METHOD_STEPS[0];
  const decisionsDone = completedActivities.includes('research_decisions_challenge');
  const allCasesCorrect = RESEARCH_DECISION_CASES.every((c) => {
    const picked = caseAnswers[c.id];
    const opt = c.options.find((o) => o.id === picked);
    return opt?.isBest === true;
  });

  useEffect(() => {
    if (allCasesCorrect && !decisionsDone) {
      onCompleteActivity(
        'research_decisions_challenge',
        60,
        'Simulador de Decisiones en Investigación',
        'research_rigor'
      );
    }
  }, [allCasesCorrect, decisionsDone, onCompleteActivity]);

  const handleDecisionPick = (caseId: string, optionId: string) => {
    setCaseAnswers((prev) => ({ ...prev, [caseId]: optionId }));
  };

  return (
    <div className="mx-auto max-w-[1380px] space-y-12 px-4 py-10 sm:px-6 lg:px-8">
      {/* Intro Header */}
      <section className="group grid grid-cols-1 items-center gap-8 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0B1733] lg:grid-cols-12 lg:p-8">
        <div className="space-y-4 lg:col-span-7">
          <div className="flex items-center gap-2 text-purple-600 dark:text-purple-400">
            <Microscope className="h-5 w-5" />
            <span className="text-sm font-semibold">Módulo Temático 02 · Investigación</span>
          </div>
          <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
            Investigar es preguntar con rigor y comprobar con evidencia
          </h1>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
            Desde validar una idea de negocio hasta descubrir un nuevo material, la investigación científica transforma suposiciones en decisiones confiables mediante observación sistemática, hipótesis verificables y análisis crítico.
          </p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
            {['Sistemática', 'Metódica', 'Objetiva', 'Verificable', 'Replicable'].map((trait) => (
              <div
                key={trait}
                className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-center text-xs font-semibold text-slate-700 transition-colors hover:border-purple-400/60 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-200 dark:hover:border-purple-400/50"
              >
                {trait}
              </div>
            ))}
          </div>
        </div>
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
            <img
              src="/src/assets/images/theme_research_hub_1796818158161.jpg"
              alt="Banco de observación microscópica y análisis de datos"
              referrerPolicy="no-referrer"
              className="h-64 w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </div>
        </div>
      </section>

      {/* Cotidiana vs Científica */}
      <section className="space-y-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Investigación cotidiana vs. investigación científica
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Clasifica cada situación para identificar cuándo basta la indagación diaria y cuándo se aplica rigor científico.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {RESEARCH_DAILY_VS_SCIENTIFIC.map((item) => {
            const chosen = classifyAnswers[item.id];
            const isCorrect = chosen === item.kind;
            return (
              <div
                key={item.id}
                className="innova-card rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0B1733]"
              >
                <p className="text-sm font-medium text-slate-900 dark:text-white">{item.statement}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {(['cotidiana', 'cientifica'] as const).map((kind) => (
                    <button
                      key={kind}
                      type="button"
                      onClick={() => setClassifyAnswers((prev) => ({ ...prev, [item.id]: kind }))}
                      className={`innova-btn rounded-lg px-3 py-1.5 text-xs font-semibold capitalize ${
                        chosen === kind
                          ? isCorrect
                            ? 'bg-emerald-600 text-white'
                            : 'bg-rose-600 text-white'
                          : 'border border-slate-300 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                      }`}
                    >
                      {kind === 'cotidiana' ? 'Investigación cotidiana' : 'Investigación científica'}
                    </button>
                  ))}
                </div>
                {chosen && (
                  <p className={`mt-2.5 text-xs ${isCorrect ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                    {item.feedback}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Scientific Method Workbench + Hypothesis Builder */}
      <section className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* 6 Steps */}
        <div className="space-y-4 lg:col-span-7">
          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Banco interactivo del método científico
          </h2>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {SCIENTIFIC_METHOD_STEPS.map((step) => (
              <button
                key={step.step}
                type="button"
                onClick={() => setActiveStep(step.step)}
                className={`innova-btn rounded-xl border px-3 py-2.5 text-left text-xs font-semibold ${
                  activeStep === step.step
                    ? 'border-purple-500 bg-purple-50 text-purple-800 shadow-sm dark:bg-purple-500/15 dark:text-purple-300'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-[#0B1733] dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                <span className="font-mono-num">0{step.step}.</span> {step.title}
              </button>
            ))}
          </div>

          <motion.div
            key={currentMethod.step}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-3 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0B1733]"
          >
            <p className="font-mono-num text-xs font-semibold text-purple-600 dark:text-purple-400">
              Paso 0{currentMethod.step} de 06
            </p>
            <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              {currentMethod.title}
            </h3>
            <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
              {currentMethod.question}
            </p>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/60">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Ejemplo aplicado a comercio digital</p>
              <p className="mt-1 text-sm text-slate-800 dark:text-slate-200">{currentMethod.example}</p>
            </div>
          </motion.div>
        </div>

        {/* Hypothesis Builder + Field vs Lab */}
        <div className="space-y-4 lg:col-span-5">
          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Constructor de hipótesis
          </h2>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3 dark:border-slate-800 dark:bg-[#0B1733]">
            <div>
              <label htmlFor="hypo-indep" className="block text-xs font-semibold text-slate-600 dark:text-slate-400">
                Si implementamos / cambiamos (variable independiente):
              </label>
              <input
                id="hypo-indep"
                type="text"
                value={variableIndep}
                onChange={(e) => setVariableIndep(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
            </div>
            <div>
              <label htmlFor="hypo-dep" className="block text-xs font-semibold text-slate-600 dark:text-slate-400">
                Entonces mediremos un cambio en (variable dependiente):
              </label>
              <input
                id="hypo-dep"
                type="text"
                value={variableDep}
                onChange={(e) => setVariableDep(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
            </div>
            <div>
              <label htmlFor="hypo-effect" className="block text-xs font-semibold text-slate-600 dark:text-slate-400">
                Resultado esperado comprobable:
              </label>
              <input
                id="hypo-effect"
                type="text"
                value={hypoEffect}
                onChange={(e) => setHypoEffect(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
            </div>
            <div className="rounded-xl border border-cyan-500/30 bg-cyan-50/70 p-3.5 text-sm text-slate-800 dark:bg-cyan-500/10 dark:text-cyan-100">
              <p className="text-xs font-semibold text-cyan-700 dark:text-cyan-300">Tu hipótesis formulada:</p>
              <p className="mt-1">
                «Si aplicamos <strong>{variableIndep || '...'}</strong>, entonces <strong>{variableDep || '...'}</strong>{' '}
                <strong>{hypoEffect || '...'}</strong>.»
              </p>
            </div>
          </div>

          {/* Field vs Lab */}
          <div className="grid grid-cols-2 gap-3">
            <div className="innova-card rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#0B1733]">
              <Compass className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              <h3 className="mt-2 font-display text-sm font-bold text-slate-900 dark:text-white">
                Investigación de campo
              </h3>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                Observa el fenómeno en su entorno natural o mercado real sin alterar condiciones artificialmente.
              </p>
            </div>
            <div className="innova-card rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#0B1733]">
              <FlaskConical className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <h3 className="mt-2 font-display text-sm font-bold text-slate-900 dark:text-white">
                Investigación de laboratorio
              </h3>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                Aísla y controla variables bajo condiciones precisas para medir causalidad exacta.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Decision-Making Cases */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0B1733]">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              Toma de decisiones: Observación y comprobación de información
            </h2>
            <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
              Elige la decisión metodológica correcta en los 3 casos para ganar +60 XP y la insignia Rigor Investigativo.
            </p>
          </div>
          {decisionsDone && (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="h-4 w-4" />
              <span>Completado</span>
            </span>
          )}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {RESEARCH_DECISION_CASES.map((c) => {
            const pickedId = caseAnswers[c.id];
            const pickedOpt = c.options.find((o) => o.id === pickedId);
            return (
              <article
                key={c.id}
                className="innova-card flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/50"
              >
                <div>
                  <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                    {c.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {c.context}
                  </p>
                  <div className="mt-3 space-y-2">
                    {c.options.map((opt) => {
                      const active = pickedId === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleDecisionPick(c.id, opt.id)}
                          className={`innova-btn w-full rounded-lg border px-3 py-2 text-left text-xs font-medium ${
                            active
                              ? opt.isBest
                                ? 'border-emerald-500 bg-emerald-600 text-white'
                                : 'border-rose-500 bg-rose-600 text-white'
                              : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
                {pickedOpt && (
                  <p
                    className={`mt-3 text-xs font-medium ${
                      pickedOpt.isBest ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
                    }`}
                  >
                    {pickedOpt.explanation}
                  </p>
                )}
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};
