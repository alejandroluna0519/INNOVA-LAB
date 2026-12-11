import test from 'node:test';
import assert from 'node:assert/strict';
import {
  completeActivityInState,
  createInitialGamificationState,
  getLevelForXp,
  getLevelProgressPercent,
  loadGamificationFromStorage,
  rateIdeaProposalInState,
  recordGameScoreInState,
  saveGamificationToStorage,
  saveIdeaProposalInState,
} from './gamification.ts';

test('getLevelForXp and progress percent compute level transitions accurately', () => {
  assert.equal(getLevelForXp(0).level, 1);
  assert.equal(getLevelForXp(149).level, 1);
  assert.equal(getLevelForXp(150).level, 2);
  assert.equal(getLevelProgressPercent(75), 50);
  assert.equal(getLevelForXp(2000).level, 6);
  assert.equal(getLevelProgressPercent(2000), 100);
});

test('completeActivityInState awards XP once and unlocks badge', () => {
  const initial = createInitialGamificationState();
  const first = completeActivityInState(initial, {
    activityId: 'science_quiz',
    xpReward: 60,
    badgeId: 'science_spark',
    label: 'Reto de Ciencia',
  });

  assert.equal(first.nextState.xp, 60);
  assert.ok(first.nextState.unlockedBadges.includes('science_spark'));
  assert.ok(first.event !== null);

  // Repeating the same activity should not double-award XP
  const repeat = completeActivityInState(first.nextState, {
    activityId: 'science_quiz',
    xpReward: 60,
    badgeId: 'science_spark',
    label: 'Reto de Ciencia',
  });
  assert.equal(repeat.nextState.xp, 60);
  assert.equal(repeat.event, null);
});

test('recordGameScoreInState tracks high scores and unlocks game badges', () => {
  const initial = createInitialGamificationState();
  const run1 = recordGameScoreInState(initial, {
    gameId: 'recybot',
    score: 180,
    gameLabel: 'RECYBOT',
  });
  assert.equal(run1.isNewRecord, true);
  assert.equal(run1.nextState.highScores.recybot, 180);
  assert.ok(run1.nextState.unlockedBadges.includes('recybot_guardian'));

  const run2 = recordGameScoreInState(run1.nextState, {
    gameId: 'recybot',
    score: 120,
    gameLabel: 'RECYBOT',
  });
  assert.equal(run2.isNewRecord, false);
  assert.equal(run2.nextState.highScores.recybot, 180);
});

test('saveIdeaProposalInState saves proposal and unlocks Jack Foster badge', () => {
  const initial = createInitialGamificationState();
  const res = saveIdeaProposalInState(initial, {
    id: 'idea-1',
    createdAt: '2026-12-09T12:00:00.000Z',
    challengeTitle: 'Embalaje biodegradable',
    problemDefinition: 'Reducir plásticos en envíos urbanos',
    gatheredInsights: 'Fibras de bagazo de caña locales',
    lateralTrigger: 'Combinación forzada con semillas germinables',
    coreIdea: 'Caja compostable con semillas nativas',
    restReflection: 'Simplificar el sellado sin pegantes sintéticos',
    actionPlan: 'Piloto con 50 tiendas locales',
    targetAudience: 'Comercios sostenibles en Colombia',
  });

  assert.equal(res.nextState.savedIdeas.length, 1);
  assert.ok(res.nextState.unlockedBadges.includes('foster_creator'));
  assert.equal(res.nextState.xp, 80);
});

test('storage helpers roundtrip state cleanly', () => {
  const mem = new Map<string, string>();
  const mockStorage = {
    getItem: (k: string) => mem.get(k) ?? null,
    setItem: (k: string, v: string) => { mem.set(k, v); },
  };
  const state = {
    ...createInitialGamificationState(),
    xp: 220,
    unlockedBadges: ['science_spark'],
  };
  saveGamificationToStorage(state, mockStorage);
  const loaded = loadGamificationFromStorage(mockStorage);
  assert.equal(loaded.xp, 220);
  assert.deepEqual(loaded.unlockedBadges, ['science_spark']);
});

test('rateIdeaProposalInState updates ratings and awards evaluation XP once per proposal', () => {
  const initial = createInitialGamificationState();
  const saved = saveIdeaProposalInState(initial, {
    id: 'idea-rate-1',
    createdAt: '2026-12-09T12:00:00.000Z',
    challengeTitle: 'Cafetería vespertina',
    problemDefinition: 'Mesas vacías en la tarde',
    gatheredInsights: 'Lectores cercanos',
    lateralTrigger: 'Clubes silenciosos',
    coreIdea: 'Pase lectura + espresso',
    restReflection: 'Sin app',
    actionPlan: 'Piloto 2 semanas',
    targetAudience: 'Universitarios',
  });

  const partial = rateIdeaProposalInState(saved.nextState, 'idea-rate-1', {
    creativity: 5,
    utility: 0,
    viability: 0,
  });
  assert.equal(partial.event, null);
  assert.equal(partial.nextState.xp, 80);

  const complete = rateIdeaProposalInState(partial.nextState, 'idea-rate-1', {
    creativity: 5,
    utility: 4,
    viability: 4,
  });
  assert.ok(complete.event !== null);
  assert.equal(complete.nextState.xp, 95);
  assert.deepEqual(complete.nextState.savedIdeas[0].ratings, {
    creativity: 5,
    utility: 4,
    viability: 4,
  });

  // Re-rating same proposal updates ratings without double XP
  const reRated = rateIdeaProposalInState(complete.nextState, 'idea-rate-1', {
    creativity: 5,
    utility: 5,
    viability: 5,
  });
  assert.equal(reRated.event, null);
  assert.equal(reRated.nextState.xp, 95);
  assert.equal(reRated.nextState.savedIdeas[0].ratings?.utility, 5);
});

test('recordGameScoreInState unlocks visual_mind and idea_artisan badges and persists reducedMotion', () => {
  const initial = createInitialGamificationState();
  const mv = recordGameScoreInState(initial, {
    gameId: 'mente-visual',
    score: 160,
    gameLabel: 'Mente Visual',
  });
  assert.ok(mv.nextState.unlockedBadges.includes('visual_mind'));

  const idea = recordGameScoreInState(mv.nextState, {
    gameId: 'idea-factory',
    score: 135,
    gameLabel: 'Fábrica de ideas',
  });
  assert.ok(idea.nextState.unlockedBadges.includes('idea_artisan'));

  const mem = new Map<string, string>();
  const mockStorage = {
    getItem: (k: string) => mem.get(k) ?? null,
    setItem: (k: string, v: string) => { mem.set(k, v); },
  };
  saveGamificationToStorage({ ...idea.nextState, reducedMotion: true }, mockStorage);
  const loaded = loadGamificationFromStorage(mockStorage);
  assert.equal(loaded.reducedMotion, true);
});

