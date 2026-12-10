const MAX_PIXEL_RATIO = 2;

export type CanvasSize = { width: number; height: number };

export function fitCanvas(canvas: HTMLCanvasElement): { ctx: CanvasRenderingContext2D; size: CanvasSize } {
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("fitCanvas: 2D canvas context is unavailable");
  const size = { width: canvas.clientWidth, height: canvas.clientHeight };
  const ratio = Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO);
  canvas.width = size.width * ratio;
  canvas.height = size.height * ratio;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  return { ctx, size };
}
