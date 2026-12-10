import { useEffect, useRef, type RefObject } from "react";

import { runScatterDots } from "./runScatterDots";

export function useScatterDots(): RefObject<HTMLCanvasElement | null> {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let stop = () => {};
    const observer = new ResizeObserver(() => {
      stop();
      stop = runScatterDots(canvas);
    });
    observer.observe(canvas);
    return () => {
      observer.disconnect();
      stop();
    };
  }, []);

  return canvasRef;
}
