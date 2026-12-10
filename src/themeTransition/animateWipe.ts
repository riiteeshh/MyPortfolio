import { getWipeClipPath } from "./getWipeClipPath";
import type { Theme } from "./theme";

const WIPE_MS = 750;
const WIPE_EASING = "cubic-bezier(.4,0,.2,1)";
const NEW_SNAPSHOT = "::view-transition-new(root)";
export const WIPE_ATTRIBUTE = "data-theme-wipe";

function isSkippedTransition(error: unknown): boolean {
  return error instanceof DOMException && error.name === "AbortError";
}

export async function animateWipe(transition: ViewTransition, next: Theme): Promise<void> {
  const root = document.documentElement;
  try {
    await transition.ready;
    root.animate({ clipPath: getWipeClipPath(next) }, { duration: WIPE_MS, easing: WIPE_EASING, pseudoElement: NEW_SNAPSHOT });
    await transition.finished;
  } catch (error) {
    // A rapid second toggle skips the first transition; its theme is already applied.
    if (!isSkippedTransition(error)) throw new Error("animateWipe: view transition failed", { cause: error });
  } finally {
    root.removeAttribute(WIPE_ATTRIBUTE);
  }
}
