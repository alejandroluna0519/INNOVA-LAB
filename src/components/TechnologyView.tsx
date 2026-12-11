import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Cpu, Leaf, Users } from 'lucide-react';
import { TECH_CLASSIFY_ITEMS, TECH_REVOLUTIONS } from '../data/learningContent.ts';

interface TechnologyViewProps {
  completedActivities: string[];
  onCompleteActivity: (activityId: string, xpReward: number, label: string, badgeId?: string) => void;
}

export const TechnologyView: React.FC<TechnologyViewProps> = ({
  completedActivities,
  onCompleteActivity,
}) => {
  const [selectedRev, setSelectedRev] = useState(3);
  const [techNatureAnswers, setTechNatureAnswers] = useState<Record<string, 'dura' | 'blanda'>>({});
  const [energyEfficiency, setEnergyEfficiency] = useState(60);
  const [circularMaterials, setCircularMaterials] = useState(45);
  const [digitalAutomation, setDigitalAutomation] = useState(55);

  const activeRev = TECH_REVOLUTIONS[selectedRev] ?? TECH_REVOLUTIONS[0];

  const sustainabilityIndex = Math.round(
    energyEfficiency * 0.4 + circularMaterials * 0.35 + digitalAutomation * 0.25
  );

  const taxonomyDone = completedActivities.includes('tech_taxonomy_challenge');
  const simDone = completedActivities.includes('tech_sustainability_sim');
  const allTechCorrect = TECH_CLASSIFY_ITEMS.every(
    (item) => techNatureAnswers[item.id] === item.typeNature
  );

  useEffect(() => {
    if (allTechCorrect && !taxonomyDone) {
      onCompleteActivity(
        'tech_taxonomy_challenge',
        60,
        'Clasificador de Tecnologías Duras y Blandas',
        'tech_pioneer'
      );
    }
  }, [allTechCorrect, taxonomyDone, onCompleteActivity]);

  const handleClassifyTech = (id: string, choice: 'dura' | 'blanda') => {
    setTechNatureAnswers((prev) => ({ ...prev, [id]: choice }));
  };

  const handleSaveSimulation = () => {
    onCompleteActivity(
      'tech_sustainability_sim',
      50,
      'Simulación de Innovación y Sostenibilidad',
      'tech_pioneer'
    );
  };

  return (
    <div className="mx-auto max-w-[1380px] space-y-12 px-4 py-10 sm:px-6 lg:px-8">
      {/* Intro */}
      <section className="group grid grid-cols-1 items-center gap-8 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0B1733] lg:grid-cols-12 lg:p-8">
        <div className="space-y-4 lg:col-span-7">
          <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400">
            <Cpu className="h-5 w-5" />
            <span className="text-sm font-semibold">Módulo Temático 03 · Tecnología</span>
          </div>
          <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
            Tecnología, inteligencia artificial y transformación empresarial
          </h1>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
            La tecnología es el conjunto de conocimientos, métodos, técnicas y herramientas que el ser humano diseña para resolver problemas y ampliar sus capacidades. Abarca tanto artefactos físicos (tecnología dura) como procesos y metodologías organizativas (tecnología blanda).
          </p>
        </div>
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
            <img
              src="/src/assets/images/theme_tech_future_1796818159656.jpg"
              alt="Microprocesador y energía limpia sostenible"
              referrerPolicy="no-referrer"
              className="h-60 w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </div>
        </div>
      </section>

      {/* Revoluciones Tecnológicas */}
      <section className="space-y-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Revoluciones tecnológicas
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Recorre cómo cada salto tecnológico redefinió el trabajo, los mercados y la sociedad.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {TECH_REVOLUTIONS.map((rev, idx) => (
            <button
              key={rev.number}
              type="button"
              onClick={() => setSelectedRev(idx)}
              className={`innova-btn rounded-xl border px-4 py-2.5 text-xs font-semibold whitespace-nowrap shrink-0 ${
                selectedRev === idx
                  ? 'border-blue-500 bg-blue-600 text-white shadow-sm dark:bg-blue-500'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-[#0B1733] dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              {rev.number} Revolución · {rev.era}
            </button>
          ))}
        </div>

        <motion.div
          key={activeRev.number}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 gap-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0B1733] md:grid-cols-3"
        >
          <div>
            <p className="font-mono-num text-xs font-semibold text-blue-600 dark:text-cyan-400">
              {activeRev.number} Revolución ({activeRev.era})
            </p>
            <h3 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
              {activeRev.title}
            </h3>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/60">
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Tecnologías y técnicas clave</p>
            <p className="mt-1 text-sm text-slate-800 dark:text-slate-200">{activeRev.coreTech}</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/60">
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Transformación empresarial</p>
            <p className="mt-1 text-sm text-slate-800 dark:text-slate-200">{activeRev.businessShift}</p>
          </div>
        </motion.div>
      </section>

      {/* Blandas vs Duras & Flexibles vs Fijas */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0B1733]">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              Clasificador: Tecnologías blandas, duras, flexibles y fijas
            </h2>
            <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
              Identifica si cada ejemplo es tecnología dura (física) o blanda (intangible/organizacional) para ganar +60 XP.
            </p>
          </div>
          {taxonomyDone && (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="h-4 w-4" />
              <span>Clasificación dominada</span>
            </span>
          )}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          {TECH_CLASSIFY_ITEMS.map((item) => {
            const chosen = techNatureAnswers[item.id];
            const isCorrect = chosen === item.typeNature;
            return (
              <div
                key={item.id}
                className="innova-card rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/50"
              >
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Flexibilidad: <strong className="capitalize">{item.typeFlex}</strong>
                </p>
                <p className="mt-1 font-display text-base font-bold text-slate-900 dark:text-white">
                  {item.name}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {(['dura', 'blanda'] as const).map((kind) => (
                    <button
                      key={kind}
                      type="button"
                      onClick={() => handleClassifyTech(item.id, kind)}
                      className={`innova-btn rounded-lg px-3 py-1.5 text-xs font-semibold capitalize ${
                        chosen === kind
                          ? isCorrect
                            ? 'bg-emerald-600 text-white'
                            : 'bg-rose-600 text-white'
                          : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                      }`}
                    >
                      Tecnología {kind}
                    </button>
                  ))}
                </div>
                {chosen && (
                  <p className={`mt-2.5 text-xs ${isCorrect ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                    {item.hint}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Impactos + IA + Gestión Humana + Sostenibilidad */}
      <section className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Impactos & Gestión Humana */}
        <div className="space-y-5 lg:col-span-6">
          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            IA, gestión humana e impactos en la sociedad
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="innova-card rounded-xl border border-emerald-500/30 bg-emerald-50/60 p-4 dark:bg-emerald-500/10">
              <p className="text-xs font-bold text-emerald-700 dark:text-emerald-400">Impactos positivos</p>
              <ul className="mt-2 space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                <li>• Automatización de tareas repetitivas y mayor seguridad laboral.</li>
                <li>• Medicina de precisión y acceso democratizado al aprendizaje.</li>
                <li>• Optimización logística con menor huella de carbono.</li>
              </ul>
            </div>
            <div className="innova-card rounded-xl border border-amber-500/30 bg-amber-50/60 p-4 dark:bg-amber-500/10">
              <p className="text-xs font-bold text-amber-700 dark:text-amber-400">Retos y riesgos</p>
              <ul className="mt-2 space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                <li>• Brecha digital y desplazamiento de roles sin reconversión.</li>
                <li>• Sesgos algorítmicos y vulneración de privacidad de datos.</li>
                <li>• Residuos electrónicos (RAEE) y alto consumo energético.</li>
              </ul>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3 dark:border-slate-800 dark:bg-[#0B1733]">
            <div className="flex items-center gap-2 text-purple-600 dark:text-purple-400">
              <Users className="h-5 w-5" />
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Tecnología aplicada a la gestión humana
              </h3>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              En las empresas modernas, el talento humano combina herramientas digitales con empatía y analítica ética:
            </p>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 text-xs">
              <div className="innova-card rounded-lg border border-slate-200 p-3 dark:border-slate-800">
                <p className="font-semibold text-slate-900 dark:text-white">People Analytics</p>
                <p className="mt-1 text-slate-600 dark:text-slate-400">Detecta rotación temprana y brechas de habilidades con datos.</p>
              </div>
              <div className="innova-card rounded-lg border border-slate-200 p-3 dark:border-slate-800">
                <p className="font-semibold text-slate-900 dark:text-white">Aprendizaje adaptativo</p>
                <p className="mt-1 text-slate-600 dark:text-slate-400">Rutas personalizadas de reskilling para IA y liderazgo.</p>
              </div>
              <div className="innova-card rounded-lg border border-slate-200 p-3 dark:border-slate-800">
                <p className="font-semibold text-slate-900 dark:text-white">Bienestar digital</p>
                <p className="mt-1 text-slate-600 dark:text-slate-400">Equilibrio en trabajo híbrido y desconexión saludable.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Simulador de Innovación y Sostenibilidad */}
        <div className="space-y-4 lg:col-span-6">
          <div className="flex items-center gap-2">
            <Leaf className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              Simulador: Innovación y sostenibilidad
            </h2>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5 dark:border-slate-800 dark:bg-[#0B1733]">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4 dark:border-slate-800">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Índice de Sostenibilidad Proyectado</p>
                <p className="font-mono-num text-3xl font-bold text-emerald-600 dark:text-emerald-400">
                  {sustainabilityIndex}/100
                </p>
              </div>
              <div className="text-right text-xs text-slate-600 dark:text-slate-400">
                <p className="font-semibold text-slate-900 dark:text-white">
                  {sustainabilityIndex >= 75
                    ? 'Empresa Regenerativa Líder'
                    : sustainabilityIndex >= 50
                      ? 'Transición Sostenible Activa'
                      : 'Alto Impacto Ambiental'}
                </p>
                <p>Ajusta las 3 palancas operativas</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-semibold">
                  <label htmlFor="slider-energy">Eficiencia energética e infraestructuras limpias</label>
                  <span className="font-mono-num">{energyEfficiency}%</span>
                </div>
                <input
                  id="slider-energy"
                  type="range"
                  min={10}
                  max={100}
                  value={energyEfficiency}
                  onChange={(e) => setEnergyEfficiency(Number(e.target.value))}
                  className="mt-1.5 w-full accent-emerald-500"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold">
                  <label htmlFor="slider-circular">Economía circular y reducción de residuos</label>
                  <span className="font-mono-num">{circularMaterials}%</span>
                </div>
                <input
                  id="slider-circular"
                  type="range"
                  min={10}
                  max={100}
                  value={circularMaterials}
                  onChange={(e) => setCircularMaterials(Number(e.target.value))}
                  className="mt-1.5 w-full accent-cyan-500"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold">
                  <label htmlFor="slider-digital">Digitalización sin papel e IA para optimizar rutas</label>
                  <span className="font-mono-num">{digitalAutomation}%</span>
                </div>
                <input
                  id="slider-digital"
                  type="range"
                  min={10}
                  max={100}
                  value={digitalAutomation}
                  onChange={(e) => setDigitalAutomation(Number(e.target.value))}
                  className="mt-1.5 w-full accent-blue-500"
                />
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Meta recomendada: alcanzar 75/100 o más
              </span>
              <button
                type="button"
                disabled={sustainabilityIndex < 75}
                onClick={handleSaveSimulation}
                className={`innova-btn rounded-xl px-4 py-2.5 text-xs font-semibold ${
                  sustainabilityIndex >= 75
                    ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                    : 'cursor-not-allowed bg-slate-200 text-slate-500 dark:bg-slate-800 dark:text-slate-500'
                }`}
              >
                {simDone ? 'Simulación validada (+50 XP)' : 'Validar modelo sostenible (+50 XP)'}
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
