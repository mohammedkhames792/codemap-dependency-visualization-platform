import { ChevronDown, Hammer, Lightbulb } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Badge, EmptyState, SeverityBadge } from "@/components/ui/primitives";
import { useArchitectureStore } from "@/stores/architectureStore";
import type { Project, Suggestion } from "@/types";
import { cn } from "@/utils/cn";

const CATEGORIES = ["All", "Cycles", "Coupling", "Hygiene", "Layering", "Complexity", "Depth"] as const;

export function SuggestionList({ project, suggestions }: { project: Project; suggestions: Suggestion[] }) {
  const navigate = useNavigate();
  const select = useArchitectureStore((s) => s.select);
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [open, setOpen] = useState<string | null>(suggestions[0]?.id ?? null);
  const byId = new Map(project.files.map((f) => [f.id, f]));
  const visible = suggestions.filter((s) => category === "All" || s.category === category);
  const present = new Set(suggestions.map((s) => s.category));

  if (suggestions.length === 0) {
    return <EmptyState icon={Lightbulb} title="Nothing to improve" description="No architecture issues were detected for this project." />;
  }

  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-1.5">
        {CATEGORIES.filter((c) => c === "All" || present.has(c)).map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={cn("rounded-full border px-3 py-1 text-xs font-medium transition-colors", category === c ? "border-primary bg-primary/15 text-fg" : "border-line text-muted hover:text-fg")}
          >
            {c}
          </button>
        ))}
      </div>
      <ul className="space-y-2">
        {visible.map((s) => {
          const expanded = open === s.id;
          return (
            <li key={s.id} className="overflow-hidden rounded-xl border border-line bg-app/40">
              <button onClick={() => setOpen(expanded ? null : s.id)} className="flex w-full items-start gap-3 p-4 text-left" aria-expanded={expanded}>
                <Hammer className="mt-0.5 h-4 w-4 shrink-0 text-muted" />
                <span className="min-w-0 flex-1">
                  <span className="mb-1.5 flex flex-wrap items-center gap-1.5">
                    <SeverityBadge severity={s.severity} />
                    <Badge>{s.category}</Badge>
                    <Badge>{s.effort} effort</Badge>
                  </span>
                  <span className="block text-sm font-medium text-fg">{s.title}</span>
                </span>
                <ChevronDown className={cn("mt-1 h-4 w-4 shrink-0 text-subtle transition-transform", expanded && "rotate-180")} />
              </button>
              {expanded && (
                <div className="border-t border-line px-4 py-3 pl-11">
                  <p className="text-sm leading-relaxed text-muted">{s.description}</p>
                  {s.targets.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {s.targets.slice(0, 10).map((t) => {
                        const f = byId.get(t);
                        return f ? (
                          <button
                            key={t}
                            onClick={() => {
                              select(project.id, t);
                              navigate("/architecture");
                            }}
                            className="rounded-md border border-line bg-elevated px-2 py-0.5 font-mono text-[11px] text-muted hover:border-primary/50 hover:text-fg"
                          >
                            {f.stem}
                          </button>
                        ) : null;
                      })}
                      {s.targets.length > 10 && <span className="text-xs text-subtle">+{s.targets.length - 10} more</span>}
                    </div>
                  )}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
