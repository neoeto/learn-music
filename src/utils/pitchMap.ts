import type { OctaveShift, ScaleDegree } from '../types/jianpu';

/**
 * Semitone offsets for D major scale degrees (1-7) relative to D.
 * degree 1 = D (0), 2 = E (2), 3 = F# (4), 4 = G (5),
 * degree 5 = A (7), 6 = B (9), 7 = C# (11)
 */
const SEMITONE_OFFSETS: Record<ScaleDegree, number> = {
  1: 0,
  2: 2,
  3: 4,
  4: 5,
  5: 7,
  6: 9,
  7: 11,
};

/** Frequency of the middle-octave root note D5 (≈587.33 Hz). */
const BASE_FREQUENCY = 587.33;

/** Convert a scale degree + octave shift to a frequency in Hz. */
export function degreeToFrequency(degree: ScaleDegree, octave: OctaveShift = 0): number {
  const semitone = SEMITONE_OFFSETS[degree] + octave * 12;
  return BASE_FREQUENCY * Math.pow(2, semitone / 12);
}
