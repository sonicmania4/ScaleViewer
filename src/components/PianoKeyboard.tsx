import React from 'react';

/**
 * Props for PianoKeyboard.
 *
 * Designed for future extensibility:
 *  - onKeyClick callback for Web Audio / MIDI playback
 *  - octaves prop for multi-octave display
 */
export interface PianoKeyboardProps {
    /** Set of chromatic pitch classes (0–11) that belong to the scale */
    activePitchClasses: Set<number>;
    /** The root pitch class (0–11), highlighted in a distinct colour */
    rootPitchClass: number;
    /** Optional: called when a key is clicked (for future Web Audio / MIDI) */
    onKeyClick?: (pitchClass: number) => void;
    /** How many octaves to render (default 1) */
    octaves?: number;
    /** Variant: 'full' for detail pane, 'compact' for cards */
    variant?: 'full' | 'compact';
}

/* ------------------------------------------------------------------ */
/*  Key layout data                                                    */
/* ------------------------------------------------------------------ */

interface KeyDef {
    pitchClass: number;  // 0–11
    isBlack: boolean;
}

/** One octave of keys in visual left-to-right order */
const OCTAVE_KEYS: KeyDef[] = [
    { pitchClass: 0, isBlack: false }, // C
    { pitchClass: 1, isBlack: true }, // C#
    { pitchClass: 2, isBlack: false }, // D
    { pitchClass: 3, isBlack: true }, // D#
    { pitchClass: 4, isBlack: false }, // E
    { pitchClass: 5, isBlack: false }, // F
    { pitchClass: 6, isBlack: true }, // F#
    { pitchClass: 7, isBlack: false }, // G
    { pitchClass: 8, isBlack: true }, // G#
    { pitchClass: 9, isBlack: false }, // A
    { pitchClass: 10, isBlack: true }, // A#
    { pitchClass: 11, isBlack: false }, // B
];

/**
 * Black-key X offsets as a percentage of total keyboard width.
 * There are 7 white keys; each white key = 1/7 = ~14.286% of the width.
 * Black keys sit between specific white keys:
 *   C# between C(0) & D(1)  → offset ≈  1/7 - halfBlack
 *   D# between D(1) & E(2)  → offset ≈  2/7 - halfBlack
 *   F# between F(3) & G(4)  → offset ≈  4/7 - halfBlack
 *   G# between G(4) & A(5)  → offset ≈  5/7 - halfBlack
 *   A# between A(5) & B(6)  → offset ≈  6/7 - halfBlack
 */
const WHITE_KEY_PCT = 100 / 7;          // ≈14.286%
const BLACK_KEY_WIDTH_PCT = WHITE_KEY_PCT * 0.6; // ≈8.57%
const HALF_BLACK = BLACK_KEY_WIDTH_PCT / 2;

const BLACK_KEY_OFFSETS: Record<number, number> = {
    1: 1 * WHITE_KEY_PCT - HALF_BLACK,   // C#
    3: 2 * WHITE_KEY_PCT - HALF_BLACK,   // D#
    6: 4 * WHITE_KEY_PCT - HALF_BLACK,   // F#
    8: 5 * WHITE_KEY_PCT - HALF_BLACK,   // G#
    10: 6 * WHITE_KEY_PCT - HALF_BLACK,   // A#
};

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

const PianoKeyboard: React.FC<PianoKeyboardProps> = ({
    activePitchClasses,
    rootPitchClass,
    onKeyClick,
    octaves = 1,
    variant = 'full',
}) => {
    // Build key list for N octaves (future ready)
    const keys: KeyDef[] = [];
    for (let oct = 0; oct < octaves; oct++) {
        for (const k of OCTAVE_KEYS) {
            keys.push({ ...k });
        }
    }

    const whiteKeys = keys.filter((k) => !k.isBlack);
    const blackKeys = keys.filter((k) => k.isBlack);

    const isCompact = variant === 'compact';

    return (
        <div
            className={`pk-container ${isCompact ? 'pk-compact' : 'pk-full'}`}
            role="img"
            aria-label="Piano keyboard showing scale notes"
        >
            {/* White keys layer */}
            <div className="pk-whites">
                {whiteKeys.map((key, i) => {
                    const isActive = activePitchClasses.has(key.pitchClass);
                    const isRoot = key.pitchClass === rootPitchClass;
                    const cls = [
                        'pk-key pk-white',
                        isRoot ? 'pk-root' : isActive ? 'pk-active' : '',
                    ].join(' ');

                    return (
                        <div
                            key={`w-${i}-${key.pitchClass}`}
                            className={cls}
                            onClick={() => onKeyClick?.(key.pitchClass)}
                            data-pc={key.pitchClass}
                        >
                            {/* Dot indicator */}
                            {(isActive || isRoot) && <span className="pk-dot" />}
                        </div>
                    );
                })}
            </div>

            {/* Black keys layer (absolutely positioned) */}
            {blackKeys.map((key) => {
                const isActive = activePitchClasses.has(key.pitchClass);
                const isRoot = key.pitchClass === rootPitchClass;
                const cls = [
                    'pk-key pk-black',
                    isRoot ? 'pk-root' : isActive ? 'pk-active' : '',
                ].join(' ');
                const left = BLACK_KEY_OFFSETS[key.pitchClass];

                return (
                    <div
                        key={`b-${key.pitchClass}`}
                        className={cls}
                        style={{ left: `${left}%`, width: `${BLACK_KEY_WIDTH_PCT}%` }}
                        onClick={() => onKeyClick?.(key.pitchClass)}
                        data-pc={key.pitchClass}
                    >
                        {(isActive || isRoot) && <span className="pk-dot" />}
                    </div>
                );
            })}
        </div>
    );
};

export default PianoKeyboard;
