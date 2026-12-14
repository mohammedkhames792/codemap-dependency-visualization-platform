import type { DependencyEdge } from "@/types";

export interface Adjacency {
  out: Map<string, string[]>;
  in: Map<string, string[]>;
}

export function buildAdjacency(ids: string[], edges: DependencyEdge[]): Adjacency {
  const out = new Map<string, string[]>();
  const inn = new Map<string, string[]>();
  ids.forEach((id) => {
    out.set(id, []);
    inn.set(id, []);
  });
  const seen = new Set<string>();
  edges.forEach((e) => {
    const key = `${e.source}>${e.target}`;
    if (seen.has(key) || !out.has(e.source) || !out.has(e.target)) return;
    seen.add(key);
    out.get(e.source)!.push(e.target);
    inn.get(e.target)!.push(e.source);
  });
  return { out, in: inn };
}

/** Tarjan's strongly connected components. */
export function tarjanScc(ids: string[], out: Map<string, string[]>): string[][] {
  let index = 0;
  const stack: string[] = [];
  const onStack = new Set<string>();
  const indices = new Map<string, number>();
  const low = new Map<string, number>();
  const result: string[][] = [];

  const visit = (v: string) => {
    indices.set(v, index);
    low.set(v, index);
    index++;
    stack.push(v);
    onStack.add(v);
    for (const w of out.get(v) ?? []) {
      if (!indices.has(w)) {
        visit(w);
        low.set(v, Math.min(low.get(v)!, low.get(w)!));
      } else if (onStack.has(w)) {
        low.set(v, Math.min(low.get(v)!, indices.get(w)!));
      }
    }
    if (low.get(v) === indices.get(v)) {
      const comp: string[] = [];
      let w: string;
      do {
        w = stack.pop()!;
        onStack.delete(w);
        comp.push(w);
      } while (w !== v);
      result.push(comp);
    }
  };

  ids.forEach((id) => {
    if (!indices.has(id)) visit(id);
  });
  return result;
}

/** Breadth-first distances from `start` following `adj` (start itself excluded). */
export function bfsDistances(start: string, adj: Map<string, string[]>, maxDepth = Infinity): Map<string, number> {
  const dist = new Map<string, number>([[start, 0]]);
  let frontier = [start];
  let d = 0;
  while (frontier.length && d < maxDepth) {
    d++;
    const next: string[] = [];
    for (const v of frontier) {
      for (const w of adj.get(v) ?? []) {
        if (!dist.has(w)) {
          dist.set(w, d);
          next.push(w);
        }
      }
    }
    frontier = next;
  }
  dist.delete(start);
  return dist;
}

/** Shortest cycle through `start` restricted to `members`. */
export function shortestCycle(start: string, members: Set<string>, out: Map<string, string[]>): string[] {
  const parent = new Map<string, string>();
  const queue: string[] = [];
  for (const n of out.get(start) ?? []) {
    if (!members.has(n)) continue;
    if (n === start) return [start];
    parent.set(n, start);
    queue.push(n);
  }
  while (queue.length) {
    const v = queue.shift()!;
    for (const w of out.get(v) ?? []) {
      if (!members.has(w)) continue;
      if (w === start) {
        const path = [v];
        let cur = v;
        while (parent.get(cur) !== start) {
          cur = parent.get(cur)!;
          path.unshift(cur);
        }
        return [start, ...path];
      }
      if (!parent.has(w)) {
        parent.set(w, v);
        queue.push(w);
      }
    }
  }
  return [start];
}

export interface Condensation {
  compOf: Map<string, number>;
  comps: string[][];
  compOut: Set<number>[];
  compIn: Set<number>[];
}

export function condense(ids: string[], out: Map<string, string[]>): Condensation {
  const comps = tarjanScc(ids, out);
  const compOf = new Map<string, number>();
  comps.forEach((c, i) => c.forEach((id) => compOf.set(id, i)));
  const compOut = comps.map(() => new Set<number>());
  const compIn = comps.map(() => new Set<number>());
  ids.forEach((id) => {
    const a = compOf.get(id)!;
    (out.get(id) ?? []).forEach((t) => {
      const b = compOf.get(t)!;
      if (a !== b) {
        compOut[a].add(b);
        compIn[b].add(a);
      }
    });
  });
  return { compOf, comps, compOut, compIn };
}

function topoOrder(c: Condensation): number[] {
  const indeg = c.compIn.map((s) => s.size);
  const queue = indeg.map((d, i) => (d === 0 ? i : -1)).filter((i) => i >= 0);
  const order: number[] = [];
  while (queue.length) {
    const v = queue.shift()!;
    order.push(v);
    c.compOut[v].forEach((w) => {
      indeg[w]--;
      if (indeg[w] === 0) queue.push(w);
    });
  }
  return order;
}

/** Longest path from any root – used for layered layouts. Cycles are collapsed. */
export function computeLevels(ids: string[], out: Map<string, string[]>): Record<string, number> {
  const c = condense(ids, out);
  const level = c.comps.map(() => 0);
  topoOrder(c).forEach((v) => c.compOut[v].forEach((w) => (level[w] = Math.max(level[w], level[v] + 1))));
  const res: Record<string, number> = {};
  ids.forEach((id) => (res[id] = level[c.compOf.get(id)!]));
  return res;
}

/** Longest dependency chain below each node (0 = leaf). Cycles are collapsed. */
export function computeDepths(ids: string[], out: Map<string, string[]>): Record<string, number> {
  const c = condense(ids, out);
  const depth = c.comps.map(() => 0);
  topoOrder(c)
    .reverse()
    .forEach((v) => c.compOut[v].forEach((w) => (depth[v] = Math.max(depth[v], depth[w] + 1))));
  const res: Record<string, number> = {};
  ids.forEach((id) => (res[id] = depth[c.compOf.get(id)!]));
  return res;
}
