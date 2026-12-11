export type VisualLevelId = 1 | 2 | 3;

export type VisualModalityId =
  | 'hidden'
  | 'differences'
  | 'match'
  | 'intruder'
  | 'sequence'
  | 'memory';

export type VisualIllustrationId =
  | 'microscope'
  | 'telescope'
  | 'magnifying-glass'
  | 'flask-reaction'
  | 'dna-helix'
  | 'magnet-field'
  | 'solar-panel'
  | 'wind-turbine'
  | 'battery-cell'
  | 'oil-barrel'
  | 'drone-sensor'
  | 'microchip'
  | 'printer-3d'
  | 'robot-arm'
  | 'cloud-network'
  | 'gutenberg-press'
  | 'steam-engine'
  | 'lightbulb-idea'
  | 'kanban-board'
  | 'sales-funnel'
  | 'calculator-finance'
  | 'seed-sprout'
  | 'coffee-cup'
  | 'rocket-launch';

export type VisualAsset =
  | {
      kind: 'photo';
      src: string;
      alt: string;
      caption?: string;
    }
  | {
      kind: 'illustration';
      sceneId: VisualIllustrationId;
      alt: string;
      accent?: 'cyan' | 'purple' | 'emerald' | 'blue' | 'amber';
    };

export interface HiddenImageChallenge {
  id: string;
  level: VisualLevelId;
  category: string;
  asset: VisualAsset;
  revealMode: 'pixel' | 'blur' | 'zoom';
  targetName: string;
  clues: string[];
  options: string[];
  explanation: string;
}

export interface DifferenceSpot {
  id: string;
  label: string;
  x: number; // SVG viewBox X (0..480)
  y: number; // SVG viewBox Y (0..300)
  radius: number;
  explanation: string;
}

export interface DifferenceSceneSpec {
  id: string;
  level: VisualLevelId;
  sceneKey: 'lab-1' | 'office-2' | 'tech-3';
  title: string;
  subtitle: string;
  spots: DifferenceSpot[];
}

export interface ImageConceptPair {
  id: string;
  asset: VisualAsset;
  conceptTitle: string;
  conceptDescription: string;
  explanation: string;
}

export interface ImageConceptRound {
  id: string;
  level: VisualLevelId;
  title: string;
  instruction: string;
  pairs: ImageConceptPair[];
}

export interface IntruderItem {
  id: string;
  label: string;
  asset: VisualAsset;
  isIntruder: boolean;
}

export interface IntruderRound {
  id: string;
  level: VisualLevelId;
  title: string;
  prompt: string;
  items: IntruderItem[];
  explanation: string;
}

export interface VisualSequenceStep {
  id: string;
  title: string;
  detail: string;
  asset: VisualAsset;
  correctOrder: number;
}

export interface VisualSequenceRound {
  id: string;
  level: VisualLevelId;
  title: string;
  instruction: string;
  steps: VisualSequenceStep[];
  explanation: string;
}

export interface VisualMemoryPair {
  id: string;
  label: string;
  conceptText?: string;
  asset: VisualAsset;
  explanation: string;
}

export interface VisualMemoryCard {
  uid: string;
  pairId: string;
  cardKind: 'image' | 'concept';
  label: string;
  conceptText?: string;
  asset: VisualAsset;
  explanation: string;
}

export interface VisualLevelConfig {
  id: VisualLevelId;
  name: string;
  subtitle: string;
  description: string;
  countdownSeconds: number;
  maxLives: number;
  maxHiddenHints: number;
  hintPenalty: number;
  memoryMode: 'image-image' | 'image-concept';
  multiplier: number;
}

export interface MenteVisualUnlocks {
  maxUnlockedLevel: VisualLevelId;
  clearedLevels: VisualLevelId[];
  bestByLevel: Partial<Record<VisualLevelId, number>>;
}

export interface MenteVisualSummary {
  levelId: VisualLevelId;
  levelName: string;
  score: number;
  accuracyPercent: number;
  elapsedSeconds: number;
  speedBonus: number;
  correctActions: number;
  totalActions: number;
  newlyUnlockedLevel: VisualLevelId | null;
}
