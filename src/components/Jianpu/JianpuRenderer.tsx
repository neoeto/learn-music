import type { JianpuScore } from '../../types/jianpu';
import { JianpuMeasure } from './JianpuMeasure';

interface JianpuRendererProps {
  score: JianpuScore;
  displayMode: 'solfege' | 'lyrics' | 'none';
  activeNoteIndex: number;
}

const BEAT_WIDTH = 58;
const MEASURE_HEIGHT_BASE = 70;
const MEASURE_HEIGHT_WITH_TEXT = 90;
const MEASURE_HEIGHT_TWO_ROW = 110;
const MEASURES_PER_LINE = 4;
const LINE_GAP = 30;
const PADDING = 16;

function getMeasureHeight(score: JianpuScore, displayMode: 'solfege' | 'lyrics' | 'none'): number {
  if (displayMode === 'none') {
    return MEASURE_HEIGHT_BASE;
  }

  if (displayMode === 'solfege') {
    return MEASURE_HEIGHT_WITH_TEXT;
  }

  const hasLyric2 = score.measures.some((m) => m.notes.some((n) => n.lyric2 !== undefined));
  return hasLyric2 ? MEASURE_HEIGHT_TWO_ROW : MEASURE_HEIGHT_WITH_TEXT;
}

export function JianpuRenderer({ score, displayMode, activeNoteIndex }: JianpuRendererProps) {
  const totalBeats = score.timeSignature.beats;
  const measureWidth = totalBeats * BEAT_WIDTH;
  const measureHeight = getMeasureHeight(score, displayMode);
  const lineHeight = measureHeight + LINE_GAP;
  const lineCount = Math.max(1, Math.ceil(score.measures.length / MEASURES_PER_LINE));
  const svgHeight = lineCount * lineHeight + PADDING;
  const svgWidth = MEASURES_PER_LINE * measureWidth + PADDING;

  // Pre-compute the starting global note index for each measure
  const measureOffsets: number[] = [];
  let offset = 0;
  for (const measure of score.measures) {
    measureOffsets.push(offset);
    offset += measure.notes.length;
  }

  return (
    <svg width="100%" height={svgHeight} viewBox={`0 0 ${svgWidth} ${svgHeight}`} role="img" aria-label={score.title} style={{ display: 'block' }}>
      {score.measures.map((measure, index) => {
        const lineIndex = Math.floor(index / MEASURES_PER_LINE);
        const measureIndexInLine = index % MEASURES_PER_LINE;
        const x = PADDING / 2 + measureIndexInLine * measureWidth;
        const y = PADDING + lineIndex * lineHeight;

        return (
          <JianpuMeasure
            key={`${score.id}-measure-${index}`}
            measure={measure}
            x={x}
            y={y}
            height={measureHeight}
            totalBeats={totalBeats}
            displayMode={displayMode}
            activeGlobalIndex={activeNoteIndex}
            measureNoteOffset={measureOffsets[index]}
          />
        );
      })}
    </svg>
  );
}
