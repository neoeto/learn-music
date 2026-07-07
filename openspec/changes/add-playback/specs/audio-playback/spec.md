## ADDED Requirements

### Requirement: Play button renders in score header
The system SHALL render a play/stop button in the ScoreHeader area that reflects the current playback state.

#### Scenario: Play button shown when idle
- **WHEN** no playback is active for the current score
- **THEN** the button displays a play icon (▶) and "演奏" label

#### Scenario: Stop button shown during playback
- **WHEN** playback is actively playing notes
- **THEN** the button displays a stop icon (⏹) and "停止" label

#### Scenario: Button triggers playback
- **WHEN** the user clicks the button while idle
- **THEN** playback starts from the first measure and the AudioContext is unlocked via user gesture

#### Scenario: Button stops playback
- **WHEN** the user clicks the button during active playback
- **THEN** playback stops immediately and all scheduled notes are cancelled

### Requirement: JianpuScore is playable as audio
The system SHALL convert a JianpuScore into a sequence of timed audio events that respect pitch, duration, tempo, and rests.

#### Scenario: Single note plays at correct pitch
- **WHEN** a note has degree 1, octave 0, and tempo is 120 BPM
- **THEN** the system schedules a D5 tone (≈587.33 Hz) for the note's duration

#### Scenario: Higher octave raises pitch
- **WHEN** a note has degree 1, octave 1
- **THEN** the system plays D6 (one octave above D5, ≈1174.66 Hz)

#### Scenario: Lower octave lowers pitch
- **WHEN** a note has degree 1, octave -1
- **THEN** the system plays D4 (one octave below D5, ≈293.66 Hz)

#### Scenario: Rest produces silence
- **WHEN** a note has rest: true
- **THEN** the system advances the playback clock by the note's duration without triggering any sound

#### Scenario: Dotted note extends duration
- **WHEN** a note has dotted: true and duration 1
- **THEN** the effective playback duration SHALL be 1.5 quarter-note units

#### Scenario: Tied notes merge into sustained tone
- **WHEN** note A has tied: true and note B is the next note with the same or different degree
- **THEN** the system SHALL treat both as a single sustained note whose duration equals the sum of their durations, and SHALL NOT re-trigger the envelope on note B

#### Scenario: Tempo controls playback speed
- **WHEN** a score has tempo 60 BPM
- **THEN** one quarter-note duration equals 1.0 second; at tempo 120 BPM one quarter-note equals 0.5 seconds

#### Scenario: Playback covers all measures in order
- **WHEN** a score has measures [0..N]
- **THEN** notes play sequentially from measure 0 to measure N, with no gaps between measures

#### Scenario: Playback stops at end of score
- **WHEN** the last note finishes
- **THEN** the system SHALL automatically set playback state to stopped

### Requirement: Audio synthesis uses Tone.js
The system SHALL use Tone.js as the audio engine, configuring a Synth with appropriate timbre and ADSR envelope.

#### Scenario: Synth is configured for flute-like timbre
- **WHEN** the playback engine initializes
- **THEN** the system SHALL create a Tone.Synth with triangle oscillator and ADSR envelope (attack 0.05s, decay 0.1s, sustain 0.7, release 0.15s)

#### Scenario: AudioContext starts on user gesture
- **WHEN** the user clicks Play
- **THEN** the system SHALL call Tone.start() to unlock the browser AudioContext

#### Scenario: No audio errors for valid scores
- **WHEN** playback runs on any of the 12 bundled scores
- **THEN** the system SHALL complete playback without uncaught exceptions
