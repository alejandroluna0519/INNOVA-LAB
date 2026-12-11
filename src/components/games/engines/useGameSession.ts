import { useCallback, useEffect, useState } from 'react';
import type { DifficultyLevel, GameSummaryResult } from '../../../types/games.ts';
import { computeGameSummary, DIFFICULTY_CONFIGS } from '../../../utils/gameEnginesLogic.ts';
import { playTone } from '../../../utils/sound.ts';

export function useGameSession(params: {
  totalStages: number;
  soundEnabled: boolean;
  onFinish: (score: number) => void;
  countdownByDifficulty?: Record<DifficultyLevel, number | null>;
}) {
  const [phase, setPhase] = useState<'title' | 'playing' | 'paused' | 'gameover'>('title');
  const [difficulty, setDifficulty] = useState<DifficultyLevel>('medio');
  const [stageIdx, setStageIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(DIFFICULTY_CONFIGS.medio.lives);
  const [correctActions, setCorrectActions] = useState(0);
  const [totalActions, setTotalActions] = useState(0);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [countdownSeconds, setCountdownSeconds] = useState<number | null>(null);
  const [summary, setSummary] = useState<GameSummaryResult | null>(null);
  const [runKey, setRunKey] = useState(1);

  const finishRun = useCallback(
    (finalRawScore: number, okCount: number, totalCount: number, leftLives: number, elapsed: number) => {
      const res = computeGameSummary({
        rawScore: finalRawScore,
        correctActions: okCount,
        totalActions: totalCount,
        elapsedSeconds: elapsed,
        difficulty,
        remainingLives: leftLives,
      });
      setSummary(res);
      setPhase('gameover');
      playTone(leftLives > 0 ? 'levelup' : 'error', params.soundEnabled);
      params.onFinish(res.score);
    },
    [difficulty, params]
  );

  // Elapsed & optional countdown clock
  useEffect(() => {
    if (phase !== 'playing') return;
    const id = window.setInterval(() => {
      setElapsedSeconds((e) => e + 1);
      setCountdownSeconds((c) => {
        if (c === null) return null;
        if (c <= 1) {
          return 0;
        }
        return c - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase]);

  // Trigger timeout defeat if countdown hits 0
  useEffect(() => {
    if (phase === 'playing' && countdownSeconds === 0) {
      finishRun(score, correctActions, Math.max(1, totalActions), lives, elapsedSeconds);
    }
  }, [phase, countdownSeconds, score, correctActions, totalActions, lives, elapsedSeconds, finishRun]);

  const start = useCallback(
    (overrideDifficulty?: DifficultyLevel) => {
      const activeDiff = overrideDifficulty ?? difficulty;
      const cfg = DIFFICULTY_CONFIGS[activeDiff];
      setDifficulty(activeDiff);
      setStageIdx(0);
      setScore(0);
      setLives(cfg.lives);
      setCorrectActions(0);
      setTotalActions(0);
      setElapsedSeconds(0);
      setSummary(null);
      setCountdownSeconds(params.countdownByDifficulty?.[activeDiff] ?? null);
      setRunKey((k) => k + 1);
      setPhase('playing');
      playTone('click', params.soundEnabled);
    },
    [difficulty, params.countdownByDifficulty, params.soundEnabled]
  );

  const recordAction = useCallback(
    (ok: boolean, pointsEarned: number, deductLifeOnError = true) => {
      const nextTotal = totalActions + 1;
      const nextOk = ok ? correctActions + 1 : correctActions;
      const nextScore = ok ? score + pointsEarned : score;
      const nextLives = !ok && deductLifeOnError ? Math.max(0, lives - 1) : lives;

      setTotalActions(nextTotal);
      setCorrectActions(nextOk);
      setScore(nextScore);
      setLives(nextLives);
      playTone(ok ? 'success' : 'error', params.soundEnabled);

      if (nextLives <= 0) {
        finishRun(nextScore, nextOk, nextTotal, 0, elapsedSeconds);
      }
      return { nextLives, nextScore, nextOk, nextTotal };
    },
    [totalActions, correctActions, score, lives, params.soundEnabled, finishRun, elapsedSeconds]
  );

  const advanceStage = useCallback(() => {
    if (phase !== 'playing') return;
    if (stageIdx + 1 >= params.totalStages) {
      finishRun(score, correctActions, Math.max(1, totalActions), lives, elapsedSeconds);
    } else {
      setStageIdx((s) => s + 1);
      playTone('catch', params.soundEnabled);
    }
  }, [phase, stageIdx, params.totalStages, finishRun, score, correctActions, totalActions, lives, elapsedSeconds, params.soundEnabled]);

  const pause = useCallback(() => {
    if (phase === 'playing') setPhase('paused');
  }, [phase]);

  const resume = useCallback(() => {
    if (phase === 'paused') setPhase('playing');
  }, [phase]);

  return {
    phase,
    difficulty,
    setDifficulty,
    stageIdx,
    score,
    lives,
    maxLives: DIFFICULTY_CONFIGS[difficulty].lives,
    elapsedSeconds,
    countdownSeconds,
    summary,
    runKey,
    start,
    pause,
    resume,
    recordAction,
    advanceStage,
    finishRun,
    setScore,
  };
}
