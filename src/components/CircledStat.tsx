import { SketchPaths } from "@/components/SketchPaths";
import { sketchEllipse } from "@/lib/sketch";

export function CircledStat({
  value,
  label,
  seed,
}: {
  value: string;
  label: string;
  seed: number;
}) {
  return (
    <div className="circled-stat">
      <div className="circled-stat-mark">
        <svg viewBox="0 0 160 110" aria-hidden="true">
          <SketchPaths
            paths={sketchEllipse(80, 55, 138, 88, {
              seed,
              stroke: "#f0a04a",
              strokeWidth: 2,
              roughness: 1.4,
            })}
          />
        </svg>
        <strong>{value}</strong>
      </div>
      <span>{label}</span>
    </div>
  );
}
