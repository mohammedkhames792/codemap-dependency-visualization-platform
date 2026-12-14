import { useMemo } from "react";
import { analyzeProject } from "@/lib/analysis";
import type { Adjacency } from "@/lib/graph";
import { adjacencyFor } from "@/lib/project";
import { useAnalysisStore } from "@/stores/analysisStore";
import { useActiveProject } from "@/stores/projectStore";
import type { AnalysisResult, Project } from "@/types";

const cache = new WeakMap<Project, Map<number, AnalysisResult>>();
const adjCache = new WeakMap<Project, Adjacency>();

/** Memoised analysis – projects are immutable snapshots so identity is a safe cache key. */
export function getAnalysis(project: Project, hubThreshold: number): AnalysisResult {
  let byThreshold = cache.get(project);
  if (!byThreshold) {
    byThreshold = new Map();
    cache.set(project, byThreshold);
  }
  let result = byThreshold.get(hubThreshold);
  if (!result) {
    result = analyzeProject(project, { hubThreshold });
    byThreshold.set(hubThreshold, result);
  }
  return result;
}

export function getAdjacency(project: Project): Adjacency {
  let adj = adjCache.get(project);
  if (!adj) {
    adj = adjacencyFor(project);
    adjCache.set(project, adj);
  }
  return adj;
}

export function useAnalysis(project: Project | null): AnalysisResult | null {
  const hubThreshold = useAnalysisStore((s) => s.hubThreshold);
  return useMemo(() => (project ? getAnalysis(project, hubThreshold) : null), [project, hubThreshold]);
}

export function useProjectData() {
  const project = useActiveProject();
  const analysis = useAnalysis(project);
  const adjacency = useMemo(() => (project ? getAdjacency(project) : null), [project]);
  return { project, analysis, adjacency };
}
