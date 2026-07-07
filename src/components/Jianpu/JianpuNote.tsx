import type { Note } from '../../types/jianpu';

interface JianpuNoteProps {
  note: Note;
  x: number;
  y: number;
  beatWidth: number;
}

const NOTE_FONT_SIZE = 24;
const TEXT_HALF_WIDTH = 12;
const REDUCTION_LINE_SPACING = 5;
const REDUCTION_LINE_Y_OFFSET = 18;
const AUGMENTATION_LINE_LENGTH = 10;
const AUGMENTATION_LINE_SPACING = 14;
const DECORATION_STROKE = '#333';

function getReductionLineCount(duration: number): number {
  if (duration >= 1) {
    return 0;
  }

  return Math.max(0, Math.round(Math.log2(1 / duration)));
}

function getAugmentationLineCount(duration: number): number {
  if (duration <= 1) {
    return 0;
  }

  return Math.max(0, Math.floor(duration - 1));
}

export function JianpuNote({ note, x, y, beatWidth }: JianpuNoteProps) {
  const width = note.duration * beatWidth;
  const centerX = x + width / 2;
  const noteText = note.rest ? '0' : String(note.degree);
  const reductionLineCount = getReductionLineCount(note.duration);
  const augmentationLineCount = getAugmentationLineCount(note.duration);

  return (
    <g>
      <text
        x={centerX}
        y={y}
        fill={DECORATION_STROKE}
        fontFamily="sans-serif"
        fontSize={NOTE_FONT_SIZE}
        dominantBaseline="middle"
        textAnchor="middle"
      >
        {noteText}
      </text>

      {note.octave === 1 && <circle cx={centerX} cy={y - 16} r={3} fill={DECORATION_STROKE} />}
      {note.octave === -1 && <circle cx={centerX} cy={y + 16} r={3} fill={DECORATION_STROKE} />}

      {Array.from({ length: reductionLineCount }, (_, index) => {
        const lineY = y + REDUCTION_LINE_Y_OFFSET + index * REDUCTION_LINE_SPACING;

        return (
          <line
            key={`reduction-${index}`}
            x1={centerX - TEXT_HALF_WIDTH / 2}
            y1={lineY}
            x2={centerX + TEXT_HALF_WIDTH / 2}
            y2={lineY}
            stroke={DECORATION_STROKE}
            strokeWidth={1.5}
            strokeLinecap="round"
          />
        );
      })}

      {Array.from({ length: augmentationLineCount }, (_, index) => {
        const lineX = centerX + TEXT_HALF_WIDTH + index * AUGMENTATION_LINE_SPACING;

        return (
          <line
            key={`augmentation-${index}`}
            x1={lineX}
            y1={y}
            x2={lineX + AUGMENTATION_LINE_LENGTH}
            y2={y}
            stroke={DECORATION_STROKE}
            strokeWidth={1.5}
            strokeLinecap="round"
          />
        );
      })}

      {note.dotted === true && <circle cx={centerX + TEXT_HALF_WIDTH + 8} cy={y} r={2.5} fill={DECORATION_STROKE} />}
    </g>
  );
}
