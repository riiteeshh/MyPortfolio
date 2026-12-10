import { easeInOutCubic } from "@/shared/easeInOutCubic";

const FULL_HEIGHT_PERCENT = 100;

export function liftOverlay(overlay: HTMLElement, exit: number): void {
  overlay.style.transform = `translateY(${-easeInOutCubic(exit) * FULL_HEIGHT_PERCENT}%)`;
}
