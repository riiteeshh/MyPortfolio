import { drawDots } from "./drawDots";
import { drawLinks } from "./drawLinks";
import type { Point } from "./glyphField";

const DOT_ALPHA = 0.9;

export type DotNetworkStyle = {
  color: string;
  linkAlpha: number;
  maxLinkLength?: number;
};

export function drawDotNetwork(
  ctx: CanvasRenderingContext2D,
  points: Point[],
  links: [number, number][],
  style: DotNetworkStyle
): void {
  ctx.strokeStyle = style.color;
  ctx.fillStyle = style.color;
  ctx.globalAlpha = style.linkAlpha;
  drawLinks(ctx, points, links, style.maxLinkLength);
  ctx.globalAlpha = DOT_ALPHA;
  drawDots(ctx, points);
  ctx.globalAlpha = 1;
}
