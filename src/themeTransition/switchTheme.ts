import { animateWipe, WIPE_ATTRIBUTE } from "./animateWipe";
import { applyThemeClass } from "./applyThemeClass";
import type { Theme } from "./theme";

import { prefersReducedMotion } from "@/shared/prefersReducedMotion";

export function switchTheme(next: Theme, setTheme: (theme: Theme) => void): void {
  if (typeof document.startViewTransition !== "function" || prefersReducedMotion()) return setTheme(next);
  document.documentElement.setAttribute(WIPE_ATTRIBUTE, "");
  const transition = document.startViewTransition(() => {
    applyThemeClass(next);
    setTheme(next);
  });
  void animateWipe(transition, next);
}
