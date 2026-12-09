"use client";

import { motion } from "motion/react";

const PING = { scale: [0.6, 1.9], opacity: [1, 0] };
const PING_SECONDS = 1.6;
const PING_DELAY_SECONDS = 0.3;

export function PathMarker() {
  return (
    <span
      aria-hidden
      className="absolute -left-[5px] mt-1.5 size-2.5 rounded-full bg-brand transition-[scale,box-shadow] duration-300 group-hover/milestone:scale-140 group-hover/milestone:shadow-[0_0_0_6px_color-mix(in_oklch,var(--brand)_20%,transparent)]"
    >
      <motion.span
        className="absolute -inset-[5px] rounded-full border-[1.5px] border-brand"
        initial={{ opacity: 0 }}
        whileInView={PING}
        viewport={{ once: true }}
        transition={{ duration: PING_SECONDS, delay: PING_DELAY_SECONDS, ease: "easeOut", repeat: 1 }}
      />
    </span>
  );
}
