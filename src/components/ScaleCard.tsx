import React, { useMemo } from 'react';
import {
    getScaleNotes,
    getIntervalLabels,
    getRootName,
    getDiatonicChords,
} from '../engine/scaleEngine';
import PianoKeyboard from './PianoKeyboard';
import { TRANSLATIONS, Language } from '../i18n/translations';

interface ScaleCardProps {
    rootIndex: number;
    scaleName: string;
    intervals: number[];
    preferFlat: boolean;
    isSelected: boolean;
    onClick: () => void;
    showChords: boolean;
    language: Language;
}

const ScaleCard: React.FC<ScaleCardProps> = ({
    rootIndex,
    scaleName,
    intervals,
    preferFlat,
    isSelected,
    onClick,
    showChords,
    language,
}) => {
    const t = TRANSLATIONS[language];
    const rootName = useMemo(() => getRootName(rootIndex, preferFlat), [rootIndex, preferFlat]);
    const notes = useMemo(() => getScaleNotes(rootIndex, intervals, preferFlat), [rootIndex, intervals, preferFlat]);
    const labels = useMemo(() => getIntervalLabels(intervals), [intervals]);
    const chords = useMemo(
        () => (showChords ? getDiatonicChords(rootIndex, intervals, preferFlat) : []),
        [showChords, rootIndex, intervals, preferFlat]
    );
    const activePitchClasses = useMemo(
        () => new Set(notes.map((n) => n.pitchClass)),
        [notes]
    );

    // Localized scale name — first word only for the badge
    const localizedName = t.scales[scaleName] ?? scaleName;
    const badgeText = localizedName.split(/[\s（(]/)[0];

    return (
        <div
            className={`scale-card ${isSelected ? 'selected' : ''}`}
            onClick={onClick}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onClick(); }}
        >
            <div className="card-header">
                <span className="key-name">{rootName}</span>
                <span className="scale-type-badge">{badgeText}</span>
            </div>

            <div className="card-notes">
                {notes.map((note, i) => (
                    <span key={i} className="note-chip">
                        <span className="note-name">{note.name}</span>
                        <span className="note-degree">{labels[i]}</span>
                    </span>
                ))}
            </div>

            <div className="card-keyboard">
                <PianoKeyboard
                    activePitchClasses={activePitchClasses}
                    rootPitchClass={rootIndex}
                    variant="compact"
                />
            </div>

            {showChords && chords.length > 0 && (
                <div className="card-chords">
                    {chords.map((chord, i) => (
                        <span key={i} className="chord-chip">
                            <span className="chord-symbol">{chord.symbol}</span>
                            <span className="chord-degree">{chord.degree}</span>
                        </span>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ScaleCard;
