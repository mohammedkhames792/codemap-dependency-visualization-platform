import { AlertTriangle, ArrowRight, Braces, FileCode2, Gauge, Ruler } from "lucide-react";
import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { BarList, StackedColumns } from "@/components/charts/charts";
import { NoProjectState } from "@/components/layout/NoProjectState";
import { Card, CardHeader, PageHeader } from "@/components/ui/Card";
import { NODE_KINDS, NODE_KIND_ORDER } from "@/constants";
import { useProjectData } from "@/hooks/useProjectData";
import { useAnalysisStore } from "@/stores/analysisStore";
import { useGraphStore } from "@/stores/graphStore";
import { formatNumber } from "@/utils/helpers";
import { StatCard } from "../dashboard/StatCard";
import { ComplexityScatter } from "./ComplexityScatter";
import { RelationshipMatrix } from "./RelationshipMatrix";
import { SuggestionList } from "./SuggestionList";

const BUCKETS = [
  { label: "<50", max: 50 },
  { label: "50-100", max: 100 },
  { label: "100-200", max: 200 },
  { label: "200-300", max: 300 },
  { label: "300+", max: Infinity },
];

export default function InsightsPage() {
  const { project, analysis } = useProjectData();
  const navigate = useNavigate();
  const select = useGraphStore((s) => s.select);
  const setTab = useAnalysisStore((s) => s.setTab);

  const loc = useMemo(() => {
    if (!project) return [];
    return NODE_KIND_ORDER.map((k) => ({ kind: k, loc: project.files.filter((f) => f.kind === k).reduce((s, f) => s + f.loc, 0) })).filter((x) => x.loc > 0);
  }, [project]);

  const histogram = useMemo(() => {
    if (!project) return [];
    let prev = 0;
    return BUCKETS.map((b) => {
      const n = project.files.filter((f) => f.loc >= prev && f.loc < b.max).length;
      prev = b.max;
      return { label: b.label, segments: [{ name: "Files", value: n, color: "#8B5CF6" }] };
    });
  }, [project]);

  if (!project || !analysis) return <NoProjectState />;

  const openInGraph = (id: string) => {
    select(id);
    navigate("/graph");
  };
  const files = project.files;
  const avgLoc = Math.round(analysis.totals.loc / Math.max(1, files.length));
  const avgComplexity = (files.reduce((s, f) => s + f.complexity, 0) / Math.max(1, files.length)).toFixed(1);
  const largest = [...files].sort((a, b) => b.loc - a.loc)[0];
  const complex = [...files].sort((a, b) => b.complexity - a.complexity).slice(0, 6);

  return (
    <div className="mx-auto max-w-[1500px] p-4 sm:p-6">
      <PageHeader title="Code insights" description="File statistics, module relationships and prioritised refactoring opportunities." />

      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        <StatCard label="Lines of code" value={formatNumber(analysis.totals.loc)} icon={FileCode2} color="#6366F1" hint={`${files.length} files`} />
        <StatCard label="Avg. file size" value={`${avgLoc} loc`} icon={Ruler} color="#22D3EE" hint={largest ? `Largest: ${largest.stem} (${largest.loc})` : undefined} />
        <StatCard label="Avg. complexity" value={avgComplexity} icon={Gauge} color="#F59E0B" hint="Estimated cyclomatic score" />
        <StatCard label="Type-only imports" value={`${Math.round((analysis.edgeKindCounts.type / Math.max(1, analysis.totals.dependencies)) * 100)}%`} icon={Braces} color="#EC4899" hint={`${analysis.edgeKindCounts.type} of ${analysis.totals.dependencies} edges`} />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <Card className="pb-5">
          <CardHeader title="Lines of code by type" />
          <div className="px-5 pt-4">
            <BarList items={loc.map((x) => ({ label: NODE_KINDS[x.kind].plural, value: x.loc, color: NODE_KINDS[x.kind].color, sub: `${x.loc.toLocaleString()} loc` }))} />
          </div>
        </Card>
        <Card className="pb-5">
          <CardHeader title="File size distribution" subtitle="Number of files per LOC bucket" />
          <div className="px-5 pt-4"><StackedColumns data={histogram} height={140} /></div>
        </Card>
        <Card className="pb-5">
          <CardHeader title="Most complex files" subtitle="Click to inspect in graph" />
          <div className="px-5 pt-4">
            <BarList items={complex.map((f) => ({ label: f.stem, value: f.complexity, color: NODE_KINDS[f.kind].color, onClick: () => openInGraph(f.id) }))} />
          </div>
        </Card>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Card className="pb-5">
          <CardHeader title="Module relationships" subtitle="Dependencies flowing between file types" />
          <div className="px-5 pt-4"><RelationshipMatrix project={project} /></div>
        </Card>
        <Card className="pb-5">
          <CardHeader title="Dependency complexity" subtitle="Complexity vs. fan-out · bubble size = LOC" />
          <div className="px-5 pt-4"><ComplexityScatter project={project} analysis={analysis} onOpen={openInGraph} /></div>
        </Card>
      </div>

      {analysis.cycles.length > 0 && (
        <Card className="mt-4 border-danger/30 bg-danger/5 p-5">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-danger" />
            <div className="min-w-0 flex-1">
              <h3 className="text-sm font-semibold text-fg">{analysis.cycles.length} circular dependency warning{analysis.cycles.length > 1 ? "s" : ""}</h3>
              <ul className="mt-2 space-y-1.5">
                {analysis.cycles.map((c) => (
                  <li key={c.id} className="flex flex-wrap items-center gap-1.5 text-xs text-muted">
                    {[...c.path, c.path[0]].map((id, i) => (
                      <span key={i} className="inline-flex items-center gap-1.5">
                        {i > 0 && <ArrowRight className="h-3 w-3 text-danger" />}
                        <span className="font-mono text-fg">{project.files.find((f) => f.id === id)?.stem}</span>
                      </span>
                    ))}
                  </li>
                ))}
              </ul>
              <button onClick={() => { setTab("cycles"); navigate("/analysis"); }} className="mt-3 text-xs font-medium text-primary hover:underline">
                Review and fix cycles →
              </button>
            </div>
          </div>
        </Card>
      )}

      <Card className="mt-4 pb-5">
        <CardHeader title="Architecture suggestions & refactoring opportunities" subtitle={`${analysis.suggestions.length} recommendations ranked by severity`} />
        <div className="px-5 pt-4"><SuggestionList key={project.id} project={project} suggestions={analysis.suggestions} /></div>
      </Card>
    </div>
  );
}
