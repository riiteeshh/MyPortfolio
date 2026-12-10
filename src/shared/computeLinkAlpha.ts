import { clamp01 } from "./clamp01";

const MAX_LINK_ALPHA = 0.45;
const SETTLE_SHARPNESS = 4;

// Links appear only as dots settle; drawn earlier, they read as a tangle.
export function computeLinkAlpha(formProgress: number): number {
  return MAX_LINK_ALPHA * Math.pow(clamp01(formProgress), SETTLE_SHARPNESS);
}
