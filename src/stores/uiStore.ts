import { create } from "zustand";
import { persist } from "zustand/middleware";
import { STORAGE_KEYS } from "@/constants";
import { persistStorage } from "@/lib/storage";
import { buildSeedNotifications } from "@/services/projectService";
import type { AppNotification } from "@/types";
import { uid } from "@/utils/helpers";

export type Theme = "dark" | "light";

export function applyTheme(theme: Theme): void {
  if (typeof document === "undefined") return;
  document.documentElement.classList.toggle("light", theme === "light");
  document.documentElement.classList.toggle("dark", theme === "dark");
}

interface UIState {
  theme: Theme;
  sidebarCollapsed: boolean;
  notifications: AppNotification[];
  mobileNavOpen: boolean;
  searchOpen: boolean;
  setTheme: (t: Theme) => void;
  toggleTheme: () => void;
  toggleSidebar: () => void;
  setMobileNav: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  notify: (n: Omit<AppNotification, "id" | "at" | "read">) => void;
  markRead: (id: string) => void;
  markAllRead: () => void;
  clearNotifications: () => void;
}

export const useUIStore = create<UIState>()(
  persist(
    (set, get) => ({
      theme: "dark",
      sidebarCollapsed: false,
      notifications: buildSeedNotifications(),
      mobileNavOpen: false,
      searchOpen: false,
      setTheme: (theme) => {
        applyTheme(theme);
        set({ theme });
      },
      toggleTheme: () => get().setTheme(get().theme === "dark" ? "light" : "dark"),
      toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
      setMobileNav: (mobileNavOpen) => set({ mobileNavOpen }),
      setSearchOpen: (searchOpen) => set({ searchOpen }),
      notify: (n) =>
        set((s) => ({
          notifications: [{ ...n, id: uid("n"), at: new Date().toISOString(), read: false }, ...s.notifications].slice(0, 30),
        })),
      markRead: (id) => set((s) => ({ notifications: s.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)) })),
      markAllRead: () => set((s) => ({ notifications: s.notifications.map((n) => ({ ...n, read: true })) })),
      clearNotifications: () => set({ notifications: [] }),
    }),
    {
      name: STORAGE_KEYS.ui,
      version: 1,
      storage: persistStorage,
      partialize: (s) => ({ theme: s.theme, sidebarCollapsed: s.sidebarCollapsed, notifications: s.notifications }),
      onRehydrateStorage: () => (state) => {
        if (state) applyTheme(state.theme);
      },
    }
  )
);
