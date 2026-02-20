# ScaleViewer — 12-Key Scale Reference

A cross-platform standalone music utility that displays all 12 keys for any scale at a glance.  
Built with **Electron + Vite + React + TypeScript**.

![Dark themed music scale viewer application](https://img.shields.io/badge/platform-Windows%20%7C%20macOS-blue)

## Features

- **17 scale types**: Major, Minor, Dorian, Phrygian, Lydian, Mixolydian, Locrian, Harmonic/Melodic Minor, Pentatonics, Blues, Whole Tone, Diminished, Chromatic
- **12-key grid**: See all keys C–B simultaneously
- **♯/♭ toggle**: Switch between sharp and flat notation
- **Detail pane**: Click any card → degrees, step pattern, diatonic chords, piano keyboard, chromatic circle
- **Copy**: Copy single key or all 12 keys to clipboard (`Ctrl+C`)
- **Persistent settings**: Scale type, notation, chord display saved across sessions

## Quick Start (Development)

```bash
# Install dependencies
npm install

# Run in browser (no Electron)
npm run dev
# → http://localhost:5173

# Run unit tests
npm test
```

## Electron (Desktop App)

```bash
# Dev with Electron window
npm run electron:dev

# Build for Windows
npm run electron:build:win

# Build for macOS
npm run electron:build:mac
```

Output: `release/` folder with installer (`.exe` / `.dmg`).

## Project Structure

```
ScaleViewer/
├── src/
│   ├── data/scales.ts          # Scale definitions (data-driven)
│   ├── engine/scaleEngine.ts   # Core music theory logic
│   ├── engine/scaleEngine.test.ts
│   ├── components/
│   │   ├── Header.tsx          # Scale selector, toggles
│   │   ├── ScaleGrid.tsx       # 4×3 card grid
│   │   ├── ScaleCard.tsx       # Per-key card
│   │   ├── DetailPane.tsx      # Expanded info panel
│   │   ├── PianoKeyboard.tsx   # SVG keyboard
│   │   └── ChromaticCircle.tsx # SVG 12-note circle
│   ├── hooks/useLocalStorage.ts
│   ├── App.tsx / App.css
│   └── index.css               # Design tokens
├── electron/
│   ├── main.ts
│   └── preload.ts
└── electron-builder.yml
```

## Adding a New Scale

Edit `src/data/scales.ts` and add an entry:

```ts
{ name: 'Hungarian Minor', intervals: [0, 2, 3, 6, 7, 8, 11], category: 'Exotic' },
```

The app will automatically show it in the dropdown, grouped by category.

## Components

| Component | Purpose |
|---|---|
| `Header` | Scale type dropdown (grouped by category), ♯/♭ toggle, chords toggle, copy-all |
| `ScaleGrid` | Renders 12 `ScaleCard` components in a responsive CSS grid |
| `ScaleCard` | Displays key name, notes with degree labels, optional chord symbols |
| `DetailPane` | Full detail view with semitone steps, diatonic chords, keyboard & circle |
| `PianoKeyboard` | SVG one-octave keyboard highlighting active scale notes |
| `ChromaticCircle` | SVG 12-note clock circle with polygon connecting scale notes |

## Scale Engine

All computation is in `src/engine/scaleEngine.ts` — pure functions, no side effects:

- `getScaleNotes(root, intervals, preferFlat)` → note array
- `getIntervalLabels(intervals)` → degree labels
- `getSemitonePattern(intervals)` → step sizes
- `getDiatonicChords(root, intervals, preferFlat)` → triad symbols
- `formatScaleText()` / `formatAll12Keys()` → clipboard text

## License

MIT
