import { Handle, Position, type NodeProps } from "@xyflow/react";
import { AlertTriangle } from "lucide-react";
import { memo } from "react";
import { NODE_KINDS } from "@/constants";
import { dirOf } from "@/lib/analysis";
import { cn } from "@/utils/cn";
import type { CodeFlowNode } from "./graphModel";

const RELATION_RING: Record<string, string> = {
  self: "#FFFFFF",
  dependency: "#22D3EE",
  dependent: "#A78BFA",
  both: "#F59E0B",
};

function CodeNodeBase({ data }: NodeProps<CodeFlowNode>) {
  const { file, metrics, dimmed, selected, matched, relation, showCycle } = data;
  const cfg = NODE_KINDS[file.kind];
  const Icon = cfg.icon;
  const ring = relation ? RELATION_RING[relation] : matched ? "#FACC15" : undefined;

  return (
    <div
      className={cn("group relative w-[210px] rounded-xl border bg-card px-2.5 py-2 transition-all duration-200", dimmed && "opacity-[0.18]")}
      style={{
        borderColor: showCycle ? "#EF4444" : ring ?? `color-mix(in srgb, ${cfg.color} 38%, var(--line))`,
        boxShadow: selected
          ? `0 0 0 2px ${cfg.color}, 0 10px 30px -8px ${cfg.color}`
          : ring
            ? `0 0 0 1px ${ring}`
            : "0 4px 14px -6px rgb(0 0 0 / 0.35)",
        backgroundImage: `linear-gradient(135deg, color-mix(in srgb, ${cfg.color} 10%, transparent), transparent 55%)`,
      }}
    >
      <Handle type="target" position={Position.Left} />
      <Handle type="source" position={Position.Right} />
      <div className="flex items-center gap-2.5">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg" style={{ color: cfg.color, background: `color-mix(in srgb, ${cfg.color} 18%, transparent)` }}>
          <Icon className="h-4 w-4" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[13px] font-semibold leading-tight text-fg">{file.stem}</p>
          <p className="truncate font-mono text-[10px] leading-tight text-subtle">{dirOf(file.path).replace(/^src\//, "") || "/"}</p>
        </div>
        {showCycle && <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-danger" aria-label="In circular dependency" />}
      </div>
      <div className="mt-1.5 flex items-center justify-between text-[10px] text-muted">
        <span className="rounded px-1 py-px font-medium" style={{ color: cfg.color, background: `color-mix(in srgb, ${cfg.color} 12%, transparent)` }}>
          {cfg.label}
        </span>
        <span className="tabular-nums">
          ↓{metrics.fanIn} <span className="text-subtle">in</span> · ↑{metrics.fanOut} <span className="text-subtle">out</span>
        </span>
      </div>
    </div>
  );
}

export const CodeNode = memo(CodeNodeBase);
