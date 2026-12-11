import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ASSEMBLY_COMPONENTS,
  RECYBOT_WASTE_CATALOG,
  applyCompartmentDeposit,
  calculateAccuracyPercent,
  calculateTimedRoundResult,
  classifyTimedPerformance,
  createInitialCounts,
  createInitialLevels,
  evaluateAssemblyPlacement,
  evaluateOperatorPlacement,
} from './recybotLogic.ts';

test('waste catalog covers plastic, paper, and organics cleanly', () => {
  const categories = new Set(RECYBOT_WASTE_CATALOG.map((item) => item.category));
  assert.deepEqual([...categories].sort(), ['organicos', 'papel', 'plastico']);
  assert.equal(RECYBOT_WASTE_CATALOG.length, 12);
});

test('operator placement validates empty selection, full compartment, and mismatches', () => {
  const emptyLevels = createInitialLevels();
  const noSelection = evaluateOperatorPlacement({ item: null, levels: emptyLevels });
  assert.equal(noSelection.ok, false);

  const plasticItem = RECYBOT_WASTE_CATALOG.find((i) => i.category === 'plastico')!;
  const mismatch = evaluateOperatorPlacement({
    item: plasticItem,
    targetCategory: 'organicos',
    levels: emptyLevels,
  });
  assert.equal(mismatch.ok, false);
  assert.match(mismatch.reason, /Plástico/i);

  const fullLevels = { ...emptyLevels, plastico: 100 };
  const overflow = evaluateOperatorPlacement({ item: plasticItem, levels: fullLevels });
  assert.equal(overflow.ok, false);
  assert.match(overflow.reason, /100%/);

  const valid = evaluateOperatorPlacement({ item: plasticItem, levels: emptyLevels });
  assert.equal(valid.ok, true);
  assert.equal(valid.routedCategory, 'plastico');
});

test('compartment deposit increments fill percentage up to 100 and counts items', () => {
  let levels = createInitialLevels();
  let counts = createInitialCounts();
  for (let i = 0; i < 5; i += 1) {
    const res = applyCompartmentDeposit(levels, counts, 'papel');
    levels = res.nextLevels;
    counts = res.nextCounts;
  }
  assert.equal(levels.papel, 100);
  assert.equal(counts.papel, 5);
  assert.equal(levels.plastico, 0);
});

test('timed challenge scoring rewards streaks, penalizes errors with zero floor, and computes accuracy', () => {
  const paperItem = RECYBOT_WASTE_CATALOG.find((i) => i.category === 'papel')!;
  const hit1 = calculateTimedRoundResult({
    currentScore: 0,
    currentStreak: 0,
    correctCount: 0,
    attemptsCount: 0,
    item: paperItem,
    selectedCategory: 'papel',
  });
  assert.equal(hit1.isCorrect, true);
  assert.equal(hit1.nextScore, 25);
  assert.equal(hit1.accuracyPct, 100);

  const hit2 = calculateTimedRoundResult({
    currentScore: hit1.nextScore,
    currentStreak: hit1.nextStreak,
    correctCount: hit1.nextCorrectCount,
    attemptsCount: hit1.nextAttemptsCount,
    item: paperItem,
    selectedCategory: 'papel',
  });
  assert.equal(hit2.pointsDelta, 30);
  assert.equal(hit2.nextScore, 55);

  const miss = calculateTimedRoundResult({
    currentScore: 10,
    currentStreak: 2,
    correctCount: 2,
    attemptsCount: 2,
    item: paperItem,
    selectedCategory: 'plastico',
  });
  assert.equal(miss.isCorrect, false);
  assert.equal(miss.nextScore, 0);
  assert.equal(miss.nextStreak, 0);
  assert.equal(miss.accuracyPct, 67);
});

test('accuracy and performance tier classification behave accurately', () => {
  assert.equal(calculateAccuracyPercent(0, 0), 0);
  assert.equal(calculateAccuracyPercent(9, 10), 90);
  assert.equal(classifyTimedPerformance(300, 92).title, 'Ingeniero Maestro de Economía Circular');
  assert.equal(classifyTimedPerformance(200, 80).title, 'Especialista en Separación Inteligente');
  assert.equal(classifyTimedPerformance(100, 60).title, 'Operador en Entrenamiento');
  assert.equal(classifyTimedPerformance(40, 50).title, 'Aprendiz Inicial de Clasificación');
});

test('assembly mode checks component-to-slot alignment and detects 7/7 completion', () => {
  assert.equal(ASSEMBLY_COMPONENTS.length, 7);
  const wrong = evaluateAssemblyPlacement('camara', 'comp_papel', []);
  assert.equal(wrong.ok, false);
  assert.equal(wrong.allComplete, false);
  assert.match(wrong.explanation, /Ubicación incorrecta/);

  const installed = ASSEMBLY_COMPONENTS.slice(0, 6).map((c) => c.id);
  const last = ASSEMBLY_COMPONENTS[6].id;
  const finalStep = evaluateAssemblyPlacement(last, last, installed);
  assert.equal(finalStep.ok, true);
  assert.equal(finalStep.allComplete, true);
});
