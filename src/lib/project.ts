import type { Adjacency } from "./graph";
import { buildAdjacency, bfsDistances } from "./graph";
import type { CodeFile, Project, TreeNode } from "@/types";

export function adjacencyFor(project: Project): Adjacency {
  return buildAdjacency(
    project.files.map((f) => f.id),
    project.edges
  );
}

export interface RelatedFiles {
  direct: CodeFile[];
  indirect: Array<{ file: CodeFile; distance: number }>;
  dependents: CodeFile[];
  indirectDependents: Array<{ file: CodeFile; distance: number }>;
}

export function getRelatedFiles(project: Project, adj: Adjacency, id: string): RelatedFiles {
  const byId = new Map(project.files.map((f) => [f.id, f]));
  const pick = (ids: string[]) => ids.map((i) => byId.get(i)).filter((f): f is CodeFile => !!f);
  const direct = pick(adj.out.get(id) ?? []);
  const dependents = pick(adj.in.get(id) ?? []);
  const toIndirect = (m: Map<string, number>) =>
    [...m.entries()]
      .filter(([, d]) => d > 1)
      .map(([fid, distance]) => ({ file: byId.get(fid)!, distance }))
      .filter((x) => x.file)
      .sort((a, b) => a.distance - b.distance || a.file.stem.localeCompare(b.file.stem));
  return {
    direct,
    dependents,
    indirect: toIndirect(bfsDistances(id, adj.out)),
    indirectDependents: toIndirect(bfsDistances(id, adj.in)),
  };
}

/** Nodes reachable from `id` in the chosen directions up to `depth` hops (including `id`). */
export function connectedSet(adj: Adjacency, id: string, transitive: boolean): { up: Set<string>; down: Set<string> } {
  const depth = transitive ? Infinity : 1;
  return {
    down: new Set(bfsDistances(id, adj.out, depth).keys()),
    up: new Set(bfsDistances(id, adj.in, depth).keys()),
  };
}

export function buildTree(files: CodeFile[]): TreeNode {
  const root: TreeNode = { id: "", name: "root", path: "", isFolder: true, children: [] };
  files.forEach((file) => {
    const parts = file.path.split("/");
    let cur = root;
    parts.forEach((part, i) => {
      const path = parts.slice(0, i + 1).join("/");
      const isFile = i === parts.length - 1;
      let child = cur.children.find((c) => c.path === path);
      if (!child) {
        child = { id: path, name: part, path, isFolder: !isFile, file: isFile ? file : undefined, children: [] };
        cur.children.push(child);
      }
      cur = child;
    });
  });
  const sort = (n: TreeNode) => {
    n.children.sort((a, b) => Number(b.isFolder) - Number(a.isFolder) || a.name.localeCompare(b.name));
    n.children.forEach(sort);
  };
  sort(root);
  return root;
}

export function collectFolderPaths(node: TreeNode): string[] {
  return node.children.filter((c) => c.isFolder).flatMap((c) => [c.path, ...collectFolderPaths(c)]);
}

export function folderAncestors(path: string): string[] {
  const parts = path.split("/");
  return parts.slice(0, -1).map((_, i) => parts.slice(0, i + 1).join("/"));
}
