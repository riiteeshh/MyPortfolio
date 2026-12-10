import type { Particle } from "./particle";
import { pushAway } from "./pushAway";

import type { Point } from "@/shared/glyphField";

const SPRING = 0.08;
const DAMPING = 0.82;

export function repelDot(particle: Particle, home: Point, pointer: Point): Particle {
  const pushed = pushAway(particle, pointer);
  const vx = (pushed.vx + (home.x - particle.x) * SPRING) * DAMPING;
  const vy = (pushed.vy + (home.y - particle.y) * SPRING) * DAMPING;
  return { x: particle.x + vx, y: particle.y + vy, vx, vy };
}
