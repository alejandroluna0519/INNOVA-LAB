import React from 'react';
import type { ConceptEmblemId } from '../../utils/ideaLabLogic.ts';

interface ConceptEmblemSvgProps {
  emblem: ConceptEmblemId;
  accent: 'cyan' | 'purple' | 'emerald' | 'blue';
  className?: string;
}

const ACCENT_CLASSES: Record<ConceptEmblemSvgProps['accent'], string> = {
  cyan: 'text-cyan-600 dark:text-cyan-400',
  purple: 'text-purple-600 dark:text-purple-400',
  emerald: 'text-emerald-600 dark:text-emerald-400',
  blue: 'text-blue-600 dark:text-blue-400',
};

export const ConceptEmblemSvg: React.FC<ConceptEmblemSvgProps> = ({
  emblem,
  accent,
  className = 'h-16 w-16',
}) => {
  const colorClass = ACCENT_CLASSES[accent];

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={`${colorClass} ${className}`}
    >
      <rect
        x="4"
        y="4"
        width="56"
        height="56"
        rx="16"
        fill="currentColor"
        fillOpacity="0.1"
        stroke="currentColor"
        strokeOpacity="0.3"
        strokeWidth="1.5"
      />
      {emblem === 'bicycle' && (
        <g stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="19" cy="41" r="8" />
          <circle cx="45" cy="41" r="8" />
          <path d="M19 41l10-16h10l6 16M29 25l-4 16h12" />
          <path d="M39 25h4M24 23h6" />
        </g>
      )}
      {emblem === 'coffee' && (
        <g stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 26h22v12a11 11 0 0 1-22 0V26Z" />
          <path d="M39 29h4a4 4 0 0 1 0 8h-4" />
          <path d="M14 49h28" />
          <path d="M23 18c0-2.5 2-2.5 2-5M29 19c0-2.5 2-2.5 2-5M35 18c0-2.5 2-2.5 2-5" />
        </g>
      )}
      {emblem === 'drone' && (
        <g stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <rect x="25" y="27" width="14" height="10" rx="3" />
          <path d="M18 20l7 7M46 20l-7 7M18 44l7-7M46 44l-7-7" />
          <path d="M12 20h12M40 20h12M12 44h12M40 44h12" />
        </g>
      )}
      {emblem === 'cactus' && (
        <g stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M32 50V17a4 4 0 0 1 8 0v14h4a4 4 0 0 0 4-4v-3a3 3 0 0 1 6 0v3a10 10 0 0 1-10 10h-4v13" />
          <path d="M32 34h-5a9 9 0 0 1-9-9v-2a3 3 0 0 1 6 0v2a3 3 0 0 0 3 3h5" />
          <path d="M21 50h22" />
        </g>
      )}
      {emblem === 'book' && (
        <g stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M32 21c-4-3-11-4-16-2v26c5-2 12-1 16 2 4-3 11-4 16-2V19c-5-2-12-1-16 2Z" />
          <path d="M32 21v26" />
          <path d="M21 26h6M21 32h6M37 26h6M37 32h6" />
        </g>
      )}
      {emblem === 'solar' && (
        <g stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 44l6-22h20l6 22H16Z" />
          <path d="M19 33h26M32 22v22M24 22l-3 22M40 22l3 22" />
          <circle cx="48" cy="15" r="4" />
        </g>
      )}
      {emblem === 'headphones' && (
        <g stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 36v-4a16 16 0 0 1 32 0v4" />
          <rect x="13" y="34" width="7" height="13" rx="3" />
          <rect x="44" y="34" width="7" height="13" rx="3" />
        </g>
      )}
      {emblem === 'umbrella' && (
        <g stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 33a18 18 0 0 1 36 0H14Z" />
          <path d="M32 15v30a4 4 0 0 1-8 0" />
        </g>
      )}
      {emblem === 'vending' && (
        <g stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <rect x="18" y="13" width="28" height="38" rx="4" />
          <rect x="23" y="18" width="13" height="17" rx="2" />
          <path d="M40 20h2M40 26h2M23 43h18" />
        </g>
      )}
      {emblem === 'compass' && (
        <g stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="32" cy="32" r="16" />
          <polygon points="38,26 34,34 26,38 30,30" fill="currentColor" fillOpacity="0.25" />
        </g>
      )}
      {emblem === 'seed' && (
        <g stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M32 48V29" />
          <path d="M32 32c0-9 8-14 15-14 0 8-5 14-15 14Z" fill="currentColor" fillOpacity="0.2" />
          <path d="M32 37c0-7-7-12-13-12 0 7 4 12 13 12Z" fill="currentColor" fillOpacity="0.2" />
          <path d="M23 48h18" />
        </g>
      )}
      {emblem === 'clock' && (
        <g stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 15h24M20 49h24" />
          <path d="M23 15c0 9 9 13 9 17s-9 8-9 17M41 15c0 9-9 13-9 17s9 8 9 17" />
        </g>
      )}
      {emblem === 'backpack' && (
        <g stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M25 20v-3a7 7 0 0 1 14 0v3" />
          <rect x="18" y="20" width="28" height="28" rx="7" />
          <rect x="23" y="32" width="18" height="10" rx="3" />
        </g>
      )}
      {emblem === 'mirror' && (
        <g stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <rect x="20" y="13" width="24" height="34" rx="12" />
          <path d="M26 24l8-6M25 32l12-9M23 50h18" />
        </g>
      )}
      {emblem === 'honeycomb' && (
        <g stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="32,14 40,19 40,28 32,33 24,28 24,19" />
          <polygon points="24,28 32,33 32,42 24,47 16,42 16,33" />
          <polygon points="40,28 48,33 48,42 40,47 32,42 32,33" />
        </g>
      )}
      {emblem === 'rocket' && (
        <g stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M32 13c7 6 10 14 10 23l-10 5-10-5c0-9 3-17 10-23Z" />
          <circle cx="32" cy="27" r="3" />
          <path d="M22 33l-5 5v6l5-3M42 33l5 5v6l-5-3M29 45l3 6 3-6" />
        </g>
      )}
    </svg>
  );
};
