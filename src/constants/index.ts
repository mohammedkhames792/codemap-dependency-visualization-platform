import {
  Boxes,
  Braces,
  Component,
  GitBranch,
  LayoutDashboard,
  LayoutTemplate,
  Lightbulb,
  Network,
  Package,
  Server,
  FolderTree,
  Webhook,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { EdgeKind, Framework, HealthStatus, NodeKind } from "@/types";

export const STORAGE_KEYS = {
  users: "codemap.users",
  session: "codemap.session",
  sessionActive: "codemap.session.active",
  projects: "codemap.projects",
  graph: "codemap.graph",
  architecture: "codemap.architecture",
  analysis: "codemap.analysis",
  ui: "codemap.ui",
} as const;

export const DEMO_ACCOUNT = {
  email: "demo@codemap.dev",
  password: "Demo@1234",
  name: "Alex Morgan",
  role: "Staff Engineer",
  company: "Nimbus Labs",
} as const;

export interface KindConfig {
  label: string;
  plural: string;
  color: string;
  icon: LucideIcon;
  /** Architectural layer – lower layers must not import from higher ones. */
  layer: number;
  extension: string;
}

export const NODE_KINDS: Record<NodeKind, KindConfig> = {
  page: { label: "Page", plural: "Pages", color: "#6366F1", icon: LayoutTemplate, layer: 0, extension: "tsx" },
  component: { label: "Component", plural: "Components", color: "#22D3EE", icon: Component, layer: 1, extension: "tsx" },
  hook: { label: "Hook", plural: "Hooks", color: "#8B5CF6", icon: Webhook, layer: 2, extension: "ts" },
  module: { label: "Module", plural: "Modules", color: "#F97316", icon: Boxes, layer: 3, extension: "ts" },
  service: { label: "Service", plural: "Services", color: "#10B981", icon: Server, layer: 3, extension: "ts" },
  util: { label: "Utility", plural: "Utilities", color: "#F59E0B", icon: Wrench, layer: 4, extension: "ts" },
  type: { label: "Type", plural: "Types", color: "#EC4899", icon: Braces, layer: 5, extension: "ts" },
};

export const NODE_KIND_ORDER: NodeKind[] = ["page", "component", "hook", "module", "service", "util", "type"];

export const EDGE_KINDS: Record<EdgeKind, { label: string; color: string; dash?: string; description: string }> = {
  import: { label: "Import", color: "#6366F1", description: "Runtime import" },
  type: { label: "Type-only", color: "#EC4899", dash: "2 4", description: "import type – erased at build" },
  dynamic: { label: "Dynamic", color: "#F59E0B", dash: "7 5", description: "Lazy / dynamic import()" },
};

export const EDGE_KIND_ORDER: EdgeKind[] = ["import", "type", "dynamic"];

export const FRAMEWORKS: Framework[] = ["React", "Next.js", "Node.js", "Vue"];

export const STATUS_STYLES: Record<HealthStatus, { label: string; color: string }> = {
  healthy: { label: "Healthy", color: "#10B981" },
  warning: { label: "Needs attention", color: "#F59E0B" },
  critical: { label: "Critical", color: "#EF4444" },
};

export interface NavItem {
  to: string;
  label: string;
  icon: LucideIcon;
  end?: boolean;
}

export const NAV_ITEMS: NavItem[] = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/graph", label: "Dependency Graph", icon: Network },
  { to: "/architecture", label: "Architecture", icon: FolderTree },
  { to: "/analysis", label: "Analysis", icon: GitBranch },
  { to: "/insights", label: "Code Insights", icon: Lightbulb },
  { to: "/projects", label: "Projects", icon: Package },
];

export const ROUTE_TITLES: Record<string, string> = {
  "/": "Dashboard",
  "/graph": "Dependency Graph",
  "/architecture": "Architecture Explorer",
  "/analysis": "Dependency Analysis",
  "/insights": "Code Insights",
  "/projects": "Projects",
};

export const AVATAR_COLORS = ["#6366F1", "#8B5CF6", "#22D3EE", "#10B981", "#F59E0B", "#EC4899"];
