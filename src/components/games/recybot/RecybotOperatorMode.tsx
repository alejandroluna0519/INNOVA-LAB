import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Cpu,
  Eye,
  Hand,
  RefreshCw,
  Trash2,
} from 'lucide-react';
import type {
  MachineStage,
  RecybotCategory,
  RecybotCompartmentCounts,
  RecybotCompartmentLevels,
  RecybotWasteItem,
} from '../../../types/recybot.ts';
import {
  CATEGORY_META,
  RECYBOT_WASTE_CATALOG,
  applyCompartmentDeposit,
  createInitialCounts,
  createInitialLevels,
  evaluateOperatorPlacement,
} from '../../../utils/recybotLogic.ts';
import { playTone } from '../../../utils/sound.ts';
import { RecybotMachineSvg } from './RecybotMachineSvg.tsx';
import { WasteVisualIcon } from './WasteVisualIcon.tsx';

interface RecybotOperatorModeProps {
  soundEnabled: boolean;
  onClassifiedItem: (totalClassified: number) => void;
}

export const RecybotOperatorMode: React.FC<RecybotOperatorModeProps> = ({
  soundEnabled,
  onClassifiedItem,
}) => {
  const [selectedItem, setSelectedItem] = useState<RecybotWasteItem | null>(
    RECYBOT_WASTE_CATALOG[0]
  );
  const [manualGateMode, setManualGateMode] = useState(false);
  const [stage, setStage] = useState<MachineStage>('idle');
  const [activeItem, setActiveItem] = useState<RecybotWasteItem | null>(null);
  const [routedCategory, setRoutedCategory] = useState<RecybotCategory | null>(null);
  const [binState, setBinState] = useState<{
    levels: RecybotCompartmentLevels;
    counts: RecybotCompartmentCounts;
  }>(() => ({
    levels: createInitialLevels(),
    counts: createInitialCounts(),
  }));
  const [totalClassified, setTotalClassified] = useState(0);
  const [feedback, setFeedback] = useState<{
    ok: boolean;
    title: string;
    detail: string;
  } | null>(null);

  const timersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  const isBusy =
    stage === 'inserting' ||
    stage === 'scanning' ||
    stage === 'processing' ||
    stage === 'routing';

  const runClassificationSequence = useCallback(
    (itemToRun: RecybotWasteItem | null, manualTarget?: RecybotCategory) => {
      if (isBusy) return;

      const check = evaluateOperatorPlacement({
        item: itemToRun,
        targetCategory: manualTarget,
        levels: binState.levels,
      });

      if (!itemToRun) {
        setStage('error');
        setActiveItem(null);
        setRoutedCategory(null);
        setFeedback({
          ok: false,
          title: 'Sin residuo seleccionado',
          detail: check.reason,
        });
        playTone('error', soundEnabled);
        return;
      }

      clearTimers();
      setActiveItem(itemToRun);
      setRoutedCategory(null);
      setFeedback(null);
      setStage('inserting');
      playTone('click', soundEnabled);

      const t1 = window.setTimeout(() => {
        setStage('scanning');
      }, 220);

      const t2 = window.setTimeout(() => {
        setStage('processing');
      }, 820);

      const t3 = window.setTimeout(() => {
        if (!check.ok || !check.routedCategory) {
          setStage('error');
          setRoutedCategory(manualTarget ?? itemToRun.category);
          setFeedback({
            ok: false,
            title: 'Error en clasificación o capacidad',
            detail: check.reason,
          });
          playTone('error', soundEnabled);
          return;
        }

        const destination = check.routedCategory;
        setStage('routing');
        setRoutedCategory(destination);

        const t4 = window.setTimeout(() => {
          setBinState((prev) => {
            const { nextLevels, nextCounts } = applyCompartmentDeposit(
              prev.levels,
              prev.counts,
              destination
            );
            return { levels: nextLevels, counts: nextCounts };
          });
          const nextTotal = totalClassified + 1;
          setTotalClassified(nextTotal);
          onClassifiedItem(nextTotal);
          setStage('complete');
          setFeedback({
            ok: true,
            title: `Compuerta activada hacia ${CATEGORY_META[destination].label}`,
            detail: `${check.reason} ${itemToRun.educationalFact}`,
          });
          playTone('success', soundEnabled);
        }, 420);

        timersRef.current.push(t4);
      }, 1300);

      timersRef.current.push(t1, t2, t3);
    },
    [
      binState.levels,
      clearTimers,
      isBusy,
      onClassifiedItem,
      soundEnabled,
      totalClassified,
    ]
  );

  const handleDropById = useCallback(
    (itemId: string) => {
      const found = RECYBOT_WASTE_CATALOG.find((item) => item.id === itemId);
      if (found) {
        setSelectedItem(found);
        if (!manualGateMode) {
          runClassificationSequence(found);
        }
      }
    },
    [manualGateMode, runClassificationSequence]
  );

  const handleEmptyCompartments = () => {
    clearTimers();
    setBinState({
      levels: createInitialLevels(),
      counts: createInitialCounts(),
    });
    setStage('idle');
    setActiveItem(null);
    setRoutedCategory(null);
    setFeedback({
      ok: true,
      title: 'Compartimentos vaciados',
      detail: 'Los tres depósitos están al 0% y listos para continuar clasificando residuos.',
    });
    playTone('click', soundEnabled);
  };

  const getMachineStatus = () => {
    if (stage === 'inserting') {
      return {
        headline: `Ingresando: ${activeItem?.name ?? ''}`,
        detail: 'La abertura superior alinea el residuo hacia la cámara de lectura.',
      };
    }
    if (stage === 'scanning') {
      return {
        headline: 'Cámara y sensor óptico activos',
        detail: activeItem?.sensorSignature ?? 'Capturando firma visual simulada...',
      };
    }
    if (stage === 'processing') {
      return {
        headline: 'Sistema electrónico procesando clasificación',
        detail: 'Determinando categoría entre Plástico, Papel y Orgánicos...',
      };
    }
    if (stage === 'routing' && routedCategory) {
      return {
        headline: `Desviando hacia ${CATEGORY_META[routedCategory].label}`,
        detail: 'La compuerta automática gira hacia el compartimento correspondiente.',
      };
    }
    if (stage === 'complete' && routedCategory) {
      return {
        headline: `Depositado en ${CATEGORY_META[routedCategory].label}`,
        detail: 'Nivel de llenado actualizado. Puedes seleccionar el siguiente residuo.',
      };
    }
    if (stage === 'error') {
      return {
        headline: 'Se requiere atención del operador',
        detail: feedback?.title ?? 'Revisa el mensaje de alerta.',
      };
    }
    return {
      headline: selectedItem
        ? `Seleccionado: ${selectedItem.name}`
        : 'Selecciona un residuo de la bandeja',
      detail: manualGateMode
        ? 'Elige en qué compuerta probar la clasificación.'
        : 'Pulsa "Colocar en la abertura" o arrastra la tarjeta al ingreso superior.',
    };
  };

  const machineStatus = getMachineStatus();

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Left / Main Stage: Smart Cutaway Machine */}
      <div className="lg:col-span-6 space-y-4">
        <RecybotMachineSvg
          stage={stage}
          activeItem={activeItem}
          routedCategory={routedCategory}
          levels={binState.levels}
          counts={binState.counts}
          statusHeadline={machineStatus.headline}
          statusDetail={machineStatus.detail}
          intakeAcceptsAction={!manualGateMode}
          intakeButtonLabel={isBusy ? 'Procesando...' : 'Colocar en la abertura'}
          onIntakeClick={() => runClassificationSequence(selectedItem)}
          onIntakeDrop={handleDropById}
        />

        {/* Quick Empty & Stats Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-[#0B1733]">
          <div className="flex items-center gap-4 text-xs">
            <span className="text-slate-600 dark:text-slate-300">
              Residuos clasificados:{' '}
              <strong className="font-mono-num text-slate-900 dark:text-white">
                {totalClassified}
              </strong>
            </span>
          </div>
          <button
            type="button"
            onClick={handleEmptyCompartments}
            disabled={isBusy}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Vaciar compartimentos</span>
          </button>
        </div>
      </div>

      {/* Right Control Deck: Waste Cards + Operator Controls */}
      <div className="lg:col-span-6 space-y-4">
        {/* Operator Control Header & Mode Switch */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0B1733] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Bandeja de residuos
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Selecciona una tarjeta visual o arrástrala hacia la abertura superior de RECYBOT.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                setManualGateMode((prev) => !prev);
                setFeedback(null);
                playTone('click', soundEnabled);
              }}
              aria-pressed={manualGateMode}
              className={`innova-btn inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                manualGateMode
                  ? 'border-purple-500 bg-purple-50 text-purple-800 dark:bg-purple-500/20 dark:text-purple-200'
                  : 'border-slate-300 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              {manualGateMode ? <Hand className="h-3.5 w-3.5" /> : <Cpu className="h-3.5 w-3.5" />}
              <span>{manualGateMode ? 'Compuerta manual activa' : 'Modo compuerta manual'}</span>
            </button>
          </div>

          {/* 3-Step Visual Process Explainer Strip */}
          <div className="grid grid-cols-3 gap-2 rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-xs dark:border-slate-800 dark:bg-slate-900/60">
            <div className="flex items-center gap-1.5 text-slate-700 dark:text-slate-300">
              <Eye className="h-3.5 w-3.5 shrink-0 text-cyan-500" />
              <span className="truncate">1. Lectura óptica</span>
            </div>
            <div className="flex items-center gap-1.5 text-slate-700 dark:text-slate-300">
              <Cpu className="h-3.5 w-3.5 shrink-0 text-purple-500" />
              <span className="truncate">2. Procesamiento</span>
            </div>
            <div className="flex items-center gap-1.5 text-slate-700 dark:text-slate-300">
              <RefreshCw className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
              <span className="truncate">3. Desvío y llenado</span>
            </div>
          </div>

          {/* Waste Cards Grid */}
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {RECYBOT_WASTE_CATALOG.map((item) => {
              const isSelected = selectedItem?.id === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  draggable={!isBusy}
                  onDragStart={(e) => {
                    e.dataTransfer.setData('text/plain', item.id);
                    setSelectedItem(item);
                  }}
                  onClick={() => {
                    setSelectedItem(item);
                    setFeedback(null);
                    playTone('click', soundEnabled);
                  }}
                  className={`flex flex-col items-center rounded-xl border p-3 text-center transition-all ${
                    isSelected
                      ? 'border-blue-600 bg-blue-50/80 ring-2 ring-blue-500/30 dark:border-cyan-400 dark:bg-cyan-500/10 dark:ring-cyan-400/20'
                      : 'border-slate-200 bg-slate-50 hover:border-slate-300 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-slate-700'
                  }`}
                >
                  <WasteVisualIcon visualType={item.visualType} className="h-10 w-10" />
                  <span className="mt-2 text-xs font-bold leading-tight text-slate-900 dark:text-white">
                    {item.name}
                  </span>
                  <span className="mt-1 text-[11px] leading-tight text-slate-500 dark:text-slate-400">
                    {item.shortHint}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Primary Action Bar */}
          {!manualGateMode ? (
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="button"
                onClick={() => runClassificationSequence(selectedItem)}
                disabled={isBusy}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400 transition-colors"
              >
                <span>
                  {isBusy
                    ? 'Procesando en RECYBOT...'
                    : selectedItem
                      ? `Introducir "${selectedItem.name}" en la abertura`
                      : 'Colocar residuo en la abertura'}
                </span>
              </button>

              {selectedItem && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedItem(null);
                    setFeedback(null);
                  }}
                  disabled={isBusy}
                  className="rounded-xl border border-slate-300 px-3.5 py-3 text-xs font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  Deseleccionar
                </button>
              )}
            </div>
          ) : (
            <div className="space-y-2 pt-1">
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                Prueba de operador: elige hacia qué compartimento activar la compuerta virtual para{' '}
                <span className="text-blue-600 dark:text-cyan-400">
                  {selectedItem ? selectedItem.name : 'el residuo'}
                </span>
                :
              </p>
              <div className="grid grid-cols-3 gap-2.5">
                {(['plastico', 'papel', 'organicos'] as RecybotCategory[]).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    disabled={isBusy}
                    onClick={() => runClassificationSequence(selectedItem, cat)}
                    className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition-colors disabled:opacity-50 ${
                      cat === 'plastico'
                        ? 'border-cyan-500 bg-cyan-50 text-cyan-800 hover:bg-cyan-100 dark:bg-cyan-500/15 dark:text-cyan-200'
                        : cat === 'papel'
                          ? 'border-purple-500 bg-purple-50 text-purple-800 hover:bg-purple-100 dark:bg-purple-500/15 dark:text-purple-200'
                          : 'border-emerald-500 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:bg-emerald-500/15 dark:text-emerald-200'
                    }`}
                  >
                    Enviar a {CATEGORY_META[cat].label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Success / Error Feedback Banner */}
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
      </div>
    </div>
  );
};
