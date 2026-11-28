export type ColorSpace = 'oklch' | 'oklch-plus'
export type GamutPoint = { l: number; c: number }
type Color = { mode?: ColorSpace; l: number; c?: number; h?: number; alpha?: number }

export const COLOR_SPACES: Record<ColorSpace, { label: string; maxChroma: number }>
export function oklchToPlus(color: Color): Color & { mode: 'oklch-plus'; c: number }
export function plusToOklch(color: Color): Color & { mode: 'oklch'; c: number }
export function toCartesian(color: Color): { l: number; a: number; b: number }
export function maxChromaStep(mode: ColorSpace, l: number, hues: readonly number[], limit: number, step: number): number
export function safeChromaAtLightness(mode: ColorSpace, l: number, step: number): number
export function getGamutEdgePath(mode: ColorSpace, step: number): readonly GamutPoint[]
export function findMaxGamutEdgeIndex(path: readonly GamutPoint[]): number
export function evenlySpacedHues(count: number, startHue?: number): number[]
export function lockedPaletteChroma(
  mode: ColorSpace, l: number, hues: readonly number[], path: readonly GamutPoint[], step: number,
): number
export function maxGamutEdgePalette(mode: ColorSpace, count: number, startHue?: number, step?: number): string[]
export function paletteAtGamutEdge(mode: ColorSpace, count: number, edge: GamutPoint, startHue?: number, step?: number): string[]
