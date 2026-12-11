import React from 'react';
import { Microscope } from 'lucide-react';
import {
  DETECTIVE_JUMP_QUESTIONS,
  DETECTIVE_MEMORY_PAIRS,
  DETECTIVE_SPOT_SCENES,
  DETECTIVE_WORD_SEARCH_ENTRIES,
} from '../../data/transformedGamesData.ts';
import { GameShell } from './engines/GameShell.tsx';
import { WordSearchGrid } from './engines/WordSearchGrid.tsx';
import { SpotErrorStage } from './engines/SpotErrorStage.tsx';
import { MemoryBoard } from './engines/MemoryBoard.tsx';
import { KnowledgeJumpStage } from './engines/KnowledgeJumpStage.tsx';
import { useGameSession } from './engines/useGameSession.ts';

interface DetectiveGameProps {
  bestScore: number;
  soundEnabled: boolean;
  onToggleSound?: () => void;
  onFinish: (score: number) => void;
  onExit: () => void;
}

const STAGE_TITLES = [
  'Etapa 1: Sopa de letras forense',
  'Etapa 2: Inspección visual del experimento',
  'Etapa 3: Memoria de causas y evidencias',
  'Etapa 4: Salto del conocimiento científico',
];

export const DetectiveGame: React.FC<DetectiveGameProps> = ({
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
    countdownByDifficulty: { facil: null, medio: 240, dificil: 180 },
  });

  const wordCount = session.difficulty === 'facil' ? 4 : session.difficulty === 'medio' ? 5 : 6;
  const gridSize = session.difficulty === 'facil' ? 9 : session.difficulty === 'medio' ? 10 : 11;
  const memoryPairsCount = session.difficulty === 'facil' ? 4 : session.difficulty === 'medio' ? 6 : 8;
  const spotScene =
    session.difficulty === 'dificil' ? DETECTIVE_SPOT_SCENES[1] : DETECTIVE_SPOT_SCENES[0];

  return (
    <GameShell
      title="Detective científico"
      subtitle="Resuelve misterios combinando búsqueda de pistas, inspección visual, memoria y salto científico."
      instructions={[
        'Etapa 1: Arrastra sobre la sopa de letras para descubrir términos clave del método científico.',
        'Etapa 2: Examina la escena de laboratorio o encuesta y haz clic sobre el error metodológico.',
        'Etapa 3: Voltea tarjetas de memoria para unir cada fenómeno con su causa comprobada.',
        'Etapa 4: Haz saltar al investigador sobre afirmaciones científicas verificables.',
      ]}
      accentColor="cyan"
      icon={<Microscope className="h-6 w-6" />}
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
          <WordSearchGrid
            title="Sopa de letras del expediente"
            instruction="Encuentra las palabras ocultas en horizontal, vertical o diagonal para desbloquear la siguiente etapa."
            entries={DETECTIVE_WORD_SEARCH_ENTRIES.slice(0, wordCount)}
            gridSize={gridSize}
            seed={40 + session.runKey}
            onWordFound={() => session.recordAction(true, 20, false)}
            onWrongSwipe={() => session.recordAction(false, 0, true)}
            onComplete={session.advanceStage}
          />
        )}

        {session.stageIdx === 1 && (
          <SpotErrorStage
            scene={spotScene}
            onInspectResult={(ok, _exp, pts) => session.recordAction(ok, pts, !ok)}
            onComplete={session.advanceStage}
          />
        )}

        {session.stageIdx === 2 && (
          <MemoryBoard
            title="Memoria de evidencias científicas"
            instruction="Encuentra las parejas conectando cada hallazgo observado con su explicación científica."
            pairs={DETECTIVE_MEMORY_PAIRS}
            maxPairs={memoryPairsCount}
            seed={15 + session.runKey}
            onAttempt={({ matched, points }) => {
              if (matched) {
                session.recordAction(true, points, false);
              } else {
                session.recordAction(false, 0, false);
              }
            }}
            onComplete={session.advanceStage}
          />
        )}

        {session.stageIdx === 3 && (
          <KnowledgeJumpStage
            title="Veredicto final: Salto del conocimiento"
            questions={DETECTIVE_JUMP_QUESTIONS}
            onAnswer={(ok, _exp, pts) => session.recordAction(ok, pts, !ok)}
            onComplete={session.advanceStage}
          />
        )}
      </div>
    </GameShell>
  );
};
