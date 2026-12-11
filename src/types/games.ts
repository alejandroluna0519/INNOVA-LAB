export type DifficultyLevel = 'facil' | 'medio' | 'dificil';

export interface DifficultyConfig {
  id: DifficultyLevel;
  label: string;
  lives: number;
  multiplier: number;
  timeBonusPerAction: number;
  summary: string;
}

export interface WordPlacement {
  word: string;
  hint: string;
  cells: Array<{ row: number; col: number }>;
}

export interface WordSearchGridData {
  size: number;
  grid: string[][];
  placements: WordPlacement[];
}

export interface MemoryPairDefinition {
  id: string;
  term: string;
  matchText: string;
  icon: 'atom' | 'microscope' | 'lightbulb' | 'cpu' | 'target' | 'chart' | 'shield' | 'rocket';
  explanation: string;
}

export interface MemoryCard {
  uid: string;
  pairId: string;
  side: 'term' | 'match';
  label: string;
  icon?: MemoryPairDefinition['icon'];
  flipped: boolean;
  matched: boolean;
}

export interface ConnectPairItem {
  id: string;
  leftLabel: string;
  leftSubtitle?: string;
  rightLabel: string;
  explanation: string;
}

export interface WheelSegment {
  id: string;
  label: string;
  color: string;
  challengeTitle: string;
  challengePrompt: string;
  options: Array<{
    label: string;
    correct: boolean;
    explanation: string;
  }>;
}

export interface ClassifyItem {
  id: string;
  label: string;
  categoryId: string;
  explanation: string;
}

export interface ClassifyCategory {
  id: string;
  label: string;
  description: string;
}

export interface OrderStageItem {
  id: string;
  title: string;
  subtitle: string;
  correctOrder: number;
}

export interface SpotErrorHotspot {
  id: string;
  label: string;
  x: number; // SVG viewBox 0..420
  y: number; // SVG viewBox 0..220
  width: number;
  height: number;
  isError: boolean;
  explanation: string;
}

export interface SpotErrorScene {
  id: string;
  title: string;
  prompt: string;
  sceneType: 'lab' | 'ad' | 'dashboard' | 'chart';
  hotspots: SpotErrorHotspot[];
}

export interface FillBlankPuzzle {
  id: string;
  prompt: string;
  segments: string[]; // N+1 text parts around N blanks
  expectedTokens: string[];
  distractorTokens: string[];
  explanation: string;
}

export interface GuessConceptPuzzle {
  id: string;
  answer: string;
  clues: [string, string, string];
  options: string[];
  explanation: string;
}

export interface JumpQuestion {
  id: string;
  prompt: string;
  platforms: Array<{
    label: string;
    correct: boolean;
    explanation: string;
  }>;
}

export interface GameSummaryResult {
  score: number;
  accuracyPercent: number;
  elapsedSeconds: number;
  correctActions: number;
  totalActions: number;
  tierTitle: string;
  difficulty: DifficultyLevel;
}
