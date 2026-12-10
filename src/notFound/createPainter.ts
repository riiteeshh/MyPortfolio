import type { Particle } from "./particle";

import { computeLinkAlpha } from "@/shared/computeLinkAlpha";
import { drawDotNetwork } from "@/shared/drawDotNetwork";
import type { CanvasSize } from "@/shared/fitCanvas";
import type { GlyphField } from "@/shared/glyphField";
import { readNetworkColor } from "@/shared/readNetworkColor";

const MAX_LINK_LENGTH = 40;

export type Painter = (particles: Particle[], form: number) => void;

// The colour is read every frame so the dots follow a theme switch while the page is open.
export function createPainter(ctx: CanvasRenderingContext2D, size: CanvasSize, field: GlyphField): Painter {
  return (particles, form) => {
    ctx.clearRect(0, 0, size.width, size.height);
    drawDotNetwork(ctx, particles, field.links, {
      color: readNetworkColor(),
      linkAlpha: computeLinkAlpha(form),
      maxLinkLength: MAX_LINK_LENGTH,
    });
  };
}
