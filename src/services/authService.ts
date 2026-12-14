import { AVATAR_COLORS, DEMO_ACCOUNT, STORAGE_KEYS } from "@/constants";
import { readJSON, safeRemove, writeJSON } from "@/lib/storage";
import type { StoredUser, User } from "@/types";
import { hashString, uid } from "@/utils/helpers";

/**
 * SIMULATED authentication for portfolio purposes only.
 * Accounts live in localStorage – this is NOT real security.
 */

interface Session {
  userId: string;
  remember: boolean;
  expiresAt: number;
}

export class AuthError extends Error {}

const delay = (ms = 650) => new Promise((r) => setTimeout(r, ms));
const hashPassword = (pw: string) => `${hashString(`codemap::${pw}`).toString(36)}${pw.length}`;
const normalize = (email: string) => email.trim().toLowerCase();

const toUser = ({ passwordHash: _hash, ...user }: StoredUser): User => user;

function readUsers(): StoredUser[] {
  return readJSON<StoredUser[]>(STORAGE_KEYS.users, []);
}

export function ensureDemoUser(): void {
  const users = readUsers();
  if (users.some((u) => u.email === DEMO_ACCOUNT.email)) return;
  users.push({
    id: "user_demo",
    name: DEMO_ACCOUNT.name,
    email: DEMO_ACCOUNT.email,
    role: DEMO_ACCOUNT.role,
    company: DEMO_ACCOUNT.company,
    avatarColor: AVATAR_COLORS[0],
    createdAt: new Date(Date.now() - 90 * 86_400_000).toISOString(),
    passwordHash: hashPassword(DEMO_ACCOUNT.password),
  });
  writeJSON(STORAGE_KEYS.users, users);
}

function saveSession(userId: string, remember: boolean): void {
  const session: Session = { userId, remember, expiresAt: Date.now() + (remember ? 30 : 1) * 86_400_000 };
  writeJSON(STORAGE_KEYS.session, session);
  try {
    if (!remember) window.sessionStorage.setItem(STORAGE_KEYS.sessionActive, "1");
  } catch {
    /* ignore */
  }
}

export function clearSession(): void {
  safeRemove(STORAGE_KEYS.session);
  try {
    window.sessionStorage.removeItem(STORAGE_KEYS.sessionActive);
  } catch {
    /* ignore */
  }
}

/** Restores a persisted session, honouring "Remember me" semantics. */
export function restoreSession(): User | null {
  ensureDemoUser();
  const session = readJSON<Session | null>(STORAGE_KEYS.session, null);
  if (!session) return null;
  let sessionAlive = true;
  try {
    sessionAlive = window.sessionStorage.getItem(STORAGE_KEYS.sessionActive) === "1";
  } catch {
    sessionAlive = true;
  }
  if (session.expiresAt < Date.now() || (!session.remember && !sessionAlive)) {
    clearSession();
    return null;
  }
  const user = readUsers().find((u) => u.id === session.userId);
  return user ? toUser(user) : null;
}

export async function login(email: string, password: string, remember: boolean): Promise<User> {
  await delay();
  ensureDemoUser();
  const user = readUsers().find((u) => u.email === normalize(email));
  if (!user || user.passwordHash !== hashPassword(password)) {
    throw new AuthError("Invalid email or password.");
  }
  saveSession(user.id, remember);
  return toUser(user);
}

export async function register(input: { name: string; email: string; password: string }): Promise<User> {
  await delay(800);
  ensureDemoUser();
  const users = readUsers();
  const email = normalize(input.email);
  if (users.some((u) => u.email === email)) throw new AuthError("An account with this email already exists.");
  const stored: StoredUser = {
    id: uid("user"),
    name: input.name.trim(),
    email,
    role: "Software Engineer",
    company: "Independent",
    avatarColor: AVATAR_COLORS[users.length % AVATAR_COLORS.length],
    createdAt: new Date().toISOString(),
    passwordHash: hashPassword(input.password),
  };
  writeJSON(STORAGE_KEYS.users, [...users, stored]);
  saveSession(stored.id, true);
  return toUser(stored);
}

export async function requestPasswordReset(email: string): Promise<void> {
  await delay(900);
  // Always succeeds so account existence is never leaked.
  void email;
}

export function updateStoredUser(user: User): void {
  const users = readUsers().map((u) => (u.id === user.id ? { ...u, ...user } : u));
  writeJSON(STORAGE_KEYS.users, users);
}
