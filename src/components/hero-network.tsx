"use client";

import { useEffect, useRef, useState } from "react";
import { motionValue } from "motion/react";
import { HeroLabel, type LabelOffset } from "@/components/hero-label";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { HERO_LABELS } from "@/lib/data/hero-labels";
import { layoutLabels, type ArtBox, type LabelSpot } from "@/lib/label-ring";
import { isNearPointer, type Point } from "@/lib/network-sim";
import { runNetwork } from "@/lib/run-network";

const ART_SELECTOR = "[data-hero-art]";
const CANVAS_MASK = "linear-gradient(100deg, rgb(0 0 0 / 0.35) 0%, #000 55%)";

function createOffsets(): LabelOffset[] {
  return HERO_LABELS.map(() => ({ x: motionValue(0), y: motionValue(0) }));
}

// offsetLeft/offsetTop ignore transforms, so the floating and fade-in animations don't shift the ring.
function offsetWithin(el: HTMLElement, ancestor: HTMLElement): Point {
  const point = { x: 0, y: 0 };
  for (let node: HTMLElement | null = el; node && node !== ancestor; node = node.offsetParent as HTMLElement | null) {
    point.x += node.offsetLeft;
    point.y += node.offsetTop;
  }
  return point;
}

function measureArt(host: HTMLElement): ArtBox | null {
  const art = host.querySelector<HTMLElement>(ART_SELECTOR);
  if (!art) return null;
  const { x, y } = offsetWithin(art, host);
  return { cx: x + art.offsetWidth / 2, cy: y + art.offsetHeight / 2, size: art.offsetWidth };
}

function observeArt(host: HTMLElement, onLayout: (spots: LabelSpot[]) => void) {
  const measure = () => {
    const art = measureArt(host);
    if (art) onLayout(layoutLabels(host.clientWidth, art));
  };
  const observer = new ResizeObserver(measure);
  observer.observe(host);
  return () => observer.disconnect();
}

export function HeroNetwork() {
  const boxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const labelEls = useRef<(HTMLDivElement | null)[]>([]);
  const [offsets] = useState(createOffsets);
  const [spots, setSpots] = useState<LabelSpot[]>([]);
  const still = usePrefersReducedMotion();

  useEffect(() => {
    const host = boxRef.current?.parentElement;
    return host ? observeArt(host, setSpots) : undefined;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = boxRef.current?.parentElement;
    if (!canvas || !host) return;
    const anchors = () => spots.map((s, i) => ({ x: s.x + offsets[i].x.get(), y: s.y + offsets[i].y.get() }));
    const onFrame = (points: Point[], pointer: Point) =>
      points.forEach((p, i) => labelEls.current[i]?.toggleAttribute("data-near", isNearPointer(p, pointer)));
    return runNetwork({ canvas, host, still, anchors, onFrame });
  }, [spots, still, offsets]);

  return (
    <div ref={boxRef} aria-hidden className="pointer-events-none absolute inset-0 z-0">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 size-full"
        style={{ maskImage: CANVAS_MASK, WebkitMaskImage: CANVAS_MASK }}
      />
      {spots.map((spot, i) => (
        <HeroLabel
          key={spot.label}
          spot={spot}
          offset={offsets[i]}
          index={i}
          ref={(el) => {
            labelEls.current[i] = el;
          }}
        />
      ))}
    </div>
  );
}
