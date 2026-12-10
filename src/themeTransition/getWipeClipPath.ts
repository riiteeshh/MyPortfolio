import type { Theme } from "./theme";

const HIDDEN_BELOW = "inset(0 0 100% 0)";
const HIDDEN_ABOVE = "inset(100% 0 0 0)";
const FULLY_SHOWN = "inset(0 0 0 0)";

// Night falls from the top; morning rises from the bottom.
export function getWipeClipPath(next: Theme): [string, string] {
  return [next === "dark" ? HIDDEN_BELOW : HIDDEN_ABOVE, FULLY_SHOWN];
}
