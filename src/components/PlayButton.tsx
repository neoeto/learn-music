interface PlayButtonProps {
  isPlaying: boolean;
  onPlay: () => void;
  onStop: () => void;
}

export function PlayButton({ isPlaying, onPlay, onStop }: PlayButtonProps) {
  return (
    <button
      type="button"
      onClick={isPlaying ? onStop : onPlay}
      aria-label={isPlaying ? '停止演奏' : '开始演奏'}
      title={isPlaying ? '停止演奏' : '开始演奏'}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        padding: '8px 16px',
        border: '1px solid #ddd',
        borderRadius: 8,
        backgroundColor: isPlaying ? '#ff4d4f' : '#fff',
        color: isPlaying ? '#fff' : '#333',
        fontSize: 14,
        fontWeight: 500,
        cursor: 'pointer',
        transition: 'all 0.15s',
        lineHeight: 1,
      }}
    >
      <span style={{ fontSize: 12 }}>{isPlaying ? '⏹' : '▶'}</span>
      <span>{isPlaying ? '停止' : '演奏'}</span>
    </button>
  );
}
