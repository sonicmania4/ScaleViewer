/**
 * Unit tests for scaleEngine
 */
import { describe, it, expect } from 'vitest';
import {
    getScaleNotes,
    getIntervalLabels,
    getSemitonePattern,
    getDiatonicChords,
    formatScaleText,
    formatAll12Keys,
    getRootName,
} from './scaleEngine';
import { SCALE_DEFINITIONS } from '../data/scales';

// Helper to find a scale by name
const findScale = (name: string) =>
    SCALE_DEFINITIONS.find((s) => s.name === name)!;

describe('getScaleNotes', () => {
    it('C Major should be C D E F G A B', () => {
        const major = findScale('Major (Ionian)');
        const notes = getScaleNotes(0, major.intervals, false);
        expect(notes.map((n) => n.name)).toEqual(['C', 'D', 'E', 'F', 'G', 'A', 'B']);
    });

    it('A Natural Minor should be A B C D E F G', () => {
        const minor = findScale('Natural Minor (Aeolian)');
        const notes = getScaleNotes(9, minor.intervals, false); // A = 9
        expect(notes.map((n) => n.name)).toEqual(['A', 'B', 'C', 'D', 'E', 'F', 'G']);
    });

    it('Eb Major with flat preference', () => {
        const major = findScale('Major (Ionian)');
        const notes = getScaleNotes(3, major.intervals, true); // Eb = 3
        expect(notes.map((n) => n.name)).toEqual(['Eb', 'F', 'G', 'Ab', 'Bb', 'C', 'D']);
    });

    it('F# Major with sharp preference', () => {
        const major = findScale('Major (Ionian)');
        const notes = getScaleNotes(6, major.intervals, false); // F# = 6
        expect(notes.map((n) => n.name)).toEqual(['F#', 'G#', 'A#', 'B', 'C#', 'D#', 'F']);
    });

    it('D Dorian', () => {
        const dorian = findScale('Dorian');
        const notes = getScaleNotes(2, dorian.intervals, false); // D = 2
        expect(notes.map((n) => n.name)).toEqual(['D', 'E', 'F', 'G', 'A', 'B', 'C']);
    });

    it('every scale definition produces correct number of notes', () => {
        for (const scale of SCALE_DEFINITIONS) {
            for (let root = 0; root < 12; root++) {
                const notes = getScaleNotes(root, scale.intervals, false);
                expect(notes).toHaveLength(scale.intervals.length);
            }
        }
    });
});

describe('getIntervalLabels', () => {
    it('Major intervals → 1 2 3 4 5 6 7', () => {
        const major = findScale('Major (Ionian)');
        expect(getIntervalLabels(major.intervals)).toEqual(['1', '2', '3', '4', '5', '6', '7']);
    });

    it('Natural Minor intervals → 1 2 ♭3 4 5 ♭6 ♭7', () => {
        const minor = findScale('Natural Minor (Aeolian)');
        expect(getIntervalLabels(minor.intervals)).toEqual(['1', '2', '♭3', '4', '5', '♭6', '♭7']);
    });

    it('Dorian intervals → 1 2 ♭3 4 5 6 ♭7', () => {
        const dorian = findScale('Dorian');
        expect(getIntervalLabels(dorian.intervals)).toEqual(['1', '2', '♭3', '4', '5', '6', '♭7']);
    });
});

describe('getSemitonePattern', () => {
    it('Major → 2 2 1 2 2 2 1', () => {
        const major = findScale('Major (Ionian)');
        expect(getSemitonePattern(major.intervals)).toEqual([2, 2, 1, 2, 2, 2, 1]);
    });

    it('Whole Tone → 2 2 2 2 2 2', () => {
        const wt = findScale('Whole Tone');
        expect(getSemitonePattern(wt.intervals)).toEqual([2, 2, 2, 2, 2, 2]);
    });
});

describe('getDiatonicChords', () => {
    it('C Major diatonic triads', () => {
        const major = findScale('Major (Ionian)');
        const chords = getDiatonicChords(0, major.intervals, false);
        expect(chords).toHaveLength(7);
        expect(chords.map((c) => c.symbol)).toEqual([
            'C', 'Dm', 'Em', 'F', 'G', 'Am', 'B°',
        ]);
        expect(chords.map((c) => c.degree)).toEqual([
            'I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii°',
        ]);
    });

    it('returns empty for non-7-note scales', () => {
        const penta = findScale('Major Pentatonic');
        const chords = getDiatonicChords(0, penta.intervals, false);
        expect(chords).toEqual([]);
    });
});

describe('getRootName', () => {
    it('sharp preference', () => {
        expect(getRootName(0, false)).toBe('C');
        expect(getRootName(1, false)).toBe('C#');
        expect(getRootName(3, false)).toBe('D#');
    });

    it('flat preference', () => {
        expect(getRootName(1, true)).toBe('Db');
        expect(getRootName(3, true)).toBe('Eb');
        expect(getRootName(10, true)).toBe('Bb');
    });
});

describe('formatScaleText', () => {
    it('formats C Major correctly', () => {
        const major = findScale('Major (Ionian)');
        const text = formatScaleText(0, major.name, major.intervals, false);
        expect(text).toContain('C Major (Ionian)');
        expect(text).toContain('C D E F G A B');
    });
});

describe('formatAll12Keys', () => {
    it('produces 13 lines (header + 12 keys)', () => {
        const major = findScale('Major (Ionian)');
        const text = formatAll12Keys(major.name, major.intervals, false);
        const lines = text.split('\n');
        expect(lines).toHaveLength(13);
        expect(lines[0]).toContain('Major (Ionian)');
    });
});
