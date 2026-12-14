import { useState } from "react";
import { NODE_KINDS, NODE_KIND_ORDER } from "@/constants";
import type { NodeKind, Project } from "@/types";

/** Heat-map of how many dependencies flow from one file type (row) into another (column). */
export function RelationshipMatrix({ project }: { project: Project }) {
  const [hover, setHover] = useState<{ from: NodeKind; to: NodeKind } | null>(null);
  const kindOf = new Map(project.files.map((f) => [f.id, f.kind]));
  const counts = new Map<string, number>();
  project.edges.forEach((e) => {
    const k = `${kindOf.get(e.source)}>${kindOf.get(e.target)}`;
    counts.set(k, (counts.get(k) ?? 0) + 1);
  });
  const max = Math.max(1, ...counts.values());

  return (
    <div>
      <div className="overflow-x-auto">
        <div className="grid min-w-[420px] gap-1" style={{ gridTemplateColumns: `72px repeat(${NODE_KIND_ORDER.length}, minmax(0, 1fr))` }}>
          <span className="text-[10px] text-subtle">from ↓ / to →</span>
          {NODE_KIND_ORDER.map((k) => (
            <span key={k} className="truncate text-center text-[10px] font-medium" style={{ color: NODE_KINDS[k].color }}>
              {NODE_KINDS[k].label}
            </span>
          ))}
          {NODE_KIND_ORDER.map((from) => (
            <div key={from} className="contents">
              <span className="truncate pr-1 text-right text-[10px] font-medium leading-8" style={{ color: NODE_KINDS[from].color }}>
                {NODE_KINDS[from].label}
              </span>
              {NODE_KIND_ORDER.map((to) => {
                const n = counts.get(`${from}>${to}`) ?? 0;
                return (
                  <div
                    key={to}
                    onMouseEnter={() => setHover({ from, to })}
                    onMouseLeave={() => setHover(null)}
                    className="flex h-8 items-center justify-center rounded-md text-[11px] font-medium tabular-nums transition-transform hover:scale-110"
                    style={{
                      background: n ? `color-mix(in srgb, ${NODE_KINDS[from].color} ${Math.round(12 + (n / max) * 70)}%, transparent)` : "var(--elevated)",
                      color: n ? "var(--fg)" : "var(--subtle)",
                    }}
                  >
                    {n || "·"}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
      <p className="mt-3 h-4 text-xs text-muted">
        {hover ? (
          <>
            <b className="text-fg">{counts.get(`${hover.from}>${hover.to}`) ?? 0}</b> dependencies from {NODE_KINDS[hover.from].plural.toLowerCase()} into {NODE_KINDS[hover.to].plural.toLowerCase()}
          </>
        ) : (
          "Hover a cell to see the relationship."
        )}
      </p>
    </div>
  );
}
