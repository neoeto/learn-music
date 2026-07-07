import type { Note } from '../../types/jianpu';
import { getSolfege } from '../../utils/solfege';

interface JianpuNoteProps {
  note: Note;
  x: number;
  y: number;
  beatWidth: number;
  displayMode: 'solfege' | 'lyrics' | 'none';
  isContinuation: boolean;
  highlighted?: boolean;
}

const NOTE_FONT_SIZE = 24;
const TEXT_HALF_WIDTH = 12;
const REDUCTION_LINE_SPACING = 5;
const REDUCTION_LINE_Y_OFFSET = 18;
const AUGMENTATION_LINE_LENGTH = 10;
const AUGMENTATION_LINE_SPACING = 14;
const DECORATION_STROKE = '#333';
const LYRIC_FONT_SIZE = 14;
const LYRIC_Y_OFFSET = 30;
const LYRIC2_FONT_SIZE = 14;
const LYRIC2_Y_OFFSET = 46;
const SOLFEGE_FONT_SIZE = 12;
const SOLFEGE_Y_OFFSET = 30;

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

function getDisplayText(note: Note, displayMode: 'solfege' | 'lyrics'): string | null {
  if (note.rest) {
    return null;
  }

  if (displayMode === 'solfege') {
    return getSolfege(note.degree);
  }

  return note.lyric ?? null;
}

export function JianpuNote({ note, x, y, beatWidth, displayMode, isContinuation, highlighted = false }: JianpuNoteProps) {
  const strokeColor = highlighted ? '#ff4d4f' : DECORATION_STROKE;
  const width = note.duration * beatWidth;
  const centerX = x + width / 2;
  const noteText = note.rest ? '0' : String(note.degree);
  const reductionLineCount = getReductionLineCount(note.duration);
  const augmentationLineCount = getAugmentationLineCount(note.duration);

  const showText = displayMode !== 'none' && !isContinuation;
  const displayText = showText ? getDisplayText(note, displayMode) : null;
  const fontSize = displayMode === 'solfege' ? SOLFEGE_FONT_SIZE : LYRIC_FONT_SIZE;
  const textYOffset = displayMode === 'solfege' ? SOLFEGE_Y_OFFSET : LYRIC_Y_OFFSET;

  const noteFontSize = highlighted ? NOTE_FONT_SIZE + 4 : NOTE_FONT_SIZE;
  const noteFontWeight = highlighted ? 700 : 400;

  return (
    <g>
      <text
        x={centerX}
        y={y}
        fill={strokeColor}
        fontFamily="sans-serif"
        fontSize={noteFontSize}
        fontWeight={noteFontWeight}
        dominantBaseline="middle"
        textAnchor="middle"
      >
        {noteText}
      </text>

      {note.octave === 1 && <circle cx={centerX} cy={y - 16} r={3} fill={strokeColor} />}
      {note.octave === -1 && <circle cx={centerX} cy={y + 16} r={3} fill={strokeColor} />}

      {Array.from({ length: reductionLineCount }, (_, index) => {
        const lineY = y + REDUCTION_LINE_Y_OFFSET + index * REDUCTION_LINE_SPACING;

        return (
          <line
            key={`reduction-${index}`}
            x1={centerX - TEXT_HALF_WIDTH / 2}
            y1={lineY}
            x2={centerX + TEXT_HALF_WIDTH / 2}
            y2={lineY}
            stroke={strokeColor}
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
            stroke={strokeColor}
            strokeWidth={1.5}
            strokeLinecap="round"
          />
        );
      })}

      {note.dotted === true && <circle cx={centerX + TEXT_HALF_WIDTH + 8} cy={y} r={2.5} fill={strokeColor} />}

      {displayText && (
        <text
          x={centerX}
          y={y + textYOffset}
          fill={strokeColor}
          fontFamily="sans-serif"
          fontSize={fontSize}
          dominantBaseline="middle"
          textAnchor="middle"
        >
          {displayText}
        </text>
      )}

      {displayMode === 'lyrics' && note.lyric2 && !isContinuation && (
        <text
          x={centerX}
          y={y + LYRIC2_Y_OFFSET}
          fill={strokeColor}
          fontFamily="sans-serif"
          fontSize={LYRIC2_FONT_SIZE}
          dominantBaseline="middle"
          textAnchor="middle"
        >
          {note.lyric2}
        </text>
      )}
    </g>
  );
}
