import type { Theme } from "./theme";

// next-themes applies the class in an effect, too late for the view transition's snapshot.
export function applyThemeClass(next: Theme): void {
  const root = document.documentElement;
  root.classList.toggle("dark", next === "dark");
  root.classList.toggle("light", next === "light");
  root.style.colorScheme = next;
}
