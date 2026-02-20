/**
 * ScaleViewer i18n — English and Japanese translations
 *
 * To add a new language, add a key to `Language` and a full entry to `TRANSLATIONS`.
 */

export type Language = 'en' | 'ja';

export interface Translations {
    // Header
    langToggle: string;
    scaleLabel: string;
    sharpLabel: string;
    flatLabel: string;
    chordsOn: string;
    chordsOff: string;
    copyAll: string;

    // Card / Detail
    detailNotes: string;
    detailStepPattern: string;
    detailDiatonicChords: string;
    copyBtn: string;
    close: string;
    keyboardAria: string;
    circleAria: string;

    // Chord qualities
    major: string;
    minor: string;
    diminished: string;
    augmented: string;
    other: string;

    // Scale degree labels (W = Whole, H = Half)
    stepWhole: string;
    stepHalf: string;

    // Scale categories
    catDiatonicModes: string;
    catMinorVariants: string;
    catPentatonic: string;
    catBlues: string;
    catSymmetric: string;

    // Scale names (for dropdown)
    scales: Record<string, string>;
}

const EN: Translations = {
    langToggle: '日本語',
    scaleLabel: 'Scale',
    sharpLabel: '♯ Sharp',
    flatLabel: '♭ Flat',
    chordsOn: 'Chords ON',
    chordsOff: 'Chords OFF',
    copyAll: '📋 Copy All',

    detailNotes: 'Notes',
    detailStepPattern: 'Step Pattern',
    detailDiatonicChords: 'Diatonic Chords',
    copyBtn: '📋 Copy',
    close: '✕',
    keyboardAria: 'Piano keyboard showing scale notes',
    circleAria: 'Chromatic circle showing scale notes',

    major: 'major',
    minor: 'minor',
    diminished: 'diminished',
    augmented: 'augmented',
    other: 'other',

    stepWhole: 'W',
    stepHalf: 'H',

    catDiatonicModes: 'Diatonic Modes',
    catMinorVariants: 'Minor Variants',
    catPentatonic: 'Pentatonic',
    catBlues: 'Blues',
    catSymmetric: 'Symmetric',

    scales: {
        'Major (Ionian)': 'Major (Ionian)',
        'Dorian': 'Dorian',
        'Phrygian': 'Phrygian',
        'Lydian': 'Lydian',
        'Mixolydian': 'Mixolydian',
        'Natural Minor (Aeolian)': 'Natural Minor (Aeolian)',
        'Locrian': 'Locrian',
        'Harmonic Minor': 'Harmonic Minor',
        'Melodic Minor': 'Melodic Minor',
        'Major Pentatonic': 'Major Pentatonic',
        'Minor Pentatonic': 'Minor Pentatonic',
        'Blues': 'Blues',
        'Major Blues': 'Major Blues',
        'Whole Tone': 'Whole Tone',
        'Diminished (H-W)': 'Diminished (H-W)',
        'Diminished (W-H)': 'Diminished (W-H)',
        'Chromatic': 'Chromatic',
    },
};

const JA: Translations = {
    langToggle: 'English',
    scaleLabel: 'スケール',
    sharpLabel: '♯ シャープ',
    flatLabel: '♭ フラット',
    chordsOn: 'コード 表示',
    chordsOff: 'コード 非表示',
    copyAll: '📋 全コピー',

    detailNotes: '構成音',
    detailStepPattern: '音程パターン',
    detailDiatonicChords: 'ダイアトニックコード',
    copyBtn: '📋 コピー',
    close: '✕',
    keyboardAria: '鍵盤上のスケール音を表示',
    circleAria: 'クロマティックサークル上のスケール音',

    major: 'メジャー',
    minor: 'マイナー',
    diminished: 'ディミニッシュ',
    augmented: 'オーギュメント',
    other: 'その他',

    stepWhole: '全',
    stepHalf: '半',

    catDiatonicModes: 'ダイアトニックモード',
    catMinorVariants: 'マイナー系',
    catPentatonic: 'ペンタトニック',
    catBlues: 'ブルース',
    catSymmetric: 'シンメトリック',

    scales: {
        'Major (Ionian)': 'メジャー（アイオニアン）',
        'Dorian': 'ドリアン',
        'Phrygian': 'フリジアン',
        'Lydian': 'リディアン',
        'Mixolydian': 'ミクソリディアン',
        'Natural Minor (Aeolian)': 'ナチュラルマイナー（エオリアン）',
        'Locrian': 'ロクリアン',
        'Harmonic Minor': 'ハーモニックマイナー',
        'Melodic Minor': 'メロディックマイナー',
        'Major Pentatonic': 'メジャーペンタトニック',
        'Minor Pentatonic': 'マイナーペンタトニック',
        'Blues': 'ブルース',
        'Major Blues': 'メジャーブルース',
        'Whole Tone': 'ホールトーン',
        'Diminished (H-W)': 'ディミニッシュ（半全）',
        'Diminished (W-H)': 'ディミニッシュ（全半）',
        'Chromatic': 'クロマティック',
    },
};

export const TRANSLATIONS: Record<Language, Translations> = { en: EN, ja: JA };

/** Category key → translation lookup */
export const CATEGORY_KEY_MAP: Record<string, keyof Translations> = {
    'Diatonic Modes': 'catDiatonicModes',
    'Minor Variants': 'catMinorVariants',
    'Pentatonic': 'catPentatonic',
    'Blues': 'catBlues',
    'Symmetric': 'catSymmetric',
};
