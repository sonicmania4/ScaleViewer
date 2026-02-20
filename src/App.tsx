import React, { useCallback, useMemo } from 'react';
import { SCALE_DEFINITIONS } from './data/scales';
import { formatAll12Keys } from './engine/scaleEngine';
import { useLocalStorage } from './hooks/useLocalStorage';
import { Language, TRANSLATIONS } from './i18n/translations';
import Header from './components/Header';
import ScaleGrid from './components/ScaleGrid';
import DetailPane from './components/DetailPane';
import './App.css';

const App: React.FC = () => {
    // Persisted state
    const [selectedScaleName, setSelectedScaleName] = useLocalStorage<string>(
        'scaleviewer-scale',
        'Major (Ionian)'
    );
    const [preferFlat, setPreferFlat] = useLocalStorage<boolean>(
        'scaleviewer-prefer-flat',
        false
    );
    const [showChords, setShowChords] = useLocalStorage<boolean>(
        'scaleviewer-show-chords',
        true
    );
    const [selectedRoot, setSelectedRoot] = useLocalStorage<number | null>(
        'scaleviewer-selected-root',
        null
    );
    const [language, setLanguage] = useLocalStorage<Language>(
        'scaleviewer-language',
        'en'
    );

    // Resolve current scale
    const currentScale = useMemo(
        () => SCALE_DEFINITIONS.find((s) => s.name === selectedScaleName) ?? SCALE_DEFINITIONS[0],
        [selectedScaleName]
    );

    // Handlers
    const handleToggleFlat = useCallback(() => setPreferFlat((prev) => !prev), [setPreferFlat]);
    const handleToggleChords = useCallback(() => setShowChords((prev) => !prev), [setShowChords]);
    const handleToggleLanguage = useCallback(
        () => setLanguage((prev) => (prev === 'en' ? 'ja' : 'en')),
        [setLanguage]
    );

    const handleCopyAll = useCallback(async () => {
        const text = formatAll12Keys(currentScale.name, currentScale.intervals, preferFlat);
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
    }, [currentScale, preferFlat]);

    const handleCloseDetail = useCallback(() => setSelectedRoot(null), [setSelectedRoot]);

    // Keyboard shortcut: Ctrl/Cmd+C copies all
    React.useEffect(() => {
        const handler = (e: KeyboardEvent) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'c') {
                if (window.getSelection()?.toString()) return;
                e.preventDefault();
                handleCopyAll();
            }
        };
        window.addEventListener('keydown', handler);
        return () => window.removeEventListener('keydown', handler);
    }, [handleCopyAll]);

    return (
        <div className={`app lang-${language}`}>
            <Header
                selectedScale={selectedScaleName}
                onScaleChange={setSelectedScaleName}
                preferFlat={preferFlat}
                onToggleFlat={handleToggleFlat}
                onCopyAll={handleCopyAll}
                showChords={showChords}
                onToggleChords={handleToggleChords}
                language={language}
                onToggleLanguage={handleToggleLanguage}
            />

            <main className="app-main">
                <ScaleGrid
                    scaleName={currentScale.name}
                    intervals={currentScale.intervals}
                    preferFlat={preferFlat}
                    selectedRoot={selectedRoot}
                    onSelectRoot={setSelectedRoot}
                    showChords={showChords}
                    language={language}
                />

                {selectedRoot !== null && (
                    <DetailPane
                        rootIndex={selectedRoot}
                        scaleName={currentScale.name}
                        intervals={currentScale.intervals}
                        preferFlat={preferFlat}
                        showChords={showChords}
                        language={language}
                        onClose={handleCloseDetail}
                    />
                )}
            </main>
        </div>
    );
};

export default App;
