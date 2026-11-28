import assert from 'node:assert/strict';
import test from 'node:test';
import { converter, displayable, formatHex, parse } from 'culori';
import {
    maxChromaStep, maxGamutEdgePalette, oklchToPlus, plusToOklch, safeChromaAtLightness, toCartesian
} from '@classroom-tools/oklch-colors';

const close = (actual, expected, tolerance = 1e-10) =>
    assert.ok(Math.abs(actual - expected) < tolerance, `${actual} != ${expected}`);

test('published half-saturation, black, and white anchors', () => {
    const half = oklchToPlus({ l: 1, c: 0.34, h: 120, alpha: 0.5 });
    close(half.l, 1);
    close(half.c, 0.5);
    assert.equal(half.h, 120);
    assert.equal(half.alpha, 0.5);
    close(plusToOklch(half).c, 0.34);
    assert.equal(formatHex({ mode: 'oklch-plus', l: 0, c: 0 }), '#000000');
    assert.equal(formatHex({ mode: 'oklch-plus', l: 1, c: 0 }), '#ffffff');
});

test('converting to Oklch+ and back preserves sRGB colours across the cube', () => {
    const toPlus = converter('oklch-plus');
    const toRgb = converter('rgb');
    // Sample exact 8-bit colours, avoiding half-byte rounding ties at e.g. 0.5.
    const levels = [0, 64 / 255, 128 / 255, 192 / 255, 1];
    for (const r of levels) {
        for (const g of levels) {
            for (const b of levels) {
                const source = { mode: 'rgb', r, g, b, alpha: 0.7 };
                const roundTrip = toRgb(toPlus(source));
                for (const channel of ['r', 'g', 'b']) close(roundTrip[channel], source[channel], 1e-6);
                close(roundTrip.alpha, 0.7);
                assert.equal(formatHex(toPlus(source)), formatHex(source));
            }
        }
    }
});

test('forward/inverse transforms retain hue and coordinates including zero chroma', () => {
    for (const l of [0, 0.001, 0.35, 0.7, 1]) {
        for (const c of [0, 0.001, 0.1, 0.34, 0.4]) {
            const source = { mode: 'oklch', l, c, h: 270 };
            const roundTrip = plusToOklch(oklchToPlus(source));
            close(roundTrip.l, l);
            close(roundTrip.c, c);
            close(roundTrip.h, 270);
        }
    }
});

test('same coordinates produce different colours without hijacking CSS oklch()', () => {
    const standard = { mode: 'oklch', l: 0.7, c: 0.1, h: 40 };
    assert.notEqual(formatHex(standard), formatHex({ ...standard, mode: 'oklch-plus' }));
    assert.equal(parse('oklch(0.7 0.1 40)').mode, 'oklch');
    assert.equal(formatHex('oklch(0.7 0.1 40)'), formatHex(standard));
});

test('3D coordinates use transformed axes and hue in degrees', () => {
    const plus = oklchToPlus({ l: 0.7, c: 0.34, h: 90 });
    const point = toCartesian(plus);
    close(point.a, 0);
    close(point.b, 0.5);
    close(point.l, 0.7 ** 0.73);
});

test('inverse rejects the chroma singularity and invalid inputs', () => {
    for (const c of [-0.1, 1, 2, NaN, Infinity]) {
        assert.throws(() => plusToOklch({ l: 0.7, c, h: 0 }), RangeError);
    }
});

test('maximum chroma stays on a safe slider step at the Oklch+ blue edge', () => {
    const mode = 'oklch-plus';
    const l = 0.9;
    const limit = safeChromaAtLightness(mode, l, 0.001);
    assert.equal(limit, 0.192);
    assert.equal(displayable({ mode, l, c: 0.193, h: 270 }), false);
    assert.equal(maxChromaStep(mode, l, [270], 0.193, 0.001), limit);
});

test('locked palettes fit every generated hue at both ends and between sampled angles', () => {
    const hues = Array.from({ length: 88 }, (_, i) => (91.4 + i * 360 / 88) % 360);
    for (const mode of ['oklch', 'oklch-plus']) {
        for (const l of [0, 0.005, 0.6273, 0.8, 0.9, 0.995, 1]) {
            const limit = safeChromaAtLightness(mode, l, 0.001);
            const c = maxChromaStep(mode, l, hues, limit, 0.001);
            assert.equal(c, Number(c.toFixed(3)));
            assert.ok(hues.every(h => displayable({ mode, l, c, h })));
        }
    }
});

test('a spiral hue between whole degrees can require one lower chroma step', () => {
    const mode = 'oklch-plus', l = 0.90050966, h = 267.55;
    assert.equal(displayable({ mode, l, c: 0.192, h }), false);
    const limit = safeChromaAtLightness(mode, l, 0.001);
    const c = maxChromaStep(mode, l, [h], limit, 0.001);
    assert.equal(c, 0.191);
    assert.ok(displayable({ mode, l, c, h }));
});

test('Oklch+ Find Max returns the seven equally spaced, in-gamut colours in hue order', () => {
    assert.deepEqual(maxGamutEdgePalette('oklch-plus', 7), [
        '#ee8aaa', '#ed955f', '#bdb147', '#65c589', '#0bc4d5', '#79affd', '#c597eb'
    ]);
    assert.deepEqual(maxGamutEdgePalette('oklch-plus', 1), ['#ee8aaa']);
    assert.deepEqual(maxGamutEdgePalette('oklch-plus', 0), []);
});
