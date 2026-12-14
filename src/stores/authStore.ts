import { create } from "zustand";
import * as auth from "@/services/authService";
import type { User } from "@/types";

type Status = "loading" | "authenticated" | "unauthenticated";

interface AuthState {
  user: User | null;
  status: Status;
  /** Restores the persisted session. Runs on the client only, after first render – prevents hydration mismatches. */
  hydrate: () => void;
  login: (email: string, password: string, remember: boolean) => Promise<User>;
  register: (input: { name: string; email: string; password: string }) => Promise<User>;
  logout: () => void;
  updateProfile: (patch: Partial<Pick<User, "name" | "role" | "company">>) => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  status: "loading",
  hydrate: () => {
    const user = auth.restoreSession();
    set({ user, status: user ? "authenticated" : "unauthenticated" });
  },
  login: async (email, password, remember) => {
    const user = await auth.login(email, password, remember);
    set({ user, status: "authenticated" });
    return user;
  },
  register: async (input) => {
    const user = await auth.register(input);
    set({ user, status: "authenticated" });
    return user;
  },
  logout: () => {
    auth.clearSession();
    set({ user: null, status: "unauthenticated" });
  },
  updateProfile: (patch) => {
    const current = get().user;
    if (!current) return;
    const user = { ...current, ...patch };
    auth.updateStoredUser(user);
    set({ user });
  },
}));
