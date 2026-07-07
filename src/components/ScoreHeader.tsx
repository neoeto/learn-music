import type { JianpuScore } from '../types/jianpu';
import { PlayButton } from './PlayButton';

interface ScoreHeaderProps {
  score: JianpuScore;
  isPlaying: boolean;
  onPlay: () => void;
  onStop: () => void;
}

function getDifficultyStars(difficulty: JianpuScore['difficulty']) {
  return '★'.repeat(difficulty) + '☆'.repeat(3 - difficulty);
}

export function ScoreHeader({ score, isPlaying, onPlay, onStop }: ScoreHeaderProps) {
  return (
    <header
      style={{
        borderBottom: '1px solid #eee',
        paddingBottom: 20,
        marginBottom: 24,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
        <h2 style={{ fontSize: 28, fontWeight: 700, color: '#222', margin: 0 }}>{score.title}</h2>
        <PlayButton isPlaying={isPlaying} onPlay={onPlay} onStop={onStop} />
      </div>
      <div style={{ display: 'flex', gap: 16, alignItems: 'center', color: '#666', fontSize: 15 }}>
        <span>
          {score.timeSignature.beats}/{score.timeSignature.beatType} 拍
        </span>
        {score.tempo !== undefined && <span>♩= {score.tempo}</span>}
        <span aria-label={`难度 ${score.difficulty} 星`}>{getDifficultyStars(score.difficulty)}</span>
      </div>
    </header>
  );
}
