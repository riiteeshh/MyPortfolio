export type GlyphLayout = {
  maxDots: number;
  maxFontPx: number;
  widthShare: number;
  heightShare: number;
  centerY: number;
  gridStepsPerFont: number;
};

export const DEFAULT_GLYPH_LAYOUT: GlyphLayout = {
  maxDots: 420,
  maxFontPx: 260,
  widthShare: 0.34,
  heightShare: 0.42,
  centerY: 0.46,
  gridStepsPerFont: 24,
};
