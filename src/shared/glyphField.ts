export type Point = { x: number; y: number };

export type GlyphDot = {
  target: Point;
  start: Point;
  delay: number;
};

export type GlyphField = {
  dots: GlyphDot[];
  links: [number, number][];
};

export const MAX_DOT_DELAY = 0.35;
