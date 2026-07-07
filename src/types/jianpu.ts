/**
 * Scale degree in numbered notation.
 */
export type ScaleDegree = 1 | 2 | 3 | 4 | 5 | 6 | 7;

/**
 * Octave shift relative to the middle octave.
 * -1 = lower octave, 0 = middle octave, 1 = higher octave.
 */
export type OctaveShift = -1 | 0 | 1;

/**
 * Note duration measured in quarter-note units.
 */
export type Duration = number;

/**
 * Accidental applied to a note.
 */
export type Accidental = 'sharp' | 'flat' | 'natural';

/**
 * Difficulty level for a jianpu score.
 */
export type Difficulty = 1 | 2 | 3;

/**
 * A single numbered-notation note or rest.
 */
export interface Note {
  /** The scale degree for the note. */
  degree: ScaleDegree;
  /** Optional octave shift relative to the middle octave. */
  octave?: OctaveShift;
  /** Duration in quarter-note units. */
  duration: Duration;
  /** Whether the note is dotted. */
  dotted?: boolean;
  /** Whether the note is tied to the next note. */
  tied?: boolean;
  /** Whether this event is a rest. */
  rest?: boolean;
  /** Optional accidental applied to the note. */
  accidental?: Accidental;
  /** Optional first-line lyric (per-note, one syllable/character). */
  lyric?: string;
  /** Optional second-line lyric (for multi-voice scores). */
  lyric2?: string;
}

/**
 * A musical measure containing an ordered list of notes.
 */
export interface Measure {
  /** Notes contained in the measure. */
  notes: Note[];
}

/**
 * Time signature for a jianpu score.
 */
export interface TimeSignature {
  /** Number of beats per measure. */
  beats: number;
  /** Beat unit, such as 4 for quarter-note time. */
  beatType: number;
}

/**
 * Complete jianpu score model.
 */
export interface JianpuScore {
  /** Unique score identifier. */
  id: string;
  /** Human-readable score title. */
  title: string;
  /** Fixed key for D-diao whistle notation. */
  key: 'D';
  /** Meter of the score. */
  timeSignature: TimeSignature;
  /** Optional tempo in beats per minute. */
  tempo?: number;
  /** Subjective difficulty rating. */
  difficulty: Difficulty;
  /** Ordered measures in the score. */
  measures: Measure[];
  /** Optional rendering or performance tips. */
  tips?: string[];
}
