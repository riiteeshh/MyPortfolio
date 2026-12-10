import { computeLinkAlpha } from "@/shared/computeLinkAlpha";
import { drawDotNetwork } from "@/shared/drawDotNetwork";
import type { CanvasSize } from "@/shared/fitCanvas";
import type { GlyphField } from "@/shared/glyphField";
import { settleDot } from "@/shared/settleDot";

export function renderGlyph(
  ctx: CanvasRenderingContext2D,
  size: CanvasSize,
  field: GlyphField,
  form: number,
  color: string
): void {
  const points = field.dots.map((dot) => settleDot(dot, form));
  ctx.clearRect(0, 0, size.width, size.height);
  drawDotNetwork(ctx, points, field.links, { color, linkAlpha: computeLinkAlpha(form) });
}
