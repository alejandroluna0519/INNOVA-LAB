import React from 'react';
import { Lightbulb } from 'lucide-react';
import {
  IDEA_CONNECT_PAIRS,
  IDEA_FILL_BLANKS,
  IDEA_GUESS_PUZZLES,
  IDEA_WHEEL_SEGMENTS,
} from '../../data/transformedGamesData.ts';
import { GameShell } from './engines/GameShell.tsx';
import { ChallengeWheel } from './engines/ChallengeWheel.tsx';
import { ConnectPairsBoard } from './engines/ConnectPairsBoard.tsx';
import { GuessConceptStage } from './engines/GuessConceptStage.tsx';
import { FillBlanksBoard } from './engines/FillBlanksBoard.tsx';
import { useGameSession } from './engines/useGameSession.ts';

interface IdeaFactoryGameProps {
  bestScore: number;
  soundEnabled: boolean;
  onToggleSound?: () => void;
  onFinish: (score: number) => void;
  onExit: () => void;
}

const STAGE_TITLES = [
  'Etapa 1: Ruleta de retos creativos',
  'Etapa 2: Conecta problemas y soluciones',
  'Etapa 3: Adivina el concepto innovador',
  'Etapa 4: Completa la fórmula de valor',
];

export const IdeaFactoryGame: React.FC<IdeaFactoryGameProps> = ({
  bestScore,
  soundEnabled,
  onToggleSound,
  onFinish,
  onExit,
}) => {
  const session = useGameSession({
    totalStages: 4,
    soundEnabled,
    onFinish,
    countdownByDifficulty: { facil: null, medio: 210, dificil: 150 },
  });

  const requiredSpins = session.difficulty === 'facil' ? 1 : session.difficulty === 'medio' ? 2 : 3;

  return (
    <GameShell
      title="Fábrica de ideas"
      subtitle="Gira la ruleta creativa, conecta soluciones tecnológicas, descifra conceptos y arma propuestas ganadoras."
      instructions={[
        'Etapa 1: Haz girar la ruleta animada y resuelve retos cotidianos bajo restricciones reales.',
        'Etapa 2: Arrastra o conecta cada innovación con el problema que resuelve.',
        'Etapa 3: Descubre modelos de innovación usando la menor cantidad de pistas.',
        'Etapa 4: Completa con fichas de palabras el principio creativo de Jack Foster.',
      ]}
      accentColor="purple"
      icon={<Lightbulb className="h-6 w-6" />}
      phase={session.phase}
      difficulty={session.difficulty}
      onSelectDifficulty={session.setDifficulty}
      bestScore={bestScore}
      score={session.score}
      lives={session.lives}
      maxLives={session.maxLives}
      progressCurrent={session.stageIdx + 1}
      progressTotal={4}
      stageLabel={STAGE_TITLES[session.stageIdx]}
      elapsedSeconds={session.elapsedSeconds}
      countdownSeconds={session.countdownSeconds}
      soundEnabled={soundEnabled}
      onToggleSound={onToggleSound}
      onStart={() => session.start()}
      onPause={session.pause}
      onResume={session.resume}
      onRestart={() => session.start()}
      onExit={onExit}
      summary={session.summary}
    >
      <div key={session.runKey}>
        {session.stageIdx === 0 && (
          <ChallengeWheel
            title="Ruleta de desafíos de innovación"
            segments={IDEA_WHEEL_SEGMENTS}
            requiredSpins={requiredSpins}
            onChallengeAnswered={(ok, _exp, pts) => session.recordAction(ok, pts, !ok)}
            onComplete={session.advanceStage}
          />
        )}

        {session.stageIdx === 1 && (
          <ConnectPairsBoard
            title="Conecta cada invento con su impacto"
            instruction="Une cada solución de la izquierda con el beneficio concreto de la derecha."
            items={IDEA_CONNECT_PAIRS}
            seed={22 + session.runKey}
            onPairResult={(ok, _exp, pts) => session.recordAction(ok, pts, !ok)}
            onComplete={session.advanceStage}
          />
        )}

        {session.stageIdx === 2 && (
          <GuessConceptStage
            title="Adivina el concepto de innovación"
            puzzles={IDEA_GUESS_PUZZLES}
            seed={10 + session.runKey}
            onResult={(ok, _exp, pts) => session.recordAction(ok, pts, !ok)}
            onComplete={session.advanceStage}
          />
        )}

        {session.stageIdx === 3 && (
          <FillBlanksBoard
            title="Construye la propuesta ganadora"
            puzzle={IDEA_FILL_BLANKS[0]}
            seed={33 + session.runKey}
            onAttempt={(ok, _exp, pts) => session.recordAction(ok, pts, !ok)}
            onComplete={session.advanceStage}
          />
        )}
      </div>
    </GameShell>
  );
};
