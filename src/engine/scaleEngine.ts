/**
 * ScaleEngine — Core music theory computation
 *
 * All scale logic is pure functions operating on semitone interval arrays.
 * No side effects, easily testable.
 */

import { CHROMATIC_NOTES_SHARP, CHROMATIC_NOTES_FLAT } from '../data/scales';

// ---------------------------------------------------------------------------
// Note Naming
// ---------------------------------------------------------------------------

/**
 * Keys that conventionally use flats.
 * Used when the user has no explicit preference (auto mode).
 */
const FLAT_KEYS = new Set([1, 3, 5, 8, 10]); // Db, Eb, F, Ab, Bb

/**
 * Get the display name of a chromatic pitch class (0–11).
 */
export function getNoteName(pitchClass: number, preferFlat: boolean): string {
    const pc = ((pitchClass % 12) + 12) % 12;
    return preferFlat ? CHROMATIC_NOTES_FLAT[pc] : CHROMATIC_NOTES_SHARP[pc];
}

/**
 * Get the root display name for a key index (0=C … 11=B).
 */
export function getRootName(rootIndex: number, preferFlat: boolean): string {
    return getNoteName(rootIndex, preferFlat);
}

/**
 * Should this root conventionally use flats?
 */
export function shouldUseFlats(rootIndex: number): boolean {
    return FLAT_KEYS.has(rootIndex);
}

// ---------------------------------------------------------------------------
// Scale Note Computation
// ---------------------------------------------------------------------------

export interface ScaleNote {
    /** Chromatic pitch class 0–11 */
    pitchClass: number;
    /** Display name, e.g. "Eb" */
    name: string;
    /** Semitone offset from root */
    semitone: number;
}

/**
 * Compute the notes of a scale given a root and interval array.
 */
export function getScaleNotes(
    rootIndex: number,
    intervals: number[],
    preferFlat: boolean
): ScaleNote[] {
    return intervals.map((semitone) => {
        const pc = (rootIndex + semitone) % 12;
        return {
            pitchClass: pc,
            name: getNoteName(pc, preferFlat),
            semitone,
        };
    });
}

// ---------------------------------------------------------------------------
// Interval Labels
// ---------------------------------------------------------------------------

/** Map of semitone offset → degree label for 7-note scales */
const DEGREE_LABELS: Record<number, string> = {
    0: '1',
    1: '♭2',
    2: '2',
    3: '♭3',
    4: '3',
    5: '4',
    6: '♯4/♭5',
    7: '5',
    8: '♭6',
    9: '6',
    10: '♭7',
    11: '7',
};

/**
 * Convert semitone intervals to human-readable degree labels.
 */
export function getIntervalLabels(intervals: number[]): string[] {
    return intervals.map((st) => DEGREE_LABELS[st] ?? `+${st}`);
}

/**
 * Get the semitone step pattern (e.g. "2 2 1 2 2 2 1" for Major).
 */
export function getSemitonePattern(intervals: number[]): number[] {
    const steps: number[] = [];
    for (let i = 1; i < intervals.length; i++) {
        steps.push(intervals[i] - intervals[i - 1]);
    }
    // Wrap-around step back to root
    if (intervals.length > 0) {
        steps.push(12 - intervals[intervals.length - 1]);
    }
    return steps;
}

// ---------------------------------------------------------------------------
// Diatonic Chords (for 7-note scales only)
// ---------------------------------------------------------------------------

/** Chord quality determined by stacking 3rds from scale degrees */
interface DiatonicChord {
    root: string;
    quality: string;
    symbol: string;
    degree: string;
}

const ROMAN_NUMERALS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];

/**
 * Build diatonic triads by stacking scale thirds.
 * Only meaningful for 7-note scales.
 */
export function getDiatonicChords(
    rootIndex: number,
    intervals: number[],
    preferFlat: boolean
): DiatonicChord[] {
    if (intervals.length !== 7) return [];

    const chords: DiatonicChord[] = [];

    for (let degree = 0; degree < 7; degree++) {
        const root = (rootIndex + intervals[degree]) % 12;
        const third = intervals[(degree + 2) % 7] - intervals[degree];
        const fifth = intervals[(degree + 4) % 7] - intervals[degree];

        // Normalize to positive
        const thirdNorm = ((third % 12) + 12) % 12;
        const fifthNorm = ((fifth % 12) + 12) % 12;

        let quality: string;
        let qualitySuffix: string;
        let romanCase: 'upper' | 'lower';

        if (thirdNorm === 4 && fifthNorm === 7) {
            quality = 'major';
            qualitySuffix = '';
            romanCase = 'upper';
        } else if (thirdNorm === 3 && fifthNorm === 7) {
            quality = 'minor';
            qualitySuffix = 'm';
            romanCase = 'lower';
        } else if (thirdNorm === 3 && fifthNorm === 6) {
            quality = 'diminished';
            qualitySuffix = '°';
            romanCase = 'lower';
        } else if (thirdNorm === 4 && fifthNorm === 8) {
            quality = 'augmented';
            qualitySuffix = '+';
            romanCase = 'upper';
        } else {
            quality = 'other';
            qualitySuffix = '?';
            romanCase = 'lower';
        }

        const rootName = getNoteName(root, preferFlat);
        const roman = romanCase === 'lower'
            ? ROMAN_NUMERALS[degree].toLowerCase()
            : ROMAN_NUMERALS[degree];

        chords.push({
            root: rootName,
            quality,
            symbol: `${rootName}${qualitySuffix}`,
            degree: `${roman}${qualitySuffix === 'm' ? '' : qualitySuffix}`,
        });
    }

    return chords;
}

// ---------------------------------------------------------------------------
// Copy helpers
// ---------------------------------------------------------------------------

/**
 * Format a single key's scale info as a copyable text line.
 */
export function formatScaleText(
    rootIndex: number,
    scaleName: string,
    intervals: number[],
    preferFlat: boolean
): string {
    const rootName = getRootName(rootIndex, preferFlat);
    const notes = getScaleNotes(rootIndex, intervals, preferFlat);
    const labels = getIntervalLabels(intervals);
    return `${rootName} ${scaleName}: ${notes.map((n) => n.name).join(' ')}  [${labels.join(' ')}]`;
}

/**
 * Format all 12 keys as a multi-line text block.
 */
export function formatAll12Keys(
    scaleName: string,
    intervals: number[],
    preferFlat: boolean
): string {
    const lines: string[] = [];
    lines.push(`=== ${scaleName} ===`);
    for (let root = 0; root < 12; root++) {
        lines.push(formatScaleText(root, scaleName, intervals, preferFlat));
    }
    return lines.join('\n');
}
