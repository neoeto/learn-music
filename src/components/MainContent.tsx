import { useState } from 'react';
import type { JianpuScore } from '../types/jianpu';
import { JianpuRenderer } from './Jianpu';
import { ScoreHeader } from './ScoreHeader';
import { Tips } from './Tips';
import { usePlayback } from '../hooks/usePlayback';

interface MainContentProps {
  score: JianpuScore;
}

type DisplayMode = 'solfege' | 'lyrics' | 'none';

const MODE_LABELS: Record<DisplayMode, string> = {
  solfege: '唱名',
  lyrics: '歌词',
  none: '隐藏',
};

export function MainContent({ score }: MainContentProps) {
  const [displayMode, setDisplayMode] = useState<DisplayMode>('none');
  const { isPlaying, play, stop, activeNoteIndex } = usePlayback(score);

  return (
    <main
      style={{
        flex: 1,
        padding: 16,
        overflowY: 'auto',
        backgroundColor: '#fafafa',
      }}
    >
      <div style={{ backgroundColor: '#fff', borderRadius: 12, padding: 16 }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
          <ScoreHeader score={score} isPlaying={isPlaying} onPlay={play} onStop={stop} />
          <div style={{ display: 'flex', gap: 0, borderRadius: 8, border: '1px solid #ddd', overflow: 'hidden', flexShrink: 0, marginTop: 4 }}>
            {(Object.keys(MODE_LABELS) as DisplayMode[]).map((mode) => (
              <button
                key={mode}
                onClick={() => setDisplayMode(mode)}
                style={{
                  padding: '6px 14px',
                  border: 'none',
                  borderLeft: mode !== 'solfege' ? '1px solid #ddd' : 'none',
                  backgroundColor: displayMode === mode ? '#222' : '#fff',
                  color: displayMode === mode ? '#fff' : '#555',
                  fontSize: 13,
                  cursor: 'pointer',
                  transition: 'all 0.15s',
                }}
              >
                {MODE_LABELS[mode]}
              </button>
            ))}
          </div>
        </div>
        <JianpuRenderer score={score} displayMode={displayMode} activeNoteIndex={activeNoteIndex} />
        <Tips tips={score.tips} />
      </div>
    </main>
  );
}
