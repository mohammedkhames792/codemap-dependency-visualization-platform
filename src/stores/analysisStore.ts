import { create } from "zustand";
import { persist } from "zustand/middleware";
import { STORAGE_KEYS } from "@/constants";
import { persistStorage } from "@/lib/storage";
import { buildSeedRuns } from "@/services/projectService";
import type { AnalysisRun, Project } from "@/types";

export type AnalysisTab = "overview" | "cycles" | "dependencies" | "coupling" | "unused";

interface AnalysisState {
  runs: AnalysisRun[];
  seeded: boolean;
  hubThreshold: number;
  ignoredCycles: string[];
  tab: AnalysisTab;
  seedIfNeeded: (projects: Project[]) => void;
  addRun: (run: AnalysisRun) => void;
  setHubThreshold: (n: number) => void;
  toggleIgnoreCycle: (id: string) => void;
  setTab: (tab: AnalysisTab) => void;
}

export const useAnalysisStore = create<AnalysisState>()(
  persist(
    (set, get) => ({
      runs: [],
      seeded: false,
      hubThreshold: 8,
      ignoredCycles: [],
      tab: "overview",
      seedIfNeeded: (projects) => {
        if (get().seeded) return;
        set({ runs: buildSeedRuns(projects), seeded: true });
      },
      addRun: (run) => set((s) => ({ runs: [run, ...s.runs].slice(0, 200) })),
      setHubThreshold: (hubThreshold) => set({ hubThreshold }),
      toggleIgnoreCycle: (id) =>
        set((s) => ({
          ignoredCycles: s.ignoredCycles.includes(id) ? s.ignoredCycles.filter((c) => c !== id) : [...s.ignoredCycles, id],
        })),
      setTab: (tab) => set({ tab }),
    }),
    { name: STORAGE_KEYS.analysis, version: 1, storage: persistStorage }
  )
);
