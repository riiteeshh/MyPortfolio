import { HERO_LABELS, HERO_LABELS_PHONE } from "@/lib/data/hero-labels";

export type LabelSide = "left" | "right";

export interface LabelSpot {
  label: string;
  x: number;
  y: number;
  side: LabelSide;
}

export interface ArtBox {
  cx: number;
  cy: number;
  size: number;
}

const WIDE_MIN_WIDTH = 768;
const WIDE_RADIUS = { x: 0.78, y: 0.7 };
const PHONE_RADIUS = { x: 0.56, y: 0.58 };
const PHONE_ARC_START = (5 / 6) * Math.PI;
const PHONE_ARC_SPAN = (4 / 3) * Math.PI;
const LABEL_ROOM = 120;

function wideAngle(index: number, count: number) {
  return (index / count) * Math.PI * 2 - Math.PI / 2;
}

// On phones the heading sits right under the image, so labels only go on the sides and top.
function phoneAngle(index: number, count: number) {
  return PHONE_ARC_START + (index / (count - 1)) * PHONE_ARC_SPAN;
}

function wideSide(x: number, width: number): LabelSide {
  return x > width - LABEL_ROOM ? "left" : "right";
}

function phoneSide(x: number, art: ArtBox): LabelSide {
  return x < art.cx ? "left" : "right";
}

export function layoutLabels(width: number, art: ArtBox): LabelSpot[] {
  const wide = width >= WIDE_MIN_WIDTH;
  const labels = wide ? HERO_LABELS : HERO_LABELS_PHONE;
  const radius = wide ? WIDE_RADIUS : PHONE_RADIUS;
  return labels.map((label, index) => {
    const angle = wide ? wideAngle(index, labels.length) : phoneAngle(index, labels.length);
    const x = art.cx + Math.cos(angle) * art.size * radius.x;
    const y = art.cy + Math.sin(angle) * art.size * radius.y;
    return { label, x, y, side: wide ? wideSide(x, width) : phoneSide(x, art) };
  });
}
