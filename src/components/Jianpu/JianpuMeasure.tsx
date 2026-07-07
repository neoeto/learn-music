import type { Measure } from '../../types/jianpu';
import { JianpuNote } from './JianpuNote';

interface JianpuMeasureProps {
  measure: Measure;
  x: number;
  y: number;
  height: number;
  totalBeats: number;
}

const MEASURE_STROKE = '#333';
const BEAT_WIDTH = 58;

export function JianpuMeasure({ measure, x, y, height, totalBeats }: JianpuMeasureProps) {
  const beatWidth = BEAT_WIDTH;
  const measureEndX = x + totalBeats * beatWidth;
  let noteX = x;

  const notes = measure.notes.map((note, index) => {
    const currentX = noteX;
    noteX += note.duration * beatWidth;

    return <JianpuNote key={`${index}-${currentX}`} note={note} x={currentX} y={y + height / 2} beatWidth={beatWidth} />;
  });

  return (
    <g>
      {notes}
      <line x1={measureEndX} y1={y} x2={measureEndX} y2={y + height} stroke={MEASURE_STROKE} strokeWidth={1} />
    </g>
  );
}
