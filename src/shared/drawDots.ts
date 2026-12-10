import type { Point } from "./glyphField";

const DOT_RADIUS = 1.9;

export function drawDots(ctx: CanvasRenderingContext2D, points: Point[]): void {
  for (const point of points) {
    ctx.beginPath();
    ctx.arc(point.x, point.y, DOT_RADIUS, 0, Math.PI * 2);
    ctx.fill();
  }
}
