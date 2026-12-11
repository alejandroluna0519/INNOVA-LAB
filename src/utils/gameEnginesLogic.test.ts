import test from 'node:test';
import assert from 'node:assert/strict';
import {
  checkWordSearchSelection,
  computeGameSummary,
  createShuffledMemoryDeck,
  evaluateMemoryPair,
  generateWordSearchGrid,
  getLineCells,
  validateFillBlanks,
  validateOrderSequence,
} from './gameEnginesLogic.ts';

test('generateWordSearchGrid places all words and checkWordSearchSelection validates forward & reverse without duplicates', () => {
  const entries = [
    { word: 'SESGO', hint: 'Error de muestreo' },
    { word: 'DATOS', hint: 'Evidencia medida' },
    { word: 'SOLAR', hint: 'Energía limpia' },
  ];
  const puzzle = generateWordSearchGrid(entries, 9, 101);
  assert.equal(puzzle.grid.length, 9);
  assert.equal(puzzle.placements.length, 3);

  const first = puzzle.placements[0];
  const start = first.cells[0];
  const end = first.cells[first.cells.length - 1];

  // Reverse drag should also match!
  const hit = checkWordSearchSelection(end, start, puzzle, []);
  assert.equal(hit.matchedWord, first.word);

  // Already found word must not re-score
  const dup = checkWordSearchSelection(start, end, puzzle, [first.word]);
  assert.equal(dup.matchedWord, null);

  // Crooked non-straight line returns empty
  assert.deepEqual(getLineCells({ row: 0, col: 0 }, { row: 2, col: 1 }), []);
});

test('memory deck creation and pair matching detect true pairs and block self-match', () => {
  const deck = createShuffledMemoryDeck(
    [
      {
        id: 'p1',
        term: 'Hipótesis',
        matchText: 'Predicción comprobable',
        icon: 'microscope',
        explanation: 'Se valida experimentalmente.',
      },
      {
        id: 'p2',
        term: 'Sesgo',
        matchText: 'Distorsión muestral',
        icon: 'shield',
        explanation: 'Afecta validez.',
      },
    ],
    2,
    7
  );
  assert.equal(deck.length, 4);

  const p1Term = deck.find((c) => c.pairId === 'p1' && c.side === 'term')!;
  const p1Match = deck.find((c) => c.pairId === 'p1' && c.side === 'match')!;
  const p2Term = deck.find((c) => c.pairId === 'p2' && c.side === 'term')!;

  assert.equal(evaluateMemoryPair(deck, p1Term.uid, p1Term.uid).isMatch, false);
  assert.equal(evaluateMemoryPair(deck, p1Term.uid, p2Term.uid).isMatch, false);
  assert.equal(evaluateMemoryPair(deck, p1Term.uid, p1Match.uid).isMatch, true);
});

test('validateOrderSequence and validateFillBlanks grade sequences and blanks accurately', () => {
  const seq = validateOrderSequence(['a', 'c', 'b'], ['a', 'b', 'c']);
  assert.equal(seq.correctPositions, 1);
  assert.equal(seq.isComplete, false);

  const seqOk = validateOrderSequence(['a', 'b', 'c'], ['a', 'b', 'c']);
  assert.equal(seqOk.isComplete, true);

  const blanks = validateFillBlanks(['valor', null], ['valor', 'cliente']);
  assert.equal(blanks.correctCount, 1);
  assert.equal(blanks.allCorrect, false);

  const blanksOk = validateFillBlanks(['valor', 'cliente'], ['valor', 'cliente']);
  assert.equal(blanksOk.allCorrect, true);
});

test('computeGameSummary applies difficulty multipliers, accuracy bounds, and life bonus', () => {
  const summary = computeGameSummary({
    rawScore: 120,
    correctActions: 9,
    totalActions: 10,
    elapsedSeconds: 45,
    difficulty: 'dificil',
    remainingLives: 2,
  });
  assert.equal(summary.accuracyPercent, 90);
  // (120 + 2*10) * 1.5 = 210
  assert.equal(summary.score, 210);
  assert.equal(summary.tierTitle, 'Maestro Innova Lab');
});
