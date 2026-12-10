import type { CanvasSize } from "./fitCanvas";
import type { GlyphLayout } from "./glyphLayout";

const FONT_WEIGHT = 800;
const FONT_FAMILY = "ui-sans-serif, system-ui, sans-serif";
const MIN_GRID_STEP = 6;

export type TextMask = { alpha: Uint8ClampedArray; step: number };

export function drawTextMask(text: string, size: CanvasSize, layout: GlyphLayout): TextMask {
  const canvas = document.createElement("canvas");
  canvas.width = size.width;
  canvas.height = size.height;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) throw new Error("drawTextMask: 2D canvas context is unavailable");
  const fontPx = Math.min(size.width * layout.widthShare, size.height * layout.heightShare, layout.maxFontPx);
  ctx.font = `${FONT_WEIGHT} ${fontPx}px ${FONT_FAMILY}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, size.width / 2, size.height * layout.centerY);
  const step = Math.max(MIN_GRID_STEP, Math.round(fontPx / layout.gridStepsPerFont));
  return { alpha: ctx.getImageData(0, 0, size.width, size.height).data, step };
}
