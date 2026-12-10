import { clamp01 } from "@/shared/clamp01";

const INTRO_DURATION_MS = 2000;
const FORM_END_SHARE = 0.6;
const HOLD_END_SHARE = 0.75;
export const FORM_END_MS = INTRO_DURATION_MS * FORM_END_SHARE;
export const HOLD_END_MS = INTRO_DURATION_MS * HOLD_END_SHARE;

export type IntroPhase = { form: number; exit: number; done: boolean };

export function getIntroPhase(elapsedMs: number): IntroPhase {
  const progress = elapsedMs / INTRO_DURATION_MS;
  return {
    form: clamp01(progress / FORM_END_SHARE),
    exit: clamp01((progress - HOLD_END_SHARE) / (1 - HOLD_END_SHARE)),
    done: progress >= 1,
  };
}
