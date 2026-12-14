import { NODE_KINDS } from "@/constants";
import type {
  AnalysisResult,
  CycleInfo,
  EdgeKind,
  HealthIndicator,
  LayerViolation,
  NodeKind,
  NodeMetrics,
  Project,
  Suggestion,
} from "@/types";
import { clamp, hashString } from "@/utils/helpers";
import { bfsDistances, buildAdjacency, computeDepths, shortestCycle, tarjanScc } from "./graph";

const ENTRY_STEMS = new Set(["main", "index", "App", "server", "app"]);

export interface AnalysisOptions {
  hubThreshold: number;
}

export const DEFAULT_ANALYSIS_OPTIONS: AnalysisOptions = { hubThreshold: 8 };

export function dirOf(path: string): string {
  const i = path.lastIndexOf("/");
  return i === -1 ? "" : path.slice(0, i);
}

/** Runs the full static analysis pipeline over a project's dependency graph. */
export function analyzeProject(project: Project, options: AnalysisOptions = DEFAULT_ANALYSIS_OPTIONS): AnalysisResult {
  const ids = project.files.map((f) => f.id);
  const fileById = new Map(project.files.map((f) => [f.id, f]));
  const adj = buildAdjacency(ids, project.edges);
  const depths = computeDepths(ids, adj.out);

  // --- Cycles (strongly connected components) -----------------------------
  const cycles: CycleInfo[] = [];
  tarjanScc(ids, adj.out).forEach((comp) => {
    const selfLoop = comp.length === 1 && (adj.out.get(comp[0]) ?? []).includes(comp[0]);
    if (comp.length < 2 && !selfLoop) return;
    const members = new Set(comp);
    const start = [...comp].sort()[0];
    const path = shortestCycle(start, members, adj.out);
    cycles.push({
      id: `cycle-${hashString([...comp].sort().join("|")).toString(36)}`,
      members: comp,
      path,
      edgeIds: project.edges.filter((e) => members.has(e.source) && members.has(e.target)).map((e) => e.id),
      severity: comp.length >= 3 ? "critical" : "warning",
    });
  });
  cycles.sort((a, b) => b.members.length - a.members.length);
  const cycleNodeIds = new Set(cycles.flatMap((c) => c.members));
  const cycleEdgeIds = cycles.flatMap((c) => c.edgeIds);

  // --- Per-node metrics ---------------------------------------------------
  const metrics: Record<string, NodeMetrics> = {};
  let maxRaw = 1;
  const raw: Record<string, number> = {};
  ids.forEach((id) => {
    const fanIn = adj.in.get(id)!.length;
    const fanOut = adj.out.get(id)!.length;
    const transitiveOut = bfsDistances(id, adj.out).size;
    const transitiveIn = bfsDistances(id, adj.in).size;
    raw[id] = fanIn * 1.4 + fanOut + transitiveOut * 0.12 + transitiveIn * 0.12;
    maxRaw = Math.max(maxRaw, raw[id]);
    metrics[id] = {
      id,
      fanIn,
      fanOut,
      instability: fanIn + fanOut === 0 ? 0 : fanOut / (fanIn + fanOut),
      depth: depths[id],
      transitiveOut,
      transitiveIn,
      coupling: 0,
      inCycle: cycleNodeIds.has(id),
    };
  });
  ids.forEach((id) => (metrics[id].coupling = Math.round((raw[id] / maxRaw) * 100)));

  const list = Object.values(metrics);
  const hubs = [...list].sort((a, b) => b.fanIn + b.fanOut - (a.fanIn + a.fanOut));
  const hubsOver = hubs.filter((h) => h.fanIn + h.fanOut >= options.hubThreshold);

  // --- Unused code & packages --------------------------------------------
  const orphans = project.files
    .filter((f) => f.kind !== "page" && !ENTRY_STEMS.has(f.stem) && metrics[f.id].fanIn === 0)
    .map((f) => f.id);
  const unusedPackages = project.packages.filter((p) => p.usedBy.length === 0 && !p.dev);

  // --- Layering ------------------------------------------------------------
  const violations: LayerViolation[] = [];
  project.edges.forEach((e) => {
    const s = fileById.get(e.source);
    const t = fileById.get(e.target);
    if (!s || !t || e.kind === "type") return;
    // Composition roots (entry points, route tables, provider trees) may import any layer.
    if (ENTRY_STEMS.has(s.stem) || /(Routes|Providers)$/.test(s.stem)) return;
    if (NODE_KINDS[s.kind].layer > NODE_KINDS[t.kind].layer) {
      violations.push({ edgeId: e.id, source: s.id, target: t.id });
    }
  });

  // --- Aggregates ----------------------------------------------------------
  const maxDepth = Math.max(0, ...list.map((m) => m.depth));
  const depthDistribution = Array.from({ length: maxDepth + 1 }, (_, d) => list.filter((m) => m.depth === d).length);
  const avgInstability = list.length ? list.reduce((s, m) => s + m.instability, 0) / list.length : 0;
  const avgFanOut = list.length ? list.reduce((s, m) => s + m.fanOut, 0) / list.length : 0;

  const kindCounts = { page: 0, component: 0, hook: 0, util: 0, service: 0, type: 0, module: 0 } as Record<NodeKind, number>;
  project.files.forEach((f) => kindCounts[f.kind]++);
  const edgeKindCounts = { import: 0, type: 0, dynamic: 0 } as Record<EdgeKind, number>;
  project.edges.forEach((e) => edgeKindCounts[e.kind]++);

  const modules = new Set(project.files.map((f) => dirOf(f.path))).size;
  const edgeCount = project.edges.length || 1;

  // --- Health indicators ---------------------------------------------------
  const indicators: HealthIndicator[] = [
    {
      key: "cycles",
      label: "Cycle freedom",
      score: Math.round(clamp(100 - cycles.length * 12 - (cycleNodeIds.size / Math.max(1, ids.length)) * 150, 0, 100)),
      detail: cycles.length ? `${cycles.length} circular chain${cycles.length > 1 ? "s" : ""} involving ${cycleNodeIds.size} files` : "No circular dependencies",
    },
    {
      key: "coupling",
      label: "Coupling",
      score: Math.round(clamp(100 - hubsOver.length * 5 - Math.max(0, avgFanOut - 3.5) * 9, 0, 100)),
      detail: hubsOver.length ? `${hubsOver.length} hub module${hubsOver.length > 1 ? "s" : ""} above threshold` : "No over-connected modules",
    },
    {
      key: "depth",
      label: "Dependency depth",
      score: Math.round(clamp(100 - Math.max(0, maxDepth - 6) * 9, 0, 100)),
      detail: `Longest chain: ${maxDepth} levels`,
    },
    {
      key: "hygiene",
      label: "Dependency hygiene",
      score: Math.round(clamp(100 - unusedPackages.length * 8 - orphans.length * 4, 0, 100)),
      detail: `${unusedPackages.length} unused packages · ${orphans.length} orphan files`,
    },
    {
      key: "layering",
      label: "Layering",
      score: Math.round(clamp(100 - (violations.length / edgeCount) * 450, 0, 100)),
      detail: violations.length ? `${violations.length} edges violate layer direction` : "Layers respected",
    },
  ];
  const weights = [0.28, 0.2, 0.14, 0.18, 0.2];
  const healthScore = Math.round(indicators.reduce((s, ind, i) => s + ind.score * weights[i], 0));

  // --- Suggestions ---------------------------------------------------------
  const name = (id: string) => fileById.get(id)?.stem ?? id;
  const suggestions: Suggestion[] = [];

  cycles.forEach((c) =>
    suggestions.push({
      id: `s-${c.id}`,
      severity: c.severity === "critical" ? "critical" : "warning",
      category: "Cycles",
      title: `Break the ${c.path.length}-step cycle ${c.path.map(name).join(" → ")} → ${name(c.path[0])}`,
      description:
        "Extract the shared contract into a dedicated types or interface module, or invert the dependency with an injected callback so the cycle collapses into a one-way chain.",
      targets: c.members,
      effort: c.members.length > 3 ? "High" : "Medium",
    })
  );
  hubsOver.slice(0, 3).forEach((h) =>
    suggestions.push({
      id: `s-hub-${h.id}`,
      severity: h.fanIn + h.fanOut >= options.hubThreshold * 1.5 ? "critical" : "warning",
      category: "Coupling",
      title: `Split ${name(h.id)} – ${h.fanIn} dependents, ${h.fanOut} dependencies`,
      description: "Highly connected modules amplify the blast radius of every change. Consider splitting by responsibility or introducing a facade.",
      targets: [h.id],
      effort: "High",
    })
  );
  if (violations.length)
    suggestions.push({
      id: "s-layering",
      severity: violations.length > 4 ? "warning" : "info",
      category: "Layering",
      title: `${violations.length} imports flow against the intended layers`,
      description: `Example: ${name(violations[0].source)} imports ${name(violations[0].target)}. Lower layers (utils, types) should never depend on higher ones.`,
      targets: violations.flatMap((v) => [v.source]).slice(0, 8),
      effort: "Medium",
    });
  if (orphans.length)
    suggestions.push({
      id: "s-orphans",
      severity: "info",
      category: "Hygiene",
      title: `Remove ${orphans.length} unreferenced file${orphans.length > 1 ? "s" : ""}`,
      description: "These files are never imported and are not entry points. Deleting them reduces bundle size and cognitive load.",
      targets: orphans,
      effort: "Low",
    });
  if (unusedPackages.length)
    suggestions.push({
      id: "s-packages",
      severity: "warning",
      category: "Hygiene",
      title: `Uninstall ${unusedPackages.length} unused package${unusedPackages.length > 1 ? "s" : ""}: ${unusedPackages.map((p) => p.name).join(", ")}`,
      description: "Declared in package.json but never imported by any source file.",
      targets: [],
      effort: "Low",
    });
  if (maxDepth > 6)
    suggestions.push({
      id: "s-depth",
      severity: "warning",
      category: "Depth",
      title: `Flatten a ${maxDepth}-level dependency chain`,
      description: "Deep chains slow cold starts and make failures hard to trace. Consider composing modules at the edge instead of chaining them.",
      targets: [],
      effort: "Medium",
    });
  project.files
    .filter((f) => f.loc >= 280)
    .sort((a, b) => b.loc - a.loc)
    .slice(0, 3)
    .forEach((f) =>
      suggestions.push({
        id: `s-big-${f.id}`,
        severity: "info",
        category: "Complexity",
        title: `Refactor ${f.stem} (${f.loc} lines, complexity ${f.complexity})`,
        description: "Large files with many imports are prime candidates for extraction into smaller, focused modules.",
        targets: [f.id],
        effort: "Medium",
      })
    );
  const order = { critical: 0, warning: 1, info: 2 };
  suggestions.sort((a, b) => order[a.severity] - order[b.severity]);

  return {
    metrics,
    cycles,
    cycleEdgeIds,
    orphans,
    unusedPackages,
    hubs,
    maxDepth,
    depthDistribution,
    avgInstability,
    avgFanOut,
    healthScore,
    indicators,
    suggestions,
    violations,
    kindCounts,
    edgeKindCounts,
    totals: {
      files: project.files.length,
      dependencies: project.edges.length,
      modules,
      packages: project.packages.length,
      loc: project.files.reduce((s, f) => s + f.loc, 0),
    },
  };
}

export function couplingLevel(coupling: number): { label: string; color: string } {
  if (coupling >= 65) return { label: "High", color: "#EF4444" };
  if (coupling >= 35) return { label: "Medium", color: "#F59E0B" };
  return { label: "Low", color: "#10B981" };
}
