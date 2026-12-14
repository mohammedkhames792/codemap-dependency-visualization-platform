import { create } from "zustand";
import { persist } from "zustand/middleware";
import { STORAGE_KEYS } from "@/constants";
import { persistStorage } from "@/lib/storage";

interface ArchitectureState {
  expanded: Record<string, string[]>;
  selected: Record<string, string | null>;
  query: string;
  setExpanded: (projectId: string, paths: string[]) => void;
  select: (projectId: string, fileId: string | null) => void;
  setQuery: (q: string) => void;
}

export const useArchitectureStore = create<ArchitectureState>()(
  persist(
    (set) => ({
      expanded: {},
      selected: {},
      query: "",
      setExpanded: (projectId, paths) => set((s) => ({ expanded: { ...s.expanded, [projectId]: paths } })),
      select: (projectId, fileId) => set((s) => ({ selected: { ...s.selected, [projectId]: fileId } })),
      setQuery: (query) => set({ query }),
    }),
    {
      name: STORAGE_KEYS.architecture,
      version: 1,
      storage: persistStorage,
      partialize: (s) => ({ expanded: s.expanded, selected: s.selected }),
    }
  )
);
