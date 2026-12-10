import type { Point } from "./glyphField";

const LINK_WIDTH = 0.8;

export function drawLinks(
  ctx: CanvasRenderingContext2D,
  points: Point[],
  links: [number, number][],
  maxLength: number = Infinity
): void {
  ctx.lineWidth = LINK_WIDTH;
  ctx.beginPath();
  for (const [i, j] of links) {
    if (Math.hypot(points[i].x - points[j].x, points[i].y - points[j].y) > maxLength) continue;
    ctx.moveTo(points[i].x, points[i].y);
    ctx.lineTo(points[j].x, points[j].y);
  }
  ctx.stroke();
}
