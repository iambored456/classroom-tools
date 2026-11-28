import { displayable, formatHex } from 'culori';
import { COLOR_SPACES } from './color-spaces.js';

export { COLOR_SPACES, oklchToPlus, plusToOklch, toCartesian } from './color-spaces.js';

const wholeDegrees = Array.from({ length: 360 }, (_, hue) => hue);
const coarseHues = wholeDegrees.filter(hue => hue % 5 === 0);
const lightnessSteps = 200;
const gamutEdgePaths = new Map();

// Search integer slider steps so writing the result to a range input cannot round it up.
export function maxChromaStep(mode, l, hues, limit, step) {
    if (l <= 0 || l >= 1) return 0;
    const stepsPerUnit = 1 / step;
    const inGamut = tick => {
        const c = tick / stepsPerUnit;
        return hues.every(h => displayable({ mode, l, c, h }));
    };

    let high = Math.floor(limit * stepsPerUnit);
    if (inGamut(high)) return high / stepsPerUnit;
    let low = 0;
    while (high - low > 1) {
        const mid = Math.floor((low + high) / 2);
        if (inGamut(mid)) low = mid;
        else high = mid;
    }
    return low / stepsPerUnit;
}

export function safeChromaAtLightness(mode, l, step) {
    const limit = maxChromaStep(mode, l, coarseHues, COLOR_SPACES[mode].maxChroma, step);
    return maxChromaStep(mode, l, wholeDegrees, limit, step);
}

export function getGamutEdgePath(mode, step) {
    const key = `${mode}:${step}`;
    if (!gamutEdgePaths.has(key)) {
        const points = Array.from({ length: lightnessSteps + 1 }, (_, index) => {
            const l = index / lightnessSteps;
            return { l, c: safeChromaAtLightness(mode, l, step) };
        });
        gamutEdgePaths.set(key, points);
    }
    return gamutEdgePaths.get(key);
}

export function findMaxGamutEdgeIndex(path) {
    return path.reduce((best, point, index) => point.c > path[best].c ? index : best, 0);
}

export function evenlySpacedHues(count, startHue = 0) {
    return Array.from({ length: count }, (_, index) => (startHue + index * 360 / count) % 360);
}

export function lockedPaletteChroma(mode, l, hues, path, step) {
    const point = path[Math.round(l * (path.length - 1))];
    const limit = point?.l === l ? point.c : safeChromaAtLightness(mode, l, step);
    // Rotation and spiral turns can place colours between the reference hue samples.
    return maxChromaStep(mode, l, hues, limit, step);
}

export function maxGamutEdgePalette(mode, count, startHue = 0, step = 0.001) {
    if (count === 0) return [];
    const path = getGamutEdgePath(mode, step);
    return paletteAtGamutEdge(mode, count, path[findMaxGamutEdgeIndex(path)], startHue, step);
}

export function paletteAtGamutEdge(mode, count, { l, c: limit }, startHue = 0, step = 0.001) {
    const hues = evenlySpacedHues(count, startHue);
    const c = maxChromaStep(mode, l, hues, limit, step);
    return hues.map(h => formatHex({ mode, l, c, h }));
}
