export function listenForSkip(overlay: HTMLElement, skip: () => void): () => void {
  overlay.addEventListener("pointerdown", skip);
  window.addEventListener("keydown", skip);
  return () => {
    overlay.removeEventListener("pointerdown", skip);
    window.removeEventListener("keydown", skip);
  };
}
