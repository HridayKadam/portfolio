import rough from "roughjs";
import type { Drawable } from "roughjs/bin/core";
import type { RoughCanvas } from "roughjs/bin/canvas";
import { getStroke } from "perfect-freehand";

export type Tool = "hand" | "chalk" | "rect" | "ellipse" | "arrow" | "line" | "text" | "eraser";
export type ShapeType = "rect" | "ellipse" | "arrow" | "line";
export type EraserMode = "rub" | "object";

type Point = [number, number, number];

type Base = { id: string; color: string; size: number; seed: number };

export type ChalkElement = Base & { type: "chalk"; points: Point[]; pen: boolean };
export type RubElement = Base & { type: "rub"; points: Point[] };
export type ShapeElement = Base & { type: ShapeType; x1: number; y1: number; x2: number; y2: number };
export type TextElement = Base & { type: "text"; x: number; y: number; text: string };

export type BoardElement = ChalkElement | RubElement | ShapeElement | TextElement;

export const BOARD_COLOR = "#151a17";

export const CHALK_COLORS = [
  { name: "white", value: "#f1efe6" },
  { name: "yellow", value: "#f5dc6b" },
  { name: "pink", value: "#f4a3c0" },
  { name: "blue", value: "#8ccbf2" },
  { name: "green", value: "#9be3a5" },
  { name: "orange", value: "#f6ad6a" },
];

export const STROKE_SIZES = [2, 4, 8];
export const ERASER_SIZES = [16, 32, 64];

export function textFontSize(size: number) {
  return 18 + size * 4;
}

export function uid() {
  return Math.random().toString(36).slice(2, 10);
}

export function randomSeed() {
  return Math.floor(Math.random() * 2 ** 31);
}

const generator = rough.generator();
const drawableCache = new WeakMap<BoardElement, Drawable[]>();

function shapeDrawables(el: ShapeElement): Drawable[] {
  const opts = {
    stroke: el.color,
    strokeWidth: el.size,
    roughness: 1.6,
    bowing: 1.2,
    seed: el.seed,
  };
  const { x1, y1, x2, y2 } = el;
  if (el.type === "rect") {
    return [generator.rectangle(Math.min(x1, x2), Math.min(y1, y2), Math.abs(x2 - x1), Math.abs(y2 - y1), opts)];
  }
  if (el.type === "ellipse") {
    return [generator.ellipse((x1 + x2) / 2, (y1 + y2) / 2, Math.abs(x2 - x1), Math.abs(y2 - y1), opts)];
  }
  const parts = [generator.line(x1, y1, x2, y2, opts)];
  if (el.type === "arrow") {
    const angle = Math.atan2(y2 - y1, x2 - x1);
    const len = Math.min(24, Math.hypot(x2 - x1, y2 - y1) * 0.4) + el.size * 2;
    for (const side of [-1, 1]) {
      const a = angle + Math.PI + side * (Math.PI / 7);
      parts.push(generator.line(x2, y2, x2 + Math.cos(a) * len, y2 + Math.sin(a) * len, opts));
    }
  }
  return parts;
}

function getShapeDrawables(el: ShapeElement) {
  let cached = drawableCache.get(el);
  if (!cached) {
    cached = shapeDrawables(el);
    drawableCache.set(el, cached);
  }
  return cached;
}

function outlinePath(points: number[][]) {
  const path = new Path2D();
  if (!points.length) return path;
  path.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) {
    const [x0, y0] = points[i];
    const [x1, y1] = points[(i + 1) % points.length];
    path.quadraticCurveTo(x0, y0, (x0 + x1) / 2, (y0 + y1) / 2);
  }
  path.closePath();
  return path;
}

const chalkPathCache = new WeakMap<BoardElement, Path2D>();

function chalkPath(el: ChalkElement, live: boolean) {
  const cached = live ? undefined : chalkPathCache.get(el);
  if (cached) return cached;
  const outline = getStroke(el.points, {
    size: el.size * 2.4,
    thinning: el.pen ? 0.6 : 0.35,
    smoothing: 0.55,
    streamline: 0.45,
    simulatePressure: !el.pen,
    last: !live,
  });
  const path = outlinePath(outline);
  if (!live) chalkPathCache.set(el, path);
  return path;
}

function strokePolyline(ctx: CanvasRenderingContext2D, points: Point[]) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  if (points.length === 1) ctx.lineTo(points[0][0] + 0.1, points[0][1]);
  ctx.stroke();
}

export type RenderContext = {
  ctx: CanvasRenderingContext2D;
  rc: RoughCanvas;
  chalkFont: string;
};

export function drawElement({ ctx, rc, chalkFont }: RenderContext, el: BoardElement, live = false) {
  ctx.save();
  switch (el.type) {
    case "chalk": {
      ctx.fillStyle = el.color;
      ctx.globalAlpha = 0.92;
      ctx.fill(chalkPath(el, live));
      break;
    }
    case "rub": {
      if (!el.points.length) break;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineWidth = el.size;
      ctx.strokeStyle = "#000";
      strokePolyline(ctx, el.points);
      // Real blackboards keep a faint smear of chalk dust where you wipe.
      ctx.globalCompositeOperation = "source-over";
      ctx.strokeStyle = "rgba(235, 235, 225, 0.016)";
      ctx.lineWidth = el.size * 1.1;
      strokePolyline(ctx, el.points);
      break;
    }
    case "text": {
      const fontSize = textFontSize(el.size);
      ctx.font = `${fontSize}px ${chalkFont}`;
      ctx.fillStyle = el.color;
      ctx.textBaseline = "top";
      el.text.split("\n").forEach((line, i) => {
        ctx.fillText(line, el.x, el.y + i * fontSize * 1.2);
      });
      break;
    }
    default: {
      const drawables = live ? shapeDrawables(el) : getShapeDrawables(el);
      drawables.forEach((d) => rc.draw(d));
    }
  }
  ctx.restore();
}

let noiseCanvas: HTMLCanvasElement | null = null;

function getNoiseCanvas() {
  if (noiseCanvas) return noiseCanvas;
  const size = 192;
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const nctx = c.getContext("2d")!;
  const img = nctx.createImageData(size, size);
  for (let i = 0; i < img.data.length; i += 4) {
    const r = Math.random();
    img.data[i + 3] = r > 0.72 ? Math.floor(Math.random() * 170) : r > 0.45 ? 40 : 0;
  }
  nctx.putImageData(img, 0, 0);
  noiseCanvas = c;
  return c;
}

/** Bites random specks out of everything drawn so strokes read as chalk instead of ink. */
export function applyChalkGrain(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number) {
  const pattern = ctx.createPattern(getNoiseCanvas(), "repeat");
  if (!pattern) return;
  ctx.save();
  ctx.globalCompositeOperation = "destination-out";
  ctx.fillStyle = pattern;
  ctx.fillRect(x, y, w, h);
  ctx.restore();
}

function distToSegment(px: number, py: number, ax: number, ay: number, bx: number, by: number) {
  const dx = bx - ax;
  const dy = by - ay;
  const len2 = dx * dx + dy * dy;
  const t = len2 ? Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / len2)) : 0;
  return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
}

function nearPolyline(pts: [number, number][], x: number, y: number, r: number) {
  if (pts.length === 1) return Math.hypot(pts[0][0] - x, pts[0][1] - y) <= r;
  for (let i = 1; i < pts.length; i++) {
    if (distToSegment(x, y, pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1]) <= r) return true;
  }
  return false;
}

export function hitTest(el: BoardElement, x: number, y: number, radius: number, measure: (el: TextElement) => { w: number; h: number }) {
  const r = radius + el.size;
  switch (el.type) {
    case "rub":
      return false;
    case "chalk":
      return nearPolyline(el.points.map((p) => [p[0], p[1]]), x, y, r);
    case "text": {
      const { w, h } = measure(el);
      return x >= el.x - radius && x <= el.x + w + radius && y >= el.y - radius && y <= el.y + h + radius;
    }
    case "rect": {
      const { x1, y1, x2, y2 } = el;
      return nearPolyline([[x1, y1], [x2, y1], [x2, y2], [x1, y2], [x1, y1]], x, y, r);
    }
    case "ellipse": {
      const cx = (el.x1 + el.x2) / 2;
      const cy = (el.y1 + el.y2) / 2;
      const rx = Math.abs(el.x2 - el.x1) / 2;
      const ry = Math.abs(el.y2 - el.y1) / 2;
      const pts: [number, number][] = [];
      for (let i = 0; i <= 48; i++) {
        const a = (i / 48) * Math.PI * 2;
        pts.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]);
      }
      return nearPolyline(pts, x, y, r);
    }
    default:
      return nearPolyline([[el.x1, el.y1], [el.x2, el.y2]], x, y, r);
  }
}

export function elementBounds(el: BoardElement, measure: (el: TextElement) => { w: number; h: number }) {
  if (el.type === "chalk" || el.type === "rub") {
    const xs = el.points.map((p) => p[0]);
    const ys = el.points.map((p) => p[1]);
    const pad = el.size * 2;
    return { minX: Math.min(...xs) - pad, minY: Math.min(...ys) - pad, maxX: Math.max(...xs) + pad, maxY: Math.max(...ys) + pad };
  }
  if (el.type === "text") {
    const { w, h } = measure(el);
    return { minX: el.x, minY: el.y, maxX: el.x + w, maxY: el.y + h };
  }
  const pad = el.size * 4 + 24;
  return {
    minX: Math.min(el.x1, el.x2) - pad,
    minY: Math.min(el.y1, el.y2) - pad,
    maxX: Math.max(el.x1, el.x2) + pad,
    maxY: Math.max(el.y1, el.y2) + pad,
  };
}

export function isBoardElement(value: unknown): value is BoardElement {
  if (!value || typeof value !== "object") return false;
  const v = value as { type?: unknown; id?: unknown };
  return (
    typeof v.id === "string" &&
    ["chalk", "rub", "rect", "ellipse", "arrow", "line", "text"].includes(v.type as string)
  );
}
