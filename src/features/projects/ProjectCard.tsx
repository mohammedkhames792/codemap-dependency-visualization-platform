import { CheckCircle2, Copy, ExternalLink, MoreHorizontal, Network, Pencil, Star, Trash2 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Popover } from "@/components/ui/Popover";
import { Badge } from "@/components/ui/primitives";
import { STATUS_STYLES } from "@/constants";
import { getAnalysis } from "@/hooks/useProjectData";
import { useAnalysisStore } from "@/stores/analysisStore";
import { useGraphStore } from "@/stores/graphStore";
import { useProjectStore } from "@/stores/projectStore";
import type { Project } from "@/types";
import { cn } from "@/utils/cn";
import { scoreColor, scoreStatus, timeAgo } from "@/utils/helpers";

interface Props {
  project: Project;
  active: boolean;
  onEdit: (p: Project) => void;
  onDelete: (p: Project) => void;
}

export function ProjectCard({ project, active, onEdit, onDelete }: Props) {
  const navigate = useNavigate();
  const hubThreshold = useAnalysisStore((s) => s.hubThreshold);
  const setActive = useProjectStore((s) => s.setActive);
  const duplicate = useProjectStore((s) => s.duplicate);
  const toggleFavorite = useProjectStore((s) => s.toggleFavorite);
  const selectNode = useGraphStore((s) => s.select);
  const a = getAnalysis(project, hubThreshold);
  const status = STATUS_STYLES[scoreStatus(a.healthScore)];

  const activate = () => {
    setActive(project.id);
    selectNode(null);
    toast.success(`Switched to ${project.name}`);
  };

  const item = "flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-sm text-muted hover:bg-elevated hover:text-fg";

  return (
    <div className={cn("group flex flex-col rounded-xl border bg-card p-5 transition-colors hover:border-primary/40", active ? "border-primary/60 shadow-[0_0_0_1px] shadow-primary/30" : "border-line")}>
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary/25 to-accent/15 text-sm font-semibold text-primary">
          {project.name.slice(0, 2).toUpperCase()}
        </span>
        <div className="min-w-0 flex-1">
          <Link to={`/projects/${project.id}`} className="block truncate text-sm font-semibold text-fg hover:text-primary">
            {project.name}
          </Link>
          <p className="truncate font-mono text-[11px] text-subtle">{project.repository || "no repository"}</p>
        </div>
        <button onClick={() => toggleFavorite(project.id)} aria-label={project.favorite ? "Remove from favorites" : "Add to favorites"} className="rounded-md p-1.5 text-subtle hover:bg-elevated">
          <Star className={cn("h-4 w-4", project.favorite && "fill-warning text-warning")} />
        </button>
        <Popover
          panelClassName="w-48 p-1.5"
          trigger={({ toggle }) => (
            <button onClick={toggle} aria-label="Project actions" className="rounded-md p-1.5 text-subtle hover:bg-elevated hover:text-fg">
              <MoreHorizontal className="h-4 w-4" />
            </button>
          )}
        >
          {(close) => (
            <>
              <button className={item} onClick={() => { close(); navigate(`/projects/${project.id}`); }}><ExternalLink className="h-4 w-4" /> Open details</button>
              <button className={item} onClick={() => { close(); onEdit(project); }}><Pencil className="h-4 w-4" /> Edit</button>
              <button className={item} onClick={() => { close(); const c = duplicate(project.id); if (c) toast.success(`Created ${c.name}`); }}><Copy className="h-4 w-4" /> Duplicate</button>
              <button className={cn(item, "hover:bg-danger/10 hover:text-danger")} onClick={() => { close(); onDelete(project); }}><Trash2 className="h-4 w-4" /> Delete</button>
            </>
          )}
        </Popover>
      </div>

      <p className="mt-3 line-clamp-2 min-h-10 text-sm text-muted">{project.description || "No description provided."}</p>

      <div className="mt-3 flex flex-wrap gap-1.5">
        <Badge color="#6366F1">{project.framework}</Badge>
        <Badge>{project.language}</Badge>
        {project.tags.map((t) => <Badge key={t}>#{t}</Badge>)}
      </div>

      <div className="mt-4 grid grid-cols-4 gap-2 border-t border-line pt-4 text-center">
        {[["Files", project.files.length], ["Deps", project.edges.length], ["Cycles", a.cycles.length]].map(([l, v]) => (
          <div key={l}>
            <p className="text-base font-semibold tabular-nums text-fg">{v}</p>
            <p className="text-[10px] uppercase tracking-wider text-subtle">{l}</p>
          </div>
        ))}
        <div>
          <p className="text-base font-semibold tabular-nums" style={{ color: scoreColor(a.healthScore) }}>{a.healthScore}</p>
          <p className="text-[10px] uppercase tracking-wider text-subtle">Health</p>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-2">
        <span className="flex items-center gap-1.5 text-[11px]" style={{ color: status.color }}>
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: status.color }} />
          {status.label} · {timeAgo(project.updatedAt)}
        </span>
        <div className="flex gap-1.5">
          {active ? (
            <span className="flex items-center gap-1 rounded-lg bg-primary/12 px-2.5 py-1.5 text-xs font-medium text-primary"><CheckCircle2 className="h-3.5 w-3.5" /> Active</span>
          ) : (
            <button onClick={activate} className="rounded-lg border border-line px-2.5 py-1.5 text-xs font-medium text-fg hover:border-primary/50">Switch</button>
          )}
          <button
            onClick={() => { if (!active) activate(); navigate("/graph"); }}
            className="flex items-center gap-1 rounded-lg bg-primary/12 px-2.5 py-1.5 text-xs font-medium text-primary hover:bg-primary/20"
          >
            <Network className="h-3.5 w-3.5" /> Graph
          </button>
        </div>
      </div>
    </div>
  );
}
