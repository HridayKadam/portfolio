"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { SketchPaths } from "@/components/SketchPaths";
import { sketchLine, sketchRect } from "@/lib/sketch";

type SketchFrameProps = {
  children: ReactNode;
  seed?: number;
  stroke?: string;
  hatch?: boolean;
  hatchColor?: string;
  className?: string;
  as?: "div" | "article" | "section";
};

export function SketchFrame({
  children,
  seed = 11,
  stroke = "#eceae3",
  hatch = false,
  hatchColor = "#f0a04a",
  className = "",
  as: Tag = "div",
}: SketchFrameProps) {
  const ref = useRef<HTMLDivElement>(null);
  const clipId = useId().replace(/:/g, "");
  const [size, setSize] = useState({ w: 0, h: 0 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      const rect = el.getBoundingClientRect();
      setSize({ w: Math.max(1, Math.round(rect.width)), h: Math.max(1, Math.round(rect.height)) });
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const inset = 8;
  const paths =
    size.w > 0
      ? sketchRect(inset, inset, Math.max(8, size.w - inset * 2), Math.max(8, size.h - inset * 2), {
          seed,
          stroke,
          roughness: 1.15,
          bowing: 1,
          strokeWidth: hatch ? 2 : 1.65,
        })
      : [];

  const hatchLines =
    hatch && size.w > 0
      ? Array.from({ length: Math.ceil((size.w + size.h) / 22) }, (_, i) => {
          const x = -size.h + i * 22;
          return sketchLine(x, size.h + 8, x + size.h + 24, -8, {
            seed: seed + 40 + i,
            stroke: hatchColor,
            strokeWidth: 1.05,
            roughness: 0.8,
          });
        }).flat()
      : [];

  return (
    <Tag ref={ref} className={`sketch-frame ${className}`.trim()}>
      {size.w > 0 ? (
        <svg className="sketch-frame-svg" width={size.w} height={size.h} aria-hidden="true">
          {hatch ? (
            <>
              <defs>
                <clipPath id={clipId}>
                  <rect x={inset + 3} y={inset + 3} width={size.w - inset * 2 - 6} height={size.h - inset * 2 - 6} />
                </clipPath>
              </defs>
              <g clipPath={`url(#${clipId})`} opacity="0.28">
                <SketchPaths paths={hatchLines} />
              </g>
            </>
          ) : null}
          <SketchPaths paths={paths} />
        </svg>
      ) : null}
      <div className="sketch-frame-body">{children}</div>
    </Tag>
  );
}
