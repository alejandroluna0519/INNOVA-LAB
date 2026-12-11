import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowDownToLine,
  CheckCircle2,
  Cpu,
  Eye,
  GitFork,
  Leaf,
  Package,
  Play,
  Recycle,
  RotateCcw,
  Wrench,
} from 'lucide-react';
import type {
  MachineStage,
  RecybotAssemblySlotId,
  RecybotCategory,
  RecybotCompartmentCounts,
  RecybotCompartmentLevels,
  RecybotComponentDef,
  RecybotWasteItem,
} from '../../../types/recybot.ts';
import {
  ASSEMBLY_COMPONENTS,
  RECYBOT_WASTE_CATALOG,
  applyCompartmentDeposit,
  createInitialCounts,
  createInitialLevels,
  evaluateAssemblyPlacement,
} from '../../../utils/recybotLogic.ts';
import { playTone } from '../../../utils/sound.ts';
import { RecybotMachineSvg } from './RecybotMachineSvg.tsx';

interface RecybotBuilderModeProps {
  soundEnabled: boolean;
  onAssemblyComplete: (score: number) => void;
}

const DEMO_SEQUENCE: { item: RecybotWasteItem; category: RecybotCategory }[] = [
  { item: RECYBOT_WASTE_CATALOG[0], category: 'plastico' }, // Botella PET
  { item: RECYBOT_WASTE_CATALOG[4], category: 'papel' }, // Caja de cartón
  { item: RECYBOT_WASTE_CATALOG[8], category: 'organicos' }, // Cáscaras
];

function getComponentIcon(id: RecybotAssemblySlotId) {
  switch (id) {
    case 'abertura':
      return <ArrowDownToLine className="h-4 w-4 text-cyan-500" />;
    case 'camara':
      return <Eye className="h-4 w-4 text-blue-500" />;
    case 'electronica':
      return <Cpu className="h-4 w-4 text-purple-500" />;
    case 'compuertas':
      return <GitFork className="h-4 w-4 text-cyan-500" />;
    case 'comp_plastico':
      return <Recycle className="h-4 w-4 text-cyan-500" />;
    case 'comp_papel':
      return <Package className="h-4 w-4 text-purple-500" />;
    case 'comp_organicos':
      return <Leaf className="h-4 w-4 text-emerald-500" />;
  }
}

export const RecybotBuilderMode: React.FC<RecybotBuilderModeProps> = ({
  soundEnabled,
  onAssemblyComplete,
}) => {
  // Deterministic non-trivial shuffle order for tray parts
  const initialTrayOrder = useMemo<RecybotAssemblySlotId[]>(
    () => [
      'compuertas',
      'comp_papel',
      'abertura',
      'electronica',
      'comp_organicos',
      'camara',
      'comp_plastico',
    ],
    []
  );

  const [installedIds, setInstalledIds] = useState<RecybotAssemblySlotId[]>([]);
  const [selectedPartId, setSelectedPartId] = useState<RecybotAssemblySlotId | null>(
    'abertura'
  );
  const [errorsCount, setErrorsCount] = useState(0);
  const [feedback, setFeedback] = useState<{
    ok: boolean;
    title: string;
    detail: string;
  } | null>(null);

  // Post-assembly automated demo animation state
  const [demoActive, setDemoActive] = useState(false);
  const [demoStage, setDemoStage] = useState<MachineStage>('idle');
  const [demoItem, setDemoItem] = useState<RecybotWasteItem | null>(null);
  const [demoCategory, setDemoCategory] = useState<RecybotCategory | null>(null);
  const [demoLevels, setDemoLevels] = useState<RecybotCompartmentLevels>(createInitialLevels);
  const [demoCounts, setDemoCounts] = useState<RecybotCompartmentCounts>(createInitialCounts);
  const [demoStepIndex, setDemoStepIndex] = useState(0);

  const timersRef = useRef<number[]>([]);
  const completedReportedRef = useRef(false);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  const startDemoAnimation = useCallback(() => {
    clearTimers();
    setDemoActive(true);
    setDemoLevels(createInitialLevels());
    setDemoCounts(createInitialCounts());
    setDemoStepIndex(0);

    let runningLevels = createInitialLevels();
    let runningCounts = createInitialCounts();

    DEMO_SEQUENCE.forEach((step, idx) => {
      const base = idx * 1500;

      const tStart = window.setTimeout(() => {
        setDemoStepIndex(idx + 1);
        setDemoItem(step.item);
        setDemoCategory(null);
        setDemoStage('inserting');
      }, base + 60);

      const tScan = window.setTimeout(() => {
        setDemoStage('scanning');
      }, base + 260);

      const tProc = window.setTimeout(() => {
        setDemoStage('processing');
      }, base + 700);

      const tRoute = window.setTimeout(() => {
        setDemoStage('routing');
        setDemoCategory(step.category);
      }, base + 1000);

      const tDone = window.setTimeout(() => {
        const res = applyCompartmentDeposit(runningLevels, runningCounts, step.category);
        runningLevels = res.nextLevels;
        runningCounts = res.nextCounts;
        setDemoLevels(runningLevels);
        setDemoCounts(runningCounts);
        setDemoStage('complete');
        playTone('catch', soundEnabled);
      }, base + 1320);

      timersRef.current.push(tStart, tScan, tProc, tRoute, tDone);
    });
  }, [clearTimers, soundEnabled]);

  const handlePlaceInSlot = useCallback(
    (slotId: RecybotAssemblySlotId, overridePartId?: RecybotAssemblySlotId) => {
      const partToPlace = overridePartId ?? selectedPartId;
      if (!partToPlace) {
        setFeedback({
          ok: false,
          title: 'Selecciona un componente primero',
          detail: 'Elige una pieza de la bandeja de ingeniería antes de ubicarla en la estructura.',
        });
        playTone('error', soundEnabled);
        return;
      }

      const result = evaluateAssemblyPlacement(partToPlace, slotId, installedIds);

      if (!result.ok) {
        if (!result.alreadyDone) {
          setErrorsCount((prev) => prev + 1);
        }
        setFeedback({
          ok: false,
          title: result.alreadyDone ? 'Espacio ya ocupado' : 'Ubicación incorrecta',
          detail: result.explanation,
        });
        playTone('error', soundEnabled);
        return;
      }

      const nextInstalled = [...installedIds, slotId];
      setInstalledIds(nextInstalled);
      playTone(result.allComplete ? 'levelup' : 'success', soundEnabled);

      const remaining = initialTrayOrder.filter((id) => !nextInstalled.includes(id));
      setSelectedPartId(remaining[0] ?? null);

      setFeedback({
        ok: true,
        title: result.allComplete
          ? '¡RECYBOT AI ensamblado al 100%!'
          : `Instalado (${nextInstalled.length}/7)`,
        detail: result.explanation,
      });

      if (result.allComplete) {
        if (!completedReportedRef.current) {
          completedReportedRef.current = true;
          const assemblyScore = Math.max(80, 210 - errorsCount * 15);
          onAssemblyComplete(assemblyScore);
        }
        startDemoAnimation();
      }
    },
    [
      errorsCount,
      initialTrayOrder,
      installedIds,
      onAssemblyComplete,
      selectedPartId,
      soundEnabled,
      startDemoAnimation,
    ]
  );

  const handleResetAssembly = () => {
    clearTimers();
    completedReportedRef.current = false;
    setInstalledIds([]);
    setSelectedPartId('abertura');
    setErrorsCount(0);
    setFeedback(null);
    setDemoActive(false);
    setDemoStage('idle');
    setDemoItem(null);
    setDemoCategory(null);
    playTone('click', soundEnabled);
  };

  const allInstalled = installedIds.length === ASSEMBLY_COMPONENTS.length;
  const partMap = useMemo(() => {
    const map = {} as Record<RecybotAssemblySlotId, RecybotComponentDef>;
    ASSEMBLY_COMPONENTS.forEach((c) => {
      map[c.id] = c;
    });
    return map;
  }, []);

  const renderSlotButton = (
    slotId: RecybotAssemblySlotId,
    slotLabel: string,
    zoneHint: string
  ) => {
    const installed = installedIds.includes(slotId);
    const comp = partMap[slotId];

    return (
      <button
        key={slotId}
        type="button"
        onClick={() => handlePlaceInSlot(slotId)}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          const dragged = e.dataTransfer.getData('text/plain') as RecybotAssemblySlotId;
          if (dragged) handlePlaceInSlot(slotId, dragged);
        }}
        aria-label={`Ranura ${slotLabel}: ${installed ? 'Instalado' : 'Vacío'}`}
        className={`flex flex-col items-center justify-center rounded-xl border-2 p-3 text-center transition-all ${
          installed
            ? 'border-emerald-500 bg-emerald-500/15 text-emerald-900 dark:text-emerald-200'
            : 'border-dashed border-slate-400 bg-white/80 text-slate-700 hover:border-blue-500 hover:bg-blue-50/70 dark:border-slate-600 dark:bg-slate-900/75 dark:text-slate-300 dark:hover:border-cyan-400 dark:hover:bg-slate-800'
        }`}
      >
        <div className="flex items-center gap-1.5">
          {installed ? (
            getComponentIcon(slotId)
          ) : (
            <Wrench className="h-3.5 w-3.5 opacity-60" />
          )}
          <span className="text-xs font-bold">
            {installed ? comp.shortLabel : slotLabel}
          </span>
        </div>
        <span className="mt-1 text-[11px] opacity-80">
          {installed ? 'Instalado' : zoneHint}
        </span>
      </button>
    );
  };

  return (
    <div className="space-y-6">
      {/* Progress & Controls Strip */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-4 dark:border-slate-800 dark:bg-[#0B1733]">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-purple-600 dark:text-purple-400">
            Modo 3 · Ensamblaje interactivo de RECYBOT AI
          </p>
          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Construye tu RECYBOT ({installedIds.length}/7 componentes instalados)
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {allInstalled && (
            <button
              type="button"
              onClick={startDemoAnimation}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700 transition-colors"
            >
              <Play className="h-3.5 w-3.5" />
              <span>Repetir animación</span>
            </button>
          )}
          <button
            type="button"
            onClick={handleResetAssembly}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Desarmar y reiniciar</span>
          </button>
        </div>
      </div>

      {feedback && (
        <div
          role="status"
          className={`flex items-start gap-3 rounded-2xl border p-4 ${
            feedback.ok
              ? 'border-emerald-500/50 bg-emerald-50 text-emerald-900 dark:bg-emerald-500/10 dark:text-emerald-200'
              : 'border-rose-500/50 bg-rose-50 text-rose-900 dark:bg-rose-500/10 dark:text-rose-200'
          }`}
        >
          {feedback.ok ? (
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
          ) : (
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" />
          )}
          <div className="space-y-1 text-xs">
            <p className="font-bold text-sm">{feedback.title}</p>
            <p className="leading-relaxed opacity-90">{feedback.detail}</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Disassembled Chassis OR Animated Running Machine once 7/7 */}
        <div className="lg:col-span-7">
          {demoActive && allInstalled ? (
            <div className="space-y-3">
              <div className="rounded-xl border border-emerald-500/40 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-900 dark:bg-emerald-500/10 dark:text-emerald-200">
                <strong>Prueba automática de funcionamiento:</strong> paso {demoStepIndex}/3 —
                observando entrada única, cámara óptica, electrónica y compuertas activas.
              </div>
              <RecybotMachineSvg
                stage={demoStage}
                activeItem={demoItem}
                routedCategory={demoCategory}
                levels={demoLevels}
                counts={demoCounts}
                statusHeadline={
                  demoItem
                    ? `Prueba en vivo: ${demoItem.name}`
                    : 'Secuencia de arranque RECYBOT AI'
                }
                statusDetail="Todos los 7 módulos están integrados y ejecutando la simulación."
              />
            </div>
          ) : (
            <div className="rounded-2xl border border-slate-200 bg-slate-100 p-5 dark:border-slate-800 dark:bg-[#071026]">
              <div className="mb-4 flex items-center justify-between text-xs text-slate-600 dark:text-slate-300">
                <span className="font-semibold">Estructura desarmada de RECYBOT</span>
                <span className="font-mono-num">{installedIds.length} de 7 listos</span>
              </div>

              {/* Structural Disassembled Chassis Grid mirroring real machine anatomy */}
              <div className="mx-auto max-w-[520px] space-y-3 rounded-2xl border-2 border-slate-300 bg-white/70 p-4 dark:border-slate-700 dark:bg-[#0B1733]/90">
                {/* 1. Top Single Opening Slot */}
                <div className="mx-auto max-w-[260px]">
                  {renderSlotButton('abertura', 'Espacio 1 · Entrada superior', 'Ingreso único')}
                </div>

                {/* 2 & 3. Optical Chamber + Electronic Control Bay */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
                  <div className="sm:col-span-7">
                    {renderSlotButton('camara', 'Espacio 2 · Cámara / sensores', 'Zona de lectura')}
                  </div>
                  <div className="sm:col-span-5">
                    {renderSlotButton('electronica', 'Espacio 3 · Electrónica', 'Módulo lateral')}
                  </div>
                </div>

                {/* 4. Automatic Diverter Gate Manifold */}
                <div className="mx-auto max-w-[320px]">
                  {renderSlotButton(
                    'compuertas',
                    'Espacio 4 · Mecanismo desviador',
                    'Distribuidor central'
                  )}
                </div>

                {/* 5, 6, 7. Three Lower Compartments */}
                <div className="grid grid-cols-1 gap-3 pt-2 border-t border-slate-200 dark:border-slate-700 sm:grid-cols-3">
                  {renderSlotButton('comp_plastico', 'Bahía izquierda', 'Depósito Plástico')}
                  {renderSlotButton('comp_papel', 'Bahía central', 'Depósito Papel')}
                  {renderSlotButton('comp_organicos', 'Bahía derecha', 'Depósito Orgánicos')}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right: Component Selection Tray */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0B1733] space-y-4">
            <div>
              <h4 className="font-display text-base font-bold text-slate-900 dark:text-white">
                Componentes disponibles
              </h4>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                1. Selecciona un componente (o arrástralo). 2. Pulsa su ubicación correcta en la
                caneca desarmada.
              </p>
            </div>

            <div className="space-y-2">
              {initialTrayOrder.map((partId) => {
                const comp = partMap[partId];
                const installed = installedIds.includes(partId);
                const isSelected = selectedPartId === partId && !installed;

                return (
                  <button
                    key={comp.id}
                    type="button"
                    disabled={installed}
                    draggable={!installed}
                    onDragStart={(e) => {
                      e.dataTransfer.setData('text/plain', comp.id);
                      setSelectedPartId(comp.id);
                    }}
                    onClick={() => {
                      setSelectedPartId(comp.id);
                      setFeedback(null);
                      playTone('click', soundEnabled);
                    }}
                    className={`flex w-full items-start gap-3 rounded-xl border p-3 text-left transition-all ${
                      installed
                        ? 'border-emerald-500/40 bg-emerald-50/70 opacity-70 dark:bg-emerald-500/10'
                        : isSelected
                          ? 'border-blue-600 bg-blue-50 ring-2 ring-blue-500/30 dark:border-cyan-400 dark:bg-cyan-500/10'
                          : 'border-slate-200 bg-slate-50 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:bg-slate-800'
                    }`}
                  >
                    <div className="mt-0.5 shrink-0">{getComponentIcon(comp.id)}</div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-slate-900 dark:text-white">
                          {comp.name}
                        </span>
                        <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                          {installed ? 'Instalado' : isSelected ? 'Seleccionado' : 'Disponible'}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[11px] leading-snug text-slate-600 dark:text-slate-400">
                        {comp.roleDescription}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
