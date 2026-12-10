import {
  createNodes,
  drawNetwork,
  OFFSCREEN,
  stepNodes,
  type NetNode,
  type Point,
} from "@/lib/network-sim";

export interface NetworkScene {
  canvas: HTMLCanvasElement;
  host: HTMLElement;
  still: boolean;
  anchors: () => Point[];
  onFrame: (anchors: Point[], pointer: Point) => void;
}

interface NetworkState {
  nodes: NetNode[];
  pointer: Point;
  width: number;
  height: number;
  visible: boolean;
  raf: number;
}

const MAX_PIXEL_RATIO = 2;
const NETWORK_COLOR_VAR = "--network";

function networkColor() {
  return getComputedStyle(document.documentElement).getPropertyValue(NETWORK_COLOR_VAR).trim();
}

function fitCanvas(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D, state: NetworkState) {
  const ratio = Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO);
  canvas.width = state.width * ratio;
  canvas.height = state.height * ratio;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

function trackPointer(host: HTMLElement, pointer: Point) {
  const move = (event: PointerEvent) => {
    const rect = host.getBoundingClientRect();
    pointer.x = event.clientX - rect.left;
    pointer.y = event.clientY - rect.top;
  };
  const leave = () => Object.assign(pointer, OFFSCREEN);
  host.addEventListener("pointermove", move);
  host.addEventListener("pointerleave", leave);
  return () => {
    host.removeEventListener("pointermove", move);
    host.removeEventListener("pointerleave", leave);
  };
}

function watchVisibility(host: HTMLElement, onChange: (visible: boolean) => void) {
  const observer = new IntersectionObserver(([entry]) => onChange(entry.isIntersecting));
  observer.observe(host);
  return () => observer.disconnect();
}

function createState(host: HTMLElement): NetworkState {
  const width = host.clientWidth;
  const height = host.clientHeight;
  return { nodes: createNodes(width, height), pointer: { ...OFFSCREEN }, width, height, visible: false, raf: 0 };
}

function createRenderer(ctx: CanvasRenderingContext2D, scene: NetworkScene, state: NetworkState) {
  return () => {
    const anchors = scene.anchors();
    drawNetwork(ctx, { ...state, anchors, color: networkColor() });
    scene.onFrame(anchors, state.pointer);
  };
}

export function runNetwork(scene: NetworkScene) {
  const ctx = scene.canvas.getContext("2d");
  if (!ctx) throw new Error("runNetwork: canvas 2D context is unavailable");
  const state = createState(scene.host);
  const render = createRenderer(ctx, scene, state);
  const tick = () => {
    stepNodes(state.nodes, state.width, state.height, state.pointer);
    render();
    state.raf = state.visible ? requestAnimationFrame(tick) : 0;
  };
  const onVisible = (visible: boolean) => {
    state.visible = visible;
    if (visible && !state.raf) state.raf = requestAnimationFrame(tick);
  };
  fitCanvas(scene.canvas, ctx, state);
  render();
  if (scene.still) return () => {};
  const stops = [trackPointer(scene.host, state.pointer), watchVisibility(scene.host, onVisible)];
  return () => {
    cancelAnimationFrame(state.raf);
    stops.forEach((stop) => stop());
  };
}
