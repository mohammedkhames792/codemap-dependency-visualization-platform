import type { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/Card";

interface StatCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  color: string;
  hint?: string;
  onClick?: () => void;
}

export function StatCard({ label, value, icon: Icon, color, hint, onClick }: StatCardProps) {
  const body = (
    <>
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-muted">{label}</span>
        <span className="flex h-8 w-8 items-center justify-center rounded-lg" style={{ color, background: `color-mix(in srgb, ${color} 14%, transparent)` }}>
          <Icon className="h-4 w-4" />
        </span>
      </div>
      <p className="mt-3 truncate text-2xl font-semibold tabular-nums tracking-tight text-fg">{value}</p>
      {hint && <p className="mt-1 truncate text-xs text-subtle">{hint}</p>}
    </>
  );
  return onClick ? (
    <Card className="p-4 text-left transition-colors hover:border-primary/50">
      <button onClick={onClick} className="block w-full text-left">
        {body}
      </button>
    </Card>
  ) : (
    <Card className="p-4">{body}</Card>
  );
}
