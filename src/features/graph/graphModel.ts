import { MarkerType, type Edge, type Node } from "@xyflow/react";
import { EDGE_KINDS } from "@/constants";
import type { Adjacency } from "@/lib/graph";
import type { Positions } from "@/lib/layout";
import { connectedSet } from "@/lib/project";
import type { GraphPrefs } from "@/stores/graphStore";
import type { AnalysisResult, CodeFile, NodeMetrics, Project } from "@/types";

export interface CodeNodeData extends Record<string, unknown> {
  file: CodeFile;
  metrics: NodeMetrics;
  dimmed: boolean;
  selected: boolean;
  matched: boolean;
  /** Direction relative to the selected node. */
  relation: "self" | "dependency" | "dependent" | "both" | null;
  showCycle: boolean;
}

export type CodeFlowNode = Node<CodeNodeData, "code">;

export interface GraphInput {
  project: Project;
  adjacency: Adjacency;
  analysis: AnalysisResult;
  positions: Positions;
  prefs: GraphPrefs;
  selectedId: string | null;
  query: string;
}

export interface GraphModel {
  nodes: CodeFlowNode[];
  edges: Edge[];
  visibleFiles: CodeFile[];
}

const CYCLE_COLOR = "#EF4444";
const DOWN_COLOR = "#22D3EE";
const UP_COLOR = "#A78BFA";

export function buildGraphModel(input: GraphInput): GraphModel {
  const { project, adjacency, analysis, positions, prefs, selectedId, query } = input;
  const hiddenKinds = new Set(prefs.hiddenKinds);
  const hiddenEdgeKinds = new Set(prefs.hiddenEdgeKinds);
  const visibleFiles = project.files.filter((f) => !hiddenKinds.has(f.kind));
  const visibleIds = new Set(visibleFiles.map((f) => f.id));
  const q = query.trim().toLowerCase();
  const cycleEdges = new Set(analysis.cycleEdgeIds);

  const conn = selectedId && visibleIds.has(selectedId) ? connectedSet(adjacency, selectedId, prefs.transitive) : null;
  const effectiveSelected = conn ? selectedId : null;

  const nodes: CodeFlowNode[] = visibleFiles.map((file) => {
    const matched = !!q && file.path.toLowerCase().includes(q);
    let relation: CodeNodeData["relation"] = null;
    let dimmed = false;
    if (conn) {
      const isDown = conn.down.has(file.id);
      const isUp = conn.up.has(file.id);
      if (file.id === effectiveSelected) relation = "self";
      else if (isDown && isUp) relation = "both";
      else if (isDown) relation = "dependency";
      else if (isUp) relation = "dependent";
      dimmed = relation === null;
    } else if (q) {
      dimmed = !matched;
    }
    const metrics = analysis.metrics[file.id];
    return {
      id: file.id,
      type: "code",
      position: positions[file.id] ?? { x: 0, y: 0 },
      data: { file, metrics, dimmed, selected: file.id === effectiveSelected, matched, relation, showCycle: prefs.showCycles && metrics.inCycle },
    };
  });

  const edges: Edge[] = project.edges
    .filter((e) => !hiddenEdgeKinds.has(e.kind) && visibleIds.has(e.source) && visibleIds.has(e.target))
    .map((e) => {
      const cfg = EDGE_KINDS[e.kind];
      const isCycle = prefs.showCycles && cycleEdges.has(e.id);
      let color = cfg.color;
      let width = 1.4;
      let opacity = 0.5;
      let animated = false;
      let zIndex = 0;

      if (conn && effectiveSelected) {
        const down = (conn.down.has(e.source) || e.source === effectiveSelected) && conn.down.has(e.target);
        const up = (conn.up.has(e.target) || e.target === effectiveSelected) && conn.up.has(e.source);
        if (down || up) {
          color = isCycle ? CYCLE_COLOR : down ? DOWN_COLOR : UP_COLOR;
          width = 2.2;
          opacity = 1;
          animated = true;
          zIndex = 10;
        } else {
          opacity = 0.06;
        }
      } else if (isCycle) {
        color = CYCLE_COLOR;
        width = 2;
        opacity = 0.95;
        zIndex = 5;
      } else if (q) {
        opacity = 0.12;
      }

      return {
        id: e.id,
        source: e.source,
        target: e.target,
        zIndex,
        animated,
        markerEnd: { type: MarkerType.ArrowClosed, color, width: 14, height: 14 },
        style: { stroke: color, strokeWidth: width, opacity, strokeDasharray: cfg.dash },
      };
    });

  return { nodes, edges, visibleFiles };
}
