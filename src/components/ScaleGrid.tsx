import React from 'react';
import ScaleCard from './ScaleCard';
import { Language } from '../i18n/translations';

interface ScaleGridProps {
    scaleName: string;
    intervals: number[];
    preferFlat: boolean;
    selectedRoot: number | null;
    onSelectRoot: (root: number) => void;
    showChords: boolean;
    language: Language;
}

const ScaleGrid: React.FC<ScaleGridProps> = ({
    scaleName,
    intervals,
    preferFlat,
    selectedRoot,
    onSelectRoot,
    showChords,
    language,
}) => {
    return (
        <div className="scale-grid">
            {Array.from({ length: 12 }, (_, root) => (
                <ScaleCard
                    key={root}
                    rootIndex={root}
                    scaleName={scaleName}
                    intervals={intervals}
                    preferFlat={preferFlat}
                    isSelected={selectedRoot === root}
                    onClick={() => onSelectRoot(root)}
                    showChords={showChords}
                    language={language}
                />
            ))}
        </div>
    );
};

export default ScaleGrid;
