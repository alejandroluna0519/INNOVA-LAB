import React from 'react';
import { Megaphone } from 'lucide-react';
import {
  MARKETING_CAMPAIGN_ORDER,
  MARKETING_CONNECT_PAIRS,
  MARKETING_MEMORY_PAIRS,
  MARKETING_SPOT_SCENES,
} from '../../data/transformedGamesData.ts';
import { GameShell } from './engines/GameShell.tsx';
import { ConnectPairsBoard } from './engines/ConnectPairsBoard.tsx';
import { SpotErrorStage } from './engines/SpotErrorStage.tsx';
import { ClassifyOrderBoard } from './engines/ClassifyOrderBoard.tsx';
import { MemoryBoard } from './engines/MemoryBoard.tsx';
import { useGameSession } from './engines/useGameSession.ts';

interface MarketingGameProps {
  bestScore: number;
  soundEnabled: boolean;
  onToggleSound?: () => void;
  onFinish: (score: number) => void;
  onExit: () => void;
}

const STAGE_TITLES = [
  'Etapa 1: Conecta producto y público objetivo',
  'Etapa 2: Auditoría de error publicitario',
  'Etapa 3: Organiza la campaña estratégica',
  'Etapa 4: Memoria de conceptos clave',
];

export const MarketingGame: React.FC<MarketingGameProps> = ({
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
    countdownByDifficulty: { facil: null, medio: 220, dificil: 160 },
  });

  const memoryCount = session.difficulty === 'facil' ? 4 : session.difficulty === 'medio' ? 5 : 6;

  return (
    <GameShell
      title="Maestro del mercadeo"
      subtitle="Conecta productos con audiencias reales, detecta anuncios engañosos y ordena campañas de alto ROI."
      instructions={[
        'Etapa 1: Une cada producto con el segmento de consumidor que realmente lo necesita.',
        'Etapa 2: Inspecciona una pieza publicitaria y señala el error comercial o ético.',
        'Etapa 3: Ordena correctamente las 4 fases de una campaña ganadora.',
        'Etapa 4: Empareja métricas y conceptos clave en el tablero de memoria.',
      ]}
      accentColor="purple"
      icon={<Megaphone className="h-6 w-6" />}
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
          <ConnectPairsBoard
            title="Relaciona producto y consumidor ideal"
            instruction="Arrastra o selecciona cada producto y únelo con su público objetivo exacto."
            items={MARKETING_CONNECT_PAIRS}
            seed={14 + session.runKey}
            onPairResult={(ok, _exp, pts) => session.recordAction(ok, pts, !ok)}
            onComplete={session.advanceStage}
          />
        )}

        {session.stageIdx === 1 && (
          <SpotErrorStage
            scene={MARKETING_SPOT_SCENES[0]}
            onInspectResult={(ok, _exp, pts) => session.recordAction(ok, pts, !ok)}
            onComplete={session.advanceStage}
          />
        )}

        {session.stageIdx === 2 && (
          <ClassifyOrderBoard
            mode="order"
            title="Ordena las fases de la campaña"
            instruction="Ubica desde la escucha del cliente hasta la medición del retorno (ROI)."
            items={MARKETING_CAMPAIGN_ORDER}
            seed={64 + session.runKey}
            onResult={(ok, _exp, pts) => session.recordAction(ok, pts, !ok)}
            onComplete={session.advanceStage}
          />
        )}

        {session.stageIdx === 3 && (
          <MemoryBoard
            title="Memoria estratégica de mercadeo"
            instruction="Encuentra las parejas conectando cada término con su efecto real."
            pairs={MARKETING_MEMORY_PAIRS}
            maxPairs={memoryCount}
            seed={29 + session.runKey}
            onAttempt={({ matched, points }) => {
              if (matched) session.recordAction(true, points, false);
              else session.recordAction(false, 0, false);
            }}
            onComplete={session.advanceStage}
          />
        )}
      </div>
    </GameShell>
  );
};
