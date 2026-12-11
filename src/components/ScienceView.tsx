import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Atom, CheckCircle2, ChevronDown, ChevronUp, Sparkles, Zap } from 'lucide-react';
import {
  SCIENCE_BRANCHES,
  SCIENCE_CLASSIFY_ITEMS,
  SCIENCE_ERAS,
  SCIENCE_TECH_BRIDGES,
} from '../data/learningContent.ts';

interface ScienceViewProps {
  completedActivities: string[];
  onCompleteActivity: (activityId: string, xpReward: number, label: string, badgeId?: string) => void;
}

export const ScienceView: React.FC<ScienceViewProps> = ({
  completedActivities,
  onCompleteActivity,
}) => {
  const [selectedEraId, setSelectedEraId] = useState(SCIENCE_ERAS[0].id);
  const [expandedBranch, setExpandedBranch] = useState<string>(SCIENCE_BRANCHES[0].id);
  const [selectedBridgeId, setSelectedBridgeId] = useState(SCIENCE_TECH_BRIDGES[0].id);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const selectedEra = SCIENCE_ERAS.find((e) => e.id === selectedEraId) ?? SCIENCE_ERAS[0];
  const selectedBridge = SCIENCE_TECH_BRIDGES.find((b) => b.id === selectedBridgeId) ?? SCIENCE_TECH_BRIDGES[0];

  const allClassified = SCIENCE_CLASSIFY_ITEMS.every((item) => answers[item.id] !== undefined);
  const correctCount = SCIENCE_CLASSIFY_ITEMS.filter(
    (item) => answers[item.id] === item.correctBranch
  ).length;

  const activityCompleted = completedActivities.includes('science_branch_challenge');

  useEffect(() => {
    if (allClassified && correctCount >= 3 && !activityCompleted) {
      onCompleteActivity(
        'science_branch_challenge',
        60,
        'Clasificador de Ramas Científicas',
        'science_spark'
      );
    }
  }, [allClassified, correctCount, activityCompleted, onCompleteActivity]);

  const handleClassify = (itemId: string, branch: string) => {
    setAnswers((prev) => ({ ...prev, [itemId]: branch }));
  };

  return (
    <div className="mx-auto max-w-[1380px] space-y-12 px-4 py-10 sm:px-6 lg:px-8">
      {/* Header Banner */}
      <section className="group grid grid-cols-1 items-center gap-8 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0B1733] lg:grid-cols-12 lg:p-8">
        <div className="space-y-4 lg:col-span-7">
          <div className="flex items-center gap-2 text-cyan-600 dark:text-cyan-400">
            <Atom className="h-5 w-5" />
            <span className="text-sm font-semibold">Módulo Temático 01 · Ciencia</span>
          </div>
          <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
            ¿Qué es la ciencia y cómo impulsa el progreso humano?
          </h1>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
            La ciencia es el sistema organizado de conocimiento que busca explicar cómo funciona el universo y la sociedad mediante observación, razonamiento lógico y evidencia comprobable. No es una lista fija de verdades, sino una aventura dinámica que evoluciona con cada descubrimiento.
          </p>
          <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-3">
            <div className="innova-card rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-900/60">
              <p className="text-xs font-semibold text-cyan-600 dark:text-cyan-400">Verificable</p>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                Sus afirmaciones pueden ponerse a prueba con datos y experimentos.
              </p>
            </div>
            <div className="innova-card rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-900/60">
              <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">Acumulativa</p>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                Cada hallazgo perfecciona o reemplaza modelos anteriores.
              </p>
            </div>
            <div className="innova-card rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-900/60">
              <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">Predictiva</p>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                Permite anticipar fenómenos e inventar nuevas tecnologías.
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
            <img
              src="/src/assets/images/theme_science_lab_1796818157872.jpg"
              alt="Representación de óptica, química y estructura molecular en laboratorio"
              referrerPolicy="no-referrer"
              className="h-64 w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </div>
        </div>
      </section>

      {/* Interactive Timeline */}
      <section className="space-y-5">
        <div>
          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Evolución histórica de la ciencia
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Explora cada etapa en la línea de tiempo para descubrir hitos, aportes a la humanidad y curiosidades.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {SCIENCE_ERAS.map((era) => {
            const active = era.id === selectedEra.id;
            return (
              <button
                key={era.id}
                type="button"
                onClick={() => setSelectedEraId(era.id)}
                className={`innova-btn rounded-xl border px-4 py-2.5 text-left text-xs font-semibold whitespace-nowrap shrink-0 ${
                  active
                    ? 'border-cyan-500 bg-cyan-50 text-cyan-800 shadow-sm dark:bg-cyan-500/15 dark:text-cyan-300'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-[#0B1733] dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                {era.period}
              </button>
            );
          })}
        </div>

        <motion.div
          key={selectedEra.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0B1733]"
        >
          <p className="font-mono-num text-xs font-semibold text-cyan-600 dark:text-cyan-400">
            {selectedEra.period} · Figuras clave: {selectedEra.keyFigures}
          </p>
          <h3 className="mt-1.5 font-display text-xl font-bold text-slate-900 dark:text-white">
            {selectedEra.title}
          </h3>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/50">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Descubrimiento central</p>
              <p className="mt-1.5 text-sm text-slate-800 dark:text-slate-200">{selectedEra.breakthrough}</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/50">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Aporte a la humanidad</p>
              <p className="mt-1.5 text-sm text-slate-800 dark:text-slate-200">{selectedEra.impactOnHumanity}</p>
            </div>
            <div className="rounded-xl border border-emerald-500/30 bg-emerald-50/70 p-4 dark:bg-emerald-500/10">
              <p className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Dato curioso</span>
              </p>
              <p className="mt-1.5 text-sm text-slate-800 dark:text-slate-200">{selectedEra.curiosity}</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Expandable Branches + Science-Tech Bridge */}
      <section className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Ramas desplegables */}
        <div className="space-y-4 lg:col-span-6">
          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Ramas de la ciencia
          </h2>
          <div className="space-y-2.5">
            {SCIENCE_BRANCHES.map((branch) => {
              const isOpen = expandedBranch === branch.id;
              return (
                <div
                  key={branch.id}
                  className="innova-card overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0B1733]"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setExpandedBranch(isOpen ? '' : branch.id)}
                    className="flex w-full items-center justify-between px-5 py-4 text-left transition-colors hover:bg-slate-50/80 dark:hover:bg-slate-800/40"
                  >
                    <span className="font-display text-base font-bold text-slate-900 dark:text-white">
                      {branch.name}
                    </span>
                    {isOpen ? <ChevronUp className="h-4 w-4 text-slate-500" /> : <ChevronDown className="h-4 w-4 text-slate-500" />}
                  </button>
                  {isOpen && (
                    <div className="border-t border-slate-100 px-5 pb-4 pt-3 text-sm space-y-2 dark:border-slate-800">
                      <p className="text-slate-700 dark:text-slate-300">{branch.focus}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        <strong className="text-slate-700 dark:text-slate-200">Disciplinas:</strong>{' '}
                        {branch.examples.join(' · ')}
                      </p>
                      <p className="text-xs text-blue-700 dark:text-cyan-300">
                        <strong>Conexión empresarial:</strong> {branch.businessConnection}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Relación Ciencia y Tecnología */}
        <div className="space-y-4 lg:col-span-6">
          <div className="flex items-center gap-2">
            <Zap className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              Puente entre ciencia y tecnología
            </h2>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            La ciencia explica leyes fundamentales; la tecnología las convierte en soluciones útiles. Selecciona un principio:
          </p>

          <div className="flex flex-wrap gap-2">
            {SCIENCE_TECH_BRIDGES.map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => setSelectedBridgeId(b.id)}
                className={`innova-btn rounded-lg px-3 py-2 text-xs font-semibold ${
                  b.id === selectedBridge.id
                    ? 'bg-blue-600 text-white shadow-sm dark:bg-cyan-500 dark:text-slate-950'
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-[#0B1733] dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                {b.discipline}
              </button>
            ))}
          </div>

          <motion.div
            key={selectedBridge.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0B1733]"
          >
            <div>
              <p className="text-xs font-semibold text-cyan-600 dark:text-cyan-400">1. Principio científico</p>
              <p className="mt-1 text-sm font-medium text-slate-900 dark:text-white">
                {selectedBridge.sciencePrinciple}
              </p>
            </div>
            <div className="border-t border-slate-100 pt-3 dark:border-slate-800">
              <p className="text-xs font-semibold text-purple-600 dark:text-purple-400">2. Tecnología aplicada</p>
              <p className="mt-1 text-sm font-medium text-slate-900 dark:text-white">
                {selectedBridge.appliedTech}
              </p>
            </div>
            <div className="border-t border-slate-100 pt-3 dark:border-slate-800">
              <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">3. Impacto social y empresarial</p>
              <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
                {selectedBridge.dailyAndBusinessImpact}
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Interactive Activity */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0B1733]">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              Actividad interactiva: Clasifica cada disciplina en su rama
            </h2>
            <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
              Acierta al menos 3 de 4 para ganar +60 XP y desbloquear la insignia Mente Científica.
            </p>
          </div>
          {activityCompleted && (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="h-4 w-4" />
              <span>Reto completado</span>
            </span>
          )}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          {SCIENCE_CLASSIFY_ITEMS.map((item) => {
            const chosen = answers[item.id];
            const isCorrect = chosen === item.correctBranch;
            return (
              <div
                key={item.id}
                className="innova-card rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/50"
              >
                <p className="font-display text-base font-bold text-slate-900 dark:text-white">
                  {item.discipline}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {(['formales', 'naturales', 'sociales', 'aplicadas'] as const).map((branchKey) => (
                    <button
                      key={branchKey}
                      type="button"
                      onClick={() => handleClassify(item.id, branchKey)}
                      className={`innova-btn rounded-lg px-3 py-1.5 text-xs font-semibold capitalize ${
                        chosen === branchKey
                          ? isCorrect
                            ? 'bg-emerald-600 text-white'
                            : 'bg-rose-600 text-white'
                          : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                      }`}
                    >
                      {branchKey}
                    </button>
                  ))}
                </div>
                {chosen && (
                  <p
                    className={`mt-2.5 text-xs font-medium ${
                      isCorrect ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
                    }`}
                  >
                    {isCorrect ? 'Correcto: ' : 'Revisa: '}
                    {item.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {allClassified && (
          <div className="mt-5 flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm dark:border-slate-800 dark:bg-slate-900">
            <span>
              Resultado: <strong className="font-mono-num">{correctCount}/{SCIENCE_CLASSIFY_ITEMS.length}</strong> aciertos.
            </span>
            {correctCount < 3 && (
              <button
                type="button"
                onClick={() => setAnswers({})}
                className="text-xs font-semibold text-blue-600 hover:underline dark:text-cyan-400"
              >
                Intentar de nuevo
              </button>
            )}
          </div>
        )}
      </section>
    </div>
  );
};
