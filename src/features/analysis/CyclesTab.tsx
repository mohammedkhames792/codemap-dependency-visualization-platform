import { ArrowRight, CheckCircle2, Eye, EyeOff, Network, RefreshCw } from "lucide-react";
import { Fragment } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge, EmptyState } from "@/components/ui/primitives";
import { NODE_KINDS } from "@/constants";
import { useAnalysisStore } from "@/stores/analysisStore";
import { useGraphStore } from "@/stores/graphStore";
import type { AnalysisResult, Project } from "@/types";
import { cn } from "@/utils/cn";

export function CyclesTab({ project, analysis }: { project: Project; analysis: AnalysisResult }) {
  const navigate = useNavigate();
  const ignored = useAnalysisStore((s) => s.ignoredCycles);
  const toggleIgnore = useAnalysisStore((s) => s.toggleIgnoreCycle);
  const select = useGraphStore((s) => s.select);
  const setPrefs = useGraphStore((s) => s.setPrefs);
  const byId = new Map(project.files.map((f) => [f.id, f]));

  if (analysis.cycles.length === 0) {
    return <EmptyState icon={CheckCircle2} title="No circular dependencies" description="Every dependency chain in this project terminates. Nice work." />;
  }

  return (
    <div className="space-y-3">
      {analysis.cycles.map((c) => {
        const isIgnored = ignored.includes(c.id);
        const suggestion = analysis.suggestions.find((s) => s.id === `s-${c.id}`);
        return (
          <Card key={c.id} className={cn("p-4 sm:p-5", isIgnored && "opacity-60")}>
            <div className="flex flex-wrap items-center gap-2">
              <RefreshCw className="h-4 w-4 text-danger" />
              <h3 className="text-sm font-semibold text-fg">{c.members.length}-file cycle</h3>
              <Badge color={c.severity === "critical" ? "#EF4444" : "#F59E0B"}>{c.severity}</Badge>
              {isIgnored && <Badge>acknowledged</Badge>}
              <div className="ml-auto flex gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  icon={isIgnored ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                  onClick={() => {
                    toggleIgnore(c.id);
                    toast.message(isIgnored ? "Cycle restored" : "Cycle acknowledged");
                  }}
                >
                  {isIgnored ? "Restore" : "Acknowledge"}
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  icon={<Network className="h-4 w-4" />}
                  onClick={() => {
                    setPrefs(project.id, { showCycles: true, hiddenKinds: [], hiddenEdgeKinds: [] });
                    select(c.path[0]);
                    navigate("/graph");
                  }}
                >
                  View in graph
                </Button>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              {[...c.path, c.path[0]].map((id, i) => {
                const f = byId.get(id);
                if (!f) return null;
                return (
                  <Fragment key={`${id}-${i}`}>
                    {i > 0 && <ArrowRight className="h-3.5 w-3.5 text-danger" />}
                    <span className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium text-fg" style={{ borderColor: `color-mix(in srgb, ${NODE_KINDS[f.kind].color} 45%, transparent)`, background: `color-mix(in srgb, ${NODE_KINDS[f.kind].color} 10%, transparent)` }}>
                      <span className="h-1.5 w-1.5 rounded-full" style={{ background: NODE_KINDS[f.kind].color }} />
                      {f.stem}
                    </span>
                  </Fragment>
                );
              })}
            </div>
            {c.members.length > c.path.length && (
              <p className="mt-2 text-xs text-muted">+ {c.members.length - c.path.length} more files tangled in the same component.</p>
            )}
            {suggestion && (
              <p className="mt-4 rounded-lg bg-elevated px-3 py-2.5 text-xs leading-relaxed text-muted">
                <b className="text-fg">Suggested fix · {suggestion.effort} effort.</b> {suggestion.description}
              </p>
            )}
          </Card>
        );
      })}
    </div>
  );
}
