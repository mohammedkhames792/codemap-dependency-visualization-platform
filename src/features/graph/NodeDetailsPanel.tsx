import { FolderTree, X } from "lucide-react";
import { useMemo } from "react";
import { CouplingMeter, FileList, FileMetaGrid, Section } from "@/components/shared/FileDetails";
import { Button } from "@/components/ui/Button";
import { KindBadge, KindIcon, Toggle } from "@/components/ui/primitives";
import type { Adjacency } from "@/lib/graph";
import { getRelatedFiles } from "@/lib/project";
import type { AnalysisResult, CodeFile, Project } from "@/types";

interface Props {
  project: Project;
  analysis: AnalysisResult;
  adjacency: Adjacency;
  file: CodeFile;
  transitive: boolean;
  onTransitive: (v: boolean) => void;
  onClose: () => void;
  onFocus: (id: string) => void;
  onOpenExplorer: () => void;
}

export function NodeDetailsPanel({ project, analysis, adjacency, file, transitive, onTransitive, onClose, onFocus, onOpenExplorer }: Props) {
  const related = useMemo(() => getRelatedFiles(project, adjacency, file.id), [project, adjacency, file.id]);
  const metrics = analysis.metrics[file.id];

  return (
    <div className="glass flex h-full flex-col overflow-hidden rounded-t-2xl border border-line shadow-2xl md:rounded-2xl">
      <div className="flex items-start gap-3 border-b border-line p-4">
        <KindIcon kind={file.kind} size={40} />
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-base font-semibold text-fg">{file.stem}</h3>
          <p className="truncate font-mono text-[11px] text-subtle">{file.path}</p>
          <div className="mt-1.5">
            <KindBadge kind={file.kind} />
          </div>
        </div>
        <button onClick={onClose} aria-label="Close details" className="rounded-md p-1.5 text-muted hover:bg-elevated hover:text-fg">
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="min-h-0 flex-1 space-y-5 overflow-y-auto p-4">
        <FileMetaGrid file={file} metrics={metrics} />
        <CouplingMeter metrics={metrics} />

        <div className="flex items-center justify-between rounded-lg border border-line bg-app/50 px-3 py-2.5">
          <div>
            <p className="text-xs font-medium text-fg">Include indirect links</p>
            <p className="text-[11px] text-subtle">Highlight the full transitive chain</p>
          </div>
          <Toggle checked={transitive} onChange={onTransitive} label="Highlight transitive dependencies" />
        </div>

        <Section title="Depends on" count={related.direct.length}>
          <FileList files={related.direct.map((f) => ({ file: f }))} onSelect={onFocus} empty="No outgoing dependencies – a leaf module." />
        </Section>
        <Section title="Used by" count={related.dependents.length}>
          <FileList files={related.dependents.map((f) => ({ file: f }))} onSelect={onFocus} empty="Nothing imports this file." />
        </Section>
        {file.externals.length > 0 && (
          <Section title="External packages" count={file.externals.length}>
            <div className="flex flex-wrap gap-1.5">
              {file.externals.map((e) => (
                <span key={e} className="rounded-md border border-line bg-elevated px-2 py-0.5 font-mono text-[11px] text-muted">
                  {e}
                </span>
              ))}
            </div>
          </Section>
        )}
      </div>

      <div className="border-t border-line p-3">
        <Button variant="secondary" size="sm" className="w-full" icon={<FolderTree className="h-4 w-4" />} onClick={onOpenExplorer}>
          Open in architecture explorer
        </Button>
      </div>
    </div>
  );
}
