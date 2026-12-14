import { useState } from "react";
import { NODE_KINDS } from "@/constants";
import type { AnalysisResult, Project } from "@/types";

interface Props {
  project: Project;
  analysis: AnalysisResult;
  onOpen: (id: string) => void;
}

/** Complexity (y) vs. fan-out (x); bubble size = lines of code. Top-right = refactoring candidates. */
export function ComplexityScatter({ project, analysis, onOpen }: Props) {
  const [hover, setHover] = useState<string | null>(null);
  const W = 560;
  const H = 260;
  const pad = { l: 36, r: 12, t: 12, b: 28 };
  const maxX = Math.max(4, ...project.files.map((f) => analysis.metrics[f.id].fanOut)) + 1;
  const maxY = Math.max(10, ...project.files.map((f) => f.complexity)) + 2;
  const maxLoc = Math.max(...project.files.map((f) => f.loc));
  const sx = (v: number) => pad.l + (v / maxX) * (W - pad.l - pad.r);
  const sy = (v: number) => H - pad.b - (v / maxY) * (H - pad.t - pad.b);
  const active = project.files.find((f) => f.id === hover);

  return (
    <div className="relative">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Complexity versus fan-out scatter plot">
        <rect x={sx(maxX * 0.55)} y={sy(maxY)} width={W - pad.r - sx(maxX * 0.55)} height={sy(maxY * 0.5) - sy(maxY)} fill="#EF4444" opacity={0.06} rx={6} />
        {[0, 0.25, 0.5, 0.75, 1].map((g) => (
          <g key={g}>
            <line x1={pad.l} x2={W - pad.r} y1={sy(maxY * g)} y2={sy(maxY * g)} stroke="var(--line)" strokeDasharray="3 4" />
            <text x={pad.l - 6} y={sy(maxY * g) + 3} textAnchor="end" fontSize="9" fill="var(--subtle)">{Math.round(maxY * g)}</text>
          </g>
        ))}
        <text x={W / 2} y={H - 6} textAnchor="middle" fontSize="10" fill="var(--subtle)">fan-out (dependencies) →</text>
        {project.files.map((f) => {
          const m = analysis.metrics[f.id];
          const r = 4 + (f.loc / maxLoc) * 9;
          return (
            <circle
              key={f.id}
              cx={sx(m.fanOut) + ((f.loc % 7) - 3)}
              cy={sy(f.complexity) + ((f.complexity % 5) - 2)}
              r={r}
              fill={NODE_KINDS[f.kind].color}
              fillOpacity={hover && hover !== f.id ? 0.2 : 0.65}
              stroke={NODE_KINDS[f.kind].color}
              strokeWidth={hover === f.id ? 2 : 1}
              className="cursor-pointer transition-all"
              onMouseEnter={() => setHover(f.id)}
              onMouseLeave={() => setHover(null)}
              onClick={() => onOpen(f.id)}
            />
          );
        })}
      </svg>
      <div className="mt-1 h-5 text-xs text-muted">
        {active ? (
          <>
            <b className="text-fg">{active.stem}</b> · complexity {active.complexity} · {analysis.metrics[active.id].fanOut} deps · {active.loc} lines
          </>
        ) : (
          "Hover a bubble for details · click to open it in the graph."
        )}
      </div>
    </div>
  );
}
