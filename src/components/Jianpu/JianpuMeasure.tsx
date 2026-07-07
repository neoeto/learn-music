import type { ReactNode } from 'react';
import type { Measure } from '../../types/jianpu';
import { JianpuNote } from './JianpuNote';

interface JianpuMeasureProps {
  measure: Measure;
  x: number;
  y: number;
  height: number;
  totalBeats: number;
  displayMode: 'solfege' | 'lyrics' | 'none';
  activeGlobalIndex: number;
  measureNoteOffset: number;
}

const MEASURE_STROKE = '#333';
const BEAT_WIDTH = 58;
const ARC_HEIGHT = 8;

export function JianpuMeasure({ measure, x, y, height, totalBeats, displayMode, activeGlobalIndex, measureNoteOffset }: JianpuMeasureProps) {
  const beatWidth = BEAT_WIDTH;
  const measureEndX = x + totalBeats * beatWidth;
  let noteX = x;

  const notePositions: { centerX: number; noteY: number }[] = [];
  const noteY = y + height / 2;

  // Determine which local indices are highlighted due to active note + ties
  const highlightedLocalIndices = new Set<number>();
  if (activeGlobalIndex >= 0) {
    for (let idx = 0; idx < measure.notes.length; idx++) {
      if (measureNoteOffset + idx === activeGlobalIndex) {
        highlightedLocalIndices.add(idx);
        // Also highlight tied continuations (tied flag is on the source note)
        for (let t = idx + 1; t < measure.notes.length && measure.notes[t - 1].tied; t++) {
          highlightedLocalIndices.add(t);
        }
        break;
      }
    }
  }

  const notes = measure.notes.map((note, index) => {
    const currentX = noteX;
    noteX += note.duration * beatWidth;
    const centerX = currentX + (note.duration * beatWidth) / 2;
    notePositions.push({ centerX, noteY });

    const prevNote = index > 0 ? measure.notes[index - 1] : null;
    const isContinuation = prevNote?.tied === true;
    const isHighlighted = highlightedLocalIndices.has(index);

    return (
      <JianpuNote
        key={`${index}-${currentX}`}
        note={note}
        x={currentX}
        y={noteY}
        beatWidth={beatWidth}
        displayMode={displayMode}
        isContinuation={isContinuation}
        highlighted={isHighlighted}
      />
    );
  });

  const arcs: ReactNode[] = [];
  for (let i = 1; i < measure.notes.length; i++) {
    if (measure.notes[i - 1].tied === true) {
      const from = notePositions[i - 1];
      const to = notePositions[i];
      const midX = (from.centerX + to.centerX) / 2;
      const arcY = noteY - 18;
      const controlY = arcY - ARC_HEIGHT;

      arcs.push(
        <path
          key={`arc-${i}`}
          d={`M ${from.centerX} ${arcY} Q ${midX} ${controlY} ${to.centerX} ${arcY}`}
          fill="none"
          stroke={MEASURE_STROKE}
          strokeWidth={1.5}
          strokeLinecap="round"
        />,
      );
    }
  }

  return (
    <g>
      {notes}
      {arcs}
      <line x1={measureEndX} y1={y} x2={measureEndX} y2={y + height} stroke={MEASURE_STROKE} strokeWidth={1} />
    </g>
  );
}
