import { Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { useProjectStore } from "@/stores/projectStore";
import type { Project } from "@/types";

export function DeleteProjectModal({ project, onClose, onDeleted }: { project: Project | null; onClose: () => void; onDeleted?: () => void }) {
  const deleteProject = useProjectStore((s) => s.deleteProject);
  return (
    <Modal open={!!project} onClose={onClose} title="Delete project?" description="This permanently removes the project, its graph layout and analysis data from this browser.">
      <p className="rounded-lg border border-danger/30 bg-danger/10 px-3 py-2.5 text-sm text-fg">
        You are about to delete <b>{project?.name}</b>. This cannot be undone.
      </p>
      <div className="mt-5 flex justify-end gap-2">
        <Button variant="ghost" onClick={onClose}>Cancel</Button>
        <Button
          variant="danger"
          icon={<Trash2 className="h-4 w-4" />}
          onClick={() => {
            if (!project) return;
            deleteProject(project.id);
            toast.success(`${project.name} deleted`);
            onClose();
            onDeleted?.();
          }}
        >
          Delete project
        </Button>
      </div>
    </Modal>
  );
}
