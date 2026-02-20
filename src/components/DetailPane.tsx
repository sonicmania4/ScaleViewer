import React, { useMemo, useCallback } from 'react';
import {
    getScaleNotes,
    getIntervalLabels,
    getSemitonePattern,
    getDiatonicChords,
    getRootName,
    formatScaleText,
} from '../engine/scaleEngine';
import PianoKeyboard from './PianoKeyboard';
import ChromaticCircle from './ChromaticCircle';
import { TRANSLATIONS, Language } from '../i18n/translations';

interface DetailPaneProps {
    rootIndex: number;
    scaleName: string;
    intervals: number[];
    preferFlat: boolean;
    showChords: boolean;
    language: Language;
    onClose: () => void;
}

const DetailPane: React.FC<DetailPaneProps> = ({
    rootIndex,
    scaleName,
    intervals,
    preferFlat,
    showChords,
    language,
    onClose,
}) => {
    const t = TRANSLATIONS[language];
    const rootName = useMemo(() => getRootName(rootIndex, preferFlat), [rootIndex, preferFlat]);
    const notes = useMemo(() => getScaleNotes(rootIndex, intervals, preferFlat), [rootIndex, intervals, preferFlat]);
    const labels = useMemo(() => getIntervalLabels(intervals), [intervals]);
    const pattern = useMemo(() => getSemitonePattern(intervals), [intervals]);
    const chords = useMemo(
        () => getDiatonicChords(rootIndex, intervals, preferFlat),
        [rootIndex, intervals, preferFlat]
    );

    const displayScaleName = t.scales[scaleName] ?? scaleName;

    const handleCopy = useCallback(async () => {
        const text = formatScaleText(rootIndex, scaleName, intervals, preferFlat);
        try {
            await navigator.clipboard.writeText(text);
        } catch {
            const textarea = document.createElement('textarea');
            textarea.value = text;
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand('copy');
            document.body.removeChild(textarea);
        }
    }, [rootIndex, scaleName, intervals, preferFlat]);

    const activePitchClasses = useMemo(
        () => new Set(notes.map((n) => n.pitchClass)),
        [notes]
    );

    return (
        <div className="detail-pane">
            <div className="detail-header">
                <h2>{rootName} {displayScaleName}</h2>
                <div className="detail-actions">
                    <button className="copy-btn" onClick={handleCopy}>{t.copyBtn}</button>
                    <button className="close-btn" onClick={onClose}>{t.close}</button>
                </div>
            </div>

            <div className="detail-body">
                <div className="detail-section">
                    <h3>{t.detailNotes}</h3>
                    <div className="detail-notes">
                        {notes.map((note, i) => (
                            <div key={i} className="detail-note-item">
                                <span className="detail-note-name">{note.name}</span>
                                <span className="detail-note-degree">{labels[i]}</span>
                                <span className="detail-note-semitone">+{note.semitone}st</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="detail-section">
                    <h3>{t.detailStepPattern}</h3>
                    <div className="step-pattern">
                        {pattern.map((step, i) => (
                            <span key={i} className="step-badge">
                                {step === 1 ? t.stepHalf : step === 2 ? t.stepWhole : `${step}H`}
                            </span>
                        ))}
                    </div>
                </div>

                {showChords && chords.length > 0 && (
                    <div className="detail-section">
                        <h3>{t.detailDiatonicChords}</h3>
                        <div className="detail-chords">
                            {chords.map((chord, i) => (
                                <div key={i} className="detail-chord-item">
                                    <span className="detail-chord-degree">{chord.degree}</span>
                                    <span className="detail-chord-symbol">{chord.symbol}</span>
                                    <span className="detail-chord-quality">
                                        {t[chord.quality as keyof typeof t] as string ?? chord.quality}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                <div className="detail-visualizations">
                    <div className="detail-section viz-section">
                        <h3>Keyboard</h3>
                        <PianoKeyboard activePitchClasses={activePitchClasses} rootPitchClass={rootIndex} />
                    </div>
                    <div className="detail-section viz-section">
                        <h3>Circle</h3>
                        <ChromaticCircle
                            activePitchClasses={activePitchClasses}
                            rootPitchClass={rootIndex}
                            preferFlat={preferFlat}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DetailPane;
