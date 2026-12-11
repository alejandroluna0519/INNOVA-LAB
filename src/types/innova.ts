export type SectionId =
  | 'inicio'
  | 'ciencia'
  | 'investigacion'
  | 'tecnologia'
  | 'ideas'
  | 'actualidad'
  | 'juegos';

export type NewsOrigin = 'Colombia' | 'Internacional';

export type NewsTopic =
  | 'Gestión empresarial'
  | 'Mercadeo'
  | 'Inteligencia artificial'
  | 'Transformación digital'
  | 'Emprendimiento'
  | 'Comercio electrónico'
  | 'Innovación'
  | 'Comportamiento del consumidor';

export interface NewsItem {
  id: string;
  title: string;
  link: string;
  pubDate: string;
  timestamp: number;
  source: string;
  origin: NewsOrigin;
  topic: NewsTopic;
  summary: string;
  imageUrl?: string;
}

export interface NewsSourceStatus {
  name: string;
  origin: NewsOrigin;
  url: string;
  ok: boolean;
  count: number;
  error?: string;
}

export interface NewsResponse {
  items: NewsItem[];
  sources: NewsSourceStatus[];
  fetchedAt: string;
  hasRecentNews: boolean;
}

export type GameId =
  | 'recybot'
  | 'detective'
  | 'idea-factory'
  | 'ceo'
  | 'marketing'
  | 'mente-visual'
  | 'truth-or-myth';

export type IdeaActivityMode =
  | 'generator'
  | 'challenge'
  | 'combine'
  | 'impossible'
  | 'five-steps';

export interface IdeaRatings {
  creativity: number;
  utility: number;
  viability: number;
}

export interface IdeaProposal {
  id: string;
  createdAt: string;
  challengeTitle: string;
  problemDefinition: string;
  gatheredInsights: string;
  lateralTrigger: string;
  coreIdea: string;
  restReflection: string;
  actionPlan: string;
  targetAudience: string;
  activityMode?: IdeaActivityMode;
  promptSummary?: string;
  ideaName?: string;
  timedBonus?: boolean;
  earnedPoints?: number;
  ratings?: IdeaRatings;
}

export interface GamificationState {
  xp: number;
  completedActivities: string[];
  unlockedBadges: string[];
  highScores: Partial<Record<GameId, number>>;
  gamesPlayedCount: number;
  savedIdeas: IdeaProposal[];
  soundEnabled: boolean;
  reducedMotion: boolean;
}

export interface LevelDefinition {
  level: number;
  title: string;
  minXp: number;
  nextXp: number | null;
  accent: 'blue' | 'cyan' | 'purple' | 'emerald';
}

export interface BadgeDefinition {
  id: string;
  title: string;
  description: string;
  category: string;
  iconName:
    | 'atom'
    | 'microscope'
    | 'cpu'
    | 'lightbulb'
    | 'recycle'
    | 'crown'
    | 'shield'
    | 'trophy'
    | 'eye'
    | 'sparkles';
  accent: 'blue' | 'cyan' | 'purple' | 'emerald';
}

export interface CelebrationEvent {
  id: string;
  title: string;
  subtitle: string;
  xpEarned: number;
  kind?: 'achievement' | 'level' | 'score' | 'saved' | 'info';
  badgeUnlocked?: BadgeDefinition;
  leveledUpTo?: LevelDefinition;
}

export interface AuthUser {
  id: string;
  email: string;
  displayName: string;
  createdAt: string;
}

export type AuthModalMode = 'login' | 'register' | 'recover';
