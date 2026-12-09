"use client";

import type { Ref } from "react";
import { motion, type MotionValue } from "motion/react";
import type { LabelSpot } from "@/lib/label-ring";
import { cn } from "@/lib/utils";

export interface LabelOffset {
  x: MotionValue<number>;
  y: MotionValue<number>;
}

const WOBBLE = { x: [0, 10, 0, -10, 0], y: [8, 0, -8, 0, 8] };
const WOBBLE_SECONDS = 8;
const WOBBLE_SPREAD_SECONDS = 1.3;
const WOBBLE_VARIANTS = 4;

export function HeroLabel({
  spot,
  offset,
  index,
  ref,
}: {
  spot: LabelSpot;
  offset: LabelOffset;
  index: number;
  ref: Ref<HTMLDivElement>;
}) {
  return (
    <motion.div
      ref={ref}
      className="group/label absolute size-0"
      style={{ left: spot.x, top: spot.y, x: offset.x, y: offset.y }}
      animate={WOBBLE}
      transition={{
        duration: WOBBLE_SECONDS + (index % WOBBLE_VARIANTS) * WOBBLE_SPREAD_SECONDS,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <span className="absolute -left-[2.5px] -top-[2.5px] size-[5px] rounded-full bg-brand opacity-70 transition-[scale,opacity] duration-300 group-data-[near]/label:scale-125 group-data-[near]/label:opacity-100" />
      <span
        className={cn(
          "absolute bottom-1.5 whitespace-nowrap text-xs font-medium text-muted-foreground/80 transition-colors duration-300 group-data-[near]/label:text-brand",
          spot.side === "left" ? "right-2" : "left-2"
        )}
      >
        {spot.label}
      </span>
    </motion.div>
  );
}
