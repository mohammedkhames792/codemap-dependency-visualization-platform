import { CheckCircle2, FileX2, PackageX } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Card, CardHeader } from "@/components/ui/Card";
import { Badge, EmptyState, KindIcon } from "@/components/ui/primitives";
import { useArchitectureStore } from "@/stores/architectureStore";
import type { AnalysisResult, Project } from "@/types";

export function UnusedTab({ project, analysis }: { project: Project; analysis: AnalysisResult }) {
  const navigate = useNavigate();
  const select = useArchitectureStore((s) => s.select);
  const orphans = analysis.orphans.map((id) => project.files.find((f) => f.id === id)!).filter(Boolean);
  const prod = project.packages.filter((p) => !p.dev);

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card className="pb-2">
        <CardHeader title="Unused packages" subtitle={`${analysis.unusedPackages.length} of ${prod.length} runtime dependencies are never imported`} />
        {analysis.unusedPackages.length === 0 ? (
          <EmptyState icon={CheckCircle2} title="All packages are used" className="m-5 py-8" />
        ) : (
          <ul className="mt-3 divide-y divide-line">
            {analysis.unusedPackages.map((p) => (
              <li key={p.name} className="flex items-center gap-3 px-5 py-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-warning/12 text-warning"><PackageX className="h-4 w-4" /></span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-mono text-sm text-fg">{p.name}</p>
                  <p className="font-mono text-[11px] text-subtle">{p.version}</p>
                </div>
                <code className="hidden rounded-md bg-elevated px-2 py-1 text-[11px] text-muted sm:block">npm rm {p.name}</code>
              </li>
            ))}
          </ul>
        )}
      </Card>

      <Card className="pb-2">
        <CardHeader title="Orphan files" subtitle="Never imported and not an entry point" />
        {orphans.length === 0 ? (
          <EmptyState icon={CheckCircle2} title="No orphan files" className="m-5 py-8" />
        ) : (
          <ul className="mt-3 divide-y divide-line">
            {orphans.map((f) => (
              <li key={f.id}>
                <button
                  onClick={() => {
                    select(project.id, f.id);
                    navigate("/architecture");
                  }}
                  className="flex w-full items-center gap-3 px-5 py-3 text-left hover:bg-elevated"
                >
                  <KindIcon kind={f.kind} size={32} />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium text-fg">{f.name}</span>
                    <span className="block truncate font-mono text-[11px] text-subtle">{f.path}</span>
                  </span>
                  <Badge><FileX2 className="h-3 w-3" /> {f.loc} lines</Badge>
                </button>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}
