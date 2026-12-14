import { AnimatePresence, motion } from "framer-motion";
import { PanelLeftClose, PanelLeftOpen, X } from "lucide-react";
import { NavLink } from "react-router-dom";
import { NAV_ITEMS } from "@/constants";
import { useAnalysis } from "@/hooks/useProjectData";
import { useActiveProject } from "@/stores/projectStore";
import { useUIStore } from "@/stores/uiStore";
import { cn } from "@/utils/cn";
import { scoreColor } from "@/utils/helpers";
import { BrandMark, BrandName } from "./Brand";

function SidebarContent({ collapsed, onNavigate }: { collapsed: boolean; onNavigate?: () => void }) {
  const project = useActiveProject();
  const analysis = useAnalysis(project);

  return (
    <div className="flex h-full flex-col">
      <nav className="flex-1 space-y-1 px-3 py-4" aria-label="Primary">
        {!collapsed && <p className="mb-2 px-2 text-[10px] font-semibold uppercase tracking-widest text-subtle">Workspace</p>}
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={onNavigate}
            title={collapsed ? item.label : undefined}
            className={({ isActive }) =>
              cn(
                "group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                collapsed && "justify-center px-0",
                isActive ? "bg-primary/12 text-fg" : "text-muted hover:bg-elevated hover:text-fg"
              )
            }
          >
            {({ isActive }) => (
              <>
                {isActive && <span className="absolute inset-y-2 left-0 w-0.5 rounded-full bg-primary" />}
                <item.icon className={cn("h-[18px] w-[18px] shrink-0", isActive ? "text-primary" : "text-subtle group-hover:text-muted")} />
                {!collapsed && <span className="truncate">{item.label}</span>}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {project && analysis && (
        <div className="p-3">
          {collapsed ? (
            <div
              className="mx-auto flex h-10 w-10 items-center justify-center rounded-lg border border-line text-xs font-semibold tabular-nums"
              style={{ color: scoreColor(analysis.healthScore) }}
              title={`${project.name} · health ${analysis.healthScore}`}
            >
              {analysis.healthScore}
            </div>
          ) : (
            <div className="rounded-xl border border-line bg-gradient-to-br from-primary/10 to-transparent p-3">
              <p className="text-[10px] font-semibold uppercase tracking-widest text-subtle">Active project</p>
              <p className="mt-1 truncate text-sm font-semibold text-fg">{project.name}</p>
              <div className="mt-2 flex items-center gap-2">
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-line">
                  <div className="h-full rounded-full" style={{ width: `${analysis.healthScore}%`, background: scoreColor(analysis.healthScore) }} />
                </div>
                <span className="text-xs font-semibold tabular-nums" style={{ color: scoreColor(analysis.healthScore) }}>
                  {analysis.healthScore}
                </span>
              </div>
              <p className="mt-1.5 text-[11px] text-muted">
                {analysis.totals.files} files · {analysis.cycles.length} cycles
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function DesktopSidebar() {
  const collapsed = useUIStore((s) => s.sidebarCollapsed);
  const toggle = useUIStore((s) => s.toggleSidebar);
  return (
    <aside
      className={cn(
        "hidden shrink-0 flex-col border-r border-line bg-sidebar transition-[width] duration-200 lg:flex",
        collapsed ? "w-[72px]" : "w-64"
      )}
    >
      <div className={cn("flex h-14 shrink-0 items-center border-b border-line px-4", collapsed ? "justify-center" : "justify-between")}>
        <div className="flex items-center gap-2.5">
          <BrandMark />
          {!collapsed && <BrandName />}
        </div>
        {!collapsed && (
          <button onClick={toggle} aria-label="Collapse sidebar" className="rounded-md p-1.5 text-subtle hover:bg-elevated hover:text-fg">
            <PanelLeftClose className="h-4 w-4" />
          </button>
        )}
      </div>
      <div className="min-h-0 flex-1">
        <SidebarContent collapsed={collapsed} />
      </div>
      {collapsed && (
        <button onClick={toggle} aria-label="Expand sidebar" className="mx-auto mb-3 rounded-md p-2 text-subtle hover:bg-elevated hover:text-fg">
          <PanelLeftOpen className="h-4 w-4" />
        </button>
      )}
    </aside>
  );
}

export function MobileSidebar() {
  const open = useUIStore((s) => s.mobileNavOpen);
  const setOpen = useUIStore((s) => s.setMobileNav);
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[70] lg:hidden">
          <motion.div className="absolute inset-0 bg-black/60 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} />
          <motion.aside
            className="absolute inset-y-0 left-0 flex w-72 max-w-[85vw] flex-col border-r border-line bg-sidebar"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "tween", duration: 0.2 }}
          >
            <div className="flex h-14 items-center justify-between border-b border-line px-4">
              <div className="flex items-center gap-2.5">
                <BrandMark />
                <BrandName />
              </div>
              <button onClick={() => setOpen(false)} aria-label="Close menu" className="rounded-md p-1.5 text-muted hover:bg-elevated">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto">
              <SidebarContent collapsed={false} onNavigate={() => setOpen(false)} />
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
