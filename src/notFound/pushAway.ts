import type { Particle } from "./particle";

import type { Point } from "@/shared/glyphField";

const REPEL_RADIUS = 70;
const REPEL_FORCE = 900;
const REPEL_SOFTENING = 200;

export type Velocity = { vx: number; vy: number };

export function pushAway(particle: Particle, pointer: Point): Velocity {
  const dx = particle.x - pointer.x;
  const dy = particle.y - pointer.y;
  const distance = Math.hypot(dx, dy);
  if (distance >= REPEL_RADIUS || distance === 0) return { vx: particle.vx, vy: particle.vy };
  const strength = REPEL_FORCE / (distance * distance + REPEL_SOFTENING);
  return { vx: particle.vx + (dx / distance) * strength, vy: particle.vy + (dy / distance) * strength };
}
