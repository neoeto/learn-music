import type { JianpuScore } from '../types/jianpu';

interface SidebarProps {
  scores: JianpuScore[];
  selectedId: string;
  onSelect: (id: string) => void;
}

function getDifficultyStars(difficulty: JianpuScore['difficulty']) {
  return '⭐'.repeat(difficulty);
}

export function Sidebar({ scores, selectedId, onSelect }: SidebarProps) {
  return (
    <aside
      style={{
        width: 240,
        height: '100vh',
        overflowY: 'auto',
        borderRight: '1px solid #e8e8e8',
        backgroundColor: '#fff',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div style={{ padding: '24px 20px', borderBottom: '1px solid #f0f0f0' }}>
        <h1 style={{ fontSize: 22, color: '#1f1f1f' }}>🎵 Music Lab</h1>
      </div>

      <nav style={{ padding: '20px 0', flex: '0 0 auto' }} aria-label="哨笛简谱曲目">
        <div style={{ padding: '0 20px 12px', color: '#888', fontSize: 14, fontWeight: 600 }}>🎶 哨笛简谱</div>
        {scores.map((score) => {
          const isSelected = score.id === selectedId;

          return (
            <button
              key={score.id}
              type="button"
              onClick={() => onSelect(score.id)}
              style={{
                width: '100%',
                border: 'none',
                borderLeft: isSelected ? '3px solid #1890ff' : '3px solid transparent',
                backgroundColor: isSelected ? '#f0f7ff' : 'transparent',
                cursor: 'pointer',
                padding: '12px 20px 12px 17px',
                textAlign: 'left',
              }}
            >
              <div style={{ color: '#222', fontSize: 15, fontWeight: isSelected ? 600 : 500 }}>{score.title}</div>
              <div style={{ color: '#999', fontSize: 12, marginTop: 4 }}>{getDifficultyStars(score.difficulty)}</div>
            </button>
          );
        })}
      </nav>

      <div style={{ flex: 1, borderTop: '1px solid #f5f5f5', marginTop: 16 }} />
    </aside>
  );
}
