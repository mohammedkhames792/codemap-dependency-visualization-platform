export type NodeKind = "page" | "component" | "hook" | "util" | "service" | "type" | "module";
export type EdgeKind = "import" | "type" | "dynamic";
export type Framework = "React" | "Next.js" | "Node.js" | "Vue";
export type Language = "TypeScript" | "JavaScript";
export type HealthStatus = "healthy" | "warning" | "critical";

export interface CodeFile {
  id: string;
  path: string;
  name: string;
  stem: string;
  kind: NodeKind;
  loc: number;
  sizeKb: number;
  complexity: number;
  lastModified: string;
  author: string;
  externals: string[];
}

export interface DependencyEdge {
  id: string;
  source: string;
  target: string;
  kind: EdgeKind;
}

export interface ExternalPackage {
  name: string;
  version: string;
  dev: boolean;
  usedBy: string[];
}

export interface Project {
  id: string;
  name: string;
  description: string;
  framework: Framework;
  language: Language;
  repository: string;
  tags: string[];
  favorite: boolean;
  createdAt: string;
  updatedAt: string;
  files: CodeFile[];
  edges: DependencyEdge[];
  packages: ExternalPackage[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  company: string;
  avatarColor: string;
  createdAt: string;
}

export interface StoredUser extends User {
  passwordHash: string;
}

export type LayoutKind = "layered" | "grouped" | "radial" | "force";

export interface Point {
  x: number;
  y: number;
}

export interface NodeMetrics {
  id: string;
  fanIn: number;
  fanOut: number;
  instability: number;
  depth: number;
  transitiveOut: number;
  transitiveIn: number;
  coupling: number;
  inCycle: boolean;
}

export interface CycleInfo {
  id: string;
  members: string[];
  path: string[];
  edgeIds: string[];
  severity: "warning" | "critical";
}

export interface HealthIndicator {
  key: string;
  label: string;
  score: number;
  detail: string;
}

export type Severity = "info" | "warning" | "critical";

export interface Suggestion {
  id: string;
  severity: Severity;
  category: "Cycles" | "Coupling" | "Hygiene" | "Layering" | "Complexity" | "Depth";
  title: string;
  description: string;
  targets: string[];
  effort: "Low" | "Medium" | "High";
}

export interface LayerViolation {
  edgeId: string;
  source: string;
  target: string;
}

export interface AnalysisResult {
  metrics: Record<string, NodeMetrics>;
  cycles: CycleInfo[];
  cycleEdgeIds: string[];
  orphans: string[];
  unusedPackages: ExternalPackage[];
  hubs: NodeMetrics[];
  maxDepth: number;
  depthDistribution: number[];
  avgInstability: number;
  avgFanOut: number;
  healthScore: number;
  indicators: HealthIndicator[];
  suggestions: Suggestion[];
  violations: LayerViolation[];
  kindCounts: Record<NodeKind, number>;
  edgeKindCounts: Record<EdgeKind, number>;
  totals: {
    files: number;
    dependencies: number;
    modules: number;
    packages: number;
    loc: number;
  };
}

export interface AnalysisRun {
  id: string;
  projectId: string;
  projectName: string;
  at: string;
  score: number;
  cycles: number;
  files: number;
  durationMs: number;
  trigger: "manual" | "commit" | "scheduled";
}

export interface AppNotification {
  id: string;
  title: string;
  body: string;
  at: string;
  read: boolean;
  tone: "info" | "success" | "warning" | "danger";
}

export interface TreeNode {
  id: string;
  name: string;
  path: string;
  isFolder: boolean;
  file?: CodeFile;
  children: TreeNode[];
}
