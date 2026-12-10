import { fadeOverlay } from "./fadeOverlay";
import { FORM_END_MS, HOLD_END_MS, getIntroPhase } from "./getIntroPhase";
import { liftOverlay } from "./liftOverlay";
import { listenForSkip } from "./listenForSkip";
import { renderGlyph } from "./renderGlyph";
import { runWhenTabVisible } from "./runWhenTabVisible";

import { fitCanvas } from "@/shared/fitCanvas";
import { prefersReducedMotion } from "@/shared/prefersReducedMotion";
import { readNetworkColor } from "@/shared/readNetworkColor";
import { sampleGlyph } from "@/shared/sampleGlyph";

const GLYPH = "RP";

export type IntroScene = {
  overlay: HTMLElement;
  canvas: HTMLCanvasElement;
  onDone: () => void;
};

export function runIntro(scene: IntroScene): () => void {
  const { ctx, size } = fitCanvas(scene.canvas);
  const field = sampleGlyph(GLYPH, size);
  const color = readNetworkColor();
  const reduced = prefersReducedMotion();
  const exitOverlay = reduced ? fadeOverlay : liftOverlay;
  const clock = { startedAt: 0, frame: 0 };

  const frame = (now: number) => {
    const phase = getIntroPhase(now - clock.startedAt);
    renderGlyph(ctx, size, field, phase.form, color);
    exitOverlay(scene.overlay, phase.exit);
    if (phase.done) return scene.onDone();
    clock.frame = requestAnimationFrame(frame);
  };
  const start = () => {
    clock.startedAt = performance.now() - (reduced ? FORM_END_MS : 0);
    clock.frame = requestAnimationFrame(frame);
  };
  const skip = () => {
    clock.startedAt = Math.min(clock.startedAt, performance.now() - HOLD_END_MS);
  };

  const stops = [runWhenTabVisible(start), listenForSkip(scene.overlay, skip)];
  return () => {
    cancelAnimationFrame(clock.frame);
    stops.forEach((stop) => stop());
  };
}
