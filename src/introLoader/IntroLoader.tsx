"use client";

import { useEffect, useRef, useState } from "react";

import { runIntro } from "./runIntro";
import { shouldPlayIntro } from "./shouldPlayIntro";

export function IntroLoader(): React.JSX.Element | null {
  const [playing, setPlaying] = useState(true);
  const overlayRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const overlay = overlayRef.current;
    const canvas = canvasRef.current;
    if (!overlay || !canvas) return;
    if (!shouldPlayIntro()) {
      overlay.hidden = true;
      return;
    }
    return runIntro({ overlay, canvas, onDone: () => setPlaying(false) });
  }, []);

  if (!playing) return null;

  return (
    <div
      ref={overlayRef}
      data-intro-loader
      role="status"
      aria-label="Loading"
      className="fixed inset-0 z-[90] bg-background"
    >
      <canvas ref={canvasRef} aria-hidden className="absolute inset-0 size-full" />
    </div>
  );
}
