import React, { useState } from 'react';
import {
  ArrowLeft,
  Clock,
  Cpu,
  Gamepad2,
  Recycle,
  Volume2,
  VolumeX,
  Wrench,
} from 'lucide-react';
import type { RecybotMode } from '../../types/recybot.ts';
import { playTone } from '../../utils/sound.ts';
import { RecybotOperatorMode } from './recybot/RecybotOperatorMode.tsx';
import { RecybotTimedMode } from './recybot/RecybotTimedMode.tsx';
import { RecybotBuilderMode } from './recybot/RecybotBuilderMode.tsx';

interface RecybotGameProps {
  bestScore: number;
  soundEnabled: boolean;
  onToggleSound?: () => void;
  onFinish: (score: number) => void;
  onExit: () => void;
  onReturnToInnovaMenu?: () => void;
}

const MODE_TABS: {
  id: RecybotMode;
  label: string;
  shortLabel: string;
  icon: React.ReactNode;
}[] = [
  {
    id: 'operador',
    label: 'Modo 1: Operador RECYBOT',
    shortLabel: 'Operador RECYBOT',
    icon: <Cpu className="h-4 w-4 shrink-0" />,
  },
  {
    id: 'contrarreloj',
    label: 'Modo 2: Desafío Contrarreloj',
    shortLabel: 'Desafío Contrarreloj',
    icon: <Clock className="h-4 w-4 shrink-0" />,
  },
  {
    id: 'construye',
    label: 'Modo 3: Construye tu RECYBOT',
    shortLabel: 'Construye tu RECYBOT',
    icon: <Wrench className="h-4 w-4 shrink-0" />,
  },
];

export const RecybotGame: React.FC<RecybotGameProps> = ({
  bestScore,
  soundEnabled,
  onToggleSound,
  onFinish,
  onExit,
  onReturnToInnovaMenu,
}) => {
  const [activeMode, setActiveMode] = useState<RecybotMode>('operador');
  const [localSoundEnabled, setLocalSoundEnabled] = useState<boolean>(soundEnabled);

  const effectiveSound = onToggleSound ? soundEnabled : localSoundEnabled;

  const handleToggleSound = () => {
    if (onToggleSound) {
      onToggleSound();
    } else {
      setLocalSoundEnabled((prev) => !prev);
    }
  };

  const handleModeChange = (mode: RecybotMode) => {
    setActiveMode(mode);
    playTone('click', effectiveSound);
  };

  return (
    <div className="space-y-6 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0B1733] sm:p-6">
      {/* RECYBOT AI Top Control Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5 dark:border-slate-800">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
            <Recycle className="h-6 w-6" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                RECYBOT AI
              </h2>
              <span className="text-xs font-mono-num font-semibold text-emerald-600 dark:text-emerald-400">
                · Récord: {bestScore} pts
              </span>
            </div>
            <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
              Simulador interactivo de caneca inteligente con entrada única y separación virtual en Plástico, Papel y Orgánicos.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleToggleSound}
            aria-pressed={effectiveSound}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
          >
            {effectiveSound ? (
              <Volume2 className="h-4 w-4 text-emerald-500" />
            ) : (
              <VolumeX className="h-4 w-4 text-slate-400" />
            )}
            <span>{effectiveSound ? 'Sonido activado' : 'Sonido desactivado'}</span>
          </button>

          <button
            type="button"
            onClick={onExit}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
          >
            <Gamepad2 className="h-4 w-4" />
            <span>Zona de Juegos</span>
          </button>

          <button
            type="button"
            onClick={onReturnToInnovaMenu ?? onExit}
            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-700 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400 transition-colors whitespace-nowrap"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Volver al menú de INNOVA LAB</span>
          </button>
        </div>
      </div>

      {/* 3-Mode Selector */}
      <div
        role="tablist"
        aria-label="Modalidades de RECYBOT AI"
        className="grid grid-cols-1 gap-2 rounded-xl border border-slate-200 bg-slate-100 p-1.5 dark:border-slate-800 dark:bg-slate-900/70 sm:grid-cols-3"
      >
        {MODE_TABS.map((tab) => {
          const isActive = activeMode === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleModeChange(tab.id)}
              className={`flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-bold transition-colors whitespace-nowrap ${
                isActive
                  ? 'bg-white text-blue-700 shadow-sm dark:bg-[#0B1733] dark:text-cyan-300'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Active Mode Content */}
      {activeMode === 'operador' && (
        <RecybotOperatorMode
          soundEnabled={effectiveSound}
          onClassifiedItem={(total) => {
            if (total % 3 === 0) {
              onFinish(Math.max(60, total * 25));
            }
          }}
        />
      )}

      {activeMode === 'contrarreloj' && (
        <RecybotTimedMode
          bestScore={bestScore}
          soundEnabled={effectiveSound}
          onFinishRun={onFinish}
        />
      )}

      {activeMode === 'construye' && (
        <RecybotBuilderMode
          soundEnabled={effectiveSound}
          onAssemblyComplete={onFinish}
        />
      )}

      {/* Honest Educational Simulation Disclaimer */}
      <p className="border-t border-slate-200 pt-4 text-center text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
        Simulación virtual educativa dentro de INNOVA LAB: la lectura óptica, el procesamiento lógico y las compuertas funcionan de manera simulada en el navegador y no operan sensores ni maquinaria física real.
      </p>
    </div>
  );
};
