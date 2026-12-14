import { FolderPlus, FolderSearch, Plus, Search, Star } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/Card";
import { Select } from "@/components/ui/Input";
import { EmptyState, Segmented } from "@/components/ui/primitives";
import { FRAMEWORKS } from "@/constants";
import { getAnalysis } from "@/hooks/useProjectData";
import { useAnalysisStore } from "@/stores/analysisStore";
import { useProjectStore } from "@/stores/projectStore";
import type { Framework, HealthStatus, Project } from "@/types";
import { cn } from "@/utils/cn";
import { scoreStatus } from "@/utils/helpers";
import { DeleteProjectModal } from "./DeleteProjectModal";
import { ProjectCard } from "./ProjectCard";
import { ProjectFormModal } from "./ProjectFormModal";

type StatusFilter = "all" | HealthStatus;
type Sort = "updated" | "name" | "health";

export default function ProjectsPage() {
  const projects = useProjectStore((s) => s.projects);
  const activeId = useProjectStore((s) => s.activeProjectId);
  const restoreDemo = useProjectStore((s) => s.restoreDemo);
  const hubThreshold = useAnalysisStore((s) => s.hubThreshold);
  const [params, setParams] = useSearchParams();

  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<StatusFilter>("all");
  const [framework, setFramework] = useState<"all" | Framework>("all");
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [sort, setSort] = useState<Sort>("updated");
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Project | null>(null);
  const [deleting, setDeleting] = useState<Project | null>(null);

  // `?new=1` (from the project selector) opens the create dialog.
  useEffect(() => {
    if (params.get("new")) {
      setEditing(null);
      setFormOpen(true);
      setParams({}, { replace: true });
    }
  }, [params, setParams]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects
      .filter((p) => !q || [p.name, p.description, p.framework, ...p.tags].some((x) => x.toLowerCase().includes(q)))
      .filter((p) => framework === "all" || p.framework === framework)
      .filter((p) => !favoritesOnly || p.favorite)
      .filter((p) => status === "all" || scoreStatus(getAnalysis(p, hubThreshold).healthScore) === status)
      .sort((a, b) => {
        if (sort === "name") return a.name.localeCompare(b.name);
        if (sort === "health") return getAnalysis(b, hubThreshold).healthScore - getAnalysis(a, hubThreshold).healthScore;
        return +new Date(b.updatedAt) - +new Date(a.updatedAt);
      });
  }, [projects, query, framework, favoritesOnly, status, sort, hubThreshold]);

  const openCreate = () => {
    setEditing(null);
    setFormOpen(true);
  };
  const filtersActive = !!query || status !== "all" || framework !== "all" || favoritesOnly;

  return (
    <div className="mx-auto max-w-[1500px] p-4 sm:p-6">
      <PageHeader
        title="Projects"
        description="Every project keeps its own dependency graph, architecture tree and analysis history."
        actions={<Button icon={<Plus className="h-4 w-4" />} onClick={openCreate}>New project</Button>}
      />

      <div className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-end">
        <div className="relative flex-1 lg:max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-subtle" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, tag or framework…"
            aria-label="Search projects"
            className="h-10 w-full rounded-lg border border-line bg-card pl-9 pr-3 text-sm text-fg placeholder:text-subtle focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>
        <div className="max-w-full overflow-x-auto">
          <Segmented<StatusFilter>
            value={status}
            onChange={setStatus}
            options={[{ value: "all", label: "All" }, { value: "healthy", label: "Healthy" }, { value: "warning", label: "Attention" }, { value: "critical", label: "Critical" }]}
          />
        </div>
        <div className="flex gap-2">
          <Select aria-label="Framework" value={framework} onChange={(e) => setFramework(e.target.value as "all" | Framework)} className="h-10 w-36">
            <option value="all">All frameworks</option>
            {FRAMEWORKS.map((f) => <option key={f}>{f}</option>)}
          </Select>
          <Select aria-label="Sort" value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="h-10 w-36">
            <option value="updated">Recently updated</option>
            <option value="name">Name</option>
            <option value="health">Health score</option>
          </Select>
          <button
            onClick={() => setFavoritesOnly((v) => !v)}
            aria-pressed={favoritesOnly}
            aria-label="Favorites only"
            title="Favorites only"
            className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border", favoritesOnly ? "border-warning/50 bg-warning/10 text-warning" : "border-line text-muted hover:text-fg")}
          >
            <Star className={cn("h-4 w-4", favoritesOnly && "fill-warning")} />
          </button>
        </div>
      </div>

      {projects.length === 0 ? (
        <EmptyState icon={FolderPlus} title="No projects yet" description="Create your first project or restore the bundled demo projects." action={{ label: "Restore demo projects", onClick: restoreDemo }} />
      ) : visible.length === 0 ? (
        <EmptyState
          icon={FolderSearch}
          title="No projects match your filters"
          description="Try a different search term or clear the filters."
          action={filtersActive ? { label: "Clear filters", onClick: () => { setQuery(""); setStatus("all"); setFramework("all"); setFavoritesOnly(false); } } : undefined}
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {visible.map((p) => (
            <ProjectCard key={p.id} project={p} active={p.id === activeId} onEdit={(x) => { setEditing(x); setFormOpen(true); }} onDelete={setDeleting} />
          ))}
        </div>
      )}

      <ProjectFormModal open={formOpen} onClose={() => setFormOpen(false)} project={editing} />
      <DeleteProjectModal project={deleting} onClose={() => setDeleting(null)} />
    </div>
  );
}
