import { SketchPaths } from "@/components/SketchPaths";
import { sketchLine, sketchLinearPath, sketchRect } from "@/lib/sketch";

const ink = "#f4f1ea";
const blue = "#8ec5ff";
const orange = "#f0b36a";

function ArrowHead({
  x,
  y,
  angle,
  color,
  seed,
}: {
  x: number;
  y: number;
  angle: number;
  color: string;
  seed: number;
}) {
  const size = 12;
  const left = angle + Math.PI * 0.78;
  const right = angle - Math.PI * 0.78;
  const p1: [number, number] = [x + Math.cos(left) * size, y + Math.sin(left) * size];
  const p2: [number, number] = [x, y];
  const p3: [number, number] = [x + Math.cos(right) * size, y + Math.sin(right) * size];
  return <SketchPaths paths={sketchLinearPath([p1, p2, p3], { seed, stroke: color, strokeWidth: 1.8 })} />;
}

function DesktopDiagram() {
  const moon = { x: 36, y: 148, w: 250, h: 124 };
  const person = { x: 355, y: 154, w: 250, h: 112 };
  const star = { x: 674, y: 148, w: 250, h: 124 };

  return (
    <svg
      className="diagram-svg diagram-desktop"
      viewBox="0 0 960 340"
      role="img"
      aria-label="Diagram of current work: hriday building moonmark and starline."
    >
      <SketchPaths
        paths={sketchRect(moon.x, moon.y, moon.w, moon.h, {
          seed: 3,
          stroke: orange,
          strokeWidth: 2.2,
        })}
      />
      <SketchPaths paths={sketchRect(person.x, person.y, person.w, person.h, { seed: 7, stroke: ink })} />
      <SketchPaths
        paths={sketchRect(star.x, star.y, star.w, star.h, {
          seed: 9,
          stroke: orange,
          strokeWidth: 2.2,
        })}
      />

      <SketchPaths
        paths={sketchLine(person.x, person.y + person.h / 2, moon.x + moon.w, moon.y + moon.h / 2, {
          seed: 31,
          stroke: blue,
          strokeWidth: 2,
        })}
      />
      <ArrowHead x={moon.x + moon.w} y={moon.y + moon.h / 2} angle={Math.PI} color={blue} seed={32} />

      <SketchPaths
        paths={sketchLine(person.x + person.w, person.y + person.h / 2, star.x, star.y + star.h / 2, {
          seed: 33,
          stroke: blue,
          strokeWidth: 2,
        })}
      />
      <ArrowHead x={star.x} y={star.y + star.h / 2} angle={0} color={blue} seed={34} />

      <text x={moon.x + moon.w / 2} y={moon.y + 54} textAnchor="middle" className="diagram-title diagram-title-hot">
        moonmark
      </text>
      <text x={moon.x + moon.w / 2} y={moon.y + 88} textAnchor="middle" className="diagram-sub">
        data annotation
      </text>

      <text x={person.x + person.w / 2} y={person.y + 50} textAnchor="middle" className="diagram-title">
        hriday
      </text>
      <text x={person.x + person.w / 2} y={person.y + 82} textAnchor="middle" className="diagram-sub">
        builder & operator
      </text>

      <text x={star.x + star.w / 2} y={star.y + 54} textAnchor="middle" className="diagram-title diagram-title-hot">
        starline
      </text>
      <text x={star.x + star.w / 2} y={star.y + 88} textAnchor="middle" className="diagram-sub">
        twitterlaunch.com
      </text>

      <text x={292} y={128} className="diagram-label diagram-label-blue">
        building
      </text>
      <text x={612} y={128} className="diagram-label diagram-label-blue">
        building
      </text>
    </svg>
  );
}

function MobileDiagram() {
  const person = { x: 70, y: 16, w: 220, h: 92 };
  const moon = { x: 40, y: 168, w: 280, h: 112 };
  const star = { x: 40, y: 340, w: 280, h: 112 };

  return (
    <svg
      className="diagram-svg diagram-mobile"
      viewBox="0 0 360 490"
      role="img"
      aria-label="Diagram of current work: hriday building moonmark and starline."
    >
      <SketchPaths paths={sketchRect(person.x, person.y, person.w, person.h, { seed: 7, stroke: ink })} />
      <SketchPaths
        paths={sketchRect(moon.x, moon.y, moon.w, moon.h, {
          seed: 3,
          stroke: orange,
          strokeWidth: 2.2,
        })}
      />
      <SketchPaths
        paths={sketchRect(star.x, star.y, star.w, star.h, {
          seed: 9,
          stroke: orange,
          strokeWidth: 2.2,
        })}
      />

      <SketchPaths
        paths={sketchLine(180, person.y + person.h, 180, moon.y, {
          seed: 41,
          stroke: blue,
          strokeWidth: 2,
        })}
      />
      <ArrowHead x={180} y={moon.y} angle={Math.PI / 2} color={blue} seed={42} />

      <SketchPaths
        paths={sketchLine(180, moon.y + moon.h, 180, star.y, {
          seed: 43,
          stroke: blue,
          strokeWidth: 2,
        })}
      />
      <ArrowHead x={180} y={star.y} angle={Math.PI / 2} color={blue} seed={44} />

      <text x={180} y={person.y + 42} textAnchor="middle" className="diagram-title">
        hriday
      </text>
      <text x={180} y={person.y + 70} textAnchor="middle" className="diagram-sub">
        builder & operator
      </text>

      <text x={180} y={moon.y + 48} textAnchor="middle" className="diagram-title diagram-title-hot">
        moonmark
      </text>
      <text x={180} y={moon.y + 80} textAnchor="middle" className="diagram-sub">
        data annotation
      </text>

      <text x={180} y={star.y + 48} textAnchor="middle" className="diagram-title diagram-title-hot">
        starline
      </text>
      <text x={180} y={star.y + 80} textAnchor="middle" className="diagram-sub">
        twitterlaunch.com
      </text>

      <text x={196} y={148} className="diagram-label diagram-label-blue">
        building
      </text>
      <text x={198} y={318} className="diagram-label diagram-label-blue">
        building
      </text>
    </svg>
  );
}

export function WorkDiagram() {
  return (
    <figure className="diagram glass-card">
      <DesktopDiagram />
      <MobileDiagram />
      <figcaption className="sr-only">
        hriday is building moonmark, exploring data annotation and AI training data, and starline, launch and distribution infrastructure for startups on X.
      </figcaption>
    </figure>
  );
}
