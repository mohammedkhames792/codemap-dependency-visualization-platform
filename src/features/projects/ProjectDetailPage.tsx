import { ArrowLeft, Copy, FolderTree, GitBranch, Lightbulb, Network, Pencil, Trash2 } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import { BarList, DonutChart, ScoreRing } from "@/components/charts/charts";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader } from "@/components/ui/Card";
import { Badge, EmptyState } from "@/components/ui/primitives";
import { NODE_KINDS, NODE_KIND_ORDER, STATUS_STYLES } from "@/constants";
import { getAnalysis } from "@/hooks/useProjectData";
import { useAnalysisStore } from "@/stores/analysisStore";
import { useProjectStore } from "@/stores/projectStore";
import { scoreColor, scoreStatus, timeAgo } from "@/utils/helpers";
import { DeleteProjectModal } from "./DeleteProjectModal";
import { ProjectFormModal } from "./ProjectFormModal";

export default function ProjectDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = useProjectStore((s) => s.projects.find((p) => p.id === id));
  const activeId = useProjectStore((s) => s.activeProjectId);
  const setActive = useProjectStore((s) => s.setActive);
  const duplicate = useProjectStore((s) => s.duplicate);
  const hubThreshold = useAnalysisStore((s) => s.hubThreshold);
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  if (!project) {
    return (
      <div className="mx-auto max-w-xl p-6 pt-16">
        <EmptyState icon={FolderTree} title="Project not found" description="It may have been deleted." action={{ label: "Back to projects", onClick: () => navigate("/projects") }} />
      </div>
    );
  }

  const a = getAnalysis(project, hubThreshold);
  const status = STATUS_STYLES[scoreStatus(a.healthScore)];
  const open = (path: string) => {
    setActive(project.id);
    navigate(path);
  };

  return (
    <div className="mx-auto max-w-[1300px] p-4 sm:p-6">
      <Link to="/projects" className="mb-4 inline-flex items-center gap-1.5 text-sm text-muted hover:text-fg">
        <ArrowLeft className="h-4 w-4" /> All projects
      </Link>

      <Card className="p-5 sm:p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-semibold tracking-tight text-fg">{project.name}</h1>
              <Badge color={status.color}>{status.label}</Badge>
              {project.id === activeId && <Badge color="#6366F1">Active</Badge>}
            </div>
            <p className="mt-2 max-w-2xl text-sm text-muted">{project.description || "No description provided."}</p>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-muted">
              <Badge color="#6366F1">{project.framework}</Badge>
              <Badge>{project.language}</Badge>
              {project.tags.map((t) => <Badge key={t}>#{t}</Badge>)}
              <span className="font-mono text-subtle">{project.repository}</span>
              <span>· created {timeAgo(project.createdAt)} · updated {timeAgo(project.updatedAt)}</span>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              <Button size="sm" icon={<Network className="h-4 w-4" />} onClick={() => open("/graph")}>Open graph</Button>
              <Button size="sm" variant="secondary" icon={<FolderTree className="h-4 w-4" />} onClick={() => open("/architecture")}>Explorer</Button>
              <Button size="sm" variant="secondary" icon={<GitBranch className="h-4 w-4" />} onClick={() => open("/analysis")}>Analysis</Button>
              <Button size="sm" variant="secondary" icon={<Lightbulb className="h-4 w-4" />} onClick={() => open("/insights")}>Insights</Button>
            </div>
          </div>
          <div className="flex items-center gap-4 lg:flex-col"><ScoreRing score={a.healthScore} size={120} label="health" /></div>
        </div>
        <div className="mt-5 flex flex-wrap gap-2 border-t border-line pt-4">
          <Button size="sm" variant="outline" icon={<Pencil className="h-4 w-4" />} onClick={() => setEditOpen(true)}>Edit</Button>
          <Button size="sm" variant="outline" icon={<Copy className="h-4 w-4" />} onClick={() => { const c = duplicate(project.id); if (c) { toast.success(`Created ${c.name}`); navigate(`/projects/${c.id}`); } }}>Duplicate</Button>
          {project.id !== activeId && <Button size="sm" variant="outline" onClick={() => { setActive(project.id); toast.success(`Switched to ${project.name}`); }}>Make active</Button>}
          <Button size="sm" variant="danger" className="sm:ml-auto" icon={<Trash2 className="h-4 w-4" />} onClick={() => setDeleteOpen(true)}>Delete</Button>
        </div>
      </Card>

      <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
        {[["Files", a.totals.files], ["Dependencies", a.totals.dependencies], ["Circular", a.cycles.length], ["Unused packages", a.unusedPackages.length]].map(([l, v]) => (
          <Card key={l} className="p-4">
            <p className="text-xs text-muted">{l}</p>
            <p className="mt-1 text-2xl font-semibold tabular-nums text-fg">{v}</p>
          </Card>
        ))}
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <Card className="pb-5">
          <CardHeader title="File composition" />
          <div className="flex flex-col items-center gap-5 px-5 pt-4 sm:flex-row">
            <DonutChart size={150} centerValue={a.totals.files} centerLabel="files" data={NODE_KIND_ORDER.map((k) => ({ label: NODE_KINDS[k].plural, value: a.kindCounts[k], color: NODE_KINDS[k].color })).filter((d) => d.value > 0)} />
            <ul className="grid flex-1 grid-cols-2 gap-x-4 gap-y-1.5 text-xs">
              {NODE_KIND_ORDER.map((k) => (
                <li key={k} className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-sm" style={{ background: NODE_KINDS[k].color }} />
                  <span className="flex-1 text-muted">{NODE_KINDS[k].plural}</span>
                  <b className="tabular-nums text-fg">{a.kindCounts[k]}</b>
                </li>
              ))}
            </ul>
          </div>
        </Card>
        <Card className="pb-5">
          <CardHeader title="Health indicators" />
          <div className="px-5 pt-4">
            <BarList max={100} items={a.indicators.map((i) => ({ label: i.label, value: i.score, color: scoreColor(i.score), sub: `${i.score} · ${i.detail}` }))} />
          </div>
        </Card>
      </div>

      <ProjectFormModal open={editOpen} onClose={() => setEditOpen(false)} project={project} />
      <DeleteProjectModal project={deleteOpen ? project : null} onClose={() => setDeleteOpen(false)} onDeleted={() => navigate("/projects")} />
    </div>
  );
}
