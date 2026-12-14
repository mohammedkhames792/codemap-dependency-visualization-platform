import { Check, ChevronsUpDown, FolderGit2, Plus, Settings2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { getAnalysis } from "@/hooks/useProjectData";
import { useAnalysisStore } from "@/stores/analysisStore";
import { useGraphStore } from "@/stores/graphStore";
import { useActiveProject, useProjectStore } from "@/stores/projectStore";
import { cn } from "@/utils/cn";
import { scoreColor } from "@/utils/helpers";
import { Popover } from "../ui/Popover";

export function ProjectSelector() {
  const navigate = useNavigate();
  const active = useActiveProject();
  const projects = useProjectStore((s) => s.projects);
  const setActive = useProjectStore((s) => s.setActive);
  const selectNode = useGraphStore((s) => s.select);
  const hubThreshold = useAnalysisStore((s) => s.hubThreshold);

  return (
    <Popover
      align="left"
      panelClassName="w-72"
      trigger={({ toggle, open }) => (
        <button
          onClick={toggle}
          aria-expanded={open}
          className="flex h-9 max-w-[200px] items-center gap-2 rounded-lg border border-line bg-card px-2.5 text-sm text-fg transition-colors hover:border-primary/50 sm:max-w-[240px]"
        >
          <FolderGit2 className="h-4 w-4 shrink-0 text-primary" />
          <span className="truncate font-medium">{active?.name ?? "No project"}</span>
          <ChevronsUpDown className="h-3.5 w-3.5 shrink-0 text-subtle" />
        </button>
      )}
    >
      {(close) => (
        <div className="p-1.5">
          <p className="px-2.5 pb-1 pt-1.5 text-[10px] font-semibold uppercase tracking-widest text-subtle">Switch project</p>
          <div className="max-h-72 overflow-y-auto">
            {projects.length === 0 && <p className="px-3 py-4 text-center text-xs text-muted">No projects yet.</p>}
            {projects.map((p) => {
              const score = getAnalysis(p, hubThreshold).healthScore;
              return (
                <button
                  key={p.id}
                  onClick={() => {
                    setActive(p.id);
                    selectNode(null);
                    toast.success(`Switched to ${p.name}`);
                    close();
                  }}
                  className={cn("flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-left hover:bg-elevated", p.id === active?.id && "bg-elevated")}
                >
                  <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: scoreColor(score) }} />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium text-fg">{p.name}</span>
                    <span className="block text-[11px] text-muted">
                      {p.framework} · {p.files.length} files
                    </span>
                  </span>
                  {p.id === active?.id && <Check className="h-4 w-4 text-primary" />}
                </button>
              );
            })}
          </div>
          <div className="mt-1 border-t border-line pt-1">
            <button
              onClick={() => {
                close();
                navigate("/projects?new=1");
              }}
              className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-sm text-muted hover:bg-elevated hover:text-fg"
            >
              <Plus className="h-4 w-4" /> New project
            </button>
            <button
              onClick={() => {
                close();
                navigate("/projects");
              }}
              className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-sm text-muted hover:bg-elevated hover:text-fg"
            >
              <Settings2 className="h-4 w-4" /> Manage projects
            </button>
          </div>
        </div>
      )}
    </Popover>
  );
}
