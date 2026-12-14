import { GitBranch, Layers, Play, RefreshCw, Ruler, Waypoints } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { StackedColumns, ScoreRing } from "@/components/charts/charts";
import { NoProjectState } from "@/components/layout/NoProjectState";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader, PageHeader } from "@/components/ui/Card";
import { Segmented } from "@/components/ui/primitives";
import { useProjectData } from "@/hooks/useProjectData";
import { useRunAnalysis } from "@/hooks/useRunAnalysis";
import { useAnalysisStore, type AnalysisTab } from "@/stores/analysisStore";
import { useGraphStore } from "@/stores/graphStore";
import { scoreColor } from "@/utils/helpers";
import { StatCard } from "../dashboard/StatCard";
import { CyclesTab } from "./CyclesTab";
import { MetricsTable } from "./MetricsTable";
import { UnusedTab } from "./UnusedTab";

export default function AnalysisPage() {
  const { project, analysis } = useProjectData();
  const navigate = useNavigate();
  const tab = useAnalysisStore((s) => s.tab);
  const setTab = useAnalysisStore((s) => s.setTab);
  const hubThreshold = useAnalysisStore((s) => s.hubThreshold);
  const setHubThreshold = useAnalysisStore((s) => s.setHubThreshold);
  const ignored = useAnalysisStore((s) => s.ignoredCycles);
  const selectNode = useGraphStore((s) => s.select);
  const { run, running } = useRunAnalysis();

  if (!project || !analysis) return <NoProjectState />;

  const indirectTotal = Object.values(analysis.metrics).reduce((s, m) => s + (m.transitiveOut - m.fanOut), 0);
  const activeCycles = analysis.cycles.filter((c) => !ignored.includes(c.id)).length;
  const openInGraph = (id: string) => {
    selectNode(id);
    navigate("/graph");
  };
  const tabs: Array<{ value: AnalysisTab; label: string }> = [
    { value: "overview", label: "Overview" },
    { value: "cycles", label: `Cycles${analysis.cycles.length ? ` (${analysis.cycles.length})` : ""}` },
    { value: "dependencies", label: "Dependencies" },
    { value: "coupling", label: "Coupling" },
    { value: "unused", label: "Unused" },
  ];

  return (
    <div className="mx-auto max-w-[1500px] p-4 sm:p-6">
      <PageHeader
        title="Dependency analysis"
        description={`Static analysis of ${project.name}: direct and indirect dependencies, cycles, coupling and unused code.`}
        actions={
          <Button size="sm" loading={running} icon={<Play className="h-4 w-4" />} onClick={() => run(project)}>
            Re-run analysis
          </Button>
        }
      />

      <div className="mb-5 max-w-full overflow-x-auto pb-1">
        <Segmented value={tab} onChange={setTab} options={tabs} />
      </div>

      {tab === "overview" && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
            <StatCard label="Direct dependencies" value={analysis.totals.dependencies} icon={GitBranch} color="#6366F1" hint="Explicit import edges" />
            <StatCard label="Indirect dependencies" value={indirectTotal} icon={Waypoints} color="#8B5CF6" hint="Transitive pairs via other files" />
            <StatCard label="Active cycles" value={activeCycles} icon={RefreshCw} color={activeCycles ? "#EF4444" : "#10B981"} hint={`${analysis.cycles.length - activeCycles} acknowledged`} onClick={() => setTab("cycles")} />
            <StatCard label="Max dependency depth" value={analysis.maxDepth} icon={Layers} color="#22D3EE" hint="Longest chain below any file" />
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            <Card className="pb-5 lg:col-span-2">
              <CardHeader title="Dependency health score" subtitle="Weighted blend of five indicators" />
              <div className="flex flex-col gap-6 px-5 pt-5 sm:flex-row sm:items-center">
                <div className="flex justify-center"><ScoreRing score={analysis.healthScore} size={140} label="health" /></div>
                <ul className="grid flex-1 gap-3 sm:grid-cols-2">
                  {analysis.indicators.map((i) => (
                    <li key={i.key} className="rounded-lg border border-line bg-app/40 p-3">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-fg">{i.label}</span>
                        <span className="font-semibold tabular-nums" style={{ color: scoreColor(i.score) }}>{i.score}</span>
                      </div>
                      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line">
                        <div className="h-full rounded-full" style={{ width: `${i.score}%`, background: scoreColor(i.score) }} />
                      </div>
                      <p className="mt-2 text-[11px] text-muted">{i.detail}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </Card>

            <Card className="pb-5">
              <CardHeader title="Dependency depth" subtitle="Files by longest chain beneath them" />
              <div className="px-5 pt-4">
                <StackedColumns
                  height={150}
                  data={analysis.depthDistribution.map((count, depth) => ({
                    label: `L${depth}`,
                    segments: [{ name: "Files", value: count, color: depth > 6 ? "#EF4444" : depth > 4 ? "#F59E0B" : "#6366F1" }],
                  }))}
                />
                <p className="mt-3 text-xs text-muted">L0 files are leaves. Chains deeper than 6 levels are flagged.</p>
              </div>
            </Card>
          </div>

          <Card className="p-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/12 text-primary"><Ruler className="h-4 w-4" /></span>
                <div>
                  <h3 className="text-sm font-semibold text-fg">Hub threshold</h3>
                  <p className="text-xs text-muted">Modules with at least this many connections (in + out) are flagged as highly connected. Currently {analysis.hubs.filter((h) => h.fanIn + h.fanOut >= hubThreshold).length} modules.</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <input type="range" min={4} max={20} value={hubThreshold} onChange={(e) => setHubThreshold(Number(e.target.value))} aria-label="Hub threshold" className="w-44 accent-primary" />
                <span className="w-8 text-right text-sm font-semibold tabular-nums text-fg">{hubThreshold}</span>
              </div>
            </div>
          </Card>
        </div>
      )}

      {tab === "cycles" && <CyclesTab project={project} analysis={analysis} />}
      {tab === "dependencies" && <MetricsTable key="deps" mode="dependencies" files={project.files} analysis={analysis} onOpen={openInGraph} />}
      {tab === "coupling" && <MetricsTable key="coupling" mode="coupling" files={project.files} analysis={analysis} hubThreshold={hubThreshold} onOpen={openInGraph} />}
      {tab === "unused" && <UnusedTab project={project} analysis={analysis} />}
    </div>
  );
}
