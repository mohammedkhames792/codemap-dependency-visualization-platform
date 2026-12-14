import { AnimatePresence, motion } from "framer-motion";
import { CornerDownLeft, FolderGit2, Search } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { NAV_ITEMS } from "@/constants";
import { useArchitectureStore } from "@/stores/architectureStore";
import { useGraphStore } from "@/stores/graphStore";
import { useActiveProject, useProjectStore } from "@/stores/projectStore";
import { useUIStore } from "@/stores/uiStore";
import { cn } from "@/utils/cn";
import { KindIcon } from "../ui/primitives";
import type { ReactNode } from "react";

interface Result {
  id: string;
  group: string;
  label: string;
  hint: string;
  icon: ReactNode;
  run: () => void;
}

export function GlobalSearchTrigger() {
  const setOpen = useUIStore((s) => s.setSearchOpen);
  return (
    <button
      onClick={() => setOpen(true)}
      className="flex h-9 min-w-0 flex-1 items-center gap-2 rounded-lg border border-line bg-card px-3 text-sm text-subtle transition-colors hover:border-primary/50 md:max-w-md"
      aria-label="Open global search"
    >
      <Search className="h-4 w-4 shrink-0" />
      <span className="flex-1 truncate text-left">Search files, projects, pages…</span>
      <kbd className="hidden rounded border border-line bg-app px-1.5 py-0.5 font-mono text-[10px] text-muted sm:block">⌘K</kbd>
    </button>
  );
}

export function GlobalSearch() {
  const open = useUIStore((s) => s.searchOpen);
  const setOpen = useUIStore((s) => s.setSearchOpen);
  const navigate = useNavigate();
  const project = useActiveProject();
  const projects = useProjectStore((s) => s.projects);
  const setActive = useProjectStore((s) => s.setActive);
  const selectFile = useArchitectureStore((s) => s.select);
  const selectNode = useGraphStore((s) => s.select);
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(!useUIStore.getState().searchOpen);
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setOpen]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setCursor(0);
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  const results = useMemo<Result[]>(() => {
    const q = query.trim().toLowerCase();
    const close = () => setOpen(false);
    const out: Result[] = [];
    NAV_ITEMS.filter((n) => !q || n.label.toLowerCase().includes(q)).forEach((n) =>
      out.push({ id: `nav-${n.to}`, group: "Pages", label: n.label, hint: "Go to", icon: <n.icon className="h-4 w-4 text-primary" />, run: () => { close(); navigate(n.to); } })
    );
    projects
      .filter((p) => !q || p.name.toLowerCase().includes(q) || p.tags.some((t) => t.includes(q)))
      .slice(0, 5)
      .forEach((p) =>
        out.push({ id: `proj-${p.id}`, group: "Projects", label: p.name, hint: p.framework, icon: <FolderGit2 className="h-4 w-4 text-secondary" />, run: () => { close(); setActive(p.id); selectNode(null); navigate("/"); } })
      );
    if (project && q) {
      project.files
        .filter((f) => f.path.toLowerCase().includes(q))
        .slice(0, 8)
        .forEach((f) =>
          out.push({ id: `file-${f.id}`, group: "Files", label: f.name, hint: f.path.replace(/\/[^/]+$/, ""), icon: <KindIcon kind={f.kind} size={22} />, run: () => { close(); selectFile(project.id, f.id); selectNode(f.id); navigate("/architecture"); } })
        );
    }
    return out;
  }, [query, projects, project, navigate, setActive, selectFile, selectNode, setOpen]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setCursor((c) => Math.min(results.length - 1, c + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setCursor((c) => Math.max(0, c - 1));
    } else if (e.key === "Enter") {
      results[cursor]?.run();
    }
  };

  let lastGroup = "";
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[90] flex items-start justify-center px-3 pt-[10vh]">
          <motion.div className="absolute inset-0 bg-black/60 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} />
          <motion.div
            role="dialog"
            aria-label="Global search"
            className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-line bg-card shadow-2xl"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.15 }}
          >
            <div className="flex items-center gap-3 border-b border-line px-4">
              <Search className="h-4 w-4 text-subtle" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setCursor(0);
                }}
                onKeyDown={onKeyDown}
                placeholder={project ? `Search ${project.name} files, projects, pages…` : "Search projects and pages…"}
                className="h-12 flex-1 bg-transparent text-sm text-fg placeholder:text-subtle focus:outline-none"
              />
              <kbd className="rounded border border-line px-1.5 py-0.5 font-mono text-[10px] text-muted">ESC</kbd>
            </div>
            <div className="max-h-[50vh] overflow-y-auto p-2">
              {results.length === 0 && <p className="px-3 py-10 text-center text-sm text-muted">No results for “{query}”.</p>}
              {results.map((r, i) => {
                const header = r.group !== lastGroup;
                lastGroup = r.group;
                return (
                  <div key={r.id}>
                    {header && <p className="px-3 pb-1 pt-2 text-[10px] font-semibold uppercase tracking-widest text-subtle">{r.group}</p>}
                    <button
                      onMouseEnter={() => setCursor(i)}
                      onClick={r.run}
                      className={cn("flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left", cursor === i ? "bg-primary/12" : "hover:bg-elevated")}
                    >
                      {r.icon}
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm text-fg">{r.label}</span>
                      </span>
                      <span className="max-w-[45%] truncate font-mono text-[11px] text-subtle">{r.hint}</span>
                      {cursor === i && <CornerDownLeft className="h-3.5 w-3.5 text-muted" />}
                    </button>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
