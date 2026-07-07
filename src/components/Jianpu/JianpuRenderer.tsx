import type { JianpuScore } from '../../types/jianpu';
import { JianpuMeasure } from './JianpuMeasure';

interface JianpuRendererProps {
  score: JianpuScore;
}

const BEAT_WIDTH = 58;
const MEASURE_HEIGHT = 70;
const STAFF_WIDTH = 1200;
const MEASURES_PER_LINE = 4;
const LINE_GAP = 30;
const PADDING = 20;

export function JianpuRenderer({ score }: JianpuRendererProps) {
  const totalBeats = score.timeSignature.beats;
  const measureWidth = totalBeats * BEAT_WIDTH;
  const lineHeight = MEASURE_HEIGHT + LINE_GAP;
  const lineCount = Math.max(1, Math.ceil(score.measures.length / MEASURES_PER_LINE));
  const svgHeight = lineCount * lineHeight + PADDING;

  return (
    <svg width={STAFF_WIDTH} height={svgHeight} viewBox={`0 0 ${STAFF_WIDTH} ${svgHeight}`} role="img" aria-label={score.title}>
      {score.measures.map((measure, index) => {
        const lineIndex = Math.floor(index / MEASURES_PER_LINE);
        const measureIndexInLine = index % MEASURES_PER_LINE;
        const x = measureIndexInLine * measureWidth;
        const y = PADDING + lineIndex * lineHeight;

        return (
          <JianpuMeasure
            key={`${score.id}-measure-${index}`}
            measure={measure}
            x={x}
            y={y}
            height={MEASURE_HEIGHT}
            totalBeats={totalBeats}
          />
        );
      })}
    </svg>
  );
}
