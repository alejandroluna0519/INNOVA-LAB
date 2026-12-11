import type {
  BadgeDefinition,
  CelebrationEvent,
  GameId,
  GamificationState,
  IdeaProposal,
  IdeaRatings,
  LevelDefinition,
} from '../types/innova.ts';
import { normalizeRatings } from './ideaLabLogic.ts';

export const STORAGE_KEY = 'innova_lab_progress_v1';

export const LEVELS: LevelDefinition[] = [
  { level: 1, title: 'Explorador Curioso', minXp: 0, nextXp: 150, accent: 'cyan' },
  { level: 2, title: 'Aprendiz Científico', minXp: 150, nextXp: 350, accent: 'blue' },
  { level: 3, title: 'Investigador Analítico', minXp: 350, nextXp: 650, accent: 'purple' },
  { level: 4, title: 'Arquitecto Tecnológico', minXp: 650, nextXp: 1050, accent: 'emerald' },
  { level: 5, title: 'Estratega Innovador', minXp: 1050, nextXp: 1600, accent: 'blue' },
  { level: 6, title: 'Maestro Innova Lab', minXp: 1600, nextXp: null, accent: 'purple' },
];

export const BADGES: BadgeDefinition[] = [
  {
    id: 'science_spark',
    title: 'Mente Científica',
    description: 'Completa una actividad interactiva en la sección de Ciencia.',
    category: 'Ciencia',
    iconName: 'atom',
    accent: 'cyan',
  },
  {
    id: 'research_rigor',
    title: 'Rigor Investigativo',
    description: 'Resuelve un desafío de toma de decisiones en Investigación.',
    category: 'Investigación',
    iconName: 'microscope',
    accent: 'purple',
  },
  {
    id: 'tech_pioneer',
    title: 'Pionero Tecnológico',
    description: 'Domina las clasificaciones e impactos en Tecnología.',
    category: 'Tecnología',
    iconName: 'cpu',
    accent: 'blue',
  },
  {
    id: 'foster_creator',
    title: 'Genio Creativo',
    description: 'Construye una propuesta usando los 5 pasos de Jack Foster.',
    category: 'Laboratorio de Ideas',
    iconName: 'lightbulb',
    accent: 'emerald',
  },
  {
    id: 'recybot_guardian',
    title: 'Eco-Guardián Recybot',
    description: 'Alcanza al menos 150 puntos en RECYBOT: Misión reciclaje.',
    category: 'Zona de Juegos',
    iconName: 'recycle',
    accent: 'emerald',
  },
  {
    id: 'ceo_strategist',
    title: 'Estratega Corporativo',
    description: 'Completa una gestión en CEO por un día o Maestro del mercadeo.',
    category: 'Zona de Juegos',
    iconName: 'crown',
    accent: 'purple',
  },
  {
    id: 'myth_buster',
    title: 'Detector de Verdades',
    description: 'Supera un reto en Detective científico o ¿Verdad o engaño?.',
    category: 'Zona de Juegos',
    iconName: 'shield',
    accent: 'cyan',
  },
  {
    id: 'visual_mind',
    title: 'Ojo Visionario',
    description: 'Alcanza al menos 120 puntos en Mente Visual: Descifra la Imagen.',
    category: 'Zona de Juegos',
    iconName: 'eye',
    accent: 'cyan',
  },
  {
    id: 'idea_artisan',
    title: 'Alquimista Creativo',
    description: 'Alcanza al menos 120 puntos en Fábrica de ideas.',
    category: 'Zona de Juegos',
    iconName: 'sparkles',
    accent: 'emerald',
  },
  {
    id: 'innova_polymath',
    title: 'Polímata Innova Lab',
    description: 'Alcanza el Nivel 3 y juega al menos 3 minijuegos distintos.',
    category: 'Logro Global',
    iconName: 'trophy',
    accent: 'blue',
  },
];

export function createInitialGamificationState(): GamificationState {
  return {
    xp: 0,
    completedActivities: [],
    unlockedBadges: [],
    highScores: {},
    gamesPlayedCount: 0,
    savedIdeas: [],
    soundEnabled: true,
    reducedMotion: false,
  };
}

export function getLevelForXp(xp: number): LevelDefinition {
  let current = LEVELS[0];
  for (const lvl of LEVELS) {
    if (xp >= lvl.minXp) {
      current = lvl;
    }
  }
  return current;
}

export function getLevelProgressPercent(xp: number): number {
  const level = getLevelForXp(xp);
  if (level.nextXp === null) return 100;
  const span = level.nextXp - level.minXp;
  if (span <= 0) return 100;
  const earnedInLevel = Math.max(0, xp - level.minXp);
  return Math.min(100, Math.round((earnedInLevel / span) * 100));
}

export function completeActivityInState(
  prev: GamificationState,
  params: {
    activityId: string;
    xpReward: number;
    badgeId?: string;
    label: string;
  }
): { nextState: GamificationState; event: CelebrationEvent | null } {
  const alreadyDone = prev.completedActivities.includes(params.activityId);
  const xpEarned = alreadyDone ? 0 : params.xpReward;
  const nextXp = prev.xp + xpEarned;

  const prevLevel = getLevelForXp(prev.xp);
  const nextLevel = getLevelForXp(nextXp);
  const leveledUpTo = nextLevel.level > prevLevel.level ? nextLevel : undefined;

  const nextCompleted = alreadyDone
    ? prev.completedActivities
    : [...prev.completedActivities, params.activityId];

  const nextBadges = [...prev.unlockedBadges];
  let unlockedBadge: BadgeDefinition | undefined;

  if (params.badgeId && !nextBadges.includes(params.badgeId)) {
    const found = BADGES.find((b) => b.id === params.badgeId);
    if (found) {
      nextBadges.push(found.id);
      unlockedBadge = found;
    }
  }

  // Check polymath achievement
  const distinctGamesPlayed = Object.keys(prev.highScores).length;
  if (
    nextLevel.level >= 3 &&
    distinctGamesPlayed >= 3 &&
    !nextBadges.includes('innova_polymath')
  ) {
    nextBadges.push('innova_polymath');
    if (!unlockedBadge) {
      unlockedBadge = BADGES.find((b) => b.id === 'innova_polymath');
    }
  }

  if (alreadyDone && !unlockedBadge) {
    return { nextState: prev, event: null };
  }

  const nextState: GamificationState = {
    ...prev,
    xp: nextXp,
    completedActivities: nextCompleted,
    unlockedBadges: nextBadges,
  };

  return {
    nextState,
    event: {
      id: `evt-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      title: unlockedBadge
        ? `¡Insignia desbloqueada: ${unlockedBadge.title}!`
        : leveledUpTo
          ? `¡Subiste a Nivel ${leveledUpTo.level}!`
          : '¡Actividad completada!',
      subtitle: params.label,
      xpEarned,
      kind: unlockedBadge ? 'achievement' : leveledUpTo ? 'level' : 'saved',
      badgeUnlocked: unlockedBadge,
      leveledUpTo,
    },
  };
}

export function recordGameScoreInState(
  prev: GamificationState,
  params: {
    gameId: GameId;
    score: number;
    gameLabel: string;
    xpBonus?: number;
  }
): { nextState: GamificationState; event: CelebrationEvent | null; isNewRecord: boolean } {
  const prevBest = prev.highScores[params.gameId] ?? 0;
  const isNewRecord = params.score > prevBest;
  const nextHighScores: Partial<Record<GameId, number>> = {
    ...prev.highScores,
    [params.gameId]: Math.max(prevBest, params.score),
  };

  const earnedXp = params.xpBonus ?? Math.max(15, Math.min(80, Math.round(params.score / 5)));
  const nextXp = prev.xp + earnedXp;
  const prevLevel = getLevelForXp(prev.xp);
  const nextLevel = getLevelForXp(nextXp);
  const leveledUpTo = nextLevel.level > prevLevel.level ? nextLevel : undefined;

  const nextBadges = [...prev.unlockedBadges];
  let unlockedBadge: BadgeDefinition | undefined;

  const tryUnlock = (id: string) => {
    if (!nextBadges.includes(id)) {
      const found = BADGES.find((b) => b.id === id);
      if (found) {
        nextBadges.push(id);
        unlockedBadge = found;
      }
    }
  };

  if (params.gameId === 'recybot' && params.score >= 150) {
    tryUnlock('recybot_guardian');
  }
  if ((params.gameId === 'ceo' || params.gameId === 'marketing') && params.score >= 100) {
    tryUnlock('ceo_strategist');
  }
  if ((params.gameId === 'detective' || params.gameId === 'truth-or-myth') && params.score >= 100) {
    tryUnlock('myth_buster');
  }
  if (params.gameId === 'mente-visual' && params.score >= 120) {
    tryUnlock('visual_mind');
  }
  if (params.gameId === 'idea-factory' && params.score >= 120) {
    tryUnlock('idea_artisan');
  }
  if (nextLevel.level >= 3 && Object.keys(nextHighScores).length >= 3) {
    tryUnlock('innova_polymath');
  }

  const nextState: GamificationState = {
    ...prev,
    xp: nextXp,
    highScores: nextHighScores,
    gamesPlayedCount: prev.gamesPlayedCount + 1,
    unlockedBadges: nextBadges,
  };

  const event: CelebrationEvent = {
    id: `game-evt-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
    title: isNewRecord
      ? `¡Nuevo récord en ${params.gameLabel}!`
      : `¡Partida completada en ${params.gameLabel}!`,
    subtitle: unlockedBadge
      ? `Insignia: ${unlockedBadge.title}`
      : `Puntuación registrada: ${params.score} pts`,
    xpEarned: earnedXp,
    kind: unlockedBadge ? 'achievement' : leveledUpTo ? 'level' : 'score',
    badgeUnlocked: unlockedBadge,
    leveledUpTo,
  };

  return { nextState, event, isNewRecord };
}

export function saveIdeaProposalInState(
  prev: GamificationState,
  proposal: IdeaProposal
): { nextState: GamificationState; event: CelebrationEvent } {
  const nextIdeas = [proposal, ...prev.savedIdeas].slice(0, 20);
  const withProposal: GamificationState = {
    ...prev,
    savedIdeas: nextIdeas,
  };

  const { nextState, event } = completeActivityInState(withProposal, {
    activityId: `idea_proposal_${prev.savedIdeas.length === 0 ? 'first' : proposal.id}`,
    xpReward: prev.savedIdeas.length === 0 ? 80 : 40,
    badgeId: 'foster_creator',
    label: `Propuesta guardada: ${proposal.challengeTitle}`,
  });

  return {
    nextState,
    event: event ?? {
      id: `idea-evt-${Date.now()}`,
      title: '¡Propuesta creativa guardada!',
      subtitle: proposal.challengeTitle,
      xpEarned: 40,
    },
  };
}

export function rateIdeaProposalInState(
  prev: GamificationState,
  proposalId: string,
  ratings: IdeaRatings
): { nextState: GamificationState; event: CelebrationEvent | null } {
  const cleanRatings = normalizeRatings(ratings);
  const exists = prev.savedIdeas.some((item) => item.id === proposalId);
  if (!exists) {
    return { nextState: prev, event: null };
  }

  const nextIdeas = prev.savedIdeas.map((item) =>
    item.id === proposalId ? { ...item, ratings: cleanRatings } : item
  );

  const isCompleteRating =
    cleanRatings.creativity > 0 && cleanRatings.utility > 0 && cleanRatings.viability > 0;

  const updatedState: GamificationState = {
    ...prev,
    savedIdeas: nextIdeas,
  };

  if (!isCompleteRating) {
    return { nextState: updatedState, event: null };
  }

  const { nextState, event } = completeActivityInState(updatedState, {
    activityId: `idea_rated_${proposalId}`,
    xpReward: 15,
    label: 'Propuesta evaluada en Creatividad, Utilidad y Viabilidad',
  });

  return { nextState, event };
}

export function loadGamificationFromStorage(storage?: Pick<Storage, 'getItem'>): GamificationState {
  try {
    const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
    if (!store) return createInitialGamificationState();
    const raw = store.getItem(STORAGE_KEY);
    if (!raw) return createInitialGamificationState();
    const parsed = JSON.parse(raw) as Partial<GamificationState>;
    return {
      xp: typeof parsed.xp === 'number' && parsed.xp >= 0 ? parsed.xp : 0,
      completedActivities: Array.isArray(parsed.completedActivities) ? parsed.completedActivities : [],
      unlockedBadges: Array.isArray(parsed.unlockedBadges) ? parsed.unlockedBadges : [],
      highScores: parsed.highScores && typeof parsed.highScores === 'object' ? parsed.highScores : {},
      gamesPlayedCount: typeof parsed.gamesPlayedCount === 'number' ? parsed.gamesPlayedCount : 0,
      savedIdeas: Array.isArray(parsed.savedIdeas) ? parsed.savedIdeas : [],
      soundEnabled: typeof parsed.soundEnabled === 'boolean' ? parsed.soundEnabled : true,
      reducedMotion: typeof parsed.reducedMotion === 'boolean' ? parsed.reducedMotion : false,
    };
  } catch {
    return createInitialGamificationState();
  }
}

export function saveGamificationToStorage(
  state: GamificationState,
  storage?: Pick<Storage, 'setItem'>
): void {
  try {
    const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
    if (!store) return;
    store.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota errors cleanly
  }
}
