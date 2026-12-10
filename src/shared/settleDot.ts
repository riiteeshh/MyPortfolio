import { easeOutCubic } from "./easeOutCubic";
import { MAX_DOT_DELAY, type GlyphDot, type Point } from "./glyphField";

export function settleDot(dot: GlyphDot, formProgress: number): Point {
  const t = easeOutCubic((formProgress - dot.delay) / (1 - MAX_DOT_DELAY));
  return {
    x: dot.start.x + (dot.target.x - dot.start.x) * t,
    y: dot.start.y + (dot.target.y - dot.start.y) * t,
  };
}
