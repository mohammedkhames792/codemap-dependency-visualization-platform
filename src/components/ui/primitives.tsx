import type { LucideIcon } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { NODE_KINDS } from "@/constants";
import type { NodeKind, Severity } from "@/types";
import { cn } from "@/utils/cn";
import { Button } from "./Button";

export function Badge({ color, children, className }: { color?: string; children: ReactNode; className?: string }) {
  const style: CSSProperties | undefined = color
    ? { color, backgroundColor: `color-mix(in srgb, ${color} 14%, transparent)`, borderColor: `color-mix(in srgb, ${color} 32%, transparent)` }
    : undefined;
  return (
    <span
      style={style}
      className={cn("inline-flex items-center gap-1 whitespace-nowrap rounded-md border border-line px-1.5 py-0.5 text-[11px] font-medium text-muted", className)}
    >
      {children}
    </span>
  );
}

export function KindBadge({ kind, className }: { kind: NodeKind; className?: string }) {
  const cfg = NODE_KINDS[kind];
  const Icon = cfg.icon;
  return (
    <Badge color={cfg.color} className={className}>
      <Icon className="h-3 w-3" />
      {cfg.label}
    </Badge>
  );
}

export function KindIcon({ kind, size = 28 }: { kind: NodeKind; size?: number }) {
  const cfg = NODE_KINDS[kind];
  const Icon = cfg.icon;
  return (
    <span
      className="inline-flex shrink-0 items-center justify-center rounded-lg"
      style={{ width: size, height: size, color: cfg.color, backgroundColor: `color-mix(in srgb, ${cfg.color} 15%, transparent)` }}
    >
      <Icon style={{ width: size * 0.55, height: size * 0.55 }} />
    </span>
  );
}

const SEVERITY: Record<Severity, { label: string; color: string }> = {
  critical: { label: "Critical", color: "#EF4444" },
  warning: { label: "Warning", color: "#F59E0B" },
  info: { label: "Info", color: "#22D3EE" },
};

export function SeverityBadge({ severity }: { severity: Severity }) {
  return <Badge color={SEVERITY[severity].color}>{SEVERITY[severity].label}</Badge>;
}

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn("skeleton", className)} />;
}

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description?: string;
  action?: { label: string; onClick: () => void };
  className?: string;
}

export function EmptyState({ icon: Icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div className={cn("flex flex-col items-center justify-center rounded-xl border border-dashed border-line px-6 py-12 text-center", className)}>
      <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
        <Icon className="h-6 w-6" />
      </span>
      <h3 className="text-sm font-semibold text-fg">{title}</h3>
      {description && <p className="mt-1 max-w-sm text-sm text-muted">{description}</p>}
      {action && (
        <Button className="mt-5" size="sm" onClick={action.onClick}>
          {action.label}
        </Button>
      )}
    </div>
  );
}

interface SegmentedProps<T extends string> {
  value: T;
  onChange: (v: T) => void;
  options: Array<{ value: T; label: string; icon?: LucideIcon }>;
  className?: string;
}

export function Segmented<T extends string>({ value, onChange, options, className }: SegmentedProps<T>) {
  return (
    <div className={cn("inline-flex rounded-lg border border-line bg-app/60 p-0.5", className)} role="tablist">
      {options.map((o) => (
        <button
          key={o.value}
          role="tab"
          aria-selected={value === o.value}
          onClick={() => onChange(o.value)}
          className={cn(
            "inline-flex items-center gap-1.5 whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
            value === o.value ? "bg-primary text-white shadow" : "text-muted hover:text-fg"
          )}
        >
          {o.icon && <o.icon className="h-3.5 w-3.5" />}
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn("relative h-5 w-9 shrink-0 rounded-full transition-colors", checked ? "bg-primary" : "bg-line")}
    >
      <span className={cn("absolute top-0.5 h-4 w-4 rounded-full bg-white transition-all", checked ? "left-[18px]" : "left-0.5")} />
    </button>
  );
}
