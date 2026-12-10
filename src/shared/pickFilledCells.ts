import type { CanvasSize } from "./fitCanvas";
import type { TextMask } from "./drawTextMask";

const ALPHA_THRESHOLD = 128;
const ALPHA_CHANNEL = 3;
const CHANNELS = 4;

export type GridCell = [number, number];

function gridCells(size: CanvasSize, step: number): GridCell[] {
  const columns = Math.ceil(size.width / step);
  const rows = Math.ceil(size.height / step);
  return Array.from({ length: columns * rows }, (_, i): GridCell => [i % columns, Math.floor(i / columns)]);
}

export function pickFilledCells(mask: TextMask, size: CanvasSize, maxDots: number): GridCell[] {
  const filled = gridCells(size, mask.step).filter(([gx, gy]) => {
    const offset = (gy * mask.step * size.width + gx * mask.step) * CHANNELS + ALPHA_CHANNEL;
    return mask.alpha[offset] > ALPHA_THRESHOLD;
  });
  const stride = Math.max(1, Math.ceil(filled.length / maxDots));
  return filled.filter((_, i) => i % stride === 0);
}
