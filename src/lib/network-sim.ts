export interface Point {
  x: number;
  y: number;
}

export interface NetNode extends Point {
  vx: number;
  vy: number;
}

export interface NetworkFrame {
  nodes: NetNode[];
  anchors: Point[];
  pointer: Point;
  color: string;
  width: number;
  height: number;
}

export const OFFSCREEN: Point = { x: -9999, y: -9999 };

const LINK_DISTANCE = 140;
const POINTER_RADIUS = 170;
const POINTER_PULL = 0.004;
const DRIFT_SPEED = 0.45;
const AREA_PER_NODE = 15000;
const MIN_NODES = 24;
const MAX_NODES = 72;
const LINK_ALPHA = 0.3;
const POINTER_LINE_ALPHA = 0.75;
const NODE_ALPHA = 0.55;
const NEAR_NODE_ALPHA = 0.95;
const NODE_RADIUS = 1.7;
const NEAR_NODE_RADIUS = 2.6;

const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);

export function isNearPointer(point: Point, pointer: Point) {
  return distance(point, pointer) < POINTER_RADIUS;
}

function nodeCount(width: number, height: number) {
  const count = Math.round((width * height) / AREA_PER_NODE);
  return Math.min(MAX_NODES, Math.max(MIN_NODES, count));
}

export function createNodes(width: number, height: number): NetNode[] {
  return Array.from({ length: nodeCount(width, height) }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * DRIFT_SPEED,
    vy: (Math.random() - 0.5) * DRIFT_SPEED,
  }));
}

function stepNode(node: NetNode, width: number, height: number, pointer: Point) {
  node.x += node.vx;
  node.y += node.vy;
  if (node.x < 0 || node.x > width) node.vx *= -1;
  if (node.y < 0 || node.y > height) node.vy *= -1;
  if (!isNearPointer(node, pointer)) return;
  node.x += (pointer.x - node.x) * POINTER_PULL;
  node.y += (pointer.y - node.y) * POINTER_PULL;
}

export function stepNodes(nodes: NetNode[], width: number, height: number, pointer: Point) {
  for (const node of nodes) stepNode(node, width, height, pointer);
}

function drawLine(ctx: CanvasRenderingContext2D, a: Point, b: Point, alpha: number) {
  ctx.globalAlpha = alpha;
  ctx.beginPath();
  ctx.moveTo(a.x, a.y);
  ctx.lineTo(b.x, b.y);
  ctx.stroke();
}

function drawLinks(ctx: CanvasRenderingContext2D, points: Point[]) {
  for (let i = 0; i < points.length; i++) {
    for (let j = i + 1; j < points.length; j++) {
      const gap = distance(points[i], points[j]);
      if (gap < LINK_DISTANCE) drawLine(ctx, points[i], points[j], (1 - gap / LINK_DISTANCE) * LINK_ALPHA);
    }
  }
}

function drawPointerLines(ctx: CanvasRenderingContext2D, points: Point[], pointer: Point) {
  for (const point of points) {
    const gap = distance(point, pointer);
    if (gap < POINTER_RADIUS) drawLine(ctx, point, pointer, (1 - gap / POINTER_RADIUS) * POINTER_LINE_ALPHA);
  }
}

function drawDots(ctx: CanvasRenderingContext2D, nodes: NetNode[], pointer: Point) {
  for (const node of nodes) {
    const near = isNearPointer(node, pointer);
    ctx.globalAlpha = near ? NEAR_NODE_ALPHA : NODE_ALPHA;
    ctx.beginPath();
    ctx.arc(node.x, node.y, near ? NEAR_NODE_RADIUS : NODE_RADIUS, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function drawNetwork(ctx: CanvasRenderingContext2D, frame: NetworkFrame) {
  const points = [...frame.nodes, ...frame.anchors];
  ctx.clearRect(0, 0, frame.width, frame.height);
  ctx.strokeStyle = frame.color;
  ctx.fillStyle = frame.color;
  ctx.lineWidth = 1;
  drawLinks(ctx, points);
  drawPointerLines(ctx, points, frame.pointer);
  drawDots(ctx, frame.nodes, frame.pointer);
  ctx.globalAlpha = 1;
}
