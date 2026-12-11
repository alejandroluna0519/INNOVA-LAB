import type {
  DifficultyConfig,
  DifficultyLevel,
  GameSummaryResult,
  MemoryCard,
  MemoryPairDefinition,
  WordPlacement,
  WordSearchGridData,
} from '../types/games.ts';

export const DIFFICULTY_CONFIGS: Record<DifficultyLevel, DifficultyConfig> = {
  facil: {
    id: 'facil',
    label: 'Fácil',
    lives: 5,
    multiplier: 1.0,
    timeBonusPerAction: 25,
    summary: '5 vidas · ritmo pausado · sin presión extrema',
  },
  medio: {
    id: 'medio',
    label: 'Medio',
    lives: 4,
    multiplier: 1.25,
    timeBonusPerAction: 20,
    summary: '4 vidas · más retos y bonificación ×1.25',
  },
  dificil: {
    id: 'dificil',
    label: 'Difícil',
    lives: 3,
    multiplier: 1.5,
    timeBonusPerAction: 15,
    summary: '3 vidas · contrarreloj exigente y bonificación ×1.5',
  },
};

const SPANISH_FILLER_LETTERS = 'ABCDEEFGHIIJLMNNOOPQRSTUVZ';

function createSeededRng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function shuffleArray<T>(items: T[], seed?: number): T[] {
  const copy = [...items];
  const rng = seed !== undefined ? createSeededRng(seed) : Math.random;
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const DIRECTIONS: Array<[number, number]> = [
  [0, 1],   // horizontal right
  [1, 0],   // vertical down
  [1, 1],   // diagonal down-right
  [-1, 1],  // diagonal up-right
];

export function generateWordSearchGrid(
  entries: Array<{ word: string; hint: string }>,
  size: number,
  seed = 42
): WordSearchGridData {
  const rng = createSeededRng(seed);
  const grid: string[][] = Array.from({ length: size }, () =>
    Array.from({ length: size }, () => '')
  );
  const placements: WordPlacement[] = [];

  // Sort longest words first so placement is reliable
  const sorted = [...entries].sort((a, b) => b.word.length - a.word.length);

  for (const entry of sorted) {
    const cleanWord = entry.word.toUpperCase().replace(/[^A-Z]/g, '');
    if (cleanWord.length > size) continue;

    let placed = false;
    const dirs = shuffleArray(DIRECTIONS, Math.floor(rng() * 10000));

    for (let attempt = 0; attempt < 160 && !placed; attempt++) {
      const [dr, dc] = dirs[attempt % dirs.length];
      const startRow = Math.floor(rng() * size);
      const startCol = Math.floor(rng() * size);
      const endRow = startRow + dr * (cleanWord.length - 1);
      const endCol = startCol + dc * (cleanWord.length - 1);

      if (endRow < 0 || endRow >= size || endCol < 0 || endCol >= size) continue;

      let fits = true;
      const cells: Array<{ row: number; col: number }> = [];
      for (let i = 0; i < cleanWord.length; i++) {
        const r = startRow + dr * i;
        const c = startCol + dc * i;
        const existing = grid[r][c];
        if (existing !== '' && existing !== cleanWord[i]) {
          fits = false;
          break;
        }
        cells.push({ row: r, col: c });
      }

      if (fits) {
        cells.forEach((cell, i) => {
          grid[cell.row][cell.col] = cleanWord[i];
        });
        placements.push({ word: cleanWord, hint: entry.hint, cells });
        placed = true;
      }
    }

    // Deterministic fallback scan if random attempts missed
    if (!placed) {
      outer: for (const [dr, dc] of DIRECTIONS) {
        for (let r0 = 0; r0 < size; r0++) {
          for (let c0 = 0; c0 < size; c0++) {
            const rEnd = r0 + dr * (cleanWord.length - 1);
            const cEnd = c0 + dc * (cleanWord.length - 1);
            if (rEnd < 0 || rEnd >= size || cEnd < 0 || cEnd >= size) continue;
            let fits = true;
            const cells: Array<{ row: number; col: number }> = [];
            for (let i = 0; i < cleanWord.length; i++) {
              const r = r0 + dr * i;
              const c = c0 + dc * i;
              if (grid[r][c] !== '' && grid[r][c] !== cleanWord[i]) {
                fits = false;
                break;
              }
              cells.push({ row: r, col: c });
            }
            if (fits) {
              cells.forEach((cell, i) => {
                grid[cell.row][cell.col] = cleanWord[i];
              });
              placements.push({ word: cleanWord, hint: entry.hint, cells });
              placed = true;
              break outer;
            }
          }
        }
      }
    }
  }

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (grid[r][c] === '') {
        const idx = Math.floor(rng() * SPANISH_FILLER_LETTERS.length);
        grid[r][c] = SPANISH_FILLER_LETTERS[idx];
      }
    }
  }

  return { size, grid, placements };
}

export function getLineCells(
  start: { row: number; col: number },
  end: { row: number; col: number }
): Array<{ row: number; col: number }> {
  const dr = end.row - start.row;
  const dc = end.col - start.col;
  if (dr === 0 && dc === 0) return [start];

  const isStraight = dr === 0 || dc === 0 || Math.abs(dr) === Math.abs(dc);
  if (!isStraight) return [];

  const steps = Math.max(Math.abs(dr), Math.abs(dc));
  const stepR = dr === 0 ? 0 : dr / Math.abs(dr);
  const stepC = dc === 0 ? 0 : dc / Math.abs(dc);

  const cells: Array<{ row: number; col: number }> = [];
  for (let i = 0; i <= steps; i++) {
    cells.push({ row: start.row + stepR * i, col: start.col + stepC * i });
  }
  return cells;
}

export function checkWordSearchSelection(
  start: { row: number; col: number },
  end: { row: number; col: number },
  data: WordSearchGridData,
  alreadyFoundWords: string[]
): { matchedWord: string | null; cells: Array<{ row: number; col: number }> } {
  const cells = getLineCells(start, end);
  if (cells.length < 2) return { matchedWord: null, cells: [] };

  const forward = cells.map((c) => data.grid[c.row]?.[c.col] ?? '').join('');
  const backward = [...forward].reverse().join('');

  for (const p of data.placements) {
    if (alreadyFoundWords.includes(p.word)) continue;
    if (forward === p.word || backward === p.word) {
      return { matchedWord: p.word, cells };
    }
  }

  return { matchedWord: null, cells: [] };
}

export function createShuffledMemoryDeck(
  pairs: MemoryPairDefinition[],
  maxPairs: number,
  seed?: number
): MemoryCard[] {
  const selected = pairs.slice(0, maxPairs);
  const rawCards: MemoryCard[] = [];
  for (const pair of selected) {
    rawCards.push({
      uid: `${pair.id}-term`,
      pairId: pair.id,
      side: 'term',
      label: pair.term,
      icon: pair.icon,
      flipped: false,
      matched: false,
    });
    rawCards.push({
      uid: `${pair.id}-match`,
      pairId: pair.id,
      side: 'match',
      label: pair.matchText,
      flipped: false,
      matched: false,
    });
  }
  return shuffleArray(rawCards, seed);
}

export function evaluateMemoryPair(
  cards: MemoryCard[],
  firstUid: string,
  secondUid: string
): { isMatch: boolean; pairId: string | null } {
  if (firstUid === secondUid) return { isMatch: false, pairId: null };
  const first = cards.find((c) => c.uid === firstUid);
  const second = cards.find((c) => c.uid === secondUid);
  if (!first || !second || first.matched || second.matched) {
    return { isMatch: false, pairId: null };
  }
  if (first.pairId === second.pairId && first.side !== second.side) {
    return { isMatch: true, pairId: first.pairId };
  }
  return { isMatch: false, pairId: null };
}

export function validateOrderSequence(
  currentIds: string[],
  expectedOrderIds: string[]
): { correctPositions: number; total: number; isComplete: boolean } {
  const total = expectedOrderIds.length;
  let correctPositions = 0;
  for (let i = 0; i < total; i++) {
    if (currentIds[i] === expectedOrderIds[i]) {
      correctPositions += 1;
    }
  }
  return {
    correctPositions,
    total,
    isComplete: total > 0 && correctPositions === total,
  };
}

export function validateFillBlanks(
  placedTokens: Array<string | null>,
  expectedTokens: string[]
): { slotResults: boolean[]; correctCount: number; allCorrect: boolean } {
  const slotResults = expectedTokens.map((expected, idx) => placedTokens[idx] === expected);
  const correctCount = slotResults.filter(Boolean).length;
  return {
    slotResults,
    correctCount,
    allCorrect: expectedTokens.length > 0 && correctCount === expectedTokens.length,
  };
}

export function computeGameSummary(params: {
  rawScore: number;
  correctActions: number;
  totalActions: number;
  elapsedSeconds: number;
  difficulty: DifficultyLevel;
  remainingLives: number;
}): GameSummaryResult {
  const cfg = DIFFICULTY_CONFIGS[params.difficulty];
  const accuracyPercent =
    params.totalActions > 0
      ? Math.max(0, Math.min(100, Math.round((params.correctActions / params.totalActions) * 100)))
      : 0;

  const lifeBonus = Math.max(0, params.remainingLives) * 10;
  const scaledScore = Math.max(0, Math.round((params.rawScore + lifeBonus) * cfg.multiplier));

  let tierTitle = 'Explorador en Práctica';
  if (accuracyPercent >= 85 && scaledScore >= 160) tierTitle = 'Maestro Innova Lab';
  else if (accuracyPercent >= 65) tierTitle = 'Estratega Destacado';
  else if (accuracyPercent >= 45) tierTitle = 'Investigador en Ascenso';

  return {
    score: scaledScore,
    accuracyPercent,
    elapsedSeconds: Math.max(0, Math.round(params.elapsedSeconds)),
    correctActions: params.correctActions,
    totalActions: params.totalActions,
    tierTitle,
    difficulty: params.difficulty,
  };
}
