import { useState } from 'react';
import { MainContent } from './components/MainContent';
import { Sidebar } from './components/Sidebar';
import { scores } from './data/scores/index';

export default function App() {
  const [selectedScoreId, setSelectedScoreId] = useState(scores[0]?.id ?? '');
  const selectedScore = scores.find((score) => score.id === selectedScoreId) ?? scores[0];

  if (selectedScore === undefined) {
    return <div style={{ padding: 32 }}>暂无曲目</div>;
  }

  return (
    <div style={{ display: 'flex', height: '100vh' }}>
      <Sidebar scores={scores} selectedId={selectedScore.id} onSelect={setSelectedScoreId} />
      <MainContent score={selectedScore} />
    </div>
  );
}
