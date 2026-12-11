import React from 'react';
import type { RecybotWasteItem } from '../../../types/recybot.ts';

interface WasteVisualIconProps {
  visualType: RecybotWasteItem['visualType'];
  className?: string;
}

export const WasteVisualIcon: React.FC<WasteVisualIconProps> = ({
  visualType,
  className = 'h-10 w-10',
}) => {
  switch (visualType) {
    case 'bottle':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect x="20" y="5" width="8" height="4" rx="1.5" className="fill-cyan-500" />
          <path
            d="M19 9h10l3 6v22a4 4 0 0 1-4 4H20a4 4 0 0 1-4-4V15l3-6Z"
            className="fill-cyan-400/25 stroke-cyan-500"
            strokeWidth="2"
          />
          <rect x="17" y="21" width="14" height="8" rx="1.5" className="fill-blue-500/35 stroke-cyan-400" strokeWidth="1.2" />
          <path d="M21 15h6" className="stroke-cyan-300" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'container':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect x="11" y="12" width="26" height="5" rx="2" className="fill-cyan-500/40 stroke-cyan-500" strokeWidth="2" />
          <path d="M14 17h20l-2.5 21a3 3 0 0 1-3 2.5h-9a3 3 0 0 1-3-2.5L14 17Z" className="fill-sky-400/20 stroke-cyan-500" strokeWidth="2" />
          <path d="M18 25h12" className="stroke-cyan-400" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'cup':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path d="M27 7l3 7" className="stroke-blue-400" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="13" y="13" width="22" height="4" rx="2" className="fill-cyan-500/40 stroke-cyan-500" strokeWidth="2" />
          <path d="M15 17h18l-2.5 23h-13L15 17Z" className="fill-cyan-400/20 stroke-cyan-500" strokeWidth="2" />
        </svg>
      );
    case 'bag':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M17 15V10a3 3 0 0 1 3-3h0a3 3 0 0 1 3 3v5M25 15v-5a3 3 0 0 1 3-3h0a3 3 0 0 1 3 3v5"
            className="stroke-cyan-500"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M13 15h22l2 22a4 4 0 0 1-4 4H15a4 4 0 0 1-4-4l2-22Z"
            className="fill-cyan-400/20 stroke-cyan-500"
            strokeWidth="2"
          />
          <path d="M19 25c2 2 8 2 10 0" className="stroke-cyan-400" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'box':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path d="M9 17l15-7 15 7v16l-15 7-15-7V17Z" className="fill-purple-500/20 stroke-purple-500" strokeWidth="2" strokeLinejoin="round" />
          <path d="M9 17l15 7 15-7M24 24v16" className="stroke-purple-400" strokeWidth="2" strokeLinejoin="round" />
          <path d="M16 13.5l15 7" className="stroke-purple-300" strokeWidth="1.8" />
        </svg>
      );
    case 'newspaper':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect x="9" y="10" width="26" height="28" rx="3" className="fill-purple-500/20 stroke-purple-500" strokeWidth="2" />
          <path d="M35 16h4v18a4 4 0 0 1-4 4" className="stroke-purple-400" strokeWidth="2" />
          <rect x="14" y="15" width="16" height="6" rx="1" className="fill-purple-400/40" />
          <path d="M14 26h16M14 31h11" className="stroke-purple-400" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'notebook':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect x="12" y="8" width="24" height="32" rx="3" className="fill-purple-500/20 stroke-purple-500" strokeWidth="2" />
          <path d="M18 8v32M22 17h9M22 23h9M22 29h6" className="stroke-purple-400" strokeWidth="2" strokeLinecap="round" />
          <circle cx="12" cy="14" r="1.5" className="fill-purple-400" />
          <circle cx="12" cy="24" r="1.5" className="fill-purple-400" />
          <circle cx="12" cy="34" r="1.5" className="fill-purple-400" />
        </svg>
      );
    case 'tube':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <ellipse cx="24" cy="13" rx="10" ry="4" className="fill-purple-500/30 stroke-purple-500" strokeWidth="2" />
          <path d="M14 13v22c0 2.2 4.5 4 10 4s10-1.8 10-4V13" className="fill-purple-500/15 stroke-purple-500" strokeWidth="2" />
          <ellipse cx="24" cy="13" rx="4.5" ry="1.8" className="fill-slate-900/40 stroke-purple-300" strokeWidth="1.2" />
        </svg>
      );
    case 'fruit':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M15 33c10 3 20-5 21-18-3 1-6 0-8-3-1 9-7 15-15 16-2 1-1 4 2 5Z"
            className="fill-emerald-500/25 stroke-emerald-500"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="17" cy="21" r="6" className="fill-emerald-400/25 stroke-emerald-400" strokeWidth="1.8" />
        </svg>
      );
    case 'coffee':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path d="M10 35c2-9 7-14 14-14s12 5 14 14H10Z" className="fill-emerald-500/25 stroke-emerald-500" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="19" cy="15" r="2" className="fill-emerald-400" />
          <circle cx="25" cy="12" r="2.2" className="fill-emerald-500" />
          <circle cx="29" cy="17" r="1.8" className="fill-emerald-300" />
        </svg>
      );
    case 'leaves':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M13 35C13 20 23 11 36 11c0 13-8 24-23 24Z"
            className="fill-emerald-500/25 stroke-emerald-500"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M12 36c6-7 12-13 21-19" className="stroke-emerald-400" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'veggie':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M24 14c-7 0-12 5-12 12 0 7 5 12 12 12s12-5 12-12c0-7-5-12-12-12Z"
            className="fill-emerald-500/25 stroke-emerald-500"
            strokeWidth="2"
          />
          <path d="M24 14c0-4 3-6 6-7M24 14c-2-3-5-5-8-5" className="stroke-emerald-400" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
  }
};
