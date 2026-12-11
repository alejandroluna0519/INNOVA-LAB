import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import type { DifferenceSceneSpec, DifferenceSpot } from '../../../types/menteVisual.ts';

interface SpotDifferencesSceneSvgProps {
  spec: DifferenceSceneSpec;
  foundIds: string[];
  hintSpotId: string | null;
  onSpotHit: (spot: DifferenceSpot) => void;
  onMissClick: () => void;
}

const renderLabScene = (variant: 'left' | 'right') => (
  <g>
    {/* Background Lab Wall & Shelf */}
    <rect x="0" y="0" width="480" height="300" fill="#0b1733" />
    <rect x="24" y="34" width="180" height="8" rx="3" fill="#334155" />
    <rect x="34" y="14" width="18" height="20" rx="2" fill="#38bdf8" fillOpacity="0.5" />
    <rect x="64" y="12" width="16" height="22" rx="2" fill="#a855f7" fillOpacity="0.5" />
    <rect x="94" y="16" width="22" height="18" rx="2" fill="#fbbf24" fillOpacity="0.45" />

    {/* Lab Bench */}
    <rect x="0" y="210" width="480" height="90" fill="#1e293b" />
    <line x1="0" y1="210" x2="480" y2="210" stroke="#475569" strokeWidth="3" />

    {/* Difference 1: Flask color (cyan left vs emerald right) */}
    <g>
      <path
        d="M98 118 L126 118 L126 144 L152 204 L72 204 L98 144 Z"
        fill="#0f172a"
        stroke="#e2e8f0"
        strokeWidth="3"
      />
      <path
        d="M84 176 L140 176 L149 201 L75 201 Z"
        fill={variant === 'left' ? '#22d3ee' : '#10b981'}
      />
      <circle cx="106" cy="188" r="4" fill="#ffffff" fillOpacity="0.6" />
    </g>

    {/* Difference 2: Microscope illuminated slide missing on right */}
    <g>
      <rect x="228" y="196" width="76" height="14" rx="4" fill="#64748b" />
      <path d="M282 196 C300 178 300 138 280 120" fill="none" stroke="#cbd5e1" strokeWidth="8" strokeLinecap="round" />
      <rect
        x="248"
        y="108"
        width="16"
        height="40"
        rx="3"
        transform="rotate(-22 256 128)"
        fill="#e2e8f0"
        stroke="#38bdf8"
        strokeWidth="2"
      />
      <rect x="236" y="164" width="48" height="7" rx="2" fill="#94a3b8" />
      {variant === 'left' && (
        <rect x="246" y="158" width="28" height="6" rx="2" fill="#38bdf8" />
      )}
    </g>

    {/* Difference 3: Wall clock hands 12:15 vs 12:45 */}
    <g>
      <circle cx="386" cy="66" r="28" fill="#1e293b" stroke="#94a3b8" strokeWidth="3.5" />
      <circle cx="386" cy="66" r="3" fill="#ffffff" />
      <line x1="386" y1="66" x2="386" y2="47" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
      {variant === 'left' ? (
        <line x1="386" y1="66" x2="404" y2="66" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" />
      ) : (
        <line x1="386" y1="66" x2="368" y2="66" stroke="#fbbf24" strokeWidth="2.5" strokeLinecap="round" />
      )}
    </g>

    {/* Static Notebook */}
    <rect x="348" y="182" width="74" height="28" rx="4" fill="#334155" stroke="#64748b" strokeWidth="2" />
    <line x1="360" y1="192" x2="408" y2="192" stroke="#94a3b8" strokeWidth="2.5" />
  </g>
);

const renderOfficeScene = (variant: 'left' | 'right') => (
  <g>
    <rect x="0" y="0" width="480" height="300" fill="#0d1b38" />
    {/* Difference 4: Overhead Desk Lamp Beam */}
    <path d="M52 24 L94 24 L106 46 L40 46 Z" fill="#475569" stroke="#cbd5e1" strokeWidth="2" />
    {variant === 'left' && (
      <polygon points="44,46 102,46 122,102 24,102" fill="#fde047" fillOpacity="0.22" />
    )}

    {/* Desk */}
    <rect x="0" y="218" width="480" height="82" fill="#1e293b" />
    <line x1="0" y1="218" x2="480" y2="218" stroke="#475569" strokeWidth="3" />

    {/* Difference 1: Growth Chart Monitor */}
    <rect x="104" y="76" width="124" height="90" rx="8" fill="#0f172a" stroke="#64748b" strokeWidth="3.5" />
    <rect x="156" y="166" width="20" height="20" fill="#475569" />
    <rect x="134" y="186" width="64" height="8" rx="3" fill="#64748b" />
    <rect x="122" y="132" width="16" height="22" fill="#38bdf8" />
    <rect x="148" y="118" width="16" height="36" fill="#22d3ee" />
    {variant === 'left' ? (
      <>
        <rect x="174" y="96" width="18" height="58" fill="#10b981" />
        <polyline points="122,126 156,112 186,90" fill="none" stroke="#34d399" strokeWidth="3" />
      </>
    ) : (
      <>
        <rect x="174" y="140" width="18" height="14" fill="#f43f5e" />
        <polyline points="122,104 156,120 186,142" fill="none" stroke="#f43f5e" strokeWidth="3" />
      </>
    )}

    {/* Difference 2: Kanban Sticky Notes Board */}
    <rect x="296" y="42" width="144" height="94" rx="8" fill="#172554" stroke="#475569" strokeWidth="2.5" />
    <rect x="310" y="56" width="32" height="24" rx="3" fill="#38bdf8" />
    <rect x="310" y="90" width="32" height="24" rx="3" fill="#a855f7" />
    <rect x="392" y="56" width="32" height="24" rx="3" fill="#34d399" />
    {variant === 'left' && (
      <rect x="350" y="68" width="32" height="26" rx="3" fill="#fbbf24" />
    )}

    {/* Difference 3: Orange Coffee Mug missing on right */}
    <rect x="342" y="182" width="66" height="36" rx="4" fill="#334155" />
    {variant === 'left' && (
      <g>
        <rect x="280" y="186" width="28" height="32" rx="4" fill="#f97316" />
        <path d="M308 194 C320 194 320 212 308 212" fill="none" stroke="#f97316" strokeWidth="4" />
      </g>
    )}
  </g>
);

const renderTechScene = (variant: 'left' | 'right') => (
  <g>
    <rect x="0" y="0" width="480" height="300" fill="#09152e" />

    {/* Optical Arch & Difference 1: Status Sensor Light */}
    <path d="M62 214 L62 66 L124 66" fill="none" stroke="#475569" strokeWidth="10" strokeLinecap="round" />
    <circle cx="92" cy="72" r="12" fill={variant === 'left' ? '#10b981' : '#f59e0b'} stroke="#ffffff" strokeWidth="2" />

    {/* Difference 2: Robotic Arm Head Angle */}
    <rect x="136" y="176" width="44" height="22" rx="4" fill="#64748b" />
    <line x1="158" y1="176" x2="152" y2="118" stroke="#cbd5e1" strokeWidth="12" strokeLinecap="round" />
    {variant === 'left' ? (
      <g>
        <line x1="152" y1="118" x2="210" y2="118" stroke="#38bdf8" strokeWidth="10" strokeLinecap="round" />
        <path d="M210 118 L228 106 M210 118 L228 130" stroke="#e2e8f0" strokeWidth="4" strokeLinecap="round" />
      </g>
    ) : (
      <g>
        <line x1="152" y1="118" x2="196" y2="86" stroke="#38bdf8" strokeWidth="10" strokeLinecap="round" />
        <path d="M196 86 L214 74 M196 86 L216 96" stroke="#e2e8f0" strokeWidth="4" strokeLinecap="round" />
      </g>
    )}

    {/* Conveyor Belt & Difference 3: Microchip Box */}
    <rect x="50" y="218" width="290" height="24" rx="12" fill="#334155" stroke="#64748b" strokeWidth="2.5" />
    <rect x="90" y="192" width="40" height="26" rx="4" fill="#10b981" />
    <rect x="180" y="192" width="40" height="26" rx="4" fill="#8b5cf6" />
    <rect x="262" y="192" width="40" height="26" rx="4" fill="#0ea5e9" />
    {variant === 'left' && (
      <rect x="272" y="199" width="20" height="12" rx="2" fill="#fde047" />
    )}

    {/* Difference 5: Extra Drive Gear under belt */}
    <circle cx="80" cy="248" r="12" fill="#94a3b8" stroke="#0f172a" strokeWidth="3" />
    <circle cx="290" cy="248" r="12" fill="#94a3b8" stroke="#0f172a" strokeWidth="3" />
    {variant === 'left' && (
      <circle cx="138" cy="248" r="12" fill="#38bdf8" stroke="#0f172a" strokeWidth="3" />
    )}

    {/* Difference 4: Server Rack Red Fault LED */}
    <rect x="366" y="64" width="76" height="154" rx="8" fill="#1e293b" stroke="#64748b" strokeWidth="3" />
    <rect x="380" y="82" width="48" height="16" rx="3" fill="#0f172a" />
    <rect x="380" y="110" width="48" height="16" rx="3" fill="#0f172a" />
    <rect x="380" y="138" width="48" height="16" rx="3" fill="#0f172a" />
    <circle cx="392" cy="90" r="4" fill="#10b981" />
    <circle cx="392" cy="118" r="5" fill={variant === 'left' ? '#10b981' : '#ef4444'} />
    <circle cx="392" cy="146" r="4" fill="#38bdf8" />
  </g>
);

export const SpotDifferencesSceneSvg: React.FC<SpotDifferencesSceneSvgProps> = ({
  spec,
  foundIds,
  hintSpotId,
  onSpotHit,
  onMissClick,
}) => {
  const [missFlash, setMissFlash] = useState<'left' | 'right' | null>(null);

  const renderPanel = (variant: 'left' | 'right', label: string) => (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-300">
        <span>{label}</span>
        <span className="font-mono-num text-[11px] text-cyan-600 dark:text-cyan-400">
          {foundIds.length}/{spec.spots.length}
        </span>
      </div>
      <div
        className={`relative overflow-hidden rounded-xl border transition-colors ${
          missFlash === variant
            ? 'border-rose-500 ring-2 ring-rose-500/30'
            : 'border-slate-300 dark:border-slate-700'
        }`}
      >
        <svg
          viewBox="0 0 480 300"
          className="block w-full select-none"
          role="img"
          aria-label={`${spec.title} (${label})`}
        >
          {spec.sceneKey === 'lab-1' && renderLabScene(variant)}
          {spec.sceneKey === 'office-2' && renderOfficeScene(variant)}
          {spec.sceneKey === 'tech-3' && renderTechScene(variant)}

          {/* Background miss-click catcher */}
          <rect
            x="0"
            y="0"
            width="480"
            height="300"
            fill="transparent"
            onClick={() => {
              setMissFlash(variant);
              window.setTimeout(() => setMissFlash(null), 400);
              onMissClick();
            }}
          />

          {/* Interactive Difference Hit Zones */}
          {spec.spots.map((spot) => {
            const found = foundIds.includes(spot.id);
            const hinted = hintSpotId === spot.id && !found;
            return (
              <g key={`${variant}-${spot.id}`}>
                {found && (
                  <circle
                    cx={spot.x}
                    cy={spot.y}
                    r={spot.radius}
                    fill="#10b981"
                    fillOpacity="0.18"
                    stroke="#34d399"
                    strokeWidth="3.5"
                  />
                )}
                {hinted && (
                  <circle
                    cx={spot.x}
                    cy={spot.y}
                    r={spot.radius + 4}
                    fill="none"
                    stroke="#fbbf24"
                    strokeWidth="3"
                    strokeDasharray="6 4"
                  />
                )}
                <circle
                  cx={spot.x}
                  cy={spot.y}
                  r={spot.radius}
                  fill="transparent"
                  className="cursor-pointer focus:outline-none"
                  role="button"
                  tabIndex={0}
                  data-testid={`diff-${variant}-${spot.id}`}
                  aria-label={`${label}: ${found ? spot.label : `zona interactiva ${spot.id}`}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSpotHit(spot);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      e.stopPropagation();
                      onSpotHit(spot);
                    }
                  }}
                />
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {renderPanel('left', 'Imagen A · Escena original')}
        {renderPanel('right', 'Imagen B · Escena modificada')}
      </div>

      {/* Accessible Hit List / Found Log */}
      <div className="flex flex-wrap gap-2">
        {spec.spots.map((spot, idx) => {
          const found = foundIds.includes(spot.id);
          return (
            <div
              key={spot.id}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium ${
                found
                  ? 'border-emerald-500/40 bg-emerald-50 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-200'
                  : 'border-slate-200 bg-slate-50 text-slate-500 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-400'
              }`}
            >
              {found && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />}
              <span>{found ? spot.label : `Diferencia #${idx + 1} por descubrir`}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
