import { analyzeProject } from "@/lib/analysis";
import type { AnalysisRun, AppNotification, Framework, Language, Project } from "@/types";
import { clamp, createRng, hashString, uid } from "@/utils/helpers";
import { generateGraph, parseSpecs } from "./generator";
import { NIMBUS_PACKAGES, NIMBUS_SPECS, PULSE_PACKAGES, PULSE_SPECS } from "./seedSpecs";

const DAY = 86_400_000;
const ago = (days: number, hours = 0) => new Date(Date.now() - days * DAY - hours * 3_600_000).toISOString();

export const PROJECT_SIZES = {
  small: { label: "Small · ~24 files", files: 24 },
  medium: { label: "Medium · ~45 files", files: 45 },
  large: { label: "Large · ~70 files", files: 70 },
} as const;

export type ProjectSize = keyof typeof PROJECT_SIZES;

export interface ProjectInput {
  name: string;
  description: string;
  framework: Framework;
  language: Language;
  repository: string;
  tags: string[];
}

export function buildSeedProjects(): Project[] {
  const nimbus = parseSpecs(NIMBUS_SPECS, NIMBUS_PACKAGES);
  const pulse = parseSpecs(PULSE_SPECS, PULSE_PACKAGES);
  const atlas = generateGraph({ seed: 4242, size: 38, framework: "React", language: "TypeScript" });
  return [
    {
      id: "proj_nimbus",
      name: "Nimbus Storefront",
      description: "Headless e-commerce storefront with cart, checkout and an admin console.",
      framework: "React",
      language: "TypeScript",
      repository: "github.com/nimbus-labs/storefront",
      tags: ["e-commerce", "production"],
      favorite: true,
      createdAt: ago(96),
      updatedAt: ago(0, 3),
      ...nimbus,
    },
    {
      id: "proj_pulse",
      name: "Pulse API Gateway",
      description: "Fastify gateway handling auth, orders and billing with Redis-backed rate limiting.",
      framework: "Node.js",
      language: "TypeScript",
      repository: "github.com/nimbus-labs/pulse-gateway",
      tags: ["backend", "api"],
      favorite: false,
      createdAt: ago(61),
      updatedAt: ago(2),
      ...pulse,
    },
    {
      id: "proj_atlas",
      name: "Atlas Design System",
      description: "Shared component library and application shell used across internal products.",
      framework: "React",
      language: "TypeScript",
      repository: "github.com/nimbus-labs/atlas-ui",
      tags: ["design-system", "internal"],
      favorite: false,
      createdAt: ago(33),
      updatedAt: ago(6),
      ...atlas,
    },
  ];
}

export function createProject(input: ProjectInput, size: ProjectSize): Project {
  const now = new Date().toISOString();
  const graph = generateGraph({
    seed: hashString(`${input.name}:${now}`),
    size: PROJECT_SIZES[size].files,
    framework: input.framework,
    language: input.language,
  });
  return { id: uid("proj"), favorite: false, createdAt: now, updatedAt: now, ...input, ...graph };
}

export function duplicateProject(source: Project): Project {
  const now = new Date().toISOString();
  const copy = structuredClone(source);
  return { ...copy, id: uid("proj"), name: `${source.name} (copy)`, favorite: false, createdAt: now, updatedAt: now };
}

/** Simulated analysis history so charts and activity feeds are populated for new users. */
export function buildSeedRuns(projects: Project[]): AnalysisRun[] {
  const runs: AnalysisRun[] = [];
  const triggers: AnalysisRun["trigger"][] = ["commit", "scheduled", "manual"];
  projects.forEach((p) => {
    const final = analyzeProject(p);
    const rng = createRng(hashString(p.id));
    for (let i = 0; i < 7; i++) {
      const stepsBack = 6 - i;
      runs.push({
        id: uid("run"),
        projectId: p.id,
        projectName: p.name,
        at: ago(stepsBack * 4 + Math.floor(rng() * 3), Math.floor(rng() * 20)),
        score: Math.round(clamp(final.healthScore - stepsBack * (1 + rng() * 2.2) + (rng() - 0.5) * 3, 20, 99)),
        cycles: Math.max(0, final.cycles.length + (stepsBack > 3 ? 1 : 0) + (rng() > 0.7 ? 1 : 0)),
        files: Math.max(10, p.files.length - stepsBack * 2),
        durationMs: Math.round(420 + rng() * 1600),
        trigger: triggers[Math.floor(rng() * triggers.length)],
      });
    }
    runs[runs.length - 1] = { ...runs[runs.length - 1], score: final.healthScore, cycles: final.cycles.length, files: p.files.length };
  });
  return runs.sort((a, b) => +new Date(b.at) - +new Date(a.at));
}

export function buildSeedNotifications(): AppNotification[] {
  return [
    { id: "n1", title: "Circular dependency detected", body: "AuthContext → useCart → useAuth → AuthContext forms a cycle in Nimbus Storefront.", at: ago(0, 2), read: false, tone: "danger" },
    { id: "n2", title: "Analysis completed", body: "Pulse API Gateway was re-analysed after the latest commit on main.", at: ago(0, 7), read: false, tone: "success" },
    { id: "n3", title: "Unused packages found", body: "lodash and moment are declared but never imported.", at: ago(1, 3), read: false, tone: "warning" },
    { id: "n4", title: "Welcome to CodeMap", body: "Press ⌘K / Ctrl+K anywhere to jump to files, projects and pages.", at: ago(3), read: true, tone: "info" },
  ];
}
