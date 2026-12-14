import { useCallback, useState } from "react";
import { toast } from "sonner";
import { getAnalysis } from "@/hooks/useProjectData";
import { useAnalysisStore } from "@/stores/analysisStore";
import { useUIStore } from "@/stores/uiStore";
import type { Project } from "@/types";
import { uid } from "@/utils/helpers";

/** Simulates a full re-analysis, records it in the activity log and raises a notification. */
export function useRunAnalysis() {
  const [running, setRunning] = useState(false);
  const addRun = useAnalysisStore((s) => s.addRun);
  const hubThreshold = useAnalysisStore((s) => s.hubThreshold);
  const notify = useUIStore((s) => s.notify);

  const run = useCallback(
    (project: Project) => {
      if (running) return;
      setRunning(true);
      const started = performance.now();
      const id = toast.loading(`Analysing ${project.name}…`);
      window.setTimeout(() => {
        const result = getAnalysis(project, hubThreshold);
        addRun({
          id: uid("run"),
          projectId: project.id,
          projectName: project.name,
          at: new Date().toISOString(),
          score: result.healthScore,
          cycles: result.cycles.length,
          files: project.files.length,
          durationMs: Math.round(performance.now() - started),
          trigger: "manual",
        });
        notify({
          title: "Analysis completed",
          body: `${project.name} scored ${result.healthScore}/100 with ${result.cycles.length} circular chain${result.cycles.length === 1 ? "" : "s"}.`,
          tone: result.healthScore >= 80 ? "success" : result.healthScore >= 60 ? "warning" : "danger",
        });
        toast.success(`Analysis complete · health ${result.healthScore}/100`, { id });
        setRunning(false);
      }, 1100);
    },
    [running, addRun, hubThreshold, notify]
  );

  return { run, running };
}
