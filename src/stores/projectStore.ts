import { create } from "zustand";
import { persist } from "zustand/middleware";
import { STORAGE_KEYS } from "@/constants";
import { persistStorage } from "@/lib/storage";
import {
  buildSeedProjects,
  createProject,
  duplicateProject,
  type ProjectInput,
  type ProjectSize,
} from "@/services/projectService";
import type { Project } from "@/types";

interface ProjectState {
  projects: Project[];
  activeProjectId: string | null;
  addProject: (input: ProjectInput, size: ProjectSize) => Project;
  updateProject: (id: string, patch: Partial<ProjectInput>) => void;
  deleteProject: (id: string) => void;
  duplicate: (id: string) => Project | null;
  setActive: (id: string) => void;
  toggleFavorite: (id: string) => void;
  restoreDemo: () => void;
}

export const useProjectStore = create<ProjectState>()(
  persist(
    (set, get) => {
      const seeds = buildSeedProjects();
      return {
        projects: seeds,
        activeProjectId: seeds[0].id,
        addProject: (input, size) => {
          const project = createProject(input, size);
          set((s) => ({ projects: [project, ...s.projects], activeProjectId: project.id }));
          return project;
        },
        updateProject: (id, patch) =>
          set((s) => ({
            projects: s.projects.map((p) => (p.id === id ? { ...p, ...patch, updatedAt: new Date().toISOString() } : p)),
          })),
        deleteProject: (id) =>
          set((s) => {
            const projects = s.projects.filter((p) => p.id !== id);
            return {
              projects,
              activeProjectId: s.activeProjectId === id ? (projects[0]?.id ?? null) : s.activeProjectId,
            };
          }),
        duplicate: (id) => {
          const source = get().projects.find((p) => p.id === id);
          if (!source) return null;
          const copy = duplicateProject(source);
          set((s) => ({ projects: [copy, ...s.projects] }));
          return copy;
        },
        setActive: (id) => set({ activeProjectId: id }),
        toggleFavorite: (id) =>
          set((s) => ({ projects: s.projects.map((p) => (p.id === id ? { ...p, favorite: !p.favorite } : p)) })),
        restoreDemo: () => {
          const demo = buildSeedProjects();
          set((s) => {
            const ids = new Set(s.projects.map((p) => p.id));
            const projects = [...s.projects, ...demo.filter((d) => !ids.has(d.id))];
            return { projects, activeProjectId: s.activeProjectId ?? projects[0].id };
          });
        },
      };
    },
    { name: STORAGE_KEYS.projects, version: 1, storage: persistStorage }
  )
);

export function useActiveProject(): Project | null {
  return useProjectStore((s) => s.projects.find((p) => p.id === s.activeProjectId) ?? s.projects[0] ?? null);
}
