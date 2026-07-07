import type { JianpuScore } from '../types/jianpu';
import { JianpuRenderer } from './Jianpu';
import { ScoreHeader } from './ScoreHeader';
import { Tips } from './Tips';

interface MainContentProps {
  score: JianpuScore;
}

export function MainContent({ score }: MainContentProps) {
  return (
    <main
      style={{
        flex: 1,
        padding: 32,
        overflowY: 'auto',
        backgroundColor: '#fafafa',
      }}
    >
      <div style={{ maxWidth: 920, margin: '0 auto', backgroundColor: '#fff', borderRadius: 12, padding: 28 }}>
        <ScoreHeader score={score} />
        <JianpuRenderer score={score} />
        <Tips tips={score.tips} />
      </div>
    </main>
  );
}
