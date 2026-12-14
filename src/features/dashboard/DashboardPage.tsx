import { Activity, AlertTriangle, Boxes, FileCode2, GitFork, Network, PackageX, Play, RefreshCw, Star, Zap } from "lucide-react";
import { useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AreaChart, BarList, DonutChart, ScoreRing, StackedColumns, type ColumnGroup } from "@/components/charts/charts";
import { NoProjectState } from "@/components/layout/NoProjectState";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader, PageHeader } from "@/components/ui/Card";
import { Badge, EmptyState } from "@/components/ui/primitives";
import { EDGE_KINDS, EDGE_KIND_ORDER, NODE_KINDS, NODE_KIND_ORDER, STATUS_STYLES } from "@/constants";
import { getAnalysis, useProjectData } from "@/hooks/useProjectData";
import { useRunAnalysis } from "@/hooks/useRunAnalysis";
import { useAnalysisStore } from "@/stores/analysisStore";
import { useGraphStore } from "@/stores/graphStore";
import { useProjectStore } from "@/stores/projectStore";
import { scoreColor, scoreStatus, timeAgo } from "@/utils/helpers";
import { StatCard } from "./StatCard";

const TRIGGER_LABEL = { manual: "Manual run", commit: "Commit hook", scheduled: "Scheduled" } as const;

export default function DashboardPage() {
  const { project, analysis } = useProjectData();
  const navigate = useNavigate();
  const projects = useProjectStore((s) => s.projects);
  const runs = useAnalysisStore((s) => s.runs);
  const hubThreshold = useAnalysisStore((s) => s.hubThreshold);
  const selectNode = useGraphStore((s) => s.select);
  const { run, running } = useRunAnalysis();

  const overview = useMemo<ColumnGroup[]>(() => {
    if (!project) return [];
    const kindOf = new Map(project.files.map((f) => [f.id, f.kind]));
    return NODE_KIND_ORDER.map((kind) => ({
      label: NODE_KINDS[kind].plural,
      segments: EDGE_KIND_ORDER.map((ek) => ({
        name: EDGE_KINDS[ek].label,
        color: EDGE_KINDS[ek].color,
        value: project.edges.filter((e) => e.kind === ek && kindOf.get(e.source) === kind).length,
      })),
    }));
  }, [project]);

  const projectRuns = useMemo(() => (project ? runs.filter((r) => r.projectId === project.id).slice(0, 10).reverse() : []), [runs, project]);
  const recentProjects = useMemo(() => [...projects].sort((a, b) => +new Date(b.updatedAt) - +new Date(a.updatedAt)).slice(0, 4), [projects]);

  if (!project || !analysis) return <NoProjectState />;

  const openNode = (id: string) => {
    selectNode(id);
    navigate("/graph");
  };
  const top = analysis.hubs[0];
  const topFile = project.files.find((f) => f.id === top?.id);
  const unusedTotal = analysis.unusedPackages.length + analysis.orphans.length;

  return (
    <div className="mx-auto max-w-[1500px] p-4 sm:p-6">
      <PageHeader
        title={project.name}
        description={project.description}
        actions={
          <>
            <Button variant="secondary" size="sm" icon={<Network className="h-4 w-4" />} onClick={() => navigate("/graph")}>
              Open graph
            </Button>
            <Button size="sm" loading={running} icon={<Play className="h-4 w-4" />} onClick={() => run(project)}>
              Run analysis
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
        <StatCard label="Total files" value={analysis.totals.files} icon={FileCode2} color="#6366F1" hint={`${analysis.totals.loc.toLocaleString()} lines of code`} />
        <StatCard label="Dependencies" value={analysis.totals.dependencies} icon={GitFork} color="#22D3EE" hint={`${analysis.edgeKindCounts.dynamic} lazy · ${analysis.edgeKindCounts.type} type-only`} />
        <StatCard label="Modules" value={analysis.totals.modules} icon={Boxes} color="#8B5CF6" hint="Distinct directories" />
        <StatCard label="Circular deps" value={analysis.cycles.length} icon={RefreshCw} color={analysis.cycles.length ? "#EF4444" : "#10B981"} hint={analysis.cycles.length ? "Click to inspect" : "None detected"} onClick={() => { useAnalysisStore.getState().setTab("cycles"); navigate("/analysis"); }} />
        <StatCard label="Unused" value={unusedTotal} icon={PackageX} color="#F59E0B" hint={`${analysis.unusedPackages.length} packages · ${analysis.orphans.length} files`} onClick={() => { useAnalysisStore.getState().setTab("unused"); navigate("/analysis"); }} />
        <StatCard label="Most connected" value={topFile?.stem ?? "—"} icon={Zap} color="#10B981" hint={top ? `${top.fanIn} in · ${top.fanOut} out` : undefined} onClick={top ? () => openNode(top.id) : undefined} />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <Card className="pb-4 lg:col-span-2">
          <CardHeader
            title="Dependency overview"
            subtitle="Outgoing dependencies by source file type"
            action={
              <div className="hidden gap-3 text-[11px] text-muted sm:flex">
                {EDGE_KIND_ORDER.map((k) => (
                  <span key={k} className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-sm" style={{ background: EDGE_KINDS[k].color }} />
                    {EDGE_KINDS[k].label}
                  </span>
                ))}
              </div>
            }
          />
          <div className="px-5 pt-4">
            <StackedColumns data={overview} />
          </div>
        </Card>

        <Card className="flex flex-col pb-4">
          <CardHeader title="Project health" subtitle="Weighted across five architecture indicators" />
          <div className="flex items-center gap-5 px-5 pt-4">
            <ScoreRing score={analysis.healthScore} label="/100" />
            <div className="min-w-0">
              <Badge color={STATUS_STYLES[scoreStatus(analysis.healthScore)].color}>{STATUS_STYLES[scoreStatus(analysis.healthScore)].label}</Badge>
              <p className="mt-2 text-xs text-muted">{analysis.suggestions.length} recommendations available</p>
            </div>
          </div>
          <ul className="mt-4 space-y-3 px-5">
            {analysis.indicators.map((i) => (
              <li key={i.key} title={i.detail}>
                <div className="mb-1 flex justify-between text-xs">
                  <span className="text-muted">{i.label}</span>
                  <span className="font-medium tabular-nums" style={{ color: scoreColor(i.score) }}>{i.score}</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-line">
                  <div className="h-full rounded-full transition-all" style={{ width: `${i.score}%`, background: scoreColor(i.score) }} />
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <Card className="pb-5">
          <CardHeader title="Module distribution" subtitle="Files by architectural role" />
          <div className="flex flex-col items-center gap-5 px-5 pt-4 sm:flex-row">
            <DonutChart
              centerValue={analysis.totals.files}
              centerLabel="files"
              data={NODE_KIND_ORDER.map((k) => ({ label: NODE_KINDS[k].plural, value: analysis.kindCounts[k], color: NODE_KINDS[k].color })).filter((d) => d.value > 0)}
            />
            <ul className="grid w-full grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-1">
              {NODE_KIND_ORDER.map((k) => (
                <li key={k} className="flex items-center gap-2 text-xs">
                  <span className="h-2.5 w-2.5 rounded-sm" style={{ background: NODE_KINDS[k].color }} />
                  <span className="flex-1 text-muted">{NODE_KINDS[k].plural}</span>
                  <span className="font-medium tabular-nums text-fg">{analysis.kindCounts[k]}</span>
                </li>
              ))}
            </ul>
          </div>
        </Card>

        <Card className="pb-5">
          <CardHeader title="Most connected modules" subtitle="Fan-in + fan-out · click to open in graph" />
          <div className="px-5 pt-4">
            <BarList
              items={analysis.hubs.slice(0, 7).map((h) => {
                const f = project.files.find((x) => x.id === h.id)!;
                return { label: f.stem, value: h.fanIn + h.fanOut, color: NODE_KINDS[f.kind].color, sub: `${h.fanIn} in · ${h.fanOut} out`, onClick: () => openNode(h.id) };
              })}
            />
          </div>
        </Card>

        <Card className="pb-4 md:col-span-2 xl:col-span-1">
          <CardHeader title="Health trend" subtitle="Score across the last analysis runs" />
          <div className="px-5 pt-4">
            {projectRuns.length > 1 ? (
              <AreaChart values={projectRuns.map((r) => r.score)} labels={projectRuns.map((r) => timeAgo(r.at))} color={scoreColor(analysis.healthScore)} />
            ) : (
              <EmptyState icon={Activity} title="Not enough history" description="Run the analysis a couple of times to see a trend." className="py-8" />
            )}
          </div>
        </Card>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Card className="pb-2">
          <CardHeader title="Recent projects" action={<Link to="/projects" className="text-xs text-primary hover:underline">View all</Link>} />
          <ul className="mt-2 divide-y divide-line">
            {recentProjects.map((p) => {
              const score = getAnalysis(p, hubThreshold).healthScore;
              return (
                <li key={p.id}>
                  <Link to={`/projects/${p.id}`} className="flex items-center gap-3 px-5 py-3 transition-colors hover:bg-elevated">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/12 text-xs font-semibold text-primary">{p.name.slice(0, 2).toUpperCase()}</span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-1.5 truncate text-sm font-medium text-fg">
                        {p.name}
                        {p.favorite && <Star className="h-3 w-3 fill-warning text-warning" />}
                      </span>
                      <span className="block truncate text-xs text-muted">{p.framework} · {p.files.length} files · updated {timeAgo(p.updatedAt)}</span>
                    </span>
                    <span className="text-sm font-semibold tabular-nums" style={{ color: scoreColor(score) }}>{score}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </Card>

        <Card className="pb-2">
          <CardHeader title="Recent analysis activity" subtitle="Across all projects" />
          <ul className="mt-2 divide-y divide-line">
            {runs.slice(0, 6).map((r) => (
              <li key={r.id} className="flex items-center gap-3 px-5 py-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-elevated text-muted">
                  {r.cycles > 0 ? <AlertTriangle className="h-4 w-4 text-warning" /> : <Activity className="h-4 w-4 text-success" />}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm text-fg">{r.projectName}</span>
                  <span className="block truncate text-xs text-muted">{TRIGGER_LABEL[r.trigger]} · {r.cycles} cycles · {(r.durationMs / 1000).toFixed(1)}s · {timeAgo(r.at)}</span>
                </span>
                <Badge color={scoreColor(r.score)}>{r.score}</Badge>
              </li>
            ))}
            {runs.length === 0 && <li className="px-5 py-8 text-center text-sm text-muted">No analysis runs yet.</li>}
          </ul>
        </Card>
      </div>
    </div>
  );
}
