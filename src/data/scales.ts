/**
 * Scale Definitions — Data-Driven
 *
 * Each scale is defined by:
 *   - name: Display name
 *   - intervals: Array of semitone offsets from root (root = 0 always included)
 *   - category: Grouping for UI
 *
 * To add a new scale, just add an entry to SCALE_DEFINITIONS.
 */

export interface ScaleDefinition {
    name: string;
    intervals: number[];
    category: string;
}

export const SCALE_DEFINITIONS: ScaleDefinition[] = [
    // --- Diatonic Modes ---
    { name: 'Major (Ionian)', intervals: [0, 2, 4, 5, 7, 9, 11], category: 'Diatonic Modes' },
    { name: 'Dorian', intervals: [0, 2, 3, 5, 7, 9, 10], category: 'Diatonic Modes' },
    { name: 'Phrygian', intervals: [0, 1, 3, 5, 7, 8, 10], category: 'Diatonic Modes' },
    { name: 'Lydian', intervals: [0, 2, 4, 6, 7, 9, 11], category: 'Diatonic Modes' },
    { name: 'Mixolydian', intervals: [0, 2, 4, 5, 7, 9, 10], category: 'Diatonic Modes' },
    { name: 'Natural Minor (Aeolian)', intervals: [0, 2, 3, 5, 7, 8, 10], category: 'Diatonic Modes' },
    { name: 'Locrian', intervals: [0, 1, 3, 5, 6, 8, 10], category: 'Diatonic Modes' },

    // --- Minor Variants ---
    { name: 'Harmonic Minor', intervals: [0, 2, 3, 5, 7, 8, 11], category: 'Minor Variants' },
    { name: 'Melodic Minor', intervals: [0, 2, 3, 5, 7, 9, 11], category: 'Minor Variants' },

    // --- Pentatonic ---
    { name: 'Major Pentatonic', intervals: [0, 2, 4, 7, 9], category: 'Pentatonic' },
    { name: 'Minor Pentatonic', intervals: [0, 3, 5, 7, 10], category: 'Pentatonic' },

    // --- Blues ---
    { name: 'Blues', intervals: [0, 3, 5, 6, 7, 10], category: 'Blues' },
    { name: 'Major Blues', intervals: [0, 2, 3, 4, 7, 9], category: 'Blues' },

    // --- Symmetric ---
    { name: 'Whole Tone', intervals: [0, 2, 4, 6, 8, 10], category: 'Symmetric' },
    { name: 'Diminished (H-W)', intervals: [0, 1, 3, 4, 6, 7, 9, 10], category: 'Symmetric' },
    { name: 'Diminished (W-H)', intervals: [0, 2, 3, 5, 6, 8, 9, 11], category: 'Symmetric' },
    { name: 'Chromatic', intervals: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], category: 'Symmetric' },
];

/** The 12 root notes in chromatic order (using sharps) */
export const ROOT_NOTES_SHARP = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'] as const;
export const ROOT_NOTES_FLAT = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'] as const;

/** The 12 chromatic pitch classes for display */
export const CHROMATIC_NOTES_SHARP = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
export const CHROMATIC_NOTES_FLAT = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
