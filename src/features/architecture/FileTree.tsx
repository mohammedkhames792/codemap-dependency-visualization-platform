import { ChevronRight, Folder, FolderOpen } from "lucide-react";
import { NODE_KINDS } from "@/constants";
import type { NodeMetrics, TreeNode } from "@/types";
import { cn } from "@/utils/cn";

interface FileTreeProps {
  node: TreeNode;
  depth: number;
  expanded: Set<string>;
  forceOpen: boolean;
  selectedId: string | null;
  metrics: Record<string, NodeMetrics>;
  onToggle: (path: string) => void;
  onSelect: (id: string) => void;
}

function countFiles(n: TreeNode): number {
  return n.isFolder ? n.children.reduce((s, c) => s + countFiles(c), 0) : 1;
}

export function FileTree({ node, depth, expanded, forceOpen, selectedId, metrics, onToggle, onSelect }: FileTreeProps) {
  return (
    <ul role={depth === 0 ? "tree" : "group"}>
      {node.children.map((child) => {
        if (child.isFolder) {
          const open = forceOpen || expanded.has(child.path);
          return (
            <li key={child.path} role="treeitem" aria-expanded={open}>
              <button
                onClick={() => onToggle(child.path)}
                className="flex w-full items-center gap-1.5 rounded-md py-1.5 pr-2 text-left text-sm text-muted transition-colors hover:bg-elevated hover:text-fg"
                style={{ paddingLeft: depth * 14 + 8 }}
              >
                <ChevronRight className={cn("h-3.5 w-3.5 shrink-0 text-subtle transition-transform", open && "rotate-90")} />
                {open ? <FolderOpen className="h-4 w-4 shrink-0 text-primary" /> : <Folder className="h-4 w-4 shrink-0 text-primary/80" />}
                <span className="flex-1 truncate font-medium">{child.name}</span>
                <span className="text-[10px] tabular-nums text-subtle">{countFiles(child)}</span>
              </button>
              {open && <FileTree {...{ expanded, forceOpen, selectedId, metrics, onToggle, onSelect }} node={child} depth={depth + 1} />}
            </li>
          );
        }
        const file = child.file!;
        const cfg = NODE_KINDS[file.kind];
        const m = metrics[file.id];
        const active = selectedId === file.id;
        return (
          <li key={file.id} role="treeitem" aria-selected={active}>
            <button
              onClick={() => onSelect(file.id)}
              className={cn(
                "flex w-full items-center gap-2 rounded-md py-1.5 pr-2 text-left text-sm transition-colors",
                active ? "bg-primary/15 text-fg" : "text-muted hover:bg-elevated hover:text-fg"
              )}
              style={{ paddingLeft: depth * 14 + 26 }}
            >
              <cfg.icon className="h-3.5 w-3.5 shrink-0" style={{ color: cfg.color }} />
              <span className="flex-1 truncate">{file.name}</span>
              {m?.inCycle && <span title="In circular dependency" className="h-1.5 w-1.5 rounded-full bg-danger" />}
              {m && (
                <span className="hidden font-mono text-[10px] tabular-nums text-subtle sm:inline" title="dependents / dependencies">
                  {m.fanIn}↓ {m.fanOut}↑
                </span>
              )}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
