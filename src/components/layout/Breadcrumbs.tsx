import { ChevronRight } from "lucide-react";
import { Fragment } from "react";
import { Link, useLocation } from "react-router-dom";
import { ROUTE_TITLES } from "@/constants";
import { useActiveProject, useProjectStore } from "@/stores/projectStore";

export function Breadcrumbs() {
  const { pathname } = useLocation();
  const active = useActiveProject();
  const projects = useProjectStore((s) => s.projects);

  const crumbs: Array<{ label: string; to?: string }> = [{ label: "CodeMap", to: "/" }];
  const detail = pathname.match(/^\/projects\/(.+)$/);
  if (detail) {
    crumbs.push({ label: "Projects", to: "/projects" });
    crumbs.push({ label: projects.find((p) => p.id === detail[1])?.name ?? "Project" });
  } else {
    if (pathname !== "/" && active) crumbs.push({ label: active.name, to: "/" });
    crumbs.push({ label: ROUTE_TITLES[pathname] ?? "Not found" });
  }

  return (
    <nav aria-label="Breadcrumb" className="flex h-9 shrink-0 items-center gap-1.5 overflow-x-auto border-b border-line bg-app px-4 text-xs text-muted whitespace-nowrap">
      {crumbs.map((c, i) => (
        <Fragment key={i}>
          {i > 0 && <ChevronRight className="h-3 w-3 shrink-0 text-subtle" />}
          {c.to && i < crumbs.length - 1 ? (
            <Link to={c.to} className="hover:text-fg">
              {c.label}
            </Link>
          ) : (
            <span className="font-medium text-fg">{c.label}</span>
          )}
        </Fragment>
      ))}
    </nav>
  );
}
