import React from 'react';
import { getNoteName } from '../engine/scaleEngine';

interface ChromaticCircleProps {
    activePitchClasses: Set<number>;
    rootPitchClass: number;
    preferFlat: boolean;
}

/**
 * SVG chromatic circle (12 notes arranged in a clock-like circle)
 * with highlighted scale notes.
 */
const ChromaticCircle: React.FC<ChromaticCircleProps> = ({
    activePitchClasses,
    rootPitchClass,
    preferFlat,
}) => {
    const cx = 100;
    const cy = 100;
    const radius = 80;
    const noteRadius = 16;

    return (
        <svg
            className="chromatic-circle"
            viewBox="0 0 200 200"
            width="100%"
            height="auto"
            role="img"
            aria-label="Chromatic circle showing scale notes"
        >
            {/* Background circle */}
            <circle cx={cx} cy={cy} r={radius} className="circle-bg" />

            {/* Lines connecting active notes */}
            {(() => {
                const activeIndices = Array.from({ length: 12 }, (_, i) => i).filter(
                    (i) => activePitchClasses.has(i)
                );
                const lines: React.ReactElement[] = [];
                for (let i = 0; i < activeIndices.length; i++) {
                    const next = (i + 1) % activeIndices.length;
                    const angle1 = (activeIndices[i] * 30 - 90) * (Math.PI / 180);
                    const angle2 = (activeIndices[next] * 30 - 90) * (Math.PI / 180);
                    lines.push(
                        <line
                            key={`line-${i}`}
                            x1={cx + radius * Math.cos(angle1)}
                            y1={cy + radius * Math.sin(angle1)}
                            x2={cx + radius * Math.cos(angle2)}
                            y2={cy + radius * Math.sin(angle2)}
                            className="circle-connector"
                        />
                    );
                }
                return lines;
            })()}

            {/* Note dots */}
            {Array.from({ length: 12 }, (_, pc) => {
                const angle = (pc * 30 - 90) * (Math.PI / 180);
                const x = cx + radius * Math.cos(angle);
                const y = cy + radius * Math.sin(angle);
                const isActive = activePitchClasses.has(pc);
                const isRoot = pc === rootPitchClass;
                const noteName = getNoteName(pc, preferFlat);

                return (
                    <g key={pc}>
                        <circle
                            cx={x}
                            cy={y}
                            r={isActive ? noteRadius : noteRadius * 0.65}
                            className={`circle-note ${isActive ? 'active' : ''} ${isRoot ? 'root' : ''}`}
                        />
                        <text
                            x={x}
                            y={y}
                            className={`circle-label ${isActive ? 'active' : ''} ${isRoot ? 'root' : ''}`}
                            textAnchor="middle"
                            dominantBaseline="central"
                        >
                            {noteName}
                        </text>
                    </g>
                );
            })}
        </svg>
    );
};

export default ChromaticCircle;
