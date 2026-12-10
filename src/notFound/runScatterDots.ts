import { createPainter, type Painter } from "./createPainter";
import type { Particle } from "./particle";
import { repelDot } from "./repelDot";
import { OFFSCREEN, trackPointer } from "./trackPointer";

import { fitCanvas } from "@/shared/fitCanvas";
import type { GlyphField } from "@/shared/glyphField";
import { prefersReducedMotion } from "@/shared/prefersReducedMotion";
import { sampleGlyph } from "@/shared/sampleGlyph";
import { settleDot } from "@/shared/settleDot";

const GLYPH = "404";
const FORM_MS = 1400;
const FULL_PAGE_LAYOUT = {
  maxDots: 1200,
  maxFontPx: 520,
  widthShare: 0.27,
  heightShare: 0.55,
  centerY: 0.42,
  gridStepsPerFont: 40,
};

function paintStill(paint: Painter, field: GlyphField): () => void {
  paint(field.dots.map((dot) => ({ ...dot.target, vx: 0, vy: 0 })), 1);
  return () => {};
}

function animate(canvas: HTMLCanvasElement, paint: Painter, field: GlyphField): () => void {
  const pointer = { ...OFFSCREEN };
  const startedAt = performance.now();
  let particles: Particle[] = field.dots.map((dot) => ({ ...dot.start, vx: 0, vy: 0 }));
  let frameId = 0;
  const frame = (now: number) => {
    const form = Math.min(1, (now - startedAt) / FORM_MS);
    particles = particles.map((particle, i) => repelDot(particle, settleDot(field.dots[i], form), pointer));
    paint(particles, form);
    frameId = requestAnimationFrame(frame);
  };
  const stopTracking = trackPointer(canvas, pointer);
  frameId = requestAnimationFrame(frame);
  return () => {
    cancelAnimationFrame(frameId);
    stopTracking();
  };
}

export function runScatterDots(canvas: HTMLCanvasElement): () => void {
  const { ctx, size } = fitCanvas(canvas);
  const field = sampleGlyph(GLYPH, size, FULL_PAGE_LAYOUT);
  const paint = createPainter(ctx, size, field);
  return prefersReducedMotion() ? paintStill(paint, field) : animate(canvas, paint, field);
}
