import { ArrowDown, ArrowUp, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { Badge, KindBadge } from "@/components/ui/primitives";
import { couplingLevel } from "@/lib/analysis";
import type { AnalysisResult, CodeFile, NodeMetrics } from "@/types";
import { cn } from "@/utils/cn";

type Mode = "dependencies" | "coupling";

interface Column {
  key: string;
  label: string;
  value: (f: CodeFile, m: NodeMetrics) => number | string;
  render?: (f: CodeFile, m: NodeMetrics) => React.ReactNode;
  align?: "right";
}

const COLUMNS: Record<Mode, Column[]> = {
  dependencies: [
    { key: "direct", label: "Direct", value: (_, m) => m.fanOut, align: "right" },
    { key: "indirect", label: "Indirect", value: (_, m) => m.transitiveOut - m.fanOut, align: "right" },
    { key: "dependents", label: "Dependents", value: (_, m) => m.fanIn, align: "right" },
    { key: "reach", label: "Total reach", value: (_, m) => m.transitiveIn, align: "right" },
    { key: "depth", label: "Depth", value: (_, m) => m.depth, align: "right" },
  ],
  coupling: [
    { key: "fanIn", label: "Fan-in", value: (_, m) => m.fanIn, align: "right" },
    { key: "fanOut", label: "Fan-out", value: (_, m) => m.fanOut, align: "right" },
    {
      key: "instability",
      label: "Instability",
      value: (_, m) => m.instability,
      align: "right",
      render: (_, m) => (
        <div className="ml-auto flex w-28 items-center gap-2">
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-line">
            <div className="h-full rounded-full bg-accent" style={{ width: `${m.instability * 100}%` }} />
          </div>
          <span className="w-8 text-right tabular-nums">{m.instability.toFixed(2)}</span>
        </div>
      ),
    },
    {
      key: "coupling",
      label: "Coupling",
      value: (_, m) => m.coupling,
      align: "right",
      render: (_, m) => {
        const l = couplingLevel(m.coupling);
        return (
          <Badge color={l.color}>
            {l.label} · {m.coupling}
          </Badge>
        );
      },
    },
  ],
};

interface Props {
  files: CodeFile[];
  analysis: AnalysisResult;
  mode: Mode;
  hubThreshold?: number;
  onOpen: (id: string) => void;
}

export function MetricsTable({ files, analysis, mode, hubThreshold, onOpen }: Props) {
  const columns = COLUMNS[mode];
  const [sortKey, setSortKey] = useState(mode === "coupling" ? "coupling" : "direct");
  const [desc, setDesc] = useState(true);
  const [query, setQuery] = useState("");
  const [limit, setLimit] = useState(12);

  const rows = useMemo(() => {
    const col = columns.find((c) => c.key === sortKey) ?? columns[0];
    const q = query.trim().toLowerCase();
    return files
      .filter((f) => !q || f.path.toLowerCase().includes(q))
      .map((f) => ({ f, m: analysis.metrics[f.id] }))
      .sort((a, b) => {
        const av = col.value(a.f, a.m);
        const bv = col.value(b.f, b.m);
        const cmp = typeof av === "number" && typeof bv === "number" ? av - bv : String(av).localeCompare(String(bv));
        return desc ? -cmp : cmp;
      });
  }, [files, analysis, columns, sortKey, desc, query]);

  const sortBy = (key: string) => {
    if (key === sortKey) setDesc((d) => !d);
    else {
      setSortKey(key);
      setDesc(true);
    }
  };

  return (
    <div>
      <div className="relative mb-3 max-w-xs">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-subtle" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter modules…"
          aria-label="Filter modules"
          className="h-9 w-full rounded-lg border border-line bg-app/60 pl-9 pr-3 text-sm text-fg placeholder:text-subtle focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
        />
      </div>
      <div className="overflow-x-auto rounded-xl border border-line">
        <table className="w-full min-w-[640px] text-sm">
          <thead>
            <tr className="border-b border-line bg-elevated/60 text-left text-[11px] uppercase tracking-wider text-subtle">
              <th className="px-4 py-2.5 font-medium">Module</th>
              <th className="px-3 py-2.5 font-medium">Type</th>
              {columns.map((c) => (
                <th key={c.key} className={cn("px-3 py-2.5 font-medium", c.align === "right" && "text-right")}>
                  <button onClick={() => sortBy(c.key)} className="inline-flex items-center gap-1 uppercase tracking-wider hover:text-fg">
                    {c.label}
                    {sortKey === c.key && (desc ? <ArrowDown className="h-3 w-3" /> : <ArrowUp className="h-3 w-3" />)}
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.slice(0, limit).map(({ f, m }) => (
              <tr key={f.id} onClick={() => onOpen(f.id)} className="cursor-pointer border-b border-line/60 transition-colors last:border-0 hover:bg-elevated/60">
                <td className="max-w-[260px] px-4 py-2.5">
                  <div className="flex items-center gap-2">
                    <span className="truncate font-medium text-fg">{f.stem}</span>
                    {m.inCycle && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-danger" title="In a cycle" />}
                    {hubThreshold !== undefined && m.fanIn + m.fanOut >= hubThreshold && <Badge color="#F59E0B">hub</Badge>}
                  </div>
                  <p className="truncate font-mono text-[10px] text-subtle">{f.path}</p>
                </td>
                <td className="px-3 py-2.5"><KindBadge kind={f.kind} /></td>
                {columns.map((c) => (
                  <td key={c.key} className={cn("px-3 py-2.5 tabular-nums text-muted", c.align === "right" && "text-right")}>
                    {c.render ? c.render(f, m) : c.value(f, m)}
                  </td>
                ))}
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={columns.length + 2} className="px-4 py-10 text-center text-sm text-muted">No modules match “{query}”.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {rows.length > limit && (
        <button onClick={() => setLimit((l) => l + 12)} className="mt-3 text-sm text-primary hover:underline">
          Show more ({rows.length - limit} remaining)
        </button>
      )}
    </div>
  );
}
