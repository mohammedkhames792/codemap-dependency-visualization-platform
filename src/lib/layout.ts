import { NODE_KIND_ORDER } from "@/constants";
import type { CodeFile, DependencyEdge, LayoutKind, Point } from "@/types";
import { createRng, hashString } from "@/utils/helpers";
import { buildAdjacency, computeLevels } from "./graph";

export type Positions = Record<string, Point>;

const COL_GAP = 330;
const ROW_GAP = 96;

const kindRank = (f: CodeFile) => NODE_KIND_ORDER.indexOf(f.kind);

function layered(files: CodeFile[], edges: DependencyEdge[]): Positions {
  const ids = files.map((f) => f.id);
  const adj = buildAdjacency(ids, edges);
  const levels = computeLevels(ids, adj.out);
  const maxLevel = Math.max(0, ...Object.values(levels));
  const columns: string[][] = Array.from({ length: maxLevel + 1 }, () => []);
  [...files]
    .sort((a, b) => kindRank(a) - kindRank(b) || a.stem.localeCompare(b.stem))
    .forEach((f) => columns[levels[f.id]].push(f.id));

  const indexIn = () => {
    const m = new Map<string, number>();
    columns.forEach((col) => col.forEach((id, i) => m.set(id, i / Math.max(1, col.length - 1))));
    return m;
  };
  // Barycenter crossing reduction.
  for (let sweep = 0; sweep < 6; sweep++) {
    const idx = indexIn();
    const order = sweep % 2 === 0 ? columns.map((_, i) => i) : columns.map((_, i) => columns.length - 1 - i);
    order.forEach((ci) => {
      const bary = (id: string) => {
        const neigh = [...(adj.in.get(id) ?? []), ...(adj.out.get(id) ?? [])];
        return neigh.length ? neigh.reduce((s, n) => s + (idx.get(n) ?? 0.5), 0) / neigh.length : idx.get(id) ?? 0.5;
      };
      columns[ci].sort((a, b) => bary(a) - bary(b));
      columns[ci].forEach((id, i) => idx.set(id, i / Math.max(1, columns[ci].length - 1)));
    });
  }
  const pos: Positions = {};
  columns.forEach((col, ci) =>
    col.forEach((id, i) => {
      pos[id] = { x: ci * COL_GAP, y: (i - (col.length - 1) / 2) * ROW_GAP };
    })
  );
  return pos;
}

function grouped(files: CodeFile[], edges: DependencyEdge[]): Positions {
  const degree = new Map<string, number>();
  edges.forEach((e) => {
    degree.set(e.source, (degree.get(e.source) ?? 0) + 1);
    degree.set(e.target, (degree.get(e.target) ?? 0) + 1);
  });
  const pos: Positions = {};
  let x = 0;
  const perCol = 8;
  NODE_KIND_ORDER.forEach((kind) => {
    const group = files
      .filter((f) => f.kind === kind)
      .sort((a, b) => (degree.get(b.id) ?? 0) - (degree.get(a.id) ?? 0) || a.stem.localeCompare(b.stem));
    group.forEach((f, i) => {
      pos[f.id] = { x: x + Math.floor(i / perCol) * 250, y: (i % perCol) * ROW_GAP };
    });
    x += Math.max(1, Math.ceil(group.length / perCol)) * 250 + 110;
  });
  return pos;
}

function radial(files: CodeFile[], edges: DependencyEdge[]): Positions {
  const ids = files.map((f) => f.id);
  const adj = buildAdjacency(ids, edges);
  const levels = computeLevels(ids, adj.out);
  const maxLevel = Math.max(0, ...Object.values(levels));
  const rings: CodeFile[][] = Array.from({ length: maxLevel + 1 }, () => []);
  [...files]
    .sort((a, b) => kindRank(a) - kindRank(b) || a.stem.localeCompare(b.stem))
    .forEach((f) => rings[levels[f.id]].push(f));
  const pos: Positions = {};
  let prev = 0;
  rings.forEach((ring, level) => {
    const need = (ring.length * 235) / (2 * Math.PI);
    const radius = level === 0 && ring.length === 1 ? 0 : Math.max(prev + 230, need);
    prev = radius;
    ring.forEach((f, i) => {
      const angle = (i / ring.length) * Math.PI * 2 + level * 0.35 - Math.PI / 2;
      pos[f.id] = { x: Math.cos(angle) * radius, y: Math.sin(angle) * radius };
    });
  });
  return pos;
}

function force(files: CodeFile[], edges: DependencyEdge[]): Positions {
  const n = files.length;
  const rng = createRng(hashString(files.map((f) => f.id).join("")));
  const idx = new Map(files.map((f, i) => [f.id, i]));
  const px: number[] = [];
  const py: number[] = [];
  const k = 280;
  files.forEach((_, i) => {
    const a = (i / n) * Math.PI * 2;
    const r = Math.sqrt(n) * 130 * (0.6 + rng() * 0.6);
    px.push(Math.cos(a) * r);
    py.push(Math.sin(a) * r);
  });
  const links = edges
    .map((e) => [idx.get(e.source), idx.get(e.target)] as const)
    .filter((l): l is readonly [number, number] => l[0] !== undefined && l[1] !== undefined && l[0] !== l[1]);
  const iterations = 320;
  for (let it = 0; it < iterations; it++) {
    const temp = 1 - it / iterations;
    const dx = new Array<number>(n).fill(0);
    const dy = new Array<number>(n).fill(0);
    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j < n; j++) {
        const ex = px[i] - px[j];
        const ey = py[i] - py[j];
        const dist = Math.max(Math.hypot(ex, ey), 20);
        const rep = (k * k) / dist;
        dx[i] += (ex / dist) * rep;
        dy[i] += (ey / dist) * rep;
        dx[j] -= (ex / dist) * rep;
        dy[j] -= (ey / dist) * rep;
      }
    }
    links.forEach(([a, b]) => {
      const ex = px[a] - px[b];
      const ey = py[a] - py[b];
      const dist = Math.max(Math.hypot(ex, ey), 1);
      const att = (dist * dist) / k;
      dx[a] -= (ex / dist) * att;
      dy[a] -= (ey / dist) * att;
      dx[b] += (ex / dist) * att;
      dy[b] += (ey / dist) * att;
    });
    for (let i = 0; i < n; i++) {
      dx[i] -= px[i] * 0.9;
      dy[i] -= py[i] * 0.9;
      const mag = Math.max(Math.hypot(dx[i], dy[i]), 1);
      const step = Math.min(mag, 60 * temp + 2);
      px[i] += (dx[i] / mag) * step;
      py[i] += (dy[i] / mag) * step;
    }
  }
  const pos: Positions = {};
  files.forEach((f, i) => (pos[f.id] = { x: px[i], y: py[i] }));
  return pos;
}

export const LAYOUTS: Record<LayoutKind, { label: string; description: string }> = {
  layered: { label: "Layered", description: "Left-to-right by dependency level" },
  grouped: { label: "Grouped", description: "Clustered by file type" },
  radial: { label: "Radial", description: "Concentric rings from entry points" },
  force: { label: "Force", description: "Physics-based clustering" },
};

export function computeLayout(kind: LayoutKind, files: CodeFile[], edges: DependencyEdge[]): Positions {
  if (!files.length) return {};
  switch (kind) {
    case "layered":
      return layered(files, edges);
    case "grouped":
      return grouped(files, edges);
    case "radial":
      return radial(files, edges);
    case "force":
      return force(files, edges);
  }
}
