import type { SketchPath } from "@/lib/sketch";

export function SketchPaths({
  paths,
  opacity = 1,
}: {
  paths: SketchPath[];
  opacity?: number;
}) {
  return (
    <g opacity={opacity}>
      {paths.map((path, index) => (
        <path
          key={`${path.d}-${index}`}
          d={path.d}
          stroke={path.stroke}
          strokeWidth={path.strokeWidth}
          fill={path.fill}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
    </g>
  );
}
