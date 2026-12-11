import React, { useState } from 'react';
import { Cpu, Eye, Leaf, Package, Recycle, ArrowDown } from 'lucide-react';
import type {
  MachineStage,
  RecybotCategory,
  RecybotCompartmentCounts,
  RecybotCompartmentLevels,
  RecybotWasteItem,
} from '../../../types/recybot.ts';
import { WasteVisualIcon } from './WasteVisualIcon.tsx';

interface RecybotMachineSvgProps {
  stage: MachineStage;
  activeItem: RecybotWasteItem | null;
  routedCategory: RecybotCategory | null;
  levels: RecybotCompartmentLevels;
  counts: RecybotCompartmentCounts;
  statusHeadline: string;
  statusDetail: string;
  intakeAcceptsAction?: boolean;
  intakeButtonLabel?: string;
  onIntakeClick?: () => void;
  onIntakeDrop?: (itemId: string) => void;
  onCompartmentClick?: (category: RecybotCategory) => void;
}

const COMPARTMENTS: {
  id: RecybotCategory;
  label: string;
  x: number;
  cx: number;
  strokeHex: string;
  fillHex: string;
  textClass: string;
  bgBarClass: string;
  borderClass: string;
}[] = [
  {
    id: 'plastico',
    label: 'Plástico',
    x: 28,
    cx: 96,
    strokeHex: '#06B6D4',
    fillHex: 'rgba(6, 182, 212, 0.22)',
    textClass: 'text-cyan-600 dark:text-cyan-300',
    bgBarClass: 'bg-cyan-500',
    borderClass: 'border-cyan-500/60',
  },
  {
    id: 'papel',
    label: 'Papel',
    x: 192,
    cx: 260,
    strokeHex: '#8B5CF6',
    fillHex: 'rgba(139, 92, 246, 0.22)',
    textClass: 'text-purple-600 dark:text-purple-300',
    bgBarClass: 'bg-purple-500',
    borderClass: 'border-purple-500/60',
  },
  {
    id: 'organicos',
    label: 'Orgánicos',
    x: 356,
    cx: 424,
    strokeHex: '#10B981',
    fillHex: 'rgba(16, 185, 129, 0.22)',
    textClass: 'text-emerald-600 dark:text-emerald-300',
    bgBarClass: 'bg-emerald-500',
    borderClass: 'border-emerald-500/60',
  },
];

export const RecybotMachineSvg: React.FC<RecybotMachineSvgProps> = ({
  stage,
  activeItem,
  routedCategory,
  levels,
  counts,
  statusHeadline,
  statusDetail,
  intakeAcceptsAction = false,
  intakeButtonLabel = 'Colocar aquí',
  onIntakeClick,
  onIntakeDrop,
  onCompartmentClick,
}) => {
  const [dragOver, setDragOver] = useState(false);

  const gateAngle =
    routedCategory === 'plastico'
      ? -34
      : routedCategory === 'organicos'
        ? 34
        : 0;

  const isScanning = stage === 'scanning';
  const isProcessing = stage === 'processing';
  const isRouting = stage === 'routing';
  const isError = stage === 'error';

  const getDropTargetPos = () => {
    if (routedCategory === 'plastico') return { x: 96, y: 248 };
    if (routedCategory === 'papel') return { x: 260, y: 248 };
    if (routedCategory === 'organicos') return { x: 424, y: 248 };
    return { x: 260, y: 128 };
  };

  const dropPos = getDropTargetPos();

  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-[#071026] sm:p-5">
      {/* Machine Telemetry Strip */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 dark:border-slate-800 dark:bg-[#0B1733]">
        <div className="min-w-0">
          <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">
            {statusHeadline}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
            {statusDetail}
          </p>
        </div>
        <span
          className={`shrink-0 rounded-md px-2.5 py-1 text-xs font-semibold ${
            isError
              ? 'bg-rose-100 text-rose-800 dark:bg-rose-500/20 dark:text-rose-300'
              : isScanning || isProcessing || isRouting
                ? 'bg-cyan-100 text-cyan-800 dark:bg-cyan-500/20 dark:text-cyan-300'
                : stage === 'complete'
                  ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300'
                  : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
          }`}
        >
          {stage === 'idle' && 'En espera'}
          {stage === 'inserting' && 'Ingresando'}
          {stage === 'scanning' && 'Escaneando'}
          {stage === 'processing' && 'Procesando'}
          {stage === 'routing' && 'Desviando'}
          {stage === 'complete' && 'Clasificado'}
          {stage === 'error' && 'Alerta'}
        </span>
      </div>

      {/* Interactive Single Intake Drop Zone Bar (Accessible + Drag/Drop) */}
      {intakeAcceptsAction && (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragOver(false);
            const itemId = e.dataTransfer.getData('text/plain');
            if (itemId && onIntakeDrop) {
              onIntakeDrop(itemId);
            }
          }}
          className={`mb-3 flex items-center justify-between gap-3 rounded-xl border-2 border-dashed px-4 py-2.5 transition-colors ${
            dragOver
              ? 'border-cyan-500 bg-cyan-50 dark:bg-cyan-500/15'
              : 'border-blue-400/70 bg-blue-50/70 dark:border-cyan-500/40 dark:bg-slate-900/70'
          }`}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <ArrowDown className="h-4 w-4 shrink-0 text-blue-600 dark:text-cyan-400" />
            <span className="text-xs font-medium text-slate-700 dark:text-slate-200 truncate">
              Abertura superior única: arrastra un residuo aquí o pulsa el botón
            </span>
          </div>
          <button
            type="button"
            onClick={onIntakeClick}
            className="shrink-0 rounded-lg bg-blue-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-blue-700 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400 transition-colors"
          >
            {intakeButtonLabel}
          </button>
        </div>
      )}

      {/* Main Cutaway Machine SVG */}
      <div className="relative mx-auto w-full max-w-[540px]">
        <svg
          viewBox="0 0 520 422"
          role="img"
          aria-label="Diagrama animado de la caneca inteligente RECYBOT AI con abertura única, cámara óptica, compuertas y tres compartimentos"
          className="h-auto w-full select-none"
        >
          <defs>
            <linearGradient id="recybotBodyGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1E293B" />
              <stop offset="100%" stopColor="#0F172A" />
            </linearGradient>
            <linearGradient id="laserGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#06B6D4" stopOpacity="0" />
              <stop offset="50%" stopColor="#22D3EE" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#06B6D4" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Outer Smart Machine Chassis */}
          <rect
            x="12"
            y="34"
            width="496"
            height="378"
            rx="24"
            fill="url(#recybotBodyGrad)"
            stroke="#334155"
            strokeWidth="2.5"
          />

          {/* Top Single Intake Hopper Funnel */}
          <path
            d="M178 12 H342 L318 46 H202 Z"
            fill="#0B1733"
            stroke={stage === 'inserting' ? '#22D3EE' : '#475569'}
            strokeWidth="2.5"
          />
          <rect
            x="206"
            y="43"
            width="108"
            height="8"
            rx="4"
            fill={stage === 'inserting' || isScanning ? '#22D3EE' : '#334155'}
          />
          <text
            x="260"
            y="29"
            textAnchor="middle"
            className="fill-slate-200 text-[10px] font-semibold"
          >
            ABERTURA ÚNICA
          </text>

          {/* Optical Camera & Sensor Inspection Chamber */}
          <rect
            x="160"
            y="62"
            width="200"
            height="94"
            rx="14"
            fill="#050B1A"
            stroke={isScanning ? '#22D3EE' : isError ? '#F43F5E' : '#334155'}
            strokeWidth="2"
          />
          <text x="172" y="79" className="fill-slate-400 text-[9px] font-semibold">
            CÁMARA Y SENSOR ÓPTICO
          </text>

          {/* Left & Right Camera Lens Housings */}
          <rect x="148" y="96" width="16" height="28" rx="4" fill="#1E293B" stroke="#06B6D4" strokeWidth="1.5" />
          <circle cx="156" cy="110" r="4" fill={isScanning ? '#22D3EE' : '#0284C7'} />
          <rect x="356" y="96" width="16" height="28" rx="4" fill="#1E293B" stroke="#06B6D4" strokeWidth="1.5" />
          <circle cx="364" cy="110" r="4" fill={isScanning ? '#22D3EE' : '#0284C7'} />

          {/* Scanning Beam */}
          {isScanning && (
            <g className="animate-recybot-scan">
              <rect x="168" y="106" width="184" height="5" rx="2.5" fill="url(#laserGrad)" />
            </g>
          )}

          {/* Active Item inside Chamber or Routing */}
          {activeItem && (stage === 'inserting' || isScanning || isProcessing || isError) && (
            <g transform="translate(260, 84)">
              <g className="animate-recybot-drop">
                <rect
                  x="-74"
                  y="0"
                  width="148"
                  height="56"
                  rx="10"
                  fill="#0F172A"
                  stroke={isError ? '#F43F5E' : isScanning ? '#22D3EE' : '#8B5CF6'}
                  strokeWidth="1.8"
                />
                <foreignObject x="-68" y="8" width="40" height="40">
                  <div className="flex h-full w-full items-center justify-center">
                    <WasteVisualIcon visualType={activeItem.visualType} className="h-8 w-8" />
                  </div>
                </foreignObject>
                <text x="-22" y="25" className="fill-white text-[9.5px] font-bold">
                  {activeItem.name.length > 16
                    ? `${activeItem.name.slice(0, 15)}…`
                    : activeItem.name}
                </text>
                <text x="-22" y="39" className="fill-cyan-300 text-[8.5px]">
                  {isScanning
                    ? 'Leyendo sensor...'
                    : isProcessing
                      ? 'Evaluando...'
                      : isError
                        ? 'Revisar'
                        : 'Listo'}
                </text>
              </g>
            </g>
          )}

          {!activeItem && (
            <text x="260" y="114" textAnchor="middle" className="fill-slate-500 text-[11px]">
              Esperando residuo en la abertura
            </text>
          )}

          {/* Electronic Control Board (Right Side Module) */}
          <rect
            x="384"
            y="64"
            width="108"
            height="92"
            rx="12"
            fill="#0A142E"
            stroke={isProcessing || isRouting ? '#A855F7' : '#334155'}
            strokeWidth="1.8"
          />
          <text x="394" y="82" className="fill-purple-300 text-[9px] font-semibold">
            CONTROL LÓGICO
          </text>
          <rect
            x="402"
            y="92"
            width="36"
            height="28"
            rx="5"
            fill="#1E1B4B"
            stroke={isProcessing ? '#C084FC' : '#6366F1'}
            strokeWidth="1.5"
          />
          <text x="420" y="110" textAnchor="middle" className="fill-purple-200 text-[9px] font-bold">
            CPU
          </text>
          {/* Signal bus lines from chamber to CPU & down to diverter */}
          <path
            d="M360 110 H384 M420 120 V188 H292"
            fill="none"
            stroke={isProcessing || isRouting ? '#A855F7' : '#334155'}
            strokeWidth="2.5"
            strokeDasharray={isProcessing || isRouting ? '6 4' : undefined}
          />
          {/* LED indicators */}
          <circle cx="456" cy="98" r="4" fill={isScanning ? '#22D3EE' : '#334155'} />
          <circle cx="456" cy="112" r="4" fill={isProcessing ? '#A855F7' : '#334155'} />
          <circle cx="456" cy="126" r="4" fill={stage === 'complete' ? '#10B981' : isError ? '#F43F5E' : '#334155'} />
          <text x="394" y="146" className="fill-slate-400 text-[8.5px]">
            {isProcessing ? 'Clasificando...' : isRouting ? 'Moviendo eje' : 'Bus listo'}
          </text>

          {/* Left Spec Badge inside chassis */}
          <rect x="28" y="64" width="108" height="92" rx="12" fill="#0A142E" stroke="#334155" strokeWidth="1.5" />
          <text x="38" y="82" className="fill-cyan-300 text-[9px] font-semibold">
            FLUJO VIRTUAL
          </text>
          <text x="38" y="101" className="fill-slate-300 text-[8.5px]">
            1. Ingreso único
          </text>
          <text x="38" y="116" className="fill-slate-300 text-[8.5px]">
            2. Lectura óptica
          </text>
          <text x="38" y="131" className="fill-slate-300 text-[8.5px]">
            3. Compuerta móvil
          </text>
          <text x="38" y="146" className="fill-slate-300 text-[8.5px]">
            4. Tres destinos
          </text>

          {/* Chute Guide Tracks from Diverter to 3 Compartments */}
          <path
            d="M260 156 V186 L96 248 V264"
            fill="none"
            stroke={routedCategory === 'plastico' && (isRouting || stage === 'complete') ? '#06B6D4' : '#334155'}
            strokeWidth={routedCategory === 'plastico' && (isRouting || stage === 'complete') ? '5' : '3'}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M260 156 V264"
            fill="none"
            stroke={routedCategory === 'papel' && (isRouting || stage === 'complete') ? '#8B5CF6' : '#334155'}
            strokeWidth={routedCategory === 'papel' && (isRouting || stage === 'complete') ? '5' : '3'}
            strokeLinecap="round"
          />
          <path
            d="M260 156 V186 L424 248 V264"
            fill="none"
            stroke={routedCategory === 'organicos' && (isRouting || stage === 'complete') ? '#10B981' : '#334155'}
            strokeWidth={routedCategory === 'organicos' && (isRouting || stage === 'complete') ? '5' : '3'}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Automatic Diverter Gate Assembly */}
          <circle cx="260" cy="186" r="14" fill="#1E293B" stroke="#64748B" strokeWidth="2" />
          <g
            transform={`translate(260, 186) rotate(${gateAngle})`}
            style={{ transition: 'transform 280ms cubic-bezier(0.16, 1, 0.3, 1)' }}
          >
            <rect x="-5" y="-22" width="10" height="44" rx="5" fill="#38BDF8" />
            <circle cx="0" cy="0" r="4.5" fill="#0F172A" />
          </g>
          <text x="260" y="216" textAnchor="middle" className="fill-slate-400 text-[8.5px] font-semibold">
            COMPUERTA AUTOMÁTICA
          </text>

          {/* Animated Falling Token while Routing */}
          {activeItem && isRouting && routedCategory && (
            <g transform={`translate(${dropPos.x - 16}, ${dropPos.y - 20})`}>
              <g className="animate-recybot-drop">
                <circle
                  cx="16"
                  cy="16"
                  r="17"
                  fill="#0B1733"
                  stroke={
                    routedCategory === 'plastico'
                      ? '#06B6D4'
                      : routedCategory === 'papel'
                        ? '#8B5CF6'
                        : '#10B981'
                  }
                  strokeWidth="2.5"
                />
                <foreignObject x="2" y="2" width="28" height="28">
                  <div className="flex h-full w-full items-center justify-center">
                    <WasteVisualIcon visualType={activeItem.visualType} className="h-6 w-6" />
                  </div>
                </foreignObject>
              </g>
            </g>
          )}

          {/* 3 Visible Compartments */}
          {COMPARTMENTS.map((comp) => {
            const fillPct = levels[comp.id];
            const itemCount = counts[comp.id];
            const barMaxHeight = 82;
            const barHeight = Math.round((fillPct / 100) * barMaxHeight);
            const barY = 382 - barHeight;
            const isHighlighted = routedCategory === comp.id && (isRouting || stage === 'complete');

            return (
              <g key={comp.id}>
                <rect
                  x={comp.x}
                  y="266"
                  width="136"
                  height="130"
                  rx="14"
                  fill="#050B1A"
                  stroke={isHighlighted ? comp.strokeHex : '#334155'}
                  strokeWidth={isHighlighted ? '2.8' : '1.8'}
                />

                {/* Compartment Glass Window */}
                <rect
                  x={comp.x + 12}
                  y="298"
                  width="112"
                  height={barMaxHeight + 4}
                  rx="8"
                  fill="#0B1733"
                  stroke="#1E293B"
                  strokeWidth="1.2"
                />

                {/* Animated Rising Fill Level */}
                {barHeight > 0 && (
                  <rect
                    x={comp.x + 14}
                    y={barY}
                    width="108"
                    height={barHeight}
                    rx="6"
                    fill={comp.strokeHex}
                    fillOpacity="0.65"
                    style={{ transition: 'all 400ms cubic-bezier(0.16, 1, 0.3, 1)' }}
                  />
                )}

                {/* Compartment Header Text */}
                <text
                  x={comp.cx}
                  y="286"
                  textAnchor="middle"
                  fill={comp.strokeHex}
                  className="text-[11px] font-bold"
                >
                  {comp.label.toUpperCase()}
                </text>

                {/* Readout over Glass Window */}
                <text
                  x={comp.cx}
                  y="338"
                  textAnchor="middle"
                  className="fill-white text-[18px] font-bold"
                  style={{ fontVariantNumeric: 'tabular-nums' }}
                >
                  {fillPct}%
                </text>
                <text
                  x={comp.cx}
                  y="358"
                  textAnchor="middle"
                  className="fill-slate-300 text-[10px]"
                  style={{ fontVariantNumeric: 'tabular-nums' }}
                >
                  {itemCount} {itemCount === 1 ? 'residuo' : 'residuos'}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Interactive Compartment Action Strip (accessible buttons below the machine) */}
      <div className="mt-4 grid grid-cols-3 gap-2.5">
        {COMPARTMENTS.map((comp) => {
          const fillPct = levels[comp.id];
          const Icon =
            comp.id === 'plastico' ? Recycle : comp.id === 'papel' ? Package : Leaf;
          const clickable = Boolean(onCompartmentClick);

          if (clickable) {
            return (
              <button
                key={comp.id}
                type="button"
                onClick={() => onCompartmentClick?.(comp.id)}
                className={`flex flex-col items-center justify-center rounded-xl border bg-white px-3 py-2.5 text-center transition-transform active:scale-95 hover:bg-slate-50 dark:bg-[#0B1733] dark:hover:bg-slate-800 ${comp.borderClass}`}
              >
                <div className={`flex items-center gap-1.5 text-xs font-bold ${comp.textClass}`}>
                  <Icon className="h-4 w-4" />
                  <span>{comp.label}</span>
                </div>
                <span className="mt-1 font-mono-num text-xs text-slate-500 dark:text-slate-400">
                  Llenado: {fillPct}%
                </span>
              </button>
            );
          }

          return (
            <div
              key={comp.id}
              className={`rounded-xl border bg-white px-3 py-2.5 dark:bg-[#0B1733] ${comp.borderClass}`}
            >
              <div className={`flex items-center justify-between text-xs font-bold ${comp.textClass}`}>
                <span className="inline-flex items-center gap-1.5">
                  <Icon className="h-3.5 w-3.5" />
                  <span>{comp.label}</span>
                </span>
                <span className="font-mono-num">{fillPct}%</span>
              </div>
              <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                <div
                  className={`h-full transition-all duration-300 ${comp.bgBarClass}`}
                  style={{ width: `${fillPct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Hardware component legend (non-intrusive educational cue) */}
      <div className="mt-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
        <span className="inline-flex items-center gap-1">
          <Eye className="h-3.5 w-3.5 text-cyan-500" />
          <span>Sensor óptico virtual</span>
        </span>
        <span className="inline-flex items-center gap-1">
          <Cpu className="h-3.5 w-3.5 text-purple-500" />
          <span>Lógica de control simulada</span>
        </span>
        <span className="inline-flex items-center gap-1">
          <Recycle className="h-3.5 w-3.5 text-emerald-500" />
          <span>3 compartimentos automáticos</span>
        </span>
      </div>
    </div>
  );
};
