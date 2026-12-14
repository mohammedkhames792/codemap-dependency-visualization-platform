import { FolderPlus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useProjectStore } from "@/stores/projectStore";
import { EmptyState } from "../ui/primitives";

export function NoProjectState() {
  const navigate = useNavigate();
  const restoreDemo = useProjectStore((s) => s.restoreDemo);
  return (
    <div className="mx-auto max-w-xl p-6 pt-16">
      <EmptyState
        icon={FolderPlus}
        title="No project selected"
        description="Create a project or restore the demo projects to start exploring dependencies."
        action={{ label: "Restore demo projects", onClick: restoreDemo }}
      />
      <button onClick={() => navigate("/projects?new=1")} className="mx-auto mt-4 block text-sm text-primary hover:underline">
        or create a new project
      </button>
    </div>
  );
}
