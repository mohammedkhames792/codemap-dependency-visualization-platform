import { ArrowLeft, ChevronsDownUp, ChevronsUpDown, FileSearch, Network, Search, X } from "lucide-react";
import { useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { NoProjectState } from "@/components/layout/NoProjectState";
import { CouplingMeter, FileList, FileMetaGrid, Section } from "@/components/shared/FileDetails";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EmptyState, KindBadge, KindIcon } from "@/components/ui/primitives";
import { NODE_KINDS, NODE_KIND_ORDER } from "@/constants";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useProjectData } from "@/hooks/useProjectData";
import { buildTree, collectFolderPaths, folderAncestors, getRelatedFiles } from "@/lib/project";
import { useArchitectureStore } from "@/stores/architectureStore";
import { useGraphStore } from "@/stores/graphStore";
import type { TreeNode } from "@/types";
import { FileTree } from "./FileTree";

function filterTree(node: TreeNode, q: string): TreeNode | null {
  if (!node.isFolder) return node.path.toLowerCase().includes(q) ? node : null;
  const children = node.children.map((c) => filterTree(c, q)).filter((c): c is TreeNode => !!c);
  return children.length || node.name.toLowerCase().includes(q) ? { ...node, children } : null;
}

export default function ArchitecturePage() {
  const { project, analysis, adjacency } = useProjectData();
  const navigate = useNavigate();
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const projectId = project?.id ?? "";
  const expandedList = useArchitectureStore((s) => s.expanded[projectId]);
  const selectedId = useArchitectureStore((s) => s.selected[projectId] ?? null);
  const query = useArchitectureStore((s) => s.query);
  const setExpanded = useArchitectureStore((s) => s.setExpanded);
  const select = useArchitectureStore((s) => s.select);
  const setQuery = useArchitectureStore((s) => s.setQuery);
  const selectNode = useGraphStore((s) => s.select);

  const tree = useMemo(() => (project ? buildTree(project.files) : null), [project]);
  const allFolders = useMemo(() => (tree ? collectFolderPaths(tree) : []), [tree]);
  const expanded = useMemo(() => new Set(expandedList ?? allFolders.filter((p) => p.split("/").length <= 2)), [expandedList, allFolders]);

  const q = query.trim().toLowerCase();
  const visibleTree = useMemo(() => (tree ? (q ? (filterTree(tree, q) ?? { ...tree, children: [] }) : tree) : null), [tree, q]);
  const selected = project?.files.find((f) => f.id === selectedId) ?? null;
  const related = useMemo(() => (project && adjacency && selected ? getRelatedFiles(project, adjacency, selected.id) : null), [project, adjacency, selected]);

  // keep the selected file's ancestors open (e.g. when arriving from search or the graph)
  useEffect(() => {
    if (!selected || !project) return;
    const needed = folderAncestors(selected.path);
    if (needed.some((p) => !expanded.has(p))) setExpanded(project.id, [...new Set([...expanded, ...needed])]);
  }, [selected?.id]);

  if (!project || !analysis || !tree || !visibleTree) return <NoProjectState />;

  const toggle = (path: string) => {
    const next = new Set(expanded);
    if (next.has(path)) next.delete(path);
    else next.add(path);
    setExpanded(project.id, [...next]);
  };
  const pick = (id: string) => select(project.id, id);
  const showTree = isDesktop || !selected;
  const showDetails = isDesktop || !!selected;

  return (
    <div className="mx-auto flex h-full max-w-[1500px] flex-col gap-4 p-4 sm:p-6 lg:flex-row">
      {showTree && (
        <Card className="flex min-h-0 flex-1 flex-col overflow-hidden lg:w-[380px] lg:flex-none">
          <div className="space-y-3 border-b border-line p-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-fg">Project structure</h2>
              <div className="flex gap-1">
                <Button variant="ghost" size="icon" aria-label="Expand all" title="Expand all" onClick={() => setExpanded(project.id, allFolders)}>
                  <ChevronsUpDown className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" aria-label="Collapse all" title="Collapse all" onClick={() => setExpanded(project.id, [])}>
                  <ChevronsDownUp className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-subtle" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search files and folders…"
                aria-label="Search files and folders"
                className="h-9 w-full rounded-lg border border-line bg-app/60 pl-9 pr-8 text-sm text-fg placeholder:text-subtle focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
              {query && (
                <button onClick={() => setQuery("")} aria-label="Clear search" className="absolute right-2 top-1/2 -translate-y-1/2 text-subtle hover:text-fg">
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
            <div className="flex flex-wrap gap-x-3 gap-y-1">
              {NODE_KIND_ORDER.map((k) => (
                <span key={k} className="flex items-center gap-1 text-[10px] text-muted">
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: NODE_KINDS[k].color }} />
                  {NODE_KINDS[k].label}
                </span>
              ))}
            </div>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto p-2">
            {visibleTree.children.length === 0 ? (
              <EmptyState icon={FileSearch} title="No matches" description={`Nothing matches “${query}”.`} className="m-2 py-8" />
            ) : (
              <FileTree node={visibleTree} depth={0} expanded={expanded} forceOpen={!!q} selectedId={selectedId} metrics={analysis.metrics} onToggle={toggle} onSelect={pick} />
            )}
          </div>
        </Card>
      )}

      {showDetails && (
        <Card className="min-h-0 flex-1 overflow-y-auto">
          {!selected || !related ? (
            <div className="flex h-full min-h-[320px] items-center justify-center p-6">
              <EmptyState icon={FileSearch} title="Select a file" description="Pick any file in the tree to see its metadata, direct dependencies and dependents." className="w-full max-w-md border-0" />
            </div>
          ) : (
            <div className="p-5 sm:p-6">
              {!isDesktop && (
                <button onClick={() => select(project.id, null)} className="mb-4 flex items-center gap-1.5 text-sm text-muted hover:text-fg">
                  <ArrowLeft className="h-4 w-4" /> Back to files
                </button>
              )}
              <div className="flex flex-wrap items-start gap-4">
                <KindIcon kind={selected.kind} size={48} />
                <div className="min-w-0 flex-1">
                  <h2 className="truncate text-xl font-semibold text-fg">{selected.name}</h2>
                  <p className="mt-0.5 break-all font-mono text-xs text-subtle">{selected.path}</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <KindBadge kind={selected.kind} />
                  </div>
                </div>
                <Button
                  variant="secondary"
                  size="sm"
                  icon={<Network className="h-4 w-4" />}
                  onClick={() => {
                    selectNode(selected.id);
                    navigate("/graph");
                  }}
                >
                  Show in graph
                </Button>
              </div>

              <div className="mt-6 grid gap-4 xl:grid-cols-[1.4fr_1fr]">
                <FileMetaGrid file={selected} metrics={analysis.metrics[selected.id]} />
                <CouplingMeter metrics={analysis.metrics[selected.id]} />
              </div>

              <div className="mt-6 grid gap-6 md:grid-cols-2">
                <Section title="Direct dependencies" count={related.direct.length}>
                  <FileList files={related.direct.map((f) => ({ file: f }))} onSelect={pick} empty="No outgoing dependencies." maxHeight="16rem" />
                </Section>
                <Section title="Dependent files" count={related.dependents.length}>
                  <FileList files={related.dependents.map((f) => ({ file: f }))} onSelect={pick} empty="No other file imports this one." maxHeight="16rem" />
                </Section>
                <Section title="Indirect dependencies" count={related.indirect.length}>
                  <FileList files={related.indirect} onSelect={pick} empty="No transitive dependencies." maxHeight="16rem" />
                </Section>
                <Section title="Indirect dependents" count={related.indirectDependents.length}>
                  <FileList files={related.indirectDependents} onSelect={pick} empty="No transitive dependents." maxHeight="16rem" />
                </Section>
              </div>

              {selected.externals.length > 0 && (
                <div className="mt-6">
                  <Section title="External packages" count={selected.externals.length}>
                    <div className="flex flex-wrap gap-1.5">
                      {selected.externals.map((e) => (
                        <span key={e} className="rounded-md border border-line bg-elevated px-2 py-0.5 font-mono text-xs text-muted">
                          {e}
                        </span>
                      ))}
                    </div>
                  </Section>
                </div>
              )}
            </div>
          )}
        </Card>
      )}
    </div>
  );
}
