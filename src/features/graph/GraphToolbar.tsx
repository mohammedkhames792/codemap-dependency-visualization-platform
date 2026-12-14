import { useReactFlow } from "@xyflow/react";
import { Layers, RotateCcw, Search, SlidersHorizontal, X } from "lucide-react";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Popover } from "@/components/ui/Popover";
import { KindIcon, Segmented, Toggle } from "@/components/ui/primitives";
import { EDGE_KINDS, EDGE_KIND_ORDER, NODE_KINDS, NODE_KIND_ORDER } from "@/constants";
import { LAYOUTS } from "@/lib/layout";
import { useGraphStore, type GraphPrefs } from "@/stores/graphStore";
import type { AnalysisResult, CodeFile, EdgeKind, LayoutKind, NodeKind, Project } from "@/types";
import { cn } from "@/utils/cn";

interface Props {
  project: Project;
  analysis: AnalysisResult;
  prefs: GraphPrefs;
  nodeCount: number;
  edgeCount: number;
  onPrefs: (patch: Partial<GraphPrefs>) => void;
  onReset: () => void;
  onFocus: (id: string) => void;
}

export function GraphToolbar({ project, analysis, prefs, nodeCount, edgeCount, onPrefs, onReset, onFocus }: Props) {
  const query = useGraphStore((s) => s.query);
  const setQuery = useGraphStore((s) => s.setQuery);
  const { fitView } = useReactFlow();
  const [focused, setFocused] = useState(false);

  const matches = useMemo<CodeFile[]>(() => {
    const q = query.trim().toLowerCase();
    return q ? project.files.filter((f) => f.path.toLowerCase().includes(q)).slice(0, 7) : [];
  }, [query, project.files]);

  const toggleKind = (k: NodeKind) =>
    onPrefs({ hiddenKinds: prefs.hiddenKinds.includes(k) ? prefs.hiddenKinds.filter((x) => x !== k) : [...prefs.hiddenKinds, k] });
  const toggleEdge = (k: EdgeKind) =>
    onPrefs({ hiddenEdgeKinds: prefs.hiddenEdgeKinds.includes(k) ? prefs.hiddenEdgeKinds.filter((x) => x !== k) : [...prefs.hiddenEdgeKinds, k] });
  const activeFilters = prefs.hiddenKinds.length + prefs.hiddenEdgeKinds.length;

  return (
    <div className="flex flex-wrap items-center gap-2 border-b border-line bg-sidebar/60 px-3 py-2.5 sm:px-4">
      <div className="relative min-w-[180px] flex-1 sm:max-w-xs">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-subtle" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setTimeout(() => setFocused(false), 120)}
          placeholder="Find a node…"
          aria-label="Search graph nodes"
          className="h-9 w-full rounded-lg border border-line bg-card pl-9 pr-8 text-sm text-fg placeholder:text-subtle focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
        />
        {query && (
          <button onClick={() => setQuery("")} aria-label="Clear search" className="absolute right-2 top-1/2 -translate-y-1/2 text-subtle hover:text-fg">
            <X className="h-3.5 w-3.5" />
          </button>
        )}
        {focused && matches.length > 0 && (
          <ul className="absolute left-0 right-0 top-full z-30 mt-1.5 overflow-hidden rounded-xl border border-line bg-card p-1 shadow-2xl">
            {matches.map((f) => (
              <li key={f.id}>
                <button onMouseDown={() => onFocus(f.id)} className="flex w-full items-center gap-2.5 rounded-lg px-2 py-1.5 text-left hover:bg-elevated">
                  <KindIcon kind={f.kind} size={22} />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[13px] text-fg">{f.stem}</span>
                    <span className="block truncate font-mono text-[10px] text-subtle">{f.path}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <Segmented<LayoutKind>
        value={prefs.layout}
        onChange={(layout) => onPrefs({ layout })}
        options={(Object.keys(LAYOUTS) as LayoutKind[]).map((k) => ({ value: k, label: LAYOUTS[k].label }))}
      />

      <Popover
        align="left"
        panelClassName="w-72 p-4"
        trigger={({ toggle }) => (
          <Button variant="secondary" size="sm" icon={<SlidersHorizontal className="h-4 w-4" />} onClick={toggle}>
            Filters
            {activeFilters > 0 && <span className="rounded-full bg-primary px-1.5 text-[10px] text-white">{activeFilters}</span>}
          </Button>
        )}
      >
        {() => (
          <div className="space-y-4">
            <div>
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-subtle">File type</p>
              <div className="space-y-1">
                {NODE_KIND_ORDER.map((k) => {
                  const on = !prefs.hiddenKinds.includes(k);
                  return (
                    <label key={k} className="flex cursor-pointer items-center gap-2.5 rounded-md px-1.5 py-1 hover:bg-elevated">
                      <input type="checkbox" checked={on} onChange={() => toggleKind(k)} className="h-3.5 w-3.5 accent-primary" />
                      <span className="h-2.5 w-2.5 rounded-sm" style={{ background: NODE_KINDS[k].color }} />
                      <span className={cn("flex-1 text-sm", on ? "text-fg" : "text-subtle")}>{NODE_KINDS[k].plural}</span>
                      <span className="text-xs tabular-nums text-subtle">{analysis.kindCounts[k]}</span>
                    </label>
                  );
                })}
              </div>
            </div>
            <div>
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-subtle">Dependency type</p>
              <div className="space-y-1">
                {EDGE_KIND_ORDER.map((k) => {
                  const on = !prefs.hiddenEdgeKinds.includes(k);
                  return (
                    <label key={k} className="flex cursor-pointer items-center gap-2.5 rounded-md px-1.5 py-1 hover:bg-elevated">
                      <input type="checkbox" checked={on} onChange={() => toggleEdge(k)} className="h-3.5 w-3.5 accent-primary" />
                      <svg width="22" height="8"><line x1="0" y1="4" x2="22" y2="4" stroke={EDGE_KINDS[k].color} strokeWidth="2" strokeDasharray={EDGE_KINDS[k].dash} /></svg>
                      <span className={cn("flex-1 text-sm", on ? "text-fg" : "text-subtle")}>{EDGE_KINDS[k].label}</span>
                      <span className="text-xs tabular-nums text-subtle">{analysis.edgeKindCounts[k]}</span>
                    </label>
                  );
                })}
              </div>
            </div>
            <div className="space-y-2.5 border-t border-line pt-3 text-sm text-fg">
              <div className="flex items-center justify-between">Highlight cycles <Toggle checked={prefs.showCycles} onChange={(v) => onPrefs({ showCycles: v })} label="Highlight cycles" /></div>
              <div className="flex items-center justify-between">Show minimap <Toggle checked={prefs.showMiniMap} onChange={(v) => onPrefs({ showMiniMap: v })} label="Show minimap" /></div>
            </div>
            {activeFilters > 0 && (
              <Button variant="ghost" size="sm" className="w-full" onClick={() => onPrefs({ hiddenKinds: [], hiddenEdgeKinds: [] })}>
                Clear filters
              </Button>
            )}
          </div>
        )}
      </Popover>

      <div className="ml-auto flex items-center gap-2">
        <span className="hidden items-center gap-1.5 text-xs text-muted lg:flex">
          <Layers className="h-3.5 w-3.5" /> {nodeCount} nodes · {edgeCount} edges
        </span>
        <Button variant="ghost" size="sm" icon={<RotateCcw className="h-4 w-4" />} onClick={onReset} title="Discard dragged positions and re-run the layout">
          <span className="hidden sm:inline">Reset layout</span>
        </Button>
        <Button variant="outline" size="sm" onClick={() => void fitView({ padding: 0.2, duration: 400 })}>
          Fit view
        </Button>
      </div>
    </div>
  );
}
