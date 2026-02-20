import React from 'react';
import { SCALE_DEFINITIONS } from '../data/scales';
import { TRANSLATIONS, Language, CATEGORY_KEY_MAP, Translations } from '../i18n/translations';

interface HeaderProps {
    selectedScale: string;
    onScaleChange: (name: string) => void;
    preferFlat: boolean;
    onToggleFlat: () => void;
    onCopyAll: () => void;
    showChords: boolean;
    onToggleChords: () => void;
    language: Language;
    onToggleLanguage: () => void;
}

const Header: React.FC<HeaderProps> = ({
    selectedScale,
    onScaleChange,
    preferFlat,
    onToggleFlat,
    onCopyAll,
    showChords,
    onToggleChords,
    language,
    onToggleLanguage,
}) => {
    const t = TRANSLATIONS[language];

    // Group scales by category
    const categories = Array.from(
        new Set(SCALE_DEFINITIONS.map((s) => s.category))
    );

    return (
        <header className="app-header">
            <div className="header-left">
                <div className="app-logo">
                    <span className="logo-icon">♫</span>
                    <h1>ScaleViewer</h1>
                </div>
            </div>

            <div className="header-center">
                <div className="control-group">
                    <label htmlFor="scale-select">{t.scaleLabel}</label>
                    <select
                        id="scale-select"
                        value={selectedScale}
                        onChange={(e) => onScaleChange(e.target.value)}
                    >
                        {categories.map((cat) => {
                            const catKey = CATEGORY_KEY_MAP[cat];
                            const catLabel = catKey ? (t[catKey] as string) : cat;
                            return (
                                <optgroup key={cat} label={catLabel}>
                                    {SCALE_DEFINITIONS.filter((s) => s.category === cat).map((s) => (
                                        <option key={s.name} value={s.name}>
                                            {t.scales[s.name] ?? s.name}
                                        </option>
                                    ))}
                                </optgroup>
                            );
                        })}
                    </select>
                </div>

                <div className="control-group">
                    <button
                        className={`toggle-btn ${preferFlat ? 'active' : ''}`}
                        onClick={onToggleFlat}
                        title="Toggle sharp/flat notation"
                    >
                        {preferFlat ? t.flatLabel : t.sharpLabel}
                    </button>
                </div>

                <div className="control-group">
                    <button
                        className={`toggle-btn ${showChords ? 'active' : ''}`}
                        onClick={onToggleChords}
                    >
                        {showChords ? t.chordsOn : t.chordsOff}
                    </button>
                </div>
            </div>

            <div className="header-right">
                <button
                    className="toggle-btn lang-btn"
                    onClick={onToggleLanguage}
                    title="Switch language / 言語切替"
                >
                    {t.langToggle}
                </button>
                <button className="copy-all-btn" onClick={onCopyAll}>
                    {t.copyAll}
                </button>
            </div>
        </header>
    );
};

export default Header;
