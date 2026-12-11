import type {
  MenteVisualSummary,
  MenteVisualUnlocks,
  VisualLevelConfig,
  VisualLevelId,
  VisualMemoryCard,
  VisualMemoryPair,
} from '../types/menteVisual.ts';
import { shuffleArray } from './gameEnginesLogic.ts';

export const MENTE_VISUAL_UNLOCKS_KEY = 'innova_mente_visual_unlocks_v1';

export const VISUAL_LEVELS: Record<VisualLevelId, VisualLevelConfig> = {
  1: {
    id: 1,
    name: 'Nivel 1 – Observador',
    subtitle: 'Objetos reconocibles y escenas iniciales',
    description:
      'Entrena tu observación con imágenes claras, 3 diferencias en laboratorio, parejas visuales directas y memoria de 8 cartas.',
    countdownSeconds: 260,
    maxLives: 5,
    maxHiddenHints: 3,
    hintPenalty: 10,
    memoryMode: 'image-image',
    multiplier: 1,
  },
  2: {
    id: 2,
    name: 'Nivel 2 – Explorador',
    subtitle: 'Ciencia, tecnología y gestión empresarial',
    description:
      'Relaciona herramientas tecnológicas y métodos científicos con 4 diferencias de oficina, secuencias de 5 pasos y memoria de 12 cartas.',
    countdownSeconds: 230,
    maxLives: 4,
    maxHiddenHints: 2,
    hintPenalty: 15,
    memoryMode: 'image-concept',
    multiplier: 1.25,
  },
  3: {
    id: 3,
    name: 'Nivel 3 – Experto visual',
    subtitle: 'Pistas limitadas y máxima agudeza',
    description:
      'Zoom extremo y microcircuitos con máximo 1 pista, 5 diferencias sutiles en planta robótica, lanzamiento de producto y memoria de 16 cartas.',
    countdownSeconds: 200,
    maxLives: 3,
    maxHiddenHints: 1,
    hintPenalty: 20,
    memoryMode: 'image-concept',
    multiplier: 1.5,
  },
};

export function createInitialVisualUnlocks(): MenteVisualUnlocks {
  return {
    maxUnlockedLevel: 1,
    clearedLevels: [],
    bestByLevel: {},
  };
}

export function loadVisualUnlocks(): MenteVisualUnlocks {
  if (typeof window === 'undefined' || !window.localStorage) {
    return createInitialVisualUnlocks();
  }
  try {
    const raw = window.localStorage.getItem(MENTE_VISUAL_UNLOCKS_KEY);
    if (!raw) return createInitialVisualUnlocks();
    const parsed = JSON.parse(raw) as Partial<MenteVisualUnlocks>;
    const maxLvl: VisualLevelId =
      parsed.maxUnlockedLevel === 3 ? 3 : parsed.maxUnlockedLevel === 2 ? 2 : 1;
    const cleared = Array.isArray(parsed.clearedLevels)
      ? parsed.clearedLevels.filter((v): v is VisualLevelId => v === 1 || v === 2 || v === 3)
      : [];
    return {
      maxUnlockedLevel: maxLvl,
      clearedLevels: cleared,
      bestByLevel: parsed.bestByLevel && typeof parsed.bestByLevel === 'object' ? parsed.bestByLevel : {},
    };
  } catch {
    return createInitialVisualUnlocks();
  }
}

export function saveVisualUnlocks(state: MenteVisualUnlocks): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(MENTE_VISUAL_UNLOCKS_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota issues safely
  }
}

export function unlockVisualLevelProgress(
  current: MenteVisualUnlocks,
  clearedLevel: VisualLevelId,
  score: number
): { next: MenteVisualUnlocks; newlyUnlockedLevel: VisualLevelId | null } {
  const prevBest = current.bestByLevel[clearedLevel] ?? 0;
  const nextCleared = current.clearedLevels.includes(clearedLevel)
    ? current.clearedLevels
    : [...current.clearedLevels, clearedLevel];

  let nextMax = current.maxUnlockedLevel;
  let newlyUnlockedLevel: VisualLevelId | null = null;

  if (clearedLevel === 1 && current.maxUnlockedLevel < 2) {
    nextMax = 2;
    newlyUnlockedLevel = 2;
  } else if (clearedLevel === 2 && current.maxUnlockedLevel < 3) {
    nextMax = 3;
    newlyUnlockedLevel = 3;
  }

  return {
    next: {
      maxUnlockedLevel: nextMax,
      clearedLevels: nextCleared,
      bestByLevel: {
        ...current.bestByLevel,
        [clearedLevel]: Math.max(prevBest, score),
      },
    },
    newlyUnlockedLevel,
  };
}

/**
 * Computes score for guessing the hidden image before full reveal.
 * Fewer hints used and higher level earn more points.
 */
export function computeHiddenGuessScore(
  hintsUsed: number,
  level: VisualLevelId,
  hintPenalty: number
): number {
  const base = level === 1 ? 60 : level === 2 ? 75 : 90;
  const raw = base - Math.max(0, hintsUsed) * hintPenalty;
  return Math.max(25, raw);
}

/**
 * Registers a found difference zone without double-counting the same ID.
 */
export function registerDifferenceHit(
  foundIds: string[],
  spotId: string,
  totalSpots: number
): { nextFoundIds: string[]; added: boolean; isComplete: boolean } {
  if (foundIds.includes(spotId)) {
    return {
      nextFoundIds: foundIds,
      added: false,
      isComplete: foundIds.length >= totalSpots,
    };
  }
  const nextFoundIds = [...foundIds, spotId];
  return {
    nextFoundIds,
    added: true,
    isComplete: nextFoundIds.length >= totalSpots,
  };
}

export function buildVisualMemoryDeck(
  pairs: VisualMemoryPair[],
  mode: 'image-image' | 'image-concept',
  seed: number
): VisualMemoryCard[] {
  const cards: VisualMemoryCard[] = [];
  for (const p of pairs) {
    cards.push({
      uid: `${p.id}-a`,
      pairId: p.id,
      cardKind: 'image',
      label: p.label,
      asset: p.asset,
      explanation: p.explanation,
    });
    cards.push({
      uid: `${p.id}-b`,
      pairId: p.id,
      cardKind: mode === 'image-concept' ? 'concept' : 'image',
      label: p.label,
      conceptText: p.conceptText ?? p.label,
      asset: p.asset,
      explanation: p.explanation,
    });
  }
  return shuffleArray(cards, seed);
}

export function evaluateVisualMemoryPair(
  a: VisualMemoryCard,
  b: VisualMemoryCard
): boolean {
  return a.uid !== b.uid && a.pairId === b.pairId;
}

export function evaluateVisualSequence(
  currentIds: string[],
  expectedIds: string[]
): { allCorrect: boolean; exactPositions: number } {
  let exactPositions = 0;
  for (let i = 0; i < expectedIds.length; i++) {
    if (currentIds[i] === expectedIds[i]) exactPositions++;
  }
  return {
    allCorrect: exactPositions === expectedIds.length && expectedIds.length > 0,
    exactPositions,
  };
}

export function computeMenteVisualSummary(params: {
  levelId: VisualLevelId;
  rawScore: number;
  correctActions: number;
  totalActions: number;
  elapsedSeconds: number;
  countdownRemaining: number;
  livesRemaining: number;
  newlyUnlockedLevel: VisualLevelId | null;
}): MenteVisualSummary {
  const cfg = VISUAL_LEVELS[params.levelId];
  const accuracyPercent =
    params.totalActions > 0
      ? Math.min(100, Math.round((params.correctActions / params.totalActions) * 100))
      : 0;

  const speedBonus =
    params.livesRemaining > 0 && params.countdownRemaining > 0
      ? Math.round(params.countdownRemaining * 0.35)
      : 0;
  const lifeBonus = Math.max(0, params.livesRemaining) * 15;
  const finalScore = Math.round((params.rawScore + speedBonus + lifeBonus) * cfg.multiplier);

  return {
    levelId: params.levelId,
    levelName: cfg.name,
    score: Math.max(0, finalScore),
    accuracyPercent,
    elapsedSeconds: Math.max(0, params.elapsedSeconds),
    speedBonus,
    correctActions: params.correctActions,
    totalActions: params.totalActions,
    newlyUnlockedLevel: params.newlyUnlockedLevel,
  };
}
