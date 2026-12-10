import type { Point } from "@/shared/glyphField";

export const OFFSCREEN: Point = { x: -9999, y: -9999 };

export function trackPointer(element: HTMLElement, pointer: Point): () => void {
  const move = (event: PointerEvent) => {
    const rect = element.getBoundingClientRect();
    pointer.x = event.clientX - rect.left;
    pointer.y = event.clientY - rect.top;
  };
  const leave = () => Object.assign(pointer, OFFSCREEN);
  element.addEventListener("pointermove", move);
  element.addEventListener("pointerleave", leave);
  return () => {
    element.removeEventListener("pointermove", move);
    element.removeEventListener("pointerleave", leave);
  };
}
