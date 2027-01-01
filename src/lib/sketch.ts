import rough from "roughjs";
import type { Options } from "roughjs/bin/core";

const generator = rough.generator();

export type SketchPath = {
  d: string;
  stroke: string;
  strokeWidth: number;
  fill: string;
};

const base: Options = {
  roughness: 1.35,
  bowing: 1.15,
  strokeWidth: 1.7,
};

export function sketchPaths(
  drawable: ReturnType<typeof generator.rectangle>,
): SketchPath[] {
  return generator.toPaths(drawable).map((path) => ({
    d: path.d,
    stroke: path.stroke || "none",
    strokeWidth: path.strokeWidth ?? 1.7,
    fill: path.fill || "none",
  }));
}

export function sketchRect(
  x: number,
  y: number,
  w: number,
  h: number,
  options: Options = {},
): SketchPath[] {
  return sketchPaths(generator.rectangle(x, y, w, h, { ...base, ...options }));
}

export function sketchLine(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  options: Options = {},
): SketchPath[] {
  return sketchPaths(generator.line(x1, y1, x2, y2, { ...base, ...options }));
}

export function sketchLinearPath(
  points: [number, number][],
  options: Options = {},
): SketchPath[] {
  return sketchPaths(generator.linearPath(points, { ...base, ...options }));
}

export function sketchEllipse(
  x: number,
  y: number,
  w: number,
  h: number,
  options: Options = {},
): SketchPath[] {
  return sketchPaths(generator.ellipse(x, y, w, h, { ...base, ...options }));
}
