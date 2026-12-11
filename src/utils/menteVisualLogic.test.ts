import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildVisualMemoryDeck,
  computeHiddenGuessScore,
  computeMenteVisualSummary,
  createInitialVisualUnlocks,
  evaluateVisualMemoryPair,
  evaluateVisualSequence,
  registerDifferenceHit,
  unlockVisualLevelProgress,
} from './menteVisualLogic';
import type { VisualMemoryPair } from '../types/menteVisual';

test('computeHiddenGuessScore rewards fewer hints and respects minimum floor', () => {
  const noHints = computeHiddenGuessScore(0, 2, 15);
  const twoHints = computeHiddenGuessScore(2, 2, 15);
  const extremeHints = computeHiddenGuessScore(10, 1, 20);

  assert.equal(noHints, 75);
  assert.equal(twoHints, 45);
  assert.equal(extremeHints, 25);
});

test('registerDifferenceHit prevents double-counting the same difference zone', () => {
  const r1 = registerDifferenceHit([], 'spot-1', 3);
  assert.equal(r1.added, true);
  assert.equal(r1.isComplete, false);
  assert.deepEqual(r1.nextFoundIds, ['spot-1']);

  const duplicate = registerDifferenceHit(r1.nextFoundIds, 'spot-1', 3);
  assert.equal(duplicate.added, false);
  assert.deepEqual(duplicate.nextFoundIds, ['spot-1']);

  const r2 = registerDifferenceHit(duplicate.nextFoundIds, 'spot-2', 3);
  const r3 = registerDifferenceHit(r2.nextFoundIds, 'spot-3', 3);
  assert.equal(r3.added, true);
  assert.equal(r3.isComplete, true);
});

test('buildVisualMemoryDeck creates image-image or image-concept pairs and blocks self-match', () => {
  const pairs: VisualMemoryPair[] = [
    {
      id: 'p1',
      label: 'Microscopio',
      conceptText: 'Observa microorganismos y células',
      asset: { kind: 'illustration', sceneId: 'microscope', alt: 'Microscopio' },
      explanation: 'Instrumento óptico.',
    },
    {
      id: 'p2',
      label: 'Dron',
      conceptText: 'Captura datos aéreos con sensores',
      asset: { kind: 'illustration', sceneId: 'drone-sensor', alt: 'Dron' },
      explanation: 'Vehículo autónomo.',
    },
  ];

  const imgDeck = buildVisualMemoryDeck(pairs, 'image-image', 7);
  assert.equal(imgDeck.length, 4);
  assert.ok(imgDeck.every((c) => c.cardKind === 'image'));

  const conceptDeck = buildVisualMemoryDeck(pairs, 'image-concept', 11);
  assert.equal(conceptDeck.length, 4);
  const p1Cards = conceptDeck.filter((c) => c.pairId === 'p1');
  const p2Cards = conceptDeck.filter((c) => c.pairId === 'p2');
  assert.equal(evaluateVisualMemoryPair(p1Cards[0], p1Cards[1]), true);
  assert.equal(evaluateVisualMemoryPair(p1Cards[0], p1Cards[0]), false);
  assert.equal(evaluateVisualMemoryPair(p1Cards[0], p2Cards[0]), false);
});

test('evaluateVisualSequence and unlockVisualLevelProgress handle ordering and level progression', () => {
  const seqBad = evaluateVisualSequence(['b', 'a', 'c'], ['a', 'b', 'c']);
  assert.equal(seqBad.allCorrect, false);
  assert.equal(seqBad.exactPositions, 1);

  const seqGood = evaluateVisualSequence(['a', 'b', 'c'], ['a', 'b', 'c']);
  assert.equal(seqGood.allCorrect, true);

  const init = createInitialVisualUnlocks();
  const afterL1 = unlockVisualLevelProgress(init, 1, 320);
  assert.equal(afterL1.next.maxUnlockedLevel, 2);
  assert.equal(afterL1.newlyUnlockedLevel, 2);

  const afterL2 = unlockVisualLevelProgress(afterL1.next, 2, 460);
  assert.equal(afterL2.next.maxUnlockedLevel, 3);
  assert.equal(afterL2.newlyUnlockedLevel, 3);

  const summary = computeMenteVisualSummary({
    levelId: 2,
    rawScore: 200,
    correctActions: 9,
    totalActions: 10,
    elapsedSeconds: 80,
    countdownRemaining: 100,
    livesRemaining: 3,
    newlyUnlockedLevel: 3,
  });
  assert.equal(summary.accuracyPercent, 90);
  assert.equal(summary.speedBonus, 35);
  assert.ok(summary.score > 200);
});
