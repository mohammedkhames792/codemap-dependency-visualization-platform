import { AlertTriangle, ArrowDownToLine, ArrowUpFromLine } from "lucide-react";
import { couplingLevel } from "@/lib/analysis";
import type { CodeFile, NodeMetrics } from "@/types";
import { timeAgo } from "@/utils/helpers";
import { KindIcon } from "../ui/primitives";

export function FileMetaGrid({ file, metrics }: { file: CodeFile; metrics?: NodeMetrics }) {
  const tiles: Array<[string, string]> = [
    ["Lines", String(file.loc)],
    ["Size", `${file.sizeKb.toFixed(1)} KB`],
    ["Complexity", String(file.complexity)],
    ["Depth", metrics ? String(metrics.depth) : "—"],
    ["Modified", timeAgo(file.lastModified)],
    ["Author", file.author.split(" ")[0]],
  ];
  return (
    <div className="grid grid-cols-3 gap-2">
      {tiles.map(([label, value]) => (
        <div key={label} className="rounded-lg border border-line bg-app/50 px-2.5 py-2">
          <p className="text-[10px] uppercase tracking-wider text-subtle">{label}</p>
          <p className="mt-0.5 truncate text-sm font-semibold tabular-nums text-fg">{value}</p>
        </div>
      ))}
    </div>
  );
}

export function CouplingMeter({ metrics }: { metrics: NodeMetrics }) {
  const level = couplingLevel(metrics.coupling);
  return (
    <div className="rounded-lg border border-line bg-app/50 p-3">
      <div className="flex items-center justify-between text-xs">
        <span className="text-muted">Module coupling</span>
        <span className="font-semibold" style={{ color: level.color }}>
          {level.label} · {metrics.coupling}
        </span>
      </div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line">
        <div className="h-full rounded-full transition-all" style={{ width: `${metrics.coupling}%`, background: level.color }} />
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2 text-center text-[11px] text-muted">
        <span className="flex items-center justify-center gap-1"><ArrowDownToLine className="h-3 w-3" /> {metrics.fanIn} in</span>
        <span className="flex items-center justify-center gap-1"><ArrowUpFromLine className="h-3 w-3" /> {metrics.fanOut} out</span>
        <span>I = {metrics.instability.toFixed(2)}</span>
      </div>
      {metrics.inCycle && (
        <p className="mt-3 flex items-center gap-1.5 rounded-md bg-danger/10 px-2 py-1.5 text-[11px] text-danger">
          <AlertTriangle className="h-3 w-3 shrink-0" /> Part of a circular dependency
        </p>
      )}
    </div>
  );
}

interface FileListProps {
  files: Array<{ file: CodeFile; distance?: number }>;
  onSelect: (id: string) => void;
  empty: string;
  maxHeight?: string;
}

export function FileList({ files, onSelect, empty, maxHeight = "11rem" }: FileListProps) {
  if (files.length === 0) return <p className="rounded-lg border border-dashed border-line px-3 py-3 text-center text-xs text-subtle">{empty}</p>;
  return (
    <ul className="space-y-0.5 overflow-y-auto pr-1" style={{ maxHeight }}>
      {files.map(({ file, distance }) => (
        <li key={file.id}>
          <button onClick={() => onSelect(file.id)} className="flex w-full items-center gap-2.5 rounded-lg px-2 py-1.5 text-left transition-colors hover:bg-elevated">
            <KindIcon kind={file.kind} size={24} />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[13px] font-medium text-fg">{file.stem}</span>
              <span className="block truncate font-mono text-[10px] text-subtle">{file.path}</span>
            </span>
            {distance !== undefined && <span className="shrink-0 rounded bg-elevated px-1.5 py-0.5 text-[10px] text-muted">{distance} hops</span>}
          </button>
        </li>
      ))}
    </ul>
  );
}

export function Section({ title, count, children }: { title: string; count?: number; children: React.ReactNode }) {
  return (
    <section>
      <h4 className="mb-2 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-subtle">
        {title}
        {count !== undefined && <span className="rounded-full bg-elevated px-1.5 py-px text-[10px] font-medium text-muted">{count}</span>}
      </h4>
      {children}
    </section>
  );
}
