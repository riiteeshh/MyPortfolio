"use client";

import { motion } from "motion/react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

const TRAVEL_SECONDS = 8;
const FADE_TIMES = [0, 0.06, 0.94, 1];

export function PathSignal() {
  const reducedMotion = usePrefersReducedMotion();
  // `top` isn't a transform, so MotionConfig's reducedMotion setting wouldn't stop it.
  if (reducedMotion) return null;

  return (
    <motion.span
      aria-hidden
      className="absolute -left-[2.5px] size-1.5 rounded-full bg-brand shadow-[0_0_10px_var(--brand)]"
      initial={{ top: "0%", opacity: 0 }}
      animate={{ top: ["0%", "100%"], opacity: [0, 1, 1, 0] }}
      transition={{
        top: { duration: TRAVEL_SECONDS, repeat: Infinity, ease: "linear" },
        opacity: { duration: TRAVEL_SECONDS, repeat: Infinity, ease: "linear", times: FADE_TIMES },
      }}
    />
  );
}
