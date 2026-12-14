import type {
  CodeFile,
  DependencyEdge,
  EdgeKind,
  ExternalPackage,
  Framework,
  Language,
  NodeKind,
} from "@/types";
import { createRng, hashString } from "@/utils/helpers";

const AUTHORS = ["Ava Chen", "Marcus Reed", "Priya Nair", "Leo Fischer", "Sofia Alvarez", "Noah Kim"];
const DAY = 86_400_000;

export interface GraphData {
  files: CodeFile[];
  edges: DependencyEdge[];
  packages: ExternalPackage[];
}

/* -------------------------------------------------------------------------- */
/*  Compact spec parser                                                       */
/*  "path|kind|loc|import,type:Foo,dyn:Bar|external,pkgs"                      */
/* -------------------------------------------------------------------------- */

function stemOf(path: string): string {
  const file = path.split("/").pop() ?? path;
  return file.replace(/\.[^.]+$/, "");
}

function buildFile(path: string, kind: NodeKind, loc: number, importCount: number, externals: string[]): CodeFile {
  const h = hashString(path);
  return {
    id: path,
    path,
    name: path.split("/").pop() ?? path,
    stem: stemOf(path),
    kind,
    loc,
    sizeKb: Math.round(loc * 0.034 * 10) / 10 + 0.2,
    complexity: Math.max(1, Math.round(loc / 20 + importCount * 0.7 + (h % 5))),
    lastModified: new Date(Date.now() - (h % 75) * DAY - (h % 23) * 3_600_000).toISOString(),
    author: AUTHORS[h % AUTHORS.length],
    externals,
  };
}

export function parseSpecs(lines: string[], packageSpecs: string[]): GraphData {
  const rows = lines.map((line) => {
    const [path, kind, loc, imports = "", ext = ""] = line.split("|");
    return {
      path,
      kind: kind as NodeKind,
      loc: Number(loc),
      imports: imports.split(",").filter(Boolean),
      externals: ext.split(",").filter(Boolean),
    };
  });
  const byStem = new Map(rows.map((r) => [stemOf(r.path), r.path]));
  const edges: DependencyEdge[] = [];
  const files = rows.map((r) => {
    r.imports.forEach((imp) => {
      const [prefix, name] = imp.includes(":") ? imp.split(":") : ["", imp];
      const target = byStem.get(name);
      if (!target) {
        if (import.meta.env.DEV) console.warn(`[seed] unresolved import ${imp} in ${r.path}`);
        return;
      }
      const kind: EdgeKind = prefix === "type" ? "type" : prefix === "dyn" ? "dynamic" : "import";
      edges.push({ id: `${r.path}>${target}`, source: r.path, target, kind });
    });
    return buildFile(r.path, r.kind, r.loc, r.imports.length, r.externals);
  });
  return { files, edges, packages: buildPackages(files, packageSpecs) };
}

function buildPackages(files: CodeFile[], specs: string[]): ExternalPackage[] {
  return specs.map((spec) => {
    const dev = spec.startsWith("-");
    const [name, version] = spec.replace(/^-/, "").split(/@(?=[\^~\d])/);
    return { name, version, dev, usedBy: files.filter((f) => f.externals.includes(name)).map((f) => f.id) };
  });
}

/* -------------------------------------------------------------------------- */
/*  Procedural generator                                                      */
/* -------------------------------------------------------------------------- */

const POOLS: Record<NodeKind, string[]> = {
  page: ["Home", "Dashboard", "Settings", "Profile", "Billing", "Reports", "Inbox", "Team", "Analytics", "Onboarding", "Pricing", "Docs", "Search", "Projects", "Activity", "Integrations"],
  component: ["Navbar", "Sidebar", "DataTable", "Modal", "Tooltip", "Tabs", "Badge", "Card", "LineChart", "FormField", "Select", "Toast", "Avatar", "Breadcrumbs", "Pagination", "Dropdown", "Skeleton", "EmptyState", "CommandPalette", "Calendar", "FileUpload", "Stepper", "Accordion", "Popover", "Switch", "Slider", "ProgressBar", "StatCard", "Timeline", "CodeBlock"],
  hook: ["Auth", "Theme", "Debounce", "MediaQuery", "Pagination", "Form", "Toast", "Hotkeys", "Clipboard", "InfiniteScroll", "Resize", "Storage", "Permissions", "Analytics"],
  service: ["api", "auth", "billing", "search", "notification", "analytics", "upload", "team", "report", "audit"],
  util: ["formatters", "validators", "classNames", "dates", "colors", "storage", "arrays", "strings", "math", "url"],
  type: ["User", "Project", "Team", "Invoice", "Report", "Notification", "ApiResponse", "Theme", "Permission", "Pagination"],
  module: ["store", "AppProviders", "config", "router", "env", "queryClient"],
};

const GROUPS = ["ui", "layout", "data", "forms"];

function ext(kind: NodeKind, fw: Framework, lang: Language): string {
  const ui = kind === "page" || kind === "component";
  if (ui && fw === "Vue") return "vue";
  if (lang === "JavaScript") return ui ? "jsx" : "js";
  return ui ? "tsx" : "ts";
}

function pathFor(kind: NodeKind, name: string, fw: Framework, lang: Language, rng: () => number): string {
  const e = ext(kind, fw, lang);
  switch (kind) {
    case "page":
      return `src/pages/${name}Page.${e}`;
    case "component":
      return `src/components/${GROUPS[Math.floor(rng() * GROUPS.length)]}/${name}.${e}`;
    case "hook":
      return `src/hooks/use${name}.${e}`;
    case "service":
      return `src/services/${name}Service.${e}`;
    case "util":
      return `src/utils/${name}.${e}`;
    case "type":
      return `src/types/${name}Types.${e}`;
    case "module":
      return `src/lib/${name}.${e}`;
  }
}

function shuffle<T>(items: T[], rng: () => number): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function generateGraph(opts: { seed: number; size: number; framework: Framework; language: Language }): GraphData {
  const { seed, size, framework, language } = opts;
  const rng = createRng(seed);
  const counts: Record<NodeKind, number> = {
    page: Math.max(2, Math.round(size * 0.1)),
    component: Math.round(size * 0.34),
    hook: Math.round(size * 0.12),
    service: Math.round(size * 0.1),
    util: Math.round(size * 0.1),
    type: Math.round(size * 0.1),
    module: 0,
  };
  const used = Object.values(counts).reduce((a, b) => a + b, 0);
  counts.module = Math.min(POOLS.module.length, Math.max(2, size - used));

  const byKind = {} as Record<NodeKind, CodeFile[]>;
  const specs: Array<{ file: CodeFile; kind: NodeKind }> = [];
  (Object.keys(counts) as NodeKind[]).forEach((kind) => {
    const names = shuffle(POOLS[kind], rng).slice(0, Math.min(counts[kind], POOLS[kind].length));
    byKind[kind] = names.map((n) => {
      const externals: string[] = [];
      const r = rng();
      if (kind === "component" || kind === "page") {
        externals.push(framework === "Vue" ? "vue" : "react");
        if (kind === "page") externals.push(framework === "Vue" ? "vue-router" : framework === "Next.js" ? "next" : "react-router-dom");
        if (r < 0.35) externals.push("clsx");
        if (r > 0.88) externals.push("framer-motion");
        if (n.toLowerCase().includes("chart")) externals.push("recharts");
      } else if (kind === "service") externals.push("axios");
      else if (n === "dates") externals.push("date-fns");
      else if (kind === "module" && n === "store") externals.push("zustand");
      else if (kind === "hook") externals.push(framework === "Vue" ? "vue" : "react");
      const file = buildFile(pathFor(kind, n, framework, language, rng), kind, Math.round(40 + rng() * rng() * 360), 0, externals);
      specs.push({ file, kind });
      return file;
    });
  });

  const edges: DependencyEdge[] = [];
  const seen = new Set<string>();
  const link = (s: CodeFile, t: CodeFile | undefined, kind: EdgeKind = "import") => {
    if (!t || s.id === t.id || seen.has(`${s.id}>${t.id}`)) return;
    seen.add(`${s.id}>${t.id}`);
    edges.push({ id: `${s.id}>${t.id}`, source: s.id, target: t.id, kind });
  };
  const pick = <T,>(arr: T[], max?: number): T | undefined => arr[Math.floor(rng() * (max ?? arr.length))];
  const several = (n: number, fn: () => void) => Array.from({ length: Math.round(n) }).forEach(fn);
  const typeKind = (): EdgeKind => (rng() < 0.85 ? "type" : "import");

  byKind.page.forEach((p) => {
    several(2 + rng() * 3, () => link(p, pick(byKind.component), rng() < 0.18 ? "dynamic" : "import"));
    several(1 + rng() * 1.5, () => link(p, pick(byKind.hook)));
    if (rng() < 0.5) link(p, pick(byKind.service));
    if (rng() < 0.3) link(p, pick(byKind.module));
  });
  byKind.component.forEach((c, i) => {
    several(rng() * 2.4, () => link(c, pick(byKind.component, i)));
    several(rng() * 2, () => link(c, pick(byKind.hook)));
    several(0.6 + rng() * 1.4, () => link(c, pick(byKind.util)));
    if (rng() < 0.5) link(c, pick(byKind.type), typeKind());
  });
  byKind.hook.forEach((h, i) => {
    several(rng() * 2.2, () => link(h, pick(byKind.service)));
    if (rng() < 0.5) link(h, pick(byKind.util));
    if (rng() < 0.3) link(h, pick(byKind.hook, i));
    if (rng() < 0.5) link(h, pick(byKind.type), typeKind());
    if (rng() < 0.25) link(h, pick(byKind.module));
  });
  byKind.service.forEach((s, i) => {
    several(1 + rng() * 1.5, () => link(s, pick(byKind.util)));
    link(s, pick(byKind.type), typeKind());
    if (rng() < 0.6) link(s, pick(byKind.module));
    if (rng() < 0.3) link(s, pick(byKind.service, i));
  });
  byKind.module.forEach((m) => {
    if (rng() < 0.6) link(m, pick(byKind.util));
    if (rng() < 0.5) link(m, pick(byKind.service));
  });
  byKind.util.forEach((u) => {
    if (rng() < 0.25) link(u, pick(byKind.type), "type");
  });
  byKind.type.forEach((t, i) => {
    if (i > 0 && rng() < 0.35) link(t, pick(byKind.type, i), "type");
  });

  // Inject realistic circular dependencies by reversing a couple of existing edges.
  const reversible = edges.filter((e) => e.kind === "import" && e.source.includes("/components/") && e.target.includes("/components/"));
  const hookEdges = edges.filter((e) => e.kind === "import" && e.source.includes("/hooks/") && e.target.includes("/services/"));
  const cycleCount = size >= 45 ? 2 : 1;
  [reversible, hookEdges].slice(0, cycleCount).forEach((pool) => {
    const e = pool[Math.floor(rng() * pool.length)];
    const s = specs.find((x) => x.file.id === e?.target)?.file;
    const t = specs.find((x) => x.file.id === e?.source)?.file;
    if (s && t) link(s, t);
  });

  const files = specs.map((s) => {
    const n = edges.filter((e) => e.source === s.file.id).length;
    return { ...s.file, complexity: Math.max(1, s.file.complexity + Math.round(n * 0.7)) };
  });

  const all = buildPackages(files, [
    framework === "Vue" ? "vue@^3.5.0" : "react@^19.0.0",
    framework === "Vue" ? "vue-router@^4.4.0" : framework === "Next.js" ? "next@^15.1.0" : "react-router-dom@^7.1.0",
    "axios@^1.7.0",
    "clsx@^2.1.0",
    "date-fns@^4.1.0",
    "zustand@^5.0.0",
    "framer-motion@^11.0.0",
    "recharts@^2.13.0",
  ]);
  // Only keep core packages that are really imported; "stale" extras below stay unused on purpose.
  const core = all.filter((p) => p.usedBy.length > 0);
  const extras = [
    ...shuffle(["lodash@^4.17.21", "moment@^2.30.1", "uuid@^11.0.0", "classnames@^2.5.1"], rng).slice(0, 1 + Math.floor(rng() * 2)),
    "-typescript@^5.7.0",
    "-vite@^6.0.0",
    "-vitest@^2.1.0",
    "-eslint@^9.15.0",
    "-tailwindcss@^4.0.0",
  ];
  return { files, edges, packages: [...core, ...buildPackages(files, extras)] };
}
