import { SketchPaths } from "@/components/SketchPaths";
import { sketchLine, sketchRoundedRect } from "@/lib/sketch";

const ink = "#f4f4f4";

function PanelDiagram({
  className,
  viewBox,
  frame,
  radius,
  columns,
}: {
  className: string;
  viewBox: string;
  frame: { x: number; y: number; w: number; h: number };
  radius: number;
  columns: { title: string; sub: string; x: number }[];
}) {
  const splitA = frame.x + frame.w / 3;
  const splitB = frame.x + (frame.w * 2) / 3;
  const midY = frame.y + frame.h / 2;

  return (
    <svg
      className={`diagram-svg ${className}`}
      viewBox={viewBox}
      role="img"
      aria-label="Diagram of current work: hriday building moonmark and starline."
    >
      <SketchPaths
        paths={sketchRoundedRect(frame.x, frame.y, frame.w, frame.h, radius, {
          seed: 4,
          stroke: ink,
          strokeWidth: 2.1,
        })}
      />
      <SketchPaths
        paths={sketchLine(splitA, frame.y + 8, splitA, frame.y + frame.h - 8, {
          seed: 11,
          stroke: ink,
          strokeWidth: 1.7,
        })}
      />
      <SketchPaths
        paths={sketchLine(splitB, frame.y + 8, splitB, frame.y + frame.h - 8, {
          seed: 15,
          stroke: ink,
          strokeWidth: 1.7,
        })}
      />
      {columns.map((column) => (
        <g key={column.title}>
          <text x={column.x} y={midY - 6} textAnchor="middle" className="diagram-title">
            {column.title}
          </text>
          <text x={column.x} y={midY + 22} textAnchor="middle" className="diagram-sub">
            {column.sub}
          </text>
        </g>
      ))}
    </svg>
  );
}

export function WorkDiagram() {
  return (
    <figure className="diagram ink-card">
      <PanelDiagram
        className="diagram-desktop"
        viewBox="0 0 720 220"
        frame={{ x: 16, y: 16, w: 688, h: 188 }}
        radius={28}
        columns={[
          { title: "moonmark", sub: "data annotation", x: 130 },
          { title: "hriday", sub: "builder & operator", x: 360 },
          { title: "starline", sub: "twitterlaunch.com", x: 590 },
        ]}
      />
      <PanelDiagram
        className="diagram-mobile"
        viewBox="0 0 360 148"
        frame={{ x: 8, y: 8, w: 344, h: 132 }}
        radius={18}
        columns={[
          { title: "moonmark", sub: "annotation", x: 65 },
          { title: "hriday", sub: "builder", x: 180 },
          { title: "starline", sub: "twitterlaunch", x: 295 },
        ]}
      />
      <figcaption className="sr-only">
        hriday is building moonmark, exploring data annotation and AI training data, and starline, launch and distribution infrastructure for startups on X.
      </figcaption>
    </figure>
  );
}
