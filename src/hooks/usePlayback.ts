import { useCallback, useEffect, useRef, useState } from 'react';
import * as Tone from 'tone';
import type { JianpuScore, Note } from '../types/jianpu';
import { degreeToFrequency } from '../utils/pitchMap';

interface PlayEvent {
  /** Frequency in Hz. Undefined for rests (silent). */
  freq?: number;
  /** Duration in seconds. */
  durationSec: number;
  /** Global note index (-1 for rests). */
  noteIndex: number;
}

/**
 * Flatten all measures of a JianpuScore into a sequential list of timed
 * audio events. Handles rest (silence), tied (merge duration), and
 * dotted (×1.5) note semantics. Rests carry noteIndex=-1.
 */
function processEvents(score: JianpuScore): PlayEvent[] {
  const events: PlayEvent[] = [];
  const secPerBeat = 60 / (score.tempo ?? 120);

  // Compute the starting global index for each measure once
  const measureOffsets: number[] = [];
  let offset = 0;
  for (const measure of score.measures) {
    measureOffsets.push(offset);
    offset += measure.notes.length;
  }

    let mi = 0;
  for (const measure of score.measures) {
    const baseGlobalIdx = measureOffsets[mi];
    let i = 0;
    while (i < measure.notes.length) {
      const note = measure.notes[i];

      if (note.rest) {
        const beats = note.dotted ? note.duration * 1.5 : note.duration;
        events.push({ durationSec: beats * secPerBeat, noteIndex: -1 });
        i++;
        continue;
      }

      // If this note is tied forward, accumulate duration from the next note(s)
      // until a note that is NOT tied as its "previous" marker.
      // Data convention: tied=true on note[i] means tie to note[i+1].
      let totalBeats = note.duration;
      const firstGlobalIdx = baseGlobalIdx + i;
      let j = i + 1;
      while (j < measure.notes.length && measure.notes[j - 1].tied) {
        totalBeats += measure.notes[j].duration;
        j++;
      }

      if (note.dotted) {
        totalBeats *= 1.5;
      }

      events.push({
        freq: degreeToFrequency(note.degree, note.octave ?? 0),
        durationSec: totalBeats * secPerBeat,
        noteIndex: firstGlobalIdx,
      });

      i = j;
    }
    mi++;
  }

  return events;
}

export function usePlayback(score: JianpuScore) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeNoteIndex, setActiveNoteIndex] = useState(-1);
  const synthRef = useRef<Tone.Synth | null>(null);
  const timeoutIdsRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  // Create synth once on mount
  useEffect(() => {
    const synth = new Tone.Synth({
      oscillator: { type: 'triangle' },
      envelope: {
        attack: 0.03,
        decay: 0.05,
        sustain: 0.6,
        release: 0.12,
      },
    });
    synth.toDestination();
    synth.volume.value = -8;
    synthRef.current = synth;

    return () => {
      synth.dispose();
      synthRef.current = null;
    };
  }, []);

  /** Stop all pending timeouts and release the synth. */
  const stop = useCallback(() => {
    timeoutIdsRef.current.forEach(clearTimeout);
    timeoutIdsRef.current = [];
    synthRef.current?.triggerRelease();
    setIsPlaying(false);
    setActiveNoteIndex(-1);
  }, []);

  /** Start playback from the beginning of the score. */
  const play = useCallback(async () => {
    if (!synthRef.current) return;

    await Tone.start(); // unlock AudioContext on user gesture

    const synth = synthRef.current;
    synth.triggerRelease();

    const events = processEvents(score);
    const timeouts: ReturnType<typeof setTimeout>[] = [];

    // Anchor scheduling to a fixed start point to avoid drift
    const startAt = Tone.now() + 0.05;
    let cursor = startAt;
    const HOLD_RATIO = 0.75;

    for (const ev of events) {
      const fireAt = cursor;
      const delayMs = Math.max(0, (fireAt - Tone.now()) * 1000);

      const id = setTimeout(() => {
        if (ev.freq !== undefined) {
          const hold = ev.durationSec * HOLD_RATIO;
          synth.triggerAttack(ev.freq, Tone.now());
          synth.triggerRelease(Tone.now() + hold);
        }
        setActiveNoteIndex(ev.noteIndex);
      }, delayMs);
      timeouts.push(id);

      cursor += ev.durationSec;
    }

    // Schedule auto-stop at the end
    const endDelayMs = Math.max(0, (cursor - Tone.now()) * 1000);
    const stopId = setTimeout(() => {
      setActiveNoteIndex(-1);
      setIsPlaying(false);
    }, endDelayMs);
    timeouts.push(stopId);

    timeoutIdsRef.current = timeouts;
    setIsPlaying(true);
  }, [score]);

  // Stop playback when the score changes (user switches song)
  useEffect(() => {
    return () => {
      timeoutIdsRef.current.forEach(clearTimeout);
      timeoutIdsRef.current = [];
      synthRef.current?.triggerRelease();
      setIsPlaying(false);
      setActiveNoteIndex(-1);
    };
  }, [score.id]);

  return { isPlaying, play, stop, activeNoteIndex };
}
