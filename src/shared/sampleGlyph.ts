import { drawTextMask } from "./drawTextMask";
import type { CanvasSize } from "./fitCanvas";
import { MAX_DOT_DELAY, type GlyphDot, type GlyphField } from "./glyphField";
import { DEFAULT_GLYPH_LAYOUT, type GlyphLayout } from "./glyphLayout";
import { linkNeighbourCells } from "./linkNeighbourCells";
import { pickFilledCells } from "./pickFilledCells";

export function sampleGlyph(
  text: string,
  size: CanvasSize,
  layout: Partial<GlyphLayout> = {},
  random: () => number = Math.random
): GlyphField {
  const fullLayout = { ...DEFAULT_GLYPH_LAYOUT, ...layout };
  const mask = drawTextMask(text, size, fullLayout);
  const cells = pickFilledCells(mask, size, fullLayout.maxDots);
  const dots: GlyphDot[] = cells.map(([gx, gy]) => ({
    target: { x: gx * mask.step, y: gy * mask.step },
    start: { x: random() * size.width, y: random() * size.height },
    delay: random() * MAX_DOT_DELAY,
  }));
  return { dots, links: linkNeighbourCells(cells) };
}
