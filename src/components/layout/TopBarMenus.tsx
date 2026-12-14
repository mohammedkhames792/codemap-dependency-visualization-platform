import { Bell, Building2, FolderKanban, LogOut, Moon, Sun, Trash2, CheckCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useAuthStore } from "@/stores/authStore";
import { useUIStore } from "@/stores/uiStore";
import { cn } from "@/utils/cn";
import { initials, timeAgo } from "@/utils/helpers";
import { Popover } from "../ui/Popover";

const TONES = { info: "#22D3EE", success: "#10B981", warning: "#F59E0B", danger: "#EF4444" } as const;

export function ThemeToggle() {
  const theme = useUIStore((s) => s.theme);
  const toggle = useUIStore((s) => s.toggleTheme);
  return (
    <button
      onClick={toggle}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
      className="flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-card text-muted transition-colors hover:text-fg"
    >
      {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
}

export function NotificationsMenu() {
  const notifications = useUIStore((s) => s.notifications);
  const markRead = useUIStore((s) => s.markRead);
  const markAll = useUIStore((s) => s.markAllRead);
  const clear = useUIStore((s) => s.clearNotifications);
  const unread = notifications.filter((n) => !n.read).length;

  return (
    <Popover
      panelClassName="w-[min(92vw,22rem)]"
      trigger={({ toggle }) => (
        <button onClick={toggle} aria-label="Notifications" className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-card text-muted transition-colors hover:text-fg">
          <Bell className="h-4 w-4" />
          {unread > 0 && (
            <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-danger px-1 text-[10px] font-semibold text-white">{unread}</span>
          )}
        </button>
      )}
    >
      {() => (
        <div>
          <div className="flex items-center justify-between border-b border-line px-4 py-3">
            <p className="text-sm font-semibold text-fg">Notifications</p>
            <div className="flex gap-1">
              <button onClick={markAll} aria-label="Mark all read" title="Mark all read" className="rounded-md p-1.5 text-muted hover:bg-elevated hover:text-fg">
                <CheckCheck className="h-4 w-4" />
              </button>
              <button onClick={clear} aria-label="Clear all" title="Clear all" className="rounded-md p-1.5 text-muted hover:bg-elevated hover:text-danger">
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
          <div className="max-h-80 overflow-y-auto">
            {notifications.length === 0 ? (
              <p className="px-4 py-10 text-center text-sm text-muted">You're all caught up.</p>
            ) : (
              notifications.map((n) => (
                <button key={n.id} onClick={() => markRead(n.id)} className={cn("flex w-full gap-3 border-b border-line/60 px-4 py-3 text-left last:border-0 hover:bg-elevated", !n.read && "bg-primary/5")}>
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full" style={{ background: n.read ? "var(--line)" : TONES[n.tone] }} />
                  <span className="min-w-0">
                    <span className="block text-sm font-medium text-fg">{n.title}</span>
                    <span className="block text-xs text-muted">{n.body}</span>
                    <span className="mt-1 block text-[11px] text-subtle">{timeAgo(n.at)}</span>
                  </span>
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </Popover>
  );
}

export function ProfileMenu() {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const navigate = useNavigate();
  if (!user) return null;

  return (
    <Popover
      panelClassName="w-64"
      trigger={({ toggle }) => (
        <button onClick={toggle} aria-label="Account menu" className="flex h-9 items-center gap-2 rounded-lg border border-line bg-card pl-1 pr-1 text-sm transition-colors hover:border-primary/50 sm:pr-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-md text-[11px] font-semibold text-white" style={{ background: user.avatarColor }}>
            {initials(user.name)}
          </span>
          <span className="hidden max-w-[110px] truncate font-medium text-fg sm:block">{user.name.split(" ")[0]}</span>
        </button>
      )}
    >
      {(close) => (
        <div>
          <div className="flex items-center gap-3 border-b border-line p-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-sm font-semibold text-white" style={{ background: user.avatarColor }}>
              {initials(user.name)}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-fg">{user.name}</p>
              <p className="truncate text-xs text-muted">{user.email}</p>
            </div>
          </div>
          <div className="space-y-1.5 border-b border-line px-4 py-3 text-xs text-muted">
            <p className="flex items-center gap-2"><Building2 className="h-3.5 w-3.5 text-subtle" /> {user.company} · {user.role}</p>
            <p className="text-subtle">Member since {new Date(user.createdAt).toLocaleDateString(undefined, { month: "short", year: "numeric" })}</p>
          </div>
          <div className="p-1.5">
            <button
              onClick={() => {
                close();
                navigate("/projects");
              }}
              className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-sm text-muted hover:bg-elevated hover:text-fg"
            >
              <FolderKanban className="h-4 w-4" /> My projects
            </button>
            <button
              onClick={() => {
                close();
                logout();
                toast.success("Signed out");
                navigate("/login");
              }}
              className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-sm text-danger hover:bg-danger/10"
            >
              <LogOut className="h-4 w-4" /> Sign out
            </button>
          </div>
        </div>
      )}
    </Popover>
  );
}
