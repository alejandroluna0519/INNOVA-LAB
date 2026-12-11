import React, { useState } from 'react';
import type { VisualAsset, VisualIllustrationId } from '../../../types/menteVisual.ts';

interface VisualArtworkProps {
  asset: VisualAsset;
  className?: string;
  imageClassName?: string;
  style?: React.CSSProperties;
}

const ACCENT_BG: Record<string, { from: string; to: string; stroke: string }> = {
  cyan: { from: '#082f49', to: '#0f172a', stroke: '#22d3ee' },
  purple: { from: '#2e1065', to: '#0f172a', stroke: '#a855f7' },
  emerald: { from: '#064e3b', to: '#0f172a', stroke: '#34d399' },
  blue: { from: '#172554', to: '#0f172a', stroke: '#60a5fa' },
  amber: { from: '#451a03', to: '#0f172a', stroke: '#fbbf24' },
};

const renderIllustrationBody = (sceneId: VisualIllustrationId, stroke: string) => {
  switch (sceneId) {
    case 'microscope':
      return (
        <g>
          <rect x="64" y="132" width="112" height="14" rx="4" fill="#334155" />
          <path d="M138 132 C164 114 166 74 142 54" fill="none" stroke="#94a3b8" strokeWidth="10" strokeLinecap="round" />
          <rect x="104" y="34" width="18" height="48" rx="4" transform="rotate(-24 113 58)" fill="#e2e8f0" stroke={stroke} strokeWidth="2.5" />
          <rect x="86" y="96" width="54" height="8" rx="2" fill="#64748b" />
          <rect x="96" y="92" width="34" height="4" rx="1" fill="#38bdf8" />
          <circle cx="152" cy="78" r="9" fill="#fbbf24" stroke="#0f172a" strokeWidth="2" />
          <ellipse cx="113" cy="120" rx="16" ry="5" fill="#22d3ee" fillOpacity="0.45" />
        </g>
      );
    case 'telescope':
      return (
        <g>
          <circle cx="48" cy="40" r="14" fill="#fde047" fillOpacity="0.22" />
          <circle cx="48" cy="40" r="5" fill="#fde047" />
          <circle cx="190" cy="34" r="3" fill="#ffffff" />
          <circle cx="172" cy="52" r="2" fill="#38bdf8" />
          <line x1="120" y1="88" x2="84" y2="146" stroke="#cbd5e1" strokeWidth="5" strokeLinecap="round" />
          <line x1="120" y1="88" x2="156" y2="146" stroke="#cbd5e1" strokeWidth="5" strokeLinecap="round" />
          <line x1="120" y1="88" x2="120" y2="148" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
          <g transform="rotate(-28 122 72)">
            <rect x="66" y="58" width="108" height="26" rx="5" fill="#e2e8f0" stroke={stroke} strokeWidth="2.5" />
            <rect x="52" y="63" width="18" height="16" rx="3" fill="#38bdf8" />
            <rect x="164" y="65" width="18" height="12" rx="2" fill="#475569" />
          </g>
        </g>
      );
    case 'magnifying-glass':
      return (
        <g>
          <rect x="52" y="34" width="94" height="96" rx="8" fill="#1e293b" stroke="#475569" strokeWidth="2" />
          <line x1="68" y1="54" x2="128" y2="54" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
          <line x1="68" y1="72" x2="112" y2="72" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
          <line x1="68" y1="90" x2="122" y2="90" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
          <line x1="146" y1="98" x2="184" y2="136" stroke="#fbbf24" strokeWidth="11" strokeLinecap="round" />
          <circle cx="122" cy="74" r="34" fill="#22d3ee" fillOpacity="0.18" stroke={stroke} strokeWidth="6" />
          <path d="M104 60 A20 20 0 0 1 124 52" fill="none" stroke="#ffffff" strokeOpacity="0.6" strokeWidth="3" strokeLinecap="round" />
        </g>
      );
    case 'flask-reaction':
      return (
        <g>
          <path d="M104 34 L136 34 L136 60 L170 128 C173 134 168 142 160 142 L80 142 C72 142 67 134 70 128 L104 60 Z" fill="#1e293b" stroke="#e2e8f0" strokeWidth="3" />
          <path d="M84 106 L156 106 L167 128 C169 133 165 138 159 138 L81 138 C75 138 71 133 73 128 Z" fill={stroke} fillOpacity="0.75" />
          <circle cx="106" cy="122" r="5" fill="#ffffff" fillOpacity="0.75" />
          <circle cx="132" cy="116" r="4" fill="#ffffff" fillOpacity="0.65" />
          <circle cx="120" cy="76" r="5" fill={stroke} fillOpacity="0.8" />
          <circle cx="128" cy="54" r="4" fill="#a7f3d0" />
        </g>
      );
    case 'dna-helix':
      return (
        <g>
          <path d="M74 28 C166 56, 74 104, 166 136" fill="none" stroke="#22d3ee" strokeWidth="6" strokeLinecap="round" />
          <path d="M166 28 C74 56, 166 104, 74 136" fill="none" stroke="#a855f7" strokeWidth="6" strokeLinecap="round" />
          {[42, 62, 82, 102, 122].map((y, idx) => (
            <line
              key={y}
              x1={idx % 2 === 0 ? 90 : 98}
              y1={y}
              x2={idx % 2 === 0 ? 150 : 142}
              y2={y}
              stroke="#fbbf24"
              strokeWidth="4"
              strokeLinecap="round"
            />
          ))}
        </g>
      );
    case 'magnet-field':
      return (
        <g>
          <path d="M78 44 C46 44, 46 118, 78 118" fill="none" stroke="#38bdf8" strokeDasharray="5 5" strokeWidth="2.5" />
          <path d="M162 44 C194 44, 194 118, 162 118" fill="none" stroke="#38bdf8" strokeDasharray="5 5" strokeWidth="2.5" />
          <path d="M84 44 L84 94 A36 36 0 0 0 156 94 L156 44" fill="none" stroke="#ef4444" strokeWidth="20" strokeLinecap="butt" />
          <path d="M120 130 A36 36 0 0 0 156 94 L156 44" fill="none" stroke="#3b82f6" strokeWidth="20" strokeLinecap="butt" />
          <rect x="74" y="34" width="20" height="16" rx="2" fill="#e2e8f0" />
          <rect x="146" y="34" width="20" height="16" rx="2" fill="#e2e8f0" />
        </g>
      );
    case 'solar-panel':
      return (
        <g>
          <circle cx="186" cy="40" r="16" fill="#fbbf24" />
          <polygon points="48,118 82,56 178,56 150,118" fill="#1d4ed8" stroke="#93c5fd" strokeWidth="3" />
          <line x1="65" y1="87" x2="164" y2="87" stroke="#93c5fd" strokeWidth="2" />
          <line x1="108" y1="56" x2="82" y2="118" stroke="#93c5fd" strokeWidth="2" />
          <line x1="142" y1="56" x2="116" y2="118" stroke="#93c5fd" strokeWidth="2" />
          <rect x="108" y="118" width="12" height="22" fill="#64748b" />
          <rect x="88" y="138" width="52" height="8" rx="3" fill="#94a3b8" />
        </g>
      );
    case 'wind-turbine':
      return (
        <g>
          <rect x="116" y="72" width="8" height="72" rx="3" fill="#e2e8f0" />
          <rect x="96" y="140" width="48" height="8" rx="3" fill="#64748b" />
          <path d="M120 72 L120 26 C126 36 126 56 120 72 Z" fill="#f8fafc" stroke={stroke} strokeWidth="2" />
          <path d="M120 72 L162 96 C150 100 134 88 120 72 Z" fill="#f8fafc" stroke={stroke} strokeWidth="2" />
          <path d="M120 72 L78 96 C90 100 106 88 120 72 Z" fill="#f8fafc" stroke={stroke} strokeWidth="2" />
          <circle cx="120" cy="72" r="7" fill={stroke} />
        </g>
      );
    case 'battery-cell':
      return (
        <g>
          <rect x="74" y="42" width="92" height="96" rx="12" fill="#1e293b" stroke="#94a3b8" strokeWidth="3" />
          <rect x="104" y="30" width="32" height="12" rx="4" fill="#94a3b8" />
          <rect x="84" y="54" width="72" height="74" rx="8" fill="#10b981" fillOpacity="0.22" />
          <polygon points="126,64 102,94 118,94 112,120 138,88 122,88" fill="#34d399" />
        </g>
      );
    case 'oil-barrel':
      return (
        <g>
          <rect x="82" y="34" width="76" height="106" rx="10" fill="#334155" stroke="#94a3b8" strokeWidth="3" />
          <line x1="80" y1="64" x2="160" y2="64" stroke="#64748b" strokeWidth="6" />
          <line x1="80" y1="108" x2="160" y2="108" stroke="#64748b" strokeWidth="6" />
          <path d="M120 74 C128 84 132 92 120 100 C108 92 112 84 120 74 Z" fill="#f59e0b" />
        </g>
      );
    case 'drone-sensor':
      return (
        <g>
          <line x1="68" y1="62" x2="172" y2="62" stroke="#94a3b8" strokeWidth="6" strokeLinecap="round" />
          <ellipse cx="68" cy="52" rx="26" ry="5" fill="#38bdf8" fillOpacity="0.7" />
          <ellipse cx="172" cy="52" rx="26" ry="5" fill="#38bdf8" fillOpacity="0.7" />
          <rect x="94" y="56" width="52" height="22" rx="8" fill="#e2e8f0" />
          <circle cx="120" cy="88" r="14" fill="#0f172a" stroke="#22d3ee" strokeWidth="3" />
          <circle cx="120" cy="88" r="6" fill="#22d3ee" />
          <path d="M98 78 L86 116 M142 78 L154 116" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
        </g>
      );
    case 'microchip':
      return (
        <g>
          {[56, 76, 96, 116].map((p) => (
            <g key={p} stroke="#fbbf24" strokeWidth="3">
              <line x1="48" y1={p} x2="76" y2={p} />
              <line x1="164" y1={p} x2="192" y2={p} />
            </g>
          ))}
          {[90, 110, 130, 150].map((p) => (
            <g key={p} stroke="#fbbf24" strokeWidth="3">
              <line x1={p} y1="24" x2={p} y2="48" />
              <line x1={p} y1="124" x2={p} y2="148" />
            </g>
          ))}
          <rect x="76" y="48" width="88" height="76" rx="10" fill="#1e293b" stroke={stroke} strokeWidth="3" />
          <rect x="96" y="66" width="48" height="40" rx="4" fill="#38bdf8" fillOpacity="0.25" stroke="#fbbf24" strokeWidth="2" />
        </g>
      );
    case 'printer-3d':
      return (
        <g>
          <rect x="64" y="32" width="112" height="106" rx="8" fill="none" stroke="#94a3b8" strokeWidth="4" />
          <line x1="64" y1="62" x2="176" y2="62" stroke="#64748b" strokeWidth="4" />
          <rect x="108" y="54" width="24" height="22" rx="3" fill={stroke} />
          <polygon points="120,76 115,86 125,86" fill="#fbbf24" />
          <polygon points="94,126 120,94 146,126" fill="#38bdf8" fillOpacity="0.85" />
          <rect x="78" y="126" width="84" height="8" rx="2" fill="#475569" />
        </g>
      );
    case 'robot-arm':
      return (
        <g>
          <rect x="70" y="124" width="60" height="18" rx="5" fill="#64748b" />
          <line x1="100" y1="124" x2="86" y2="74" stroke="#e2e8f0" strokeWidth="12" strokeLinecap="round" />
          <line x1="86" y1="74" x2="142" y2="54" stroke={stroke} strokeWidth="10" strokeLinecap="round" />
          <circle cx="86" cy="74" r="9" fill="#fbbf24" />
          <path d="M142 54 L162 44 M142 54 L162 66" stroke="#cbd5e1" strokeWidth="5" strokeLinecap="round" />
          <rect x="158" y="88" width="26" height="26" rx="4" fill="#34d399" fillOpacity="0.85" />
        </g>
      );
    case 'cloud-network':
      return (
        <g>
          <path d="M74 96 A22 22 0 0 1 88 54 A28 28 0 0 1 142 52 A22 22 0 0 1 164 96 Z" fill="#1e293b" stroke={stroke} strokeWidth="3.5" />
          <line x1="120" y1="96" x2="120" y2="122" stroke={stroke} strokeWidth="3" />
          <line x1="94" y1="96" x2="76" y2="128" stroke="#60a5fa" strokeWidth="3" />
          <line x1="146" y1="96" x2="164" y2="128" stroke="#60a5fa" strokeWidth="3" />
          <circle cx="76" cy="130" r="8" fill="#34d399" />
          <circle cx="120" cy="130" r="8" fill="#fbbf24" />
          <circle cx="164" cy="130" r="8" fill="#a855f7" />
        </g>
      );
    case 'gutenberg-press':
      return (
        <g>
          <rect x="66" y="34" width="108" height="106" rx="6" fill="none" stroke="#d97706" strokeWidth="6" />
          <rect x="86" y="96" width="68" height="20" rx="3" fill="#f8fafc" />
          <line x1="120" y1="34" x2="120" y2="90" stroke="#94a3b8" strokeWidth="8" />
          <rect x="94" y="78" width="52" height="12" rx="2" fill="#fbbf24" />
          <line x1="120" y1="56" x2="168" y2="56" stroke="#e2e8f0" strokeWidth="5" strokeLinecap="round" />
        </g>
      );
    case 'steam-engine':
      return (
        <g>
          <circle cx="98" cy="108" r="28" fill="#334155" stroke="#fbbf24" strokeWidth="5" />
          <circle cx="98" cy="108" r="8" fill="#fbbf24" />
          <rect x="132" y="84" width="44" height="38" rx="6" fill="#475569" stroke="#e2e8f0" strokeWidth="2.5" />
          <line x1="98" y1="108" x2="152" y2="104" stroke="#e2e8f0" strokeWidth="5" strokeLinecap="round" />
          <rect x="148" y="54" width="14" height="30" fill="#64748b" />
          <circle cx="154" cy="40" r="8" fill="#cbd5e1" fillOpacity="0.6" />
          <circle cx="166" cy="30" r="10" fill="#cbd5e1" fillOpacity="0.45" />
        </g>
      );
    case 'lightbulb-idea':
      return (
        <g>
          <circle cx="120" cy="68" r="36" fill="#fbbf24" fillOpacity="0.22" />
          <path d="M96 70 A24 24 0 1 1 144 70 C144 84 134 90 132 102 L108 102 C106 90 96 84 96 70 Z" fill="#fde047" stroke="#f59e0b" strokeWidth="3" />
          <rect x="108" y="106" width="24" height="8" rx="3" fill="#94a3b8" />
          <rect x="111" y="116" width="18" height="8" rx="3" fill="#64748b" />
          <line x1="120" y1="22" x2="120" y2="32" stroke="#fde047" strokeWidth="3" strokeLinecap="round" />
          <line x1="76" y1="54" x2="86" y2="58" stroke="#fde047" strokeWidth="3" strokeLinecap="round" />
          <line x1="164" y1="54" x2="154" y2="58" stroke="#fde047" strokeWidth="3" strokeLinecap="round" />
        </g>
      );
    case 'kanban-board':
      return (
        <g>
          <rect x="52" y="34" width="136" height="96" rx="8" fill="#1e293b" stroke="#475569" strokeWidth="2.5" />
          {[62, 102, 142].map((x, idx) => (
            <g key={x}>
              <rect x={x} y="44" width="34" height="76" rx="4" fill="#0f172a" />
              <rect x={x + 4} y="52" width="26" height="14" rx="2" fill={idx === 0 ? '#38bdf8' : idx === 1 ? '#fbbf24' : '#34d399'} />
              {idx < 2 && <rect x={x + 4} y="72" width="26" height="14" rx="2" fill="#a855f7" />}
            </g>
          ))}
        </g>
      );
    case 'sales-funnel':
      return (
        <g>
          <polygon points="62,40 178,40 156,66 84,66" fill="#38bdf8" />
          <polygon points="88,72 152,72 138,98 102,98" fill="#a855f7" />
          <polygon points="106,104 134,104 128,132 112,132" fill="#34d399" />
        </g>
      );
    case 'calculator-finance':
      return (
        <g>
          <rect x="82" y="28" width="76" height="108" rx="10" fill="#1e293b" stroke={stroke} strokeWidth="3" />
          <rect x="92" y="38" width="56" height="22" rx="4" fill="#10b981" fillOpacity="0.3" stroke="#34d399" strokeWidth="1.5" />
          {[72, 92, 112].map((y) =>
            [94, 114, 134].map((x) => (
              <rect key={`${x}-${y}`} x={x} y={y} width="14" height="12" rx="3" fill="#475569" />
            ))
          )}
        </g>
      );
    case 'seed-sprout':
      return (
        <g>
          <ellipse cx="120" cy="130" rx="48" ry="12" fill="#78350f" />
          <path d="M120 126 C120 96, 120 76, 120 62" stroke="#22c55e" strokeWidth="6" strokeLinecap="round" />
          <path d="M120 82 C96 78, 86 58, 102 48 C116 44, 120 64, 120 82 Z" fill="#34d399" />
          <path d="M120 74 C144 68, 154 48, 138 38 C124 34, 120 56, 120 74 Z" fill="#10b981" />
        </g>
      );
    case 'coffee-cup':
      return (
        <g>
          <path d="M84 68 L150 68 L142 122 C140 130 132 134 117 134 C102 134 94 130 92 122 Z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2.5" />
          <path d="M148 76 C168 76, 168 106, 145 106" fill="none" stroke="#f8fafc" strokeWidth="7" strokeLinecap="round" />
          <ellipse cx="117" cy="68" rx="33" ry="7" fill="#78350f" />
          <path d="M104 48 C100 38, 108 32, 104 24 M124 50 C120 40, 128 34, 124 24" fill="none" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
        </g>
      );
    case 'rocket-launch':
      return (
        <g>
          <path d="M120 26 C138 48, 140 84, 132 108 L108 108 C100 84, 102 48, 120 26 Z" fill="#f8fafc" stroke={stroke} strokeWidth="3" />
          <circle cx="120" cy="66" r="10" fill="#38bdf8" />
          <polygon points="108,88 90,112 108,108" fill="#ef4444" />
          <polygon points="132,88 150,112 132,108" fill="#ef4444" />
          <polygon points="112,110 120,138 128,110" fill="#fbbf24" />
        </g>
      );
    default:
      return null;
  }
};

export const VisualArtwork: React.FC<VisualArtworkProps> = ({
  asset,
  className = '',
  imageClassName = '',
  style,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (asset.kind === 'photo' && !imgFailed) {
    return (
      <div className={`relative overflow-hidden bg-slate-900 ${className}`}>
        <img
          src={asset.src}
          alt={asset.alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          style={style}
          className={`h-full w-full object-cover ${imageClassName}`}
        />
      </div>
    );
  }

  const sceneId: VisualIllustrationId =
    asset.kind === 'illustration' ? asset.sceneId : 'microscope';
  const palette =
    ACCENT_BG[asset.kind === 'illustration' && asset.accent ? asset.accent : 'cyan'];

  return (
    <div
      className={`relative overflow-hidden bg-slate-900 ${className}`}
      role="img"
      aria-label={asset.alt}
    >
      <svg
        viewBox="0 0 240 160"
        className={`h-full w-full select-none ${imageClassName}`}
        style={style}
      >
        <defs>
          <linearGradient id={`bg-${sceneId}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={palette.from} />
            <stop offset="100%" stopColor={palette.to} />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="240" height="160" fill={`url(#bg-${sceneId})`} />
        <circle cx="204" cy="28" r="46" fill={palette.stroke} fillOpacity="0.08" />
        {renderIllustrationBody(sceneId, palette.stroke)}
      </svg>
    </div>
  );
};
