export function fadeOverlay(overlay: HTMLElement, exit: number): void {
  overlay.style.opacity = String(1 - exit);
}
