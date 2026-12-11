import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateIdeaLabPoints,
  computeLabStatsFromIdeas,
  CONCEPT_POOL_LEFT,
  CONCEPT_POOL_RIGHT,
  evaluateIdeaRatings,
  GENERATOR_CONDITIONS,
  GENERATOR_PROBLEMS,
  GENERATOR_PRODUCTS,
  pickRandomActivityMode,
  rollGeneratorCombo,
} from './ideaLabLogic.ts';
import type { IdeaProposal } from '../types/innova.ts';

test('rollGeneratorCombo respects locked slots and changes unlocked slots', () => {
  const initial = {
    product: GENERATOR_PRODUCTS[0],
    problem: GENERATOR_PROBLEMS[0],
    condition: GENERATOR_CONDITIONS[0],
  };

  const rolled = rollGeneratorCombo(initial, { product: true, problem: false, condition: true });
  assert.equal(rolled.product.id, initial.product.id);
  assert.equal(rolled.condition.id, initial.condition.id);
  assert.notEqual(rolled.problem.id, initial.problem.id);
});

test('evaluateIdeaRatings handles unrated, partial, and complete 3-axis scores', () => {
  assert.equal(evaluateIdeaRatings(undefined).isComplete, false);
  assert.equal(evaluateIdeaRatings({ creativity: 0, utility: 0, viability: 0 }).hasAnyRating, false);

  const partial = evaluateIdeaRatings({ creativity: 4, utility: 0, viability: 0 });
  assert.equal(partial.hasAnyRating, true);
  assert.equal(partial.isComplete, false);
  assert.equal(partial.average, 4);

  const high = evaluateIdeaRatings({ creativity: 5, utility: 5, viability: 4 });
  assert.equal(high.isComplete, true);
  assert.equal(high.average, 4.7);
  assert.equal(high.percent, 94);
  assert.equal(high.verdict, 'Alto potencial innovador');
});

test('calculateIdeaLabPoints awards sprint and depth bonuses accurately', () => {
  const normal = calculateIdeaLabPoints({
    mode: 'generator',
    timedActive: false,
    timeLeftSeconds: 0,
    ideaLength: 40,
  });
  assert.equal(normal.base, 50);
  assert.equal(normal.sprintBonus, 0);
  assert.equal(normal.depthBonus, 0);
  assert.equal(normal.total, 50);

  const sprintRich = calculateIdeaLabPoints({
    mode: 'impossible',
    timedActive: true,
    timeLeftSeconds: 32,
    ideaLength: 90,
  });
  assert.equal(sprintRich.base, 65);
  assert.equal(sprintRich.sprintBonus, 25);
  assert.equal(sprintRich.depthBonus, 15);
  assert.equal(sprintRich.total, 105);
});

test('computeLabStatsFromIdeas unlocks recognitions and computes rank & quality average', () => {
  const sampleIdeas: IdeaProposal[] = [
    {
      id: 'i1',
      createdAt: '2026-12-09T10:00:00.000Z',
      activityMode: 'generator',
      challengeTitle: 'Mochila solar',
      problemDefinition: 'Problema A',
      gatheredInsights: 'Insumo A',
      lateralTrigger: 'Condición A',
      coreIdea: 'Idea A',
      restReflection: 'Reflexión A',
      actionPlan: 'Plan A',
      targetAudience: 'Estudiantes',
      timedBonus: true,
      earnedPoints: 90,
      ratings: { creativity: 5, utility: 4, viability: 4 },
    },
    {
      id: 'i2',
      createdAt: '2026-12-09T10:05:00.000Z',
      activityMode: 'impossible',
      challengeTitle: 'Hotel Mirador Cero',
      problemDefinition: 'Problema B',
      gatheredInsights: 'Insumo B',
      lateralTrigger: 'Condición B',
      coreIdea: 'Idea B',
      restReflection: 'Reflexión B',
      actionPlan: 'Plan B',
      targetAudience: 'Empresas remotas',
      earnedPoints: 65,
      ratings: { creativity: 4, utility: 5, viability: 5 },
    },
  ];

  const stats = computeLabStatsFromIdeas(sampleIdeas);
  assert.equal(stats.ratedCount, 2);
  assert.equal(stats.totalPoints, 90 + 15 + 65 + 15);
  assert.equal(stats.rank.title, 'Explorador Lateral');
  assert.ok(stats.unlockedRecognitions.includes('first_spark'));
  assert.ok(stats.unlockedRecognitions.includes('combo_alchemist'));
  assert.ok(stats.unlockedRecognitions.includes('lateral_solver'));
  assert.ok(stats.unlockedRecognitions.includes('sprint_thinker'));
  assert.ok(stats.unlockedRecognitions.includes('idea_critic'));
  assert.ok(!stats.unlockedRecognitions.includes('foster_architect'));
  assert.equal(stats.averageQuality, 4.5);
});

test('pickRandomActivityMode avoids repeating current mode and pools are non-empty', () => {
  assert.ok(CONCEPT_POOL_LEFT.length >= 8);
  assert.ok(CONCEPT_POOL_RIGHT.length >= 8);
  for (let i = 0; i < 10; i++) {
    assert.notEqual(pickRandomActivityMode('combine'), 'combine');
  }
});
