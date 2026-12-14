import { create } from "zustand";
import { persist } from "zustand/middleware";
import { STORAGE_KEYS } from "@/constants";
import type { Positions } from "@/lib/layout";
import { persistStorage } from "@/lib/storage";
import type { EdgeKind, LayoutKind, NodeKind, Point } from "@/types";

export interface GraphPrefs {
  layout: LayoutKind;
  hiddenKinds: NodeKind[];
  hiddenEdgeKinds: EdgeKind[];
  transitive: boolean;
  showCycles: boolean;
  showMiniMap: boolean;
}

export const DEFAULT_GRAPH_PREFS: GraphPrefs = {
  layout: "layered",
  hiddenKinds: [],
  hiddenEdgeKinds: [],
  transitive: false,
  showCycles: true,
  showMiniMap: true,
};

interface GraphState {
  prefs: Record<string, GraphPrefs>;
  positions: Record<string, Partial<Record<LayoutKind, Positions>>>;
  /** Bumps whenever positions are reset so the canvas re-applies the computed layout. */
  layoutVersion: number;
  // transient UI state (not persisted)
  selectedNodeId: string | null;
  query: string;
  setPrefs: (projectId: string, patch: Partial<GraphPrefs>) => void;
  setNodePosition: (projectId: string, layout: LayoutKind, id: string, point: Point) => void;
  resetPositions: (projectId: string, layout: LayoutKind) => void;
  select: (id: string | null) => void;
  setQuery: (q: string) => void;
}

export const useGraphStore = create<GraphState>()(
  persist(
    (set) => ({
      prefs: {},
      positions: {},
      layoutVersion: 0,
      selectedNodeId: null,
      query: "",
      setPrefs: (projectId, patch) =>
        set((s) => ({
          prefs: { ...s.prefs, [projectId]: { ...DEFAULT_GRAPH_PREFS, ...s.prefs[projectId], ...patch } },
          layoutVersion: patch.layout ? s.layoutVersion + 1 : s.layoutVersion,
        })),
      setNodePosition: (projectId, layout, id, point) =>
        set((s) => {
          const forProject = s.positions[projectId] ?? {};
          const forLayout = forProject[layout] ?? {};
          return {
            positions: { ...s.positions, [projectId]: { ...forProject, [layout]: { ...forLayout, [id]: point } } },
          };
        }),
      resetPositions: (projectId, layout) =>
        set((s) => ({
          positions: { ...s.positions, [projectId]: { ...s.positions[projectId], [layout]: {} } },
          layoutVersion: s.layoutVersion + 1,
        })),
      select: (id) => set({ selectedNodeId: id }),
      setQuery: (query) => set({ query }),
    }),
    {
      name: STORAGE_KEYS.graph,
      version: 1,
      storage: persistStorage,
      partialize: (s) => ({ prefs: s.prefs, positions: s.positions }),
    }
  )
);

export function useGraphPrefs(projectId: string | undefined): GraphPrefs {
  return useGraphStore((s) => (projectId ? s.prefs[projectId] : undefined)) ?? DEFAULT_GRAPH_PREFS;
}
