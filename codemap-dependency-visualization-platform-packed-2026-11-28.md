# 📁 Project: codemap-dependency-visualization-platform

**📊 Project Overview (Selected Files):**
- Total Files: 77
- Total Size: 290.63 KB
- Total Lines: 7,138
- Estimated Tokens: ~74,361 (approx. for LLMs)

**📋 Top File Types:**
- .tsx: 45
- .ts: 27
- .json: 2
- .html: 1
- .md: 1
- .css: 1

🔖 Legend: ✓=included · ✗=excluded · 📂=folder

## 🌳 Project Structure

```
codemap-dependency-visualization-platform/
├── 📂 src/
│   ├── 📂 app/
│   │   └── routes.tsx ✓
│   ├── 📂 components/
│   │   ├── 📂 charts/
│   │   │   └── charts.tsx ✓
│   │   ├── 📂 layout/
│   │   │   ├── AppShell.tsx ✓
│   │   │   ├── Brand.tsx ✓
│   │   │   ├── Breadcrumbs.tsx ✓
│   │   │   ├── GlobalSearch.tsx ✓
│   │   │   ├── NoProjectState.tsx ✓
│   │   │   ├── ProjectSelector.tsx ✓
│   │   │   ├── Sidebar.tsx ✓
│   │   │   └── TopBarMenus.tsx ✓
│   │   ├── 📂 shared/
│   │   │   └── FileDetails.tsx ✓
│   │   └── 📂 ui/
│   │       ├── Button.tsx ✓
│   │       ├── Card.tsx ✓
│   │       ├── Input.tsx ✓
│   │       ├── Modal.tsx ✓
│   │       ├── Popover.tsx ✓
│   │       └── primitives.tsx ✓
│   ├── 📂 constants/
│   │   └── index.ts ✓
│   ├── 📂 features/
│   │   ├── 📂 analysis/
│   │   │   ├── AnalysisPage.tsx ✓
│   │   │   ├── CyclesTab.tsx ✓
│   │   │   ├── MetricsTable.tsx ✓
│   │   │   └── UnusedTab.tsx ✓
│   │   ├── 📂 architecture/
│   │   │   ├── ArchitecturePage.tsx ✓
│   │   │   └── FileTree.tsx ✓
│   │   ├── 📂 auth/
│   │   │   ├── AuthLayout.tsx ✓
│   │   │   ├── ForgotPasswordPage.tsx ✓
│   │   │   ├── LoginPage.tsx ✓
│   │   │   ├── PasswordInput.tsx ✓
│   │   │   └── RegisterPage.tsx ✓
│   │   ├── 📂 dashboard/
│   │   │   ├── DashboardPage.tsx ✓
│   │   │   └── StatCard.tsx ✓
│   │   ├── 📂 graph/
│   │   │   ├── CodeNode.tsx ✓
│   │   │   ├── graphModel.ts ✓
│   │   │   ├── GraphPage.tsx ✓
│   │   │   ├── GraphToolbar.tsx ✓
│   │   │   └── NodeDetailsPanel.tsx ✓
│   │   ├── 📂 insights/
│   │   │   ├── ComplexityScatter.tsx ✓
│   │   │   ├── InsightsPage.tsx ✓
│   │   │   ├── RelationshipMatrix.tsx ✓
│   │   │   └── SuggestionList.tsx ✓
│   │   └── 📂 projects/
│   │       ├── DeleteProjectModal.tsx ✓
│   │       ├── ProjectCard.tsx ✓
│   │       ├── ProjectDetailPage.tsx ✓
│   │       ├── ProjectFormModal.tsx ✓
│   │       └── ProjectsPage.tsx ✓
│   ├── 📂 hooks/
│   │   ├── useClickOutside.ts ✓
│   │   ├── useMediaQuery.ts ✓
│   │   ├── useProjectData.ts ✓
│   │   └── useRunAnalysis.ts ✓
│   ├── 📂 lib/
│   │   ├── analysis.ts ✓
│   │   ├── graph.ts ✓
│   │   ├── layout.ts ✓
│   │   ├── project.ts ✓
│   │   ├── schemas.ts ✓
│   │   └── storage.ts ✓
│   ├── 📂 services/
│   │   ├── authService.ts ✓
│   │   ├── generator.ts ✓
│   │   ├── projectService.ts ✓
│   │   └── seedSpecs.ts ✓
│   ├── 📂 stores/
│   │   ├── analysisStore.ts ✓
│   │   ├── architectureStore.ts ✓
│   │   ├── authStore.ts ✓
│   │   ├── graphStore.ts ✓
│   │   ├── projectStore.ts ✓
│   │   └── uiStore.ts ✓
│   ├── 📂 types/
│   │   └── index.ts ✓
│   ├── 📂 utils/
│   │   ├── cn.ts ✓
│   │   └── helpers.ts ✓
│   ├── App.tsx ✓
│   ├── index.css ✓
│   ├── main.tsx ✓
│   └── vite-env.d.ts ✓
├── index.html ✓
├── package.json ✓
├── README.md ✓
├── tsconfig.json ✓
└── vite.config.ts ✓
```

## 📄 Files Content

*Files are listed in alphabetical order by path.*

================================================================================
📄 **index.html**
Size: 1.1 KB | Lines: 29
================================================================================

```html
<!doctype html>
<html lang="en" class="dark">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#080D1A" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap"
      rel="stylesheet"
    />
    <title>CodeMap – Dependency Visualizer &amp; Architecture Explorer</title>
    <script>
      // Apply persisted theme before first paint to avoid a flash.
      try {
        var raw = localStorage.getItem("codemap.ui");
        var theme = raw ? JSON.parse(raw).state.theme : "dark";
        document.documentElement.classList.toggle("light", theme === "light");
        document.documentElement.classList.toggle("dark", theme !== "light");
      } catch (e) {}
    </script>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>

```

================================================================================
📄 **package.json**
Size: 901 B | Lines: 38
================================================================================

```json
{
  "name": "react-vite-tailwind",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "@hookform/resolvers": "^7.0.8",
    "@xyflow/react": "^13.0.2",
    "clsx": "2.1.1",
    "framer-motion": "^14.14.0",
    "lucide-react": "^1.77.0",
    "react": "19.2.6",
    "react-dom": "19.2.6",
    "react-hook-form": "^7.92.0",
    "react-router-dom": "^7.18.6",
    "sonner": "^2.0.8",
    "tailwind-merge": "3.4.0",
    "zod": "^4.6.7",
    "zustand": "^5.1.0"
  },
  "devDependencies": {
    "@tailwindcss/vite": "4.1.17",
    "@types/node": "22.19.17",
    "@types/react": "19.2.7",
    "@types/react-dom": "19.2.3",
    "@vitejs/plugin-react": "5.1.1",
    "tailwindcss": "4.1.17",
    "typescript": "5.9.3",
    "vite": "7.3.7",
    "vite-plugin-singlefile": "2.3.0"
  }
}

```

================================================================================
📄 **README.md**
Size: 10.91 KB | Lines: 184
================================================================================

```markdown
# CodeMap — Dependency Visualizer & Architecture Explorer

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Vercel-000000?style=flat&logo=vercel)](https://رابط_اللايف_ديمو_هنا.vercel.app)
[![Repository](https://img.shields.io/badge/Repository-GitHub-181717?style=flat&logo=github)](https://github.com/mohammedkhames792/codemap-dependency-visualizer)
[![Next.js](https://img.shields.io/badge/Next.js-App%20Router-000000?style=flat&logo=nextdotjs)](https://nextjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-Styling-06B6D4?style=flat&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

A modern, frontend-only developer platform for exploring software architecture, visualizing interactive file dependency graphs, and analyzing module coupling. Built with **Next.js (App Router)**, **TypeScript (Strict Mode)**, **React Flow (`@xyflow/react`)**, **Tailwind CSS**, **Zustand**, **Framer Motion**, **React Hook Form**, **Zod**, **Lucide React**, and **Sonner**.

Crafted around a dark-first navy developer aesthetic (`#080D1A` canvas, `#0D1424` sidebar, `#111C30` cards, `#6366F1` primary indigo, `#8B5CF6` violet, and `#22D3EE` cyan accents) with optional Light Mode support, **CodeMap** delivers a multi-project architecture explorer with client-side persistence via `localStorage`—with zero backend, database, or external auth services.

---

## Table of Contents

- [Live Demo](#live-demo)
- [Screenshots & Preview](#screenshots--preview)
- [Key Highlights & Architecture Principles](#key-highlights--architecture-principles)
- [Tech Stack](#tech-stack)
- [Features Overview](#features-overview)
- [Project Structure](#project-structure)
- [Zustand Stores & Persistence](#zustand-stores--persistence)
- [Getting Started](#getting-started)
- [Author](#author)

---

## Live Demo

- **Live Preview:** [https://رابط_اللايف_ديمو_هنا.vercel.app](https://رابط_اللايف_ديمو_هنا.vercel.app)
- **GitHub Repository:** [https://github.com/mohammedkhames792/codemap-dependency-visualizer](https://github.com/mohammedkhames792/codemap-dependency-visualizer)
- **Demo Access:** Use the built-in **Demo Account** option on the Login screen to explore preloaded sample codebases immediately without manual sign-up.

---

## Screenshots & Preview

> Replace the image paths below once you add screenshots of your application (for example, inside `public/screenshots/`).

| Interactive Dependency Graph | Architecture Overview Dashboard |
| :---: | :---: |
| ![Dependency Graph](./public/screenshots/dependency-graph.png) | ![Architecture Overview](./public/screenshots/dashboard-overview.png) |

| Architecture Explorer Tree | Dependency Analysis & Insights |
| :---: | :---: |
| ![Architecture Explorer](./public/screenshots/architecture-explorer.png) | ![Dependency Analysis](./public/screenshots/dependency-analysis.png) |

---

## Key Highlights & Architecture Principles

- **100% Frontend & Browser-Persisted:** No backend server, no API routes, no database, and no external auth providers. All sessions, projects, graph node layouts, and analysis results persist locally in `localStorage`.
- **Interactive Graph Engine:** Powered by **React Flow (`@xyflow/react`)** with custom typed nodes (`Component`, `Page`, `Hook`, `Utility`, `Service`, `Type`, `Module`), edge dependency highlighting, MiniMap, layout switching, and persistent node coordinates.
- **Hydration-Safe State Management:** Modular Zustand stores (`persist` middleware with SSR-safe hydration guards) cleanly isolate Auth, Projects, Graph state, Architecture trees, Analysis metrics, and UI Preferences.
- **Strict TypeScript & Schema Validation:** End-to-end TypeScript models paired with `zod` schemas and `react-hook-form` for project forms, authentication flows, and workspace controls.

---

## Tech Stack

| Category | Technology | Purpose |
| :--- | :--- | :--- |
| **Framework** | Next.js (App Router) | Route structure, protected route guards, layout composition |
| **Language** | TypeScript (Strict Mode) | Type-safe graph models, AST-like structures, and store contracts |
| **Graph Visualization** | React Flow (`@xyflow/react`) | Interactive dependency nodes, directional edges, MiniMap, pan/zoom |
| **Styling** | Tailwind CSS | Dark-first navy design tokens, light/dark themes, responsive layout |
| **Global State** | Zustand (`persist`) | Domain stores and `localStorage` synchronization |
| **Forms & Validation** | React Hook Form + Zod | Form state, client-side validation, error messaging |
| **Icons & Motion** | Lucide React + Framer Motion | Node/file iconography, smooth transitions, panel micro-interactions |
| **Feedback** | Sonner | Toast notifications for project CRUD, graph resets, and auth events |

---

## Features Overview

### 1. Simulated Authentication & Route Protection
- **Auth Views:** Login, Register, and simulated Forgot Password flow with show/hide password toggles and **Remember Me** support.
- **Demo Account:** One-click demo login seeded with complete sample projects and dependency graphs.
- **Client Guards:** Unauthenticated users visiting workspace routes are redirected to Login; authenticated users visiting auth routes are redirected to the main dashboard.
- > **Security Note:** Authentication is strictly a **frontend simulation** stored in `localStorage` for portfolio demonstration—never use client-side credential storage for real production security.

### 2. Developer Workspace Shell & Overview Dashboard
- **Shell:** Collapsible sidebar, mobile navigation drawer, top bar with active project selector, global search, breadcrumb navigation, notifications, theme toggle (Dark / Light), and user profile dropdown.
- **Architecture Health Metrics:** Total Files, Total Dependencies, Total Modules, Circular Dependencies, Unused Dependencies, Most Connected Modules, and overall Project Health Score.
- **Visual Summaries:** Dependency Overview chart, Module Distribution breakdown, Recent Projects, Recent Analysis Activity, and Health Indicators.

### 3. Interactive Dependency Graph (`@xyflow/react`)
- **Typed Visual Nodes:** Distinct styling, color coding, and icons for **Components**, **Pages**, **Hooks**, **Utilities**, **Services**, **Types**, and **Modules**.
- **Graph Controls:** Zoom In/Out, Fit View, Pan, Drag & Reposition nodes, interactive MiniMap, and layout toggling.
- **Inspection & Filtering:** Click any node to highlight its direct edges and connected dependencies, open an interactive Node Details panel, search nodes by name, and filter by file type or dependency type.

### 4. Architecture Explorer
- **Hierarchical File Tree:** Expand and collapse nested folders with file-type badges and instant file/folder search.
- **Contextual Metadata:** Select any file to inspect metadata, direct imports/dependencies, dependent files (reverse dependencies), and jump directly between related modules.

### 5. Dependency Analysis & Code Insights
- **Structural Analysis:** Direct vs. indirect dependency tracing, dependency depth analysis, and module coupling indicators.
- **Issue Detection:** Automated detection of **circular dependencies** and **unused dependencies** across the active project graph.
- **Code Insights:** Interactive visual indicators for file statistics, dependency complexity, circular dependency warnings, and actionable refactoring suggestions.

### 6. Multi-Project Management
- **Full Project CRUD:** Create, edit, delete, duplicate, search, and filter software projects.
- **Isolated Project Workspaces:** Switching projects dynamically loads each project's dedicated dependency graph, file tree, and analysis metrics.

---

## Project Structure

```text
├── app/                  # Next.js App Router pages (auth routes & protected workspace routes)
├── components/           # Shared UI primitives, shell layout (Sidebar, Topbar, ProjectSelector)
├── features/             # Feature modules (graph, explorer, analysis, insights, projects, auth)
├── hooks/                # Custom hooks (hydration guards, graph helpers, debounce, media queries)
├── stores/               # Zustand stores (auth, project, graph, architecture, analysis, ui)
├── lib/                  # Graph layout algorithms, cycle detection utilities, mock project seeds
├── services/             # Local browser simulation services (no backend or external APIs)
├── types/                # Strict TypeScript interfaces for graph nodes, edges, trees, and metrics
├── constants/            # Routes, node type styles/icons, theme tokens, status thresholds
└── utils/                # Pure helper functions (tree traversal, formatting, filtering)
```

---

## Zustand Stores & Persistence

| Store | Responsibilities | Persisted in `localStorage` |
| :--- | :--- | :--- |
| **Authentication Store** | Session state, user profile, login/register/logout/demo access | Yes (Session & User Profile) |
| **Project Store** | Project list, active project selection, create/edit/delete/duplicate CRUD | Yes |
| **Graph Store** | React Flow nodes/edges, custom node positions, active layout, node/edge filters | Yes (Layout & Node Positions) |
| **Architecture Store** | Folder/file tree expansion state, selected file, search query | Optional / Derived per project |
| **Analysis Store** | Computed dependency depth, circular chains, unused modules, health score | Derived per active project |
| **UI Preferences Store** | Theme (`dark` / `light`), sidebar collapsed state, inspector panel preferences | Yes |

New users are automatically initialized with complete, realistic demo projects so every graph, explorer tree, and analysis view works out of the box and persists across browser refreshes.

---

## Getting Started

### Prerequisites
- **Node.js** (v18.18+ or v20+ recommended)
- **npm**, **pnpm**, or **yarn**

### Installation & Local Development

```bash
# 1. Clone the repository
git clone [https://github.com/mohammedkhames792/codemap-dependency-visualizer.git](https://github.com/mohammedkhames792/codemap-dependency-visualizer.git)

# 2. Navigate into the project directory
cd codemap-dependency-visualizer

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Quality Checks & Build

```bash
# Type-check with TypeScript
npx tsc --noEmit

# Run ESLint
npm run lint

# Build for production
npm run build
```

---

## Author

**Mohamed Khamis** — Front-End Developer

[![GitHub](https://img.shields.io/badge/GitHub-Account-181717?style=flat&logo=github)](https://github.com/mohammedkhames792)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Profile-0A66C2?style=flat&logo=linkedin)](https://www.linkedin.com/in/mohamed-khamis-b50485270/)
[![Portfolio](https://img.shields.io/badge/Portfolio-Website-0F172A?style=flat&logo=google-chrome)](https://رابط_موقعك_هنا.com)
```

================================================================================
📄 **src\App.tsx**
Size: 2.38 KB | Lines: 57
================================================================================

```tsx
import { useEffect } from "react";
import { HashRouter, Navigate, Route, Routes } from "react-router-dom";
import { Toaster } from "sonner";
import { GuestRoute, ProtectedRoute } from "@/app/routes";
import { AppShell } from "@/components/layout/AppShell";
import AnalysisPage from "@/features/analysis/AnalysisPage";
import ArchitecturePage from "@/features/architecture/ArchitecturePage";
import ForgotPasswordPage from "@/features/auth/ForgotPasswordPage";
import LoginPage from "@/features/auth/LoginPage";
import RegisterPage from "@/features/auth/RegisterPage";
import DashboardPage from "@/features/dashboard/DashboardPage";
import GraphPage from "@/features/graph/GraphPage";
import InsightsPage from "@/features/insights/InsightsPage";
import ProjectDetailPage from "@/features/projects/ProjectDetailPage";
import ProjectsPage from "@/features/projects/ProjectsPage";
import { useAuthStore } from "@/stores/authStore";
import { applyTheme, useUIStore } from "@/stores/uiStore";

export default function App() {
  const hydrate = useAuthStore((s) => s.hydrate);
  const theme = useUIStore((s) => s.theme);

  // Session restore happens after mount so server/client markup can never diverge.
  useEffect(() => {
    hydrate();
  }, [hydrate]);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  return (
    <HashRouter>
      <Toaster theme={theme} position="bottom-right" richColors closeButton toastOptions={{ style: { fontFamily: "var(--font-sans)" } }} />
      <Routes>
        <Route element={<GuestRoute />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        </Route>
        <Route element={<ProtectedRoute />}>
          <Route element={<AppShell />}>
            <Route index element={<DashboardPage />} />
            <Route path="/graph" element={<GraphPage />} />
            <Route path="/architecture" element={<ArchitecturePage />} />
            <Route path="/analysis" element={<AnalysisPage />} />
            <Route path="/insights" element={<InsightsPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/:id" element={<ProjectDetailPage />} />
          </Route>
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  );
}

```

================================================================================
📄 **src\app\routes.tsx**
Size: 1.13 KB | Lines: 32
================================================================================

```tsx
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuthStore } from "@/stores/authStore";
import { BrandMark } from "@/components/layout/Brand";

function Splash() {
  return (
    <div className="flex h-dvh items-center justify-center bg-app">
      <div className="flex flex-col items-center gap-4">
        <BrandMark className="h-12 w-12 animate-pulse" />
        <p className="text-xs text-subtle">Restoring session…</p>
      </div>
    </div>
  );
}

/** Only authenticated users may enter; everyone else is sent to /login and returned afterwards. */
export function ProtectedRoute() {
  const status = useAuthStore((s) => s.status);
  const location = useLocation();
  if (status === "loading") return <Splash />;
  if (status === "unauthenticated") return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  return <Outlet />;
}

/** Auth screens are hidden from signed-in users. */
export function GuestRoute() {
  const status = useAuthStore((s) => s.status);
  if (status === "loading") return <Splash />;
  if (status === "authenticated") return <Navigate to="/" replace />;
  return <Outlet />;
}

```

================================================================================
📄 **src\components\charts\charts.tsx**
Size: 9.29 KB | Lines: 216
================================================================================

```tsx
import { motion } from "framer-motion";
import { useId, useState, type ReactNode } from "react";
import { scoreColor } from "@/utils/helpers";

/* Lightweight, dependency-free SVG charts. */

export function ScoreRing({ score, size = 120, stroke = 10, label }: { score: number; size?: number; stroke?: number; label?: string }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const color = scoreColor(score);
  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--line)" strokeWidth={stroke} />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          animate={{ strokeDashoffset: c * (1 - score / 100) }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-semibold tabular-nums text-fg" style={{ fontSize: size * 0.28 }}>
          {score}
        </span>
        {label && <span className="text-[10px] uppercase tracking-wider text-subtle">{label}</span>}
      </div>
    </div>
  );
}

export interface Slice {
  label: string;
  value: number;
  color: string;
}

export function DonutChart({ data, size = 170, centerValue, centerLabel }: { data: Slice[]; size?: number; centerValue?: ReactNode; centerLabel?: string }) {
  const [hover, setHover] = useState<string | null>(null);
  const total = data.reduce((s, d) => s + d.value, 0) || 1;
  const stroke = 22;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  let offset = 0;
  const active = data.find((d) => d.label === hover);
  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--line)" strokeWidth={stroke} opacity={0.4} />
        {data.map((d) => {
          const len = (d.value / total) * c;
          const el = (
            <circle
              key={d.label}
              cx={size / 2}
              cy={size / 2}
              r={r}
              fill="none"
              stroke={d.color}
              strokeWidth={hover === d.label ? stroke + 4 : stroke}
              strokeDasharray={`${Math.max(0, len - 2)} ${c - Math.max(0, len - 2)}`}
              strokeDashoffset={-offset}
              style={{ transition: "stroke-width .15s", cursor: "pointer", opacity: hover && hover !== d.label ? 0.45 : 1 }}
              onMouseEnter={() => setHover(d.label)}
              onMouseLeave={() => setHover(null)}
            />
          );
          offset += len;
          return el;
        })}
      </svg>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="text-2xl font-semibold tabular-nums text-fg">{active ? active.value : centerValue}</span>
        <span className="max-w-[90px] truncate text-[10px] uppercase tracking-wider text-subtle">{active ? active.label : centerLabel}</span>
      </div>
    </div>
  );
}

export function AreaChart({ values, labels, color = "#6366F1", height = 160, min = 0, max = 100 }: { values: number[]; labels?: string[]; color?: string; height?: number; min?: number; max?: number }) {
  const id = useId();
  const [hover, setHover] = useState<number | null>(null);
  const w = 100;
  const pts = values.map((v, i) => ({ x: values.length === 1 ? 50 : (i / (values.length - 1)) * w, y: height - ((v - min) / (max - min || 1)) * (height - 16) - 8 }));
  const line = pts.map((p, i) => `${i ? "L" : "M"}${p.x},${p.y}`).join(" ");
  const area = `${line} L${w},${height} L0,${height} Z`;
  return (
    <div className="relative w-full" style={{ height }}>
      <svg viewBox={`0 0 ${w} ${height}`} preserveAspectRatio="none" className="h-full w-full overflow-visible">
        <defs>
          <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity={0.35} />
            <stop offset="100%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75].map((g) => (
          <line key={g} x1={0} x2={w} y1={height * g} y2={height * g} stroke="var(--line)" strokeWidth={0.4} vectorEffect="non-scaling-stroke" strokeDasharray="3 3" />
        ))}
        <path d={area} fill={`url(#${id})`} />
        <path d={line} fill="none" stroke={color} strokeWidth={2} vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
      </svg>
      <div className="absolute inset-0 flex">
        {pts.map((p, i) => (
          <div key={i} className="relative flex-1" onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}>
            {hover === i && (
              <>
                <span className="absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-card" style={{ left: "50%", top: p.y, background: color }} />
                <span className="absolute -top-1 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-line bg-elevated px-2 py-1 text-[11px] text-fg shadow">
                  {labels?.[i] ? `${labels[i]} · ` : ""}
                  <b>{values[i]}</b>
                </span>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export interface BarItem {
  label: string;
  value: number;
  color: string;
  sub?: string;
  onClick?: () => void;
}

export function BarList({ items, max }: { items: BarItem[]; max?: number }) {
  const top = max ?? Math.max(1, ...items.map((i) => i.value));
  return (
    <ul className="space-y-2.5">
      {items.map((item) => {
        const body = (
          <>
            <div className="mb-1 flex items-baseline justify-between gap-3 text-xs">
              <span className="truncate font-medium text-fg">{item.label}</span>
              <span className="shrink-0 tabular-nums text-muted">{item.sub ?? item.value}</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-line/70">
              <motion.div className="h-full rounded-full" style={{ background: item.color }} initial={{ width: 0 }} animate={{ width: `${(item.value / top) * 100}%` }} transition={{ duration: 0.6, ease: "easeOut" }} />
            </div>
          </>
        );
        return (
          <li key={item.label}>
            {item.onClick ? (
              <button onClick={item.onClick} className="block w-full rounded-md text-left transition-opacity hover:opacity-80">
                {body}
              </button>
            ) : (
              body
            )}
          </li>
        );
      })}
    </ul>
  );
}

export interface ColumnGroup {
  label: string;
  segments: Array<{ value: number; color: string; name: string }>;
}

export function StackedColumns({ data, height = 180 }: { data: ColumnGroup[]; height?: number }) {
  const [hover, setHover] = useState<number | null>(null);
  const max = Math.max(1, ...data.map((d) => d.segments.reduce((s, x) => s + x.value, 0)));
  return (
    <div className="flex items-end gap-2 sm:gap-3" style={{ height: height + 22 }}>
      {data.map((d, i) => {
        const total = d.segments.reduce((s, x) => s + x.value, 0);
        return (
          <div key={d.label} className="relative flex flex-1 flex-col items-center justify-end gap-1.5" onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}>
            {hover === i && (
              <div className="absolute bottom-full z-10 mb-1 whitespace-nowrap rounded-md border border-line bg-elevated px-2 py-1.5 text-[11px] shadow-lg">
                <div className="mb-0.5 font-semibold text-fg">{d.label} · {total}</div>
                {d.segments.filter((s) => s.value > 0).map((s) => (
                  <div key={s.name} className="flex items-center gap-1.5 text-muted">
                    <span className="h-2 w-2 rounded-sm" style={{ background: s.color }} />
                    {s.name}: {s.value}
                  </div>
                ))}
              </div>
            )}
            <div className="flex w-full max-w-10 flex-col-reverse overflow-hidden rounded-md" style={{ height: (total / max) * height }}>
              {d.segments.map((s) => (
                <motion.div key={s.name} style={{ background: s.color }} initial={{ height: 0 }} animate={{ height: `${total ? (s.value / total) * 100 : 0}%` }} transition={{ duration: 0.5 }} />
              ))}
            </div>
            <span className="max-w-full truncate text-[10px] text-subtle">{d.label}</span>
          </div>
        );
      })}
    </div>
  );
}

export function Sparkbars({ values, color = "#6366F1", height = 48 }: { values: number[]; color?: string; height?: number }) {
  const max = Math.max(1, ...values);
  return (
    <div className="flex items-end gap-1" style={{ height }}>
      {values.map((v, i) => (
        <div key={i} className="flex-1 rounded-sm" style={{ height: `${Math.max(6, (v / max) * 100)}%`, background: color, opacity: 0.35 + 0.65 * (v / max) }} />
      ))}
    </div>
  );
}

```

================================================================================
📄 **src\components\layout\AppShell.tsx**
Size: 2.25 KB | Lines: 59
================================================================================

```tsx
import { Menu } from "lucide-react";
import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { useAnalysisStore } from "@/stores/analysisStore";
import { useProjectStore } from "@/stores/projectStore";
import { useUIStore } from "@/stores/uiStore";
import { BrandMark } from "./Brand";
import { Breadcrumbs } from "./Breadcrumbs";
import { GlobalSearch, GlobalSearchTrigger } from "./GlobalSearch";
import { ProjectSelector } from "./ProjectSelector";
import { DesktopSidebar, MobileSidebar } from "./Sidebar";
import { NotificationsMenu, ProfileMenu, ThemeToggle } from "./TopBarMenus";

export function AppShell() {
  const setMobileNav = useUIStore((s) => s.setMobileNav);
  const { pathname } = useLocation();

  useEffect(() => {
    // Seed the analysis history once, using whatever projects are currently stored.
    useAnalysisStore.getState().seedIfNeeded(useProjectStore.getState().projects);
  }, []);

  useEffect(() => {
    setMobileNav(false);
  }, [pathname, setMobileNav]);

  return (
    <div className="flex h-dvh overflow-hidden bg-app text-fg">
      <DesktopSidebar />
      <MobileSidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 shrink-0 items-center gap-2 border-b border-line bg-sidebar/80 px-3 backdrop-blur sm:gap-3 sm:px-4">
          <button onClick={() => setMobileNav(true)} aria-label="Open menu" className="flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-card text-muted lg:hidden">
            <Menu className="h-4 w-4" />
          </button>
          <BrandMark className="h-7 w-7 shrink-0 sm:hidden" />
          <div className="hidden sm:block">
            <ProjectSelector />
          </div>
          <GlobalSearchTrigger />
          <div className="ml-auto flex shrink-0 items-center gap-2">
            <NotificationsMenu />
            <ThemeToggle />
            <ProfileMenu />
          </div>
        </header>
        <div className="flex h-11 shrink-0 items-center border-b border-line bg-app px-3 sm:hidden">
          <ProjectSelector />
        </div>
        <Breadcrumbs />
        <main className="min-h-0 flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
      <GlobalSearch />
    </div>
  );
}

```

================================================================================
📄 **src\components\layout\Brand.tsx**
Size: 1.12 KB | Lines: 33
================================================================================

```tsx
import { cn } from "@/utils/cn";

export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={cn("h-8 w-8", className)} aria-hidden>
      <defs>
        <linearGradient id="brand-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6366F1" />
          <stop offset="100%" stopColor="#22D3EE" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="9" fill="url(#brand-g)" />
      <g stroke="#fff" strokeWidth="1.6" strokeLinecap="round" opacity="0.9">
        <path d="M9 10.5 16 16M16 16l7-5.5M16 16v7" />
      </g>
      <g fill="#fff">
        <circle cx="9" cy="10.5" r="2.4" />
        <circle cx="23" cy="10.5" r="2.4" />
        <circle cx="16" cy="16" r="2.8" />
        <circle cx="16" cy="23" r="2.4" />
      </g>
    </svg>
  );
}

export function BrandName({ className }: { className?: string }) {
  return (
    <span className={cn("text-[17px] font-semibold tracking-tight text-fg", className)}>
      Code<span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Map</span>
    </span>
  );
}

```

================================================================================
📄 **src\components\layout\Breadcrumbs.tsx**
Size: 1.46 KB | Lines: 39
================================================================================

```tsx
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

```

================================================================================
📄 **src\components\layout\GlobalSearch.tsx**
Size: 7.04 KB | Lines: 167
================================================================================

```tsx
import { AnimatePresence, motion } from "framer-motion";
import { CornerDownLeft, FolderGit2, Search } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { NAV_ITEMS } from "@/constants";
import { useArchitectureStore } from "@/stores/architectureStore";
import { useGraphStore } from "@/stores/graphStore";
import { useActiveProject, useProjectStore } from "@/stores/projectStore";
import { useUIStore } from "@/stores/uiStore";
import { cn } from "@/utils/cn";
import { KindIcon } from "../ui/primitives";
import type { ReactNode } from "react";

interface Result {
  id: string;
  group: string;
  label: string;
  hint: string;
  icon: ReactNode;
  run: () => void;
}

export function GlobalSearchTrigger() {
  const setOpen = useUIStore((s) => s.setSearchOpen);
  return (
    <button
      onClick={() => setOpen(true)}
      className="flex h-9 min-w-0 flex-1 items-center gap-2 rounded-lg border border-line bg-card px-3 text-sm text-subtle transition-colors hover:border-primary/50 md:max-w-md"
      aria-label="Open global search"
    >
      <Search className="h-4 w-4 shrink-0" />
      <span className="flex-1 truncate text-left">Search files, projects, pages…</span>
      <kbd className="hidden rounded border border-line bg-app px-1.5 py-0.5 font-mono text-[10px] text-muted sm:block">⌘K</kbd>
    </button>
  );
}

export function GlobalSearch() {
  const open = useUIStore((s) => s.searchOpen);
  const setOpen = useUIStore((s) => s.setSearchOpen);
  const navigate = useNavigate();
  const project = useActiveProject();
  const projects = useProjectStore((s) => s.projects);
  const setActive = useProjectStore((s) => s.setActive);
  const selectFile = useArchitectureStore((s) => s.select);
  const selectNode = useGraphStore((s) => s.select);
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(!useUIStore.getState().searchOpen);
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setOpen]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setCursor(0);
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  const results = useMemo<Result[]>(() => {
    const q = query.trim().toLowerCase();
    const close = () => setOpen(false);
    const out: Result[] = [];
    NAV_ITEMS.filter((n) => !q || n.label.toLowerCase().includes(q)).forEach((n) =>
      out.push({ id: `nav-${n.to}`, group: "Pages", label: n.label, hint: "Go to", icon: <n.icon className="h-4 w-4 text-primary" />, run: () => { close(); navigate(n.to); } })
    );
    projects
      .filter((p) => !q || p.name.toLowerCase().includes(q) || p.tags.some((t) => t.includes(q)))
      .slice(0, 5)
      .forEach((p) =>
        out.push({ id: `proj-${p.id}`, group: "Projects", label: p.name, hint: p.framework, icon: <FolderGit2 className="h-4 w-4 text-secondary" />, run: () => { close(); setActive(p.id); selectNode(null); navigate("/"); } })
      );
    if (project && q) {
      project.files
        .filter((f) => f.path.toLowerCase().includes(q))
        .slice(0, 8)
        .forEach((f) =>
          out.push({ id: `file-${f.id}`, group: "Files", label: f.name, hint: f.path.replace(/\/[^/]+$/, ""), icon: <KindIcon kind={f.kind} size={22} />, run: () => { close(); selectFile(project.id, f.id); selectNode(f.id); navigate("/architecture"); } })
        );
    }
    return out;
  }, [query, projects, project, navigate, setActive, selectFile, selectNode, setOpen]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setCursor((c) => Math.min(results.length - 1, c + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setCursor((c) => Math.max(0, c - 1));
    } else if (e.key === "Enter") {
      results[cursor]?.run();
    }
  };

  let lastGroup = "";
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[90] flex items-start justify-center px-3 pt-[10vh]">
          <motion.div className="absolute inset-0 bg-black/60 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} />
          <motion.div
            role="dialog"
            aria-label="Global search"
            className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-line bg-card shadow-2xl"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.15 }}
          >
            <div className="flex items-center gap-3 border-b border-line px-4">
              <Search className="h-4 w-4 text-subtle" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setCursor(0);
                }}
                onKeyDown={onKeyDown}
                placeholder={project ? `Search ${project.name} files, projects, pages…` : "Search projects and pages…"}
                className="h-12 flex-1 bg-transparent text-sm text-fg placeholder:text-subtle focus:outline-none"
              />
              <kbd className="rounded border border-line px-1.5 py-0.5 font-mono text-[10px] text-muted">ESC</kbd>
            </div>
            <div className="max-h-[50vh] overflow-y-auto p-2">
              {results.length === 0 && <p className="px-3 py-10 text-center text-sm text-muted">No results for “{query}”.</p>}
              {results.map((r, i) => {
                const header = r.group !== lastGroup;
                lastGroup = r.group;
                return (
                  <div key={r.id}>
                    {header && <p className="px-3 pb-1 pt-2 text-[10px] font-semibold uppercase tracking-widest text-subtle">{r.group}</p>}
                    <button
                      onMouseEnter={() => setCursor(i)}
                      onClick={r.run}
                      className={cn("flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left", cursor === i ? "bg-primary/12" : "hover:bg-elevated")}
                    >
                      {r.icon}
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm text-fg">{r.label}</span>
                      </span>
                      <span className="max-w-[45%] truncate font-mono text-[11px] text-subtle">{r.hint}</span>
                      {cursor === i && <CornerDownLeft className="h-3.5 w-3.5 text-muted" />}
                    </button>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

```

================================================================================
📄 **src\components\layout\NoProjectState.tsx**
Size: 843 B | Lines: 23
================================================================================

```tsx
import { FolderPlus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useProjectStore } from "@/stores/projectStore";
import { EmptyState } from "../ui/primitives";

export function NoProjectState() {
  const navigate = useNavigate();
  const restoreDemo = useProjectStore((s) => s.restoreDemo);
  return (
    <div className="mx-auto max-w-xl p-6 pt-16">
      <EmptyState
        icon={FolderPlus}
        title="No project selected"
        description="Create a project or restore the demo projects to start exploring dependencies."
        action={{ label: "Restore demo projects", onClick: restoreDemo }}
      />
      <button onClick={() => navigate("/projects?new=1")} className="mx-auto mt-4 block text-sm text-primary hover:underline">
        or create a new project
      </button>
    </div>
  );
}

```

================================================================================
📄 **src\components\layout\ProjectSelector.tsx**
Size: 3.78 KB | Lines: 91
================================================================================

```tsx
import { Check, ChevronsUpDown, FolderGit2, Plus, Settings2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { getAnalysis } from "@/hooks/useProjectData";
import { useAnalysisStore } from "@/stores/analysisStore";
import { useGraphStore } from "@/stores/graphStore";
import { useActiveProject, useProjectStore } from "@/stores/projectStore";
import { cn } from "@/utils/cn";
import { scoreColor } from "@/utils/helpers";
import { Popover } from "../ui/Popover";

export function ProjectSelector() {
  const navigate = useNavigate();
  const active = useActiveProject();
  const projects = useProjectStore((s) => s.projects);
  const setActive = useProjectStore((s) => s.setActive);
  const selectNode = useGraphStore((s) => s.select);
  const hubThreshold = useAnalysisStore((s) => s.hubThreshold);

  return (
    <Popover
      align="left"
      panelClassName="w-72"
      trigger={({ toggle, open }) => (
        <button
          onClick={toggle}
          aria-expanded={open}
          className="flex h-9 max-w-[200px] items-center gap-2 rounded-lg border border-line bg-card px-2.5 text-sm text-fg transition-colors hover:border-primary/50 sm:max-w-[240px]"
        >
          <FolderGit2 className="h-4 w-4 shrink-0 text-primary" />
          <span className="truncate font-medium">{active?.name ?? "No project"}</span>
          <ChevronsUpDown className="h-3.5 w-3.5 shrink-0 text-subtle" />
        </button>
      )}
    >
      {(close) => (
        <div className="p-1.5">
          <p className="px-2.5 pb-1 pt-1.5 text-[10px] font-semibold uppercase tracking-widest text-subtle">Switch project</p>
          <div className="max-h-72 overflow-y-auto">
            {projects.length === 0 && <p className="px-3 py-4 text-center text-xs text-muted">No projects yet.</p>}
            {projects.map((p) => {
              const score = getAnalysis(p, hubThreshold).healthScore;
              return (
                <button
                  key={p.id}
                  onClick={() => {
                    setActive(p.id);
                    selectNode(null);
                    toast.success(`Switched to ${p.name}`);
                    close();
                  }}
                  className={cn("flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-left hover:bg-elevated", p.id === active?.id && "bg-elevated")}
                >
                  <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: scoreColor(score) }} />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium text-fg">{p.name}</span>
                    <span className="block text-[11px] text-muted">
                      {p.framework} · {p.files.length} files
                    </span>
                  </span>
                  {p.id === active?.id && <Check className="h-4 w-4 text-primary" />}
                </button>
              );
            })}
          </div>
          <div className="mt-1 border-t border-line pt-1">
            <button
              onClick={() => {
                close();
                navigate("/projects?new=1");
              }}
              className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-sm text-muted hover:bg-elevated hover:text-fg"
            >
              <Plus className="h-4 w-4" /> New project
            </button>
            <button
              onClick={() => {
                close();
                navigate("/projects");
              }}
              className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-sm text-muted hover:bg-elevated hover:text-fg"
            >
              <Settings2 className="h-4 w-4" /> Manage projects
            </button>
          </div>
        </div>
      )}
    </Popover>
  );
}

```

================================================================================
📄 **src\components\layout\Sidebar.tsx**
Size: 6.07 KB | Lines: 145
================================================================================

```tsx
import { AnimatePresence, motion } from "framer-motion";
import { PanelLeftClose, PanelLeftOpen, X } from "lucide-react";
import { NavLink } from "react-router-dom";
import { NAV_ITEMS } from "@/constants";
import { useAnalysis } from "@/hooks/useProjectData";
import { useActiveProject } from "@/stores/projectStore";
import { useUIStore } from "@/stores/uiStore";
import { cn } from "@/utils/cn";
import { scoreColor } from "@/utils/helpers";
import { BrandMark, BrandName } from "./Brand";

function SidebarContent({ collapsed, onNavigate }: { collapsed: boolean; onNavigate?: () => void }) {
  const project = useActiveProject();
  const analysis = useAnalysis(project);

  return (
    <div className="flex h-full flex-col">
      <nav className="flex-1 space-y-1 px-3 py-4" aria-label="Primary">
        {!collapsed && <p className="mb-2 px-2 text-[10px] font-semibold uppercase tracking-widest text-subtle">Workspace</p>}
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={onNavigate}
            title={collapsed ? item.label : undefined}
            className={({ isActive }) =>
              cn(
                "group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                collapsed && "justify-center px-0",
                isActive ? "bg-primary/12 text-fg" : "text-muted hover:bg-elevated hover:text-fg"
              )
            }
          >
            {({ isActive }) => (
              <>
                {isActive && <span className="absolute inset-y-2 left-0 w-0.5 rounded-full bg-primary" />}
                <item.icon className={cn("h-[18px] w-[18px] shrink-0", isActive ? "text-primary" : "text-subtle group-hover:text-muted")} />
                {!collapsed && <span className="truncate">{item.label}</span>}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {project && analysis && (
        <div className="p-3">
          {collapsed ? (
            <div
              className="mx-auto flex h-10 w-10 items-center justify-center rounded-lg border border-line text-xs font-semibold tabular-nums"
              style={{ color: scoreColor(analysis.healthScore) }}
              title={`${project.name} · health ${analysis.healthScore}`}
            >
              {analysis.healthScore}
            </div>
          ) : (
            <div className="rounded-xl border border-line bg-gradient-to-br from-primary/10 to-transparent p-3">
              <p className="text-[10px] font-semibold uppercase tracking-widest text-subtle">Active project</p>
              <p className="mt-1 truncate text-sm font-semibold text-fg">{project.name}</p>
              <div className="mt-2 flex items-center gap-2">
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-line">
                  <div className="h-full rounded-full" style={{ width: `${analysis.healthScore}%`, background: scoreColor(analysis.healthScore) }} />
                </div>
                <span className="text-xs font-semibold tabular-nums" style={{ color: scoreColor(analysis.healthScore) }}>
                  {analysis.healthScore}
                </span>
              </div>
              <p className="mt-1.5 text-[11px] text-muted">
                {analysis.totals.files} files · {analysis.cycles.length} cycles
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function DesktopSidebar() {
  const collapsed = useUIStore((s) => s.sidebarCollapsed);
  const toggle = useUIStore((s) => s.toggleSidebar);
  return (
    <aside
      className={cn(
        "hidden shrink-0 flex-col border-r border-line bg-sidebar transition-[width] duration-200 lg:flex",
        collapsed ? "w-[72px]" : "w-64"
      )}
    >
      <div className={cn("flex h-14 shrink-0 items-center border-b border-line px-4", collapsed ? "justify-center" : "justify-between")}>
        <div className="flex items-center gap-2.5">
          <BrandMark />
          {!collapsed && <BrandName />}
        </div>
        {!collapsed && (
          <button onClick={toggle} aria-label="Collapse sidebar" className="rounded-md p-1.5 text-subtle hover:bg-elevated hover:text-fg">
            <PanelLeftClose className="h-4 w-4" />
          </button>
        )}
      </div>
      <div className="min-h-0 flex-1">
        <SidebarContent collapsed={collapsed} />
      </div>
      {collapsed && (
        <button onClick={toggle} aria-label="Expand sidebar" className="mx-auto mb-3 rounded-md p-2 text-subtle hover:bg-elevated hover:text-fg">
          <PanelLeftOpen className="h-4 w-4" />
        </button>
      )}
    </aside>
  );
}

export function MobileSidebar() {
  const open = useUIStore((s) => s.mobileNavOpen);
  const setOpen = useUIStore((s) => s.setMobileNav);
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[70] lg:hidden">
          <motion.div className="absolute inset-0 bg-black/60 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} />
          <motion.aside
            className="absolute inset-y-0 left-0 flex w-72 max-w-[85vw] flex-col border-r border-line bg-sidebar"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "tween", duration: 0.2 }}
          >
            <div className="flex h-14 items-center justify-between border-b border-line px-4">
              <div className="flex items-center gap-2.5">
                <BrandMark />
                <BrandName />
              </div>
              <button onClick={() => setOpen(false)} aria-label="Close menu" className="rounded-md p-1.5 text-muted hover:bg-elevated">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto">
              <SidebarContent collapsed={false} onNavigate={() => setOpen(false)} />
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

```

================================================================================
📄 **src\components\layout\TopBarMenus.tsx**
Size: 6.24 KB | Lines: 140
================================================================================

```tsx
import { Bell, Building2, FolderKanban, LogOut, Moon, Sun, Trash2, CheckCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useAuthStore } from "@/stores/authStore";
import { useUIStore } from "@/stores/uiStore";
import { cn } from "@/utils/cn";
import { initials, timeAgo } from "@/utils/helpers";
import { Popover } from "../ui/Popover";

const TONES = { info: "#22D3EE", success: "#10B981", warning: "#F59E0B", danger: "#EF4444" } as const;

export function ThemeToggle() {
  const theme = useUIStore((s) => s.theme);
  const toggle = useUIStore((s) => s.toggleTheme);
  return (
    <button
      onClick={toggle}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
      className="flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-card text-muted transition-colors hover:text-fg"
    >
      {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
}

export function NotificationsMenu() {
  const notifications = useUIStore((s) => s.notifications);
  const markRead = useUIStore((s) => s.markRead);
  const markAll = useUIStore((s) => s.markAllRead);
  const clear = useUIStore((s) => s.clearNotifications);
  const unread = notifications.filter((n) => !n.read).length;

  return (
    <Popover
      panelClassName="w-[min(92vw,22rem)]"
      trigger={({ toggle }) => (
        <button onClick={toggle} aria-label="Notifications" className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-card text-muted transition-colors hover:text-fg">
          <Bell className="h-4 w-4" />
          {unread > 0 && (
            <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-danger px-1 text-[10px] font-semibold text-white">{unread}</span>
          )}
        </button>
      )}
    >
      {() => (
        <div>
          <div className="flex items-center justify-between border-b border-line px-4 py-3">
            <p className="text-sm font-semibold text-fg">Notifications</p>
            <div className="flex gap-1">
              <button onClick={markAll} aria-label="Mark all read" title="Mark all read" className="rounded-md p-1.5 text-muted hover:bg-elevated hover:text-fg">
                <CheckCheck className="h-4 w-4" />
              </button>
              <button onClick={clear} aria-label="Clear all" title="Clear all" className="rounded-md p-1.5 text-muted hover:bg-elevated hover:text-danger">
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
          <div className="max-h-80 overflow-y-auto">
            {notifications.length === 0 ? (
              <p className="px-4 py-10 text-center text-sm text-muted">You're all caught up.</p>
            ) : (
              notifications.map((n) => (
                <button key={n.id} onClick={() => markRead(n.id)} className={cn("flex w-full gap-3 border-b border-line/60 px-4 py-3 text-left last:border-0 hover:bg-elevated", !n.read && "bg-primary/5")}>
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full" style={{ background: n.read ? "var(--line)" : TONES[n.tone] }} />
                  <span className="min-w-0">
                    <span className="block text-sm font-medium text-fg">{n.title}</span>
                    <span className="block text-xs text-muted">{n.body}</span>
                    <span className="mt-1 block text-[11px] text-subtle">{timeAgo(n.at)}</span>
                  </span>
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </Popover>
  );
}

export function ProfileMenu() {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const navigate = useNavigate();
  if (!user) return null;

  return (
    <Popover
      panelClassName="w-64"
      trigger={({ toggle }) => (
        <button onClick={toggle} aria-label="Account menu" className="flex h-9 items-center gap-2 rounded-lg border border-line bg-card pl-1 pr-1 text-sm transition-colors hover:border-primary/50 sm:pr-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-md text-[11px] font-semibold text-white" style={{ background: user.avatarColor }}>
            {initials(user.name)}
          </span>
          <span className="hidden max-w-[110px] truncate font-medium text-fg sm:block">{user.name.split(" ")[0]}</span>
        </button>
      )}
    >
      {(close) => (
        <div>
          <div className="flex items-center gap-3 border-b border-line p-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-sm font-semibold text-white" style={{ background: user.avatarColor }}>
              {initials(user.name)}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-fg">{user.name}</p>
              <p className="truncate text-xs text-muted">{user.email}</p>
            </div>
          </div>
          <div className="space-y-1.5 border-b border-line px-4 py-3 text-xs text-muted">
            <p className="flex items-center gap-2"><Building2 className="h-3.5 w-3.5 text-subtle" /> {user.company} · {user.role}</p>
            <p className="text-subtle">Member since {new Date(user.createdAt).toLocaleDateString(undefined, { month: "short", year: "numeric" })}</p>
          </div>
          <div className="p-1.5">
            <button
              onClick={() => {
                close();
                navigate("/projects");
              }}
              className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-sm text-muted hover:bg-elevated hover:text-fg"
            >
              <FolderKanban className="h-4 w-4" /> My projects
            </button>
            <button
              onClick={() => {
                close();
                logout();
                toast.success("Signed out");
                navigate("/login");
              }}
              className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-sm text-danger hover:bg-danger/10"
            >
              <LogOut className="h-4 w-4" /> Sign out
            </button>
          </div>
        </div>
      )}
    </Popover>
  );
}

```

================================================================================
📄 **src\components\shared\FileDetails.tsx**
Size: 4.08 KB | Lines: 93
================================================================================

```tsx
import { AlertTriangle, ArrowDownToLine, ArrowUpFromLine } from "lucide-react";
import { couplingLevel } from "@/lib/analysis";
import type { CodeFile, NodeMetrics } from "@/types";
import { timeAgo } from "@/utils/helpers";
import { KindIcon } from "../ui/primitives";

export function FileMetaGrid({ file, metrics }: { file: CodeFile; metrics?: NodeMetrics }) {
  const tiles: Array<[string, string]> = [
    ["Lines", String(file.loc)],
    ["Size", `${file.sizeKb.toFixed(1)} KB`],
    ["Complexity", String(file.complexity)],
    ["Depth", metrics ? String(metrics.depth) : "—"],
    ["Modified", timeAgo(file.lastModified)],
    ["Author", file.author.split(" ")[0]],
  ];
  return (
    <div className="grid grid-cols-3 gap-2">
      {tiles.map(([label, value]) => (
        <div key={label} className="rounded-lg border border-line bg-app/50 px-2.5 py-2">
          <p className="text-[10px] uppercase tracking-wider text-subtle">{label}</p>
          <p className="mt-0.5 truncate text-sm font-semibold tabular-nums text-fg">{value}</p>
        </div>
      ))}
    </div>
  );
}

export function CouplingMeter({ metrics }: { metrics: NodeMetrics }) {
  const level = couplingLevel(metrics.coupling);
  return (
    <div className="rounded-lg border border-line bg-app/50 p-3">
      <div className="flex items-center justify-between text-xs">
        <span className="text-muted">Module coupling</span>
        <span className="font-semibold" style={{ color: level.color }}>
          {level.label} · {metrics.coupling}
        </span>
      </div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line">
        <div className="h-full rounded-full transition-all" style={{ width: `${metrics.coupling}%`, background: level.color }} />
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2 text-center text-[11px] text-muted">
        <span className="flex items-center justify-center gap-1"><ArrowDownToLine className="h-3 w-3" /> {metrics.fanIn} in</span>
        <span className="flex items-center justify-center gap-1"><ArrowUpFromLine className="h-3 w-3" /> {metrics.fanOut} out</span>
        <span>I = {metrics.instability.toFixed(2)}</span>
      </div>
      {metrics.inCycle && (
        <p className="mt-3 flex items-center gap-1.5 rounded-md bg-danger/10 px-2 py-1.5 text-[11px] text-danger">
          <AlertTriangle className="h-3 w-3 shrink-0" /> Part of a circular dependency
        </p>
      )}
    </div>
  );
}

interface FileListProps {
  files: Array<{ file: CodeFile; distance?: number }>;
  onSelect: (id: string) => void;
  empty: string;
  maxHeight?: string;
}

export function FileList({ files, onSelect, empty, maxHeight = "11rem" }: FileListProps) {
  if (files.length === 0) return <p className="rounded-lg border border-dashed border-line px-3 py-3 text-center text-xs text-subtle">{empty}</p>;
  return (
    <ul className="space-y-0.5 overflow-y-auto pr-1" style={{ maxHeight }}>
      {files.map(({ file, distance }) => (
        <li key={file.id}>
          <button onClick={() => onSelect(file.id)} className="flex w-full items-center gap-2.5 rounded-lg px-2 py-1.5 text-left transition-colors hover:bg-elevated">
            <KindIcon kind={file.kind} size={24} />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[13px] font-medium text-fg">{file.stem}</span>
              <span className="block truncate font-mono text-[10px] text-subtle">{file.path}</span>
            </span>
            {distance !== undefined && <span className="shrink-0 rounded bg-elevated px-1.5 py-0.5 text-[10px] text-muted">{distance} hops</span>}
          </button>
        </li>
      ))}
    </ul>
  );
}

export function Section({ title, count, children }: { title: string; count?: number; children: React.ReactNode }) {
  return (
    <section>
      <h4 className="mb-2 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-subtle">
        {title}
        {count !== undefined && <span className="rounded-full bg-elevated px-1.5 py-px text-[10px] font-medium text-muted">{count}</span>}
      </h4>
      {children}
    </section>
  );
}

```

================================================================================
📄 **src\components\ui\Button.tsx**
Size: 1.78 KB | Lines: 49
================================================================================

```tsx
import { Loader2 } from "lucide-react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/utils/cn";

type Variant = "primary" | "secondary" | "ghost" | "outline" | "danger";
type Size = "sm" | "md" | "lg" | "icon";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  icon?: ReactNode;
}

const variants: Record<Variant, string> = {
  primary:
    "bg-gradient-to-b from-primary to-[#5457e0] text-white shadow-[0_1px_0_rgb(255_255_255/0.18)_inset,0_6px_16px_-6px_rgb(99_102_241/0.7)] hover:brightness-110",
  secondary: "bg-elevated text-fg border border-line hover:border-primary/50",
  ghost: "text-muted hover:text-fg hover:bg-elevated",
  outline: "border border-line text-fg hover:bg-elevated",
  danger: "bg-danger/10 text-danger border border-danger/30 hover:bg-danger/20",
};

const sizes: Record<Size, string> = {
  sm: "h-8 px-3 text-xs gap-1.5 rounded-lg",
  md: "h-10 px-4 text-sm gap-2 rounded-lg",
  lg: "h-11 px-5 text-sm gap-2 rounded-xl",
  icon: "h-9 w-9 rounded-lg justify-center",
};

export function Button({ variant = "primary", size = "md", loading, icon, className, children, disabled, type = "button", ...rest }: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={cn(
        "inline-flex shrink-0 items-center justify-center font-medium transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-50 active:scale-[0.98]",
        variants[variant],
        sizes[size],
        className
      )}
      {...rest}
    >
      {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : icon}
      {children}
    </button>
  );
}

```

================================================================================
📄 **src\components\ui\Card.tsx**
Size: 1.35 KB | Lines: 44
================================================================================

```tsx
import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/utils/cn";

export function Card({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("rounded-xl border border-line bg-card", className)} {...rest} />;
}

interface CardHeaderProps {
  title: string;
  subtitle?: string;
  action?: ReactNode;
  className?: string;
}

export function CardHeader({ title, subtitle, action, className }: CardHeaderProps) {
  return (
    <div className={cn("flex items-start justify-between gap-3 px-5 pt-4", className)}>
      <div className="min-w-0">
        <h3 className="text-sm font-semibold text-fg">{title}</h3>
        {subtitle && <p className="mt-0.5 text-xs text-muted">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

interface PageHeaderProps {
  title: string;
  description?: string;
  actions?: ReactNode;
}

export function PageHeader({ title, description, actions }: PageHeaderProps) {
  return (
    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-xl font-semibold tracking-tight text-fg sm:text-2xl">{title}</h1>
        {description && <p className="mt-1 max-w-2xl text-sm text-muted">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

```

================================================================================
📄 **src\components\ui\Input.tsx**
Size: 3.12 KB | Lines: 96
================================================================================

```tsx
import { forwardRef, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from "react";
import { cn } from "@/utils/cn";

const fieldBase =
  "w-full rounded-lg border bg-app/60 text-sm text-fg placeholder:text-subtle transition-colors focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary disabled:opacity-50";

interface FieldShellProps {
  label?: string;
  error?: string;
  hint?: string;
  htmlFor?: string;
  children: ReactNode;
  labelAside?: ReactNode;
}

export function FieldShell({ label, error, hint, htmlFor, children, labelAside }: FieldShellProps) {
  return (
    <div className="space-y-1.5">
      {label && (
        <div className="flex items-center justify-between">
          <label htmlFor={htmlFor} className="text-xs font-medium text-muted">
            {label}
          </label>
          {labelAside}
        </div>
      )}
      {children}
      {error ? (
        <p role="alert" className="text-xs text-danger">
          {error}
        </p>
      ) : (
        hint && <p className="text-xs text-subtle">{hint}</p>
      )}
    </div>
  );
}

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  leftIcon?: ReactNode;
  rightSlot?: ReactNode;
  labelAside?: ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, error, hint, leftIcon, rightSlot, labelAside, className, id, ...rest },
  ref
) {
  return (
    <FieldShell label={label} error={error} hint={hint} htmlFor={id} labelAside={labelAside}>
      <div className="relative">
        {leftIcon && <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-subtle">{leftIcon}</span>}
        <input
          ref={ref}
          id={id}
          aria-invalid={!!error}
          className={cn(fieldBase, "h-10 px-3", leftIcon && "pl-10", rightSlot && "pr-11", error ? "border-danger/70" : "border-line", className)}
          {...rest}
        />
        {rightSlot && <span className="absolute right-1.5 top-1/2 -translate-y-1/2">{rightSlot}</span>}
      </div>
    </FieldShell>
  );
});

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select({ label, error, className, id, children, ...rest }, ref) {
  return (
    <FieldShell label={label} error={error} htmlFor={id}>
      <select ref={ref} id={id} className={cn(fieldBase, "h-10 border-line px-3", className)} {...rest}>
        {children}
      </select>
    </FieldShell>
  );
});

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea({ label, error, className, id, ...rest }, ref) {
  return (
    <FieldShell label={label} error={error} htmlFor={id}>
      <textarea ref={ref} id={id} rows={3} className={cn(fieldBase, "resize-none px-3 py-2", error ? "border-danger/70" : "border-line", className)} {...rest} />
    </FieldShell>
  );
});

```

================================================================================
📄 **src\components\ui\Modal.tsx**
Size: 2.17 KB | Lines: 63
================================================================================

```tsx
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, type ReactNode } from "react";
import { cn } from "@/utils/cn";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
}

export function Modal({ open, onClose, title, description, children, className }: ModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[80] flex items-end justify-center p-0 sm:items-center sm:p-4">
          <motion.div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            className={cn(
              "relative max-h-[92dvh] w-full overflow-y-auto rounded-t-2xl border border-line bg-card p-5 shadow-2xl sm:max-w-lg sm:rounded-2xl sm:p-6",
              className
            )}
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.18 }}
          >
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <h2 className="text-base font-semibold text-fg">{title}</h2>
                {description && <p className="mt-1 text-sm text-muted">{description}</p>}
              </div>
              <button onClick={onClose} aria-label="Close" className="rounded-md p-1 text-muted hover:bg-elevated hover:text-fg">
                <X className="h-4 w-4" />
              </button>
            </div>
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

```

================================================================================
📄 **src\components\ui\Popover.tsx**
Size: 1.46 KB | Lines: 43
================================================================================

```tsx
import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useRef, useState, type ReactNode } from "react";
import { useClickOutside } from "@/hooks/useClickOutside";
import { cn } from "@/utils/cn";

interface PopoverProps {
  trigger: (state: { open: boolean; toggle: () => void }) => ReactNode;
  children: (close: () => void) => ReactNode;
  align?: "left" | "right";
  className?: string;
  panelClassName?: string;
}

export function Popover({ trigger, children, align = "right", className, panelClassName }: PopoverProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setOpen(false), []);
  useClickOutside(ref, close, open);

  return (
    <div ref={ref} className={cn("relative", className)}>
      {trigger({ open, toggle: () => setOpen((o) => !o) })}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.14 }}
            className={cn(
              "absolute top-full z-50 mt-2 min-w-56 rounded-xl border border-line bg-card shadow-2xl shadow-black/30",
              align === "right" ? "right-0" : "left-0",
              panelClassName
            )}
          >
            {children(close)}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

```

================================================================================
📄 **src\components\ui\primitives.tsx**
Size: 4.4 KB | Lines: 127
================================================================================

```tsx
import type { LucideIcon } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { NODE_KINDS } from "@/constants";
import type { NodeKind, Severity } from "@/types";
import { cn } from "@/utils/cn";
import { Button } from "./Button";

export function Badge({ color, children, className }: { color?: string; children: ReactNode; className?: string }) {
  const style: CSSProperties | undefined = color
    ? { color, backgroundColor: `color-mix(in srgb, ${color} 14%, transparent)`, borderColor: `color-mix(in srgb, ${color} 32%, transparent)` }
    : undefined;
  return (
    <span
      style={style}
      className={cn("inline-flex items-center gap-1 whitespace-nowrap rounded-md border border-line px-1.5 py-0.5 text-[11px] font-medium text-muted", className)}
    >
      {children}
    </span>
  );
}

export function KindBadge({ kind, className }: { kind: NodeKind; className?: string }) {
  const cfg = NODE_KINDS[kind];
  const Icon = cfg.icon;
  return (
    <Badge color={cfg.color} className={className}>
      <Icon className="h-3 w-3" />
      {cfg.label}
    </Badge>
  );
}

export function KindIcon({ kind, size = 28 }: { kind: NodeKind; size?: number }) {
  const cfg = NODE_KINDS[kind];
  const Icon = cfg.icon;
  return (
    <span
      className="inline-flex shrink-0 items-center justify-center rounded-lg"
      style={{ width: size, height: size, color: cfg.color, backgroundColor: `color-mix(in srgb, ${cfg.color} 15%, transparent)` }}
    >
      <Icon style={{ width: size * 0.55, height: size * 0.55 }} />
    </span>
  );
}

const SEVERITY: Record<Severity, { label: string; color: string }> = {
  critical: { label: "Critical", color: "#EF4444" },
  warning: { label: "Warning", color: "#F59E0B" },
  info: { label: "Info", color: "#22D3EE" },
};

export function SeverityBadge({ severity }: { severity: Severity }) {
  return <Badge color={SEVERITY[severity].color}>{SEVERITY[severity].label}</Badge>;
}

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn("skeleton", className)} />;
}

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description?: string;
  action?: { label: string; onClick: () => void };
  className?: string;
}

export function EmptyState({ icon: Icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div className={cn("flex flex-col items-center justify-center rounded-xl border border-dashed border-line px-6 py-12 text-center", className)}>
      <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
        <Icon className="h-6 w-6" />
      </span>
      <h3 className="text-sm font-semibold text-fg">{title}</h3>
      {description && <p className="mt-1 max-w-sm text-sm text-muted">{description}</p>}
      {action && (
        <Button className="mt-5" size="sm" onClick={action.onClick}>
          {action.label}
        </Button>
      )}
    </div>
  );
}

interface SegmentedProps<T extends string> {
  value: T;
  onChange: (v: T) => void;
  options: Array<{ value: T; label: string; icon?: LucideIcon }>;
  className?: string;
}

export function Segmented<T extends string>({ value, onChange, options, className }: SegmentedProps<T>) {
  return (
    <div className={cn("inline-flex rounded-lg border border-line bg-app/60 p-0.5", className)} role="tablist">
      {options.map((o) => (
        <button
          key={o.value}
          role="tab"
          aria-selected={value === o.value}
          onClick={() => onChange(o.value)}
          className={cn(
            "inline-flex items-center gap-1.5 whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
            value === o.value ? "bg-primary text-white shadow" : "text-muted hover:text-fg"
          )}
        >
          {o.icon && <o.icon className="h-3.5 w-3.5" />}
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn("relative h-5 w-9 shrink-0 rounded-full transition-colors", checked ? "bg-primary" : "bg-line")}
    >
      <span className={cn("absolute top-0.5 h-4 w-4 rounded-full bg-white transition-all", checked ? "left-[18px]" : "left-0.5")} />
    </button>
  );
}

```

================================================================================
📄 **src\constants\index.ts**
Size: 3.53 KB | Lines: 102
================================================================================

```typescript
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

```

================================================================================
📄 **src\features\analysis\AnalysisPage.tsx**
Size: 7.15 KB | Lines: 132
================================================================================

```tsx
import { GitBranch, Layers, Play, RefreshCw, Ruler, Waypoints } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { StackedColumns, ScoreRing } from "@/components/charts/charts";
import { NoProjectState } from "@/components/layout/NoProjectState";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader, PageHeader } from "@/components/ui/Card";
import { Segmented } from "@/components/ui/primitives";
import { useProjectData } from "@/hooks/useProjectData";
import { useRunAnalysis } from "@/hooks/useRunAnalysis";
import { useAnalysisStore, type AnalysisTab } from "@/stores/analysisStore";
import { useGraphStore } from "@/stores/graphStore";
import { scoreColor } from "@/utils/helpers";
import { StatCard } from "../dashboard/StatCard";
import { CyclesTab } from "./CyclesTab";
import { MetricsTable } from "./MetricsTable";
import { UnusedTab } from "./UnusedTab";

export default function AnalysisPage() {
  const { project, analysis } = useProjectData();
  const navigate = useNavigate();
  const tab = useAnalysisStore((s) => s.tab);
  const setTab = useAnalysisStore((s) => s.setTab);
  const hubThreshold = useAnalysisStore((s) => s.hubThreshold);
  const setHubThreshold = useAnalysisStore((s) => s.setHubThreshold);
  const ignored = useAnalysisStore((s) => s.ignoredCycles);
  const selectNode = useGraphStore((s) => s.select);
  const { run, running } = useRunAnalysis();

  if (!project || !analysis) return <NoProjectState />;

  const indirectTotal = Object.values(analysis.metrics).reduce((s, m) => s + (m.transitiveOut - m.fanOut), 0);
  const activeCycles = analysis.cycles.filter((c) => !ignored.includes(c.id)).length;
  const openInGraph = (id: string) => {
    selectNode(id);
    navigate("/graph");
  };
  const tabs: Array<{ value: AnalysisTab; label: string }> = [
    { value: "overview", label: "Overview" },
    { value: "cycles", label: `Cycles${analysis.cycles.length ? ` (${analysis.cycles.length})` : ""}` },
    { value: "dependencies", label: "Dependencies" },
    { value: "coupling", label: "Coupling" },
    { value: "unused", label: "Unused" },
  ];

  return (
    <div className="mx-auto max-w-[1500px] p-4 sm:p-6">
      <PageHeader
        title="Dependency analysis"
        description={`Static analysis of ${project.name}: direct and indirect dependencies, cycles, coupling and unused code.`}
        actions={
          <Button size="sm" loading={running} icon={<Play className="h-4 w-4" />} onClick={() => run(project)}>
            Re-run analysis
          </Button>
        }
      />

      <div className="mb-5 max-w-full overflow-x-auto pb-1">
        <Segmented value={tab} onChange={setTab} options={tabs} />
      </div>

      {tab === "overview" && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
            <StatCard label="Direct dependencies" value={analysis.totals.dependencies} icon={GitBranch} color="#6366F1" hint="Explicit import edges" />
            <StatCard label="Indirect dependencies" value={indirectTotal} icon={Waypoints} color="#8B5CF6" hint="Transitive pairs via other files" />
            <StatCard label="Active cycles" value={activeCycles} icon={RefreshCw} color={activeCycles ? "#EF4444" : "#10B981"} hint={`${analysis.cycles.length - activeCycles} acknowledged`} onClick={() => setTab("cycles")} />
            <StatCard label="Max dependency depth" value={analysis.maxDepth} icon={Layers} color="#22D3EE" hint="Longest chain below any file" />
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            <Card className="pb-5 lg:col-span-2">
              <CardHeader title="Dependency health score" subtitle="Weighted blend of five indicators" />
              <div className="flex flex-col gap-6 px-5 pt-5 sm:flex-row sm:items-center">
                <div className="flex justify-center"><ScoreRing score={analysis.healthScore} size={140} label="health" /></div>
                <ul className="grid flex-1 gap-3 sm:grid-cols-2">
                  {analysis.indicators.map((i) => (
                    <li key={i.key} className="rounded-lg border border-line bg-app/40 p-3">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-fg">{i.label}</span>
                        <span className="font-semibold tabular-nums" style={{ color: scoreColor(i.score) }}>{i.score}</span>
                      </div>
                      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line">
                        <div className="h-full rounded-full" style={{ width: `${i.score}%`, background: scoreColor(i.score) }} />
                      </div>
                      <p className="mt-2 text-[11px] text-muted">{i.detail}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </Card>

            <Card className="pb-5">
              <CardHeader title="Dependency depth" subtitle="Files by longest chain beneath them" />
              <div className="px-5 pt-4">
                <StackedColumns
                  height={150}
                  data={analysis.depthDistribution.map((count, depth) => ({
                    label: `L${depth}`,
                    segments: [{ name: "Files", value: count, color: depth > 6 ? "#EF4444" : depth > 4 ? "#F59E0B" : "#6366F1" }],
                  }))}
                />
                <p className="mt-3 text-xs text-muted">L0 files are leaves. Chains deeper than 6 levels are flagged.</p>
              </div>
            </Card>
          </div>

          <Card className="p-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/12 text-primary"><Ruler className="h-4 w-4" /></span>
                <div>
                  <h3 className="text-sm font-semibold text-fg">Hub threshold</h3>
                  <p className="text-xs text-muted">Modules with at least this many connections (in + out) are flagged as highly connected. Currently {analysis.hubs.filter((h) => h.fanIn + h.fanOut >= hubThreshold).length} modules.</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <input type="range" min={4} max={20} value={hubThreshold} onChange={(e) => setHubThreshold(Number(e.target.value))} aria-label="Hub threshold" className="w-44 accent-primary" />
                <span className="w-8 text-right text-sm font-semibold tabular-nums text-fg">{hubThreshold}</span>
              </div>
            </div>
          </Card>
        </div>
      )}

      {tab === "cycles" && <CyclesTab project={project} analysis={analysis} />}
      {tab === "dependencies" && <MetricsTable key="deps" mode="dependencies" files={project.files} analysis={analysis} onOpen={openInGraph} />}
      {tab === "coupling" && <MetricsTable key="coupling" mode="coupling" files={project.files} analysis={analysis} hubThreshold={hubThreshold} onOpen={openInGraph} />}
      {tab === "unused" && <UnusedTab project={project} analysis={analysis} />}
    </div>
  );
}

```

================================================================================
📄 **src\features\analysis\CyclesTab.tsx**
Size: 4.3 KB | Lines: 94
================================================================================

```tsx
import { ArrowRight, CheckCircle2, Eye, EyeOff, Network, RefreshCw } from "lucide-react";
import { Fragment } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge, EmptyState } from "@/components/ui/primitives";
import { NODE_KINDS } from "@/constants";
import { useAnalysisStore } from "@/stores/analysisStore";
import { useGraphStore } from "@/stores/graphStore";
import type { AnalysisResult, Project } from "@/types";
import { cn } from "@/utils/cn";

export function CyclesTab({ project, analysis }: { project: Project; analysis: AnalysisResult }) {
  const navigate = useNavigate();
  const ignored = useAnalysisStore((s) => s.ignoredCycles);
  const toggleIgnore = useAnalysisStore((s) => s.toggleIgnoreCycle);
  const select = useGraphStore((s) => s.select);
  const setPrefs = useGraphStore((s) => s.setPrefs);
  const byId = new Map(project.files.map((f) => [f.id, f]));

  if (analysis.cycles.length === 0) {
    return <EmptyState icon={CheckCircle2} title="No circular dependencies" description="Every dependency chain in this project terminates. Nice work." />;
  }

  return (
    <div className="space-y-3">
      {analysis.cycles.map((c) => {
        const isIgnored = ignored.includes(c.id);
        const suggestion = analysis.suggestions.find((s) => s.id === `s-${c.id}`);
        return (
          <Card key={c.id} className={cn("p-4 sm:p-5", isIgnored && "opacity-60")}>
            <div className="flex flex-wrap items-center gap-2">
              <RefreshCw className="h-4 w-4 text-danger" />
              <h3 className="text-sm font-semibold text-fg">{c.members.length}-file cycle</h3>
              <Badge color={c.severity === "critical" ? "#EF4444" : "#F59E0B"}>{c.severity}</Badge>
              {isIgnored && <Badge>acknowledged</Badge>}
              <div className="ml-auto flex gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  icon={isIgnored ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                  onClick={() => {
                    toggleIgnore(c.id);
                    toast.message(isIgnored ? "Cycle restored" : "Cycle acknowledged");
                  }}
                >
                  {isIgnored ? "Restore" : "Acknowledge"}
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  icon={<Network className="h-4 w-4" />}
                  onClick={() => {
                    setPrefs(project.id, { showCycles: true, hiddenKinds: [], hiddenEdgeKinds: [] });
                    select(c.path[0]);
                    navigate("/graph");
                  }}
                >
                  View in graph
                </Button>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              {[...c.path, c.path[0]].map((id, i) => {
                const f = byId.get(id);
                if (!f) return null;
                return (
                  <Fragment key={`${id}-${i}`}>
                    {i > 0 && <ArrowRight className="h-3.5 w-3.5 text-danger" />}
                    <span className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium text-fg" style={{ borderColor: `color-mix(in srgb, ${NODE_KINDS[f.kind].color} 45%, transparent)`, background: `color-mix(in srgb, ${NODE_KINDS[f.kind].color} 10%, transparent)` }}>
                      <span className="h-1.5 w-1.5 rounded-full" style={{ background: NODE_KINDS[f.kind].color }} />
                      {f.stem}
                    </span>
                  </Fragment>
                );
              })}
            </div>
            {c.members.length > c.path.length && (
              <p className="mt-2 text-xs text-muted">+ {c.members.length - c.path.length} more files tangled in the same component.</p>
            )}
            {suggestion && (
              <p className="mt-4 rounded-lg bg-elevated px-3 py-2.5 text-xs leading-relaxed text-muted">
                <b className="text-fg">Suggested fix · {suggestion.effort} effort.</b> {suggestion.description}
              </p>
            )}
          </Card>
        );
      })}
    </div>
  );
}

```

================================================================================
📄 **src\features\analysis\MetricsTable.tsx**
Size: 6.41 KB | Lines: 160
================================================================================

```tsx
import { ArrowDown, ArrowUp, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { Badge, KindBadge } from "@/components/ui/primitives";
import { couplingLevel } from "@/lib/analysis";
import type { AnalysisResult, CodeFile, NodeMetrics } from "@/types";
import { cn } from "@/utils/cn";

type Mode = "dependencies" | "coupling";

interface Column {
  key: string;
  label: string;
  value: (f: CodeFile, m: NodeMetrics) => number | string;
  render?: (f: CodeFile, m: NodeMetrics) => React.ReactNode;
  align?: "right";
}

const COLUMNS: Record<Mode, Column[]> = {
  dependencies: [
    { key: "direct", label: "Direct", value: (_, m) => m.fanOut, align: "right" },
    { key: "indirect", label: "Indirect", value: (_, m) => m.transitiveOut - m.fanOut, align: "right" },
    { key: "dependents", label: "Dependents", value: (_, m) => m.fanIn, align: "right" },
    { key: "reach", label: "Total reach", value: (_, m) => m.transitiveIn, align: "right" },
    { key: "depth", label: "Depth", value: (_, m) => m.depth, align: "right" },
  ],
  coupling: [
    { key: "fanIn", label: "Fan-in", value: (_, m) => m.fanIn, align: "right" },
    { key: "fanOut", label: "Fan-out", value: (_, m) => m.fanOut, align: "right" },
    {
      key: "instability",
      label: "Instability",
      value: (_, m) => m.instability,
      align: "right",
      render: (_, m) => (
        <div className="ml-auto flex w-28 items-center gap-2">
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-line">
            <div className="h-full rounded-full bg-accent" style={{ width: `${m.instability * 100}%` }} />
          </div>
          <span className="w-8 text-right tabular-nums">{m.instability.toFixed(2)}</span>
        </div>
      ),
    },
    {
      key: "coupling",
      label: "Coupling",
      value: (_, m) => m.coupling,
      align: "right",
      render: (_, m) => {
        const l = couplingLevel(m.coupling);
        return (
          <Badge color={l.color}>
            {l.label} · {m.coupling}
          </Badge>
        );
      },
    },
  ],
};

interface Props {
  files: CodeFile[];
  analysis: AnalysisResult;
  mode: Mode;
  hubThreshold?: number;
  onOpen: (id: string) => void;
}

export function MetricsTable({ files, analysis, mode, hubThreshold, onOpen }: Props) {
  const columns = COLUMNS[mode];
  const [sortKey, setSortKey] = useState(mode === "coupling" ? "coupling" : "direct");
  const [desc, setDesc] = useState(true);
  const [query, setQuery] = useState("");
  const [limit, setLimit] = useState(12);

  const rows = useMemo(() => {
    const col = columns.find((c) => c.key === sortKey) ?? columns[0];
    const q = query.trim().toLowerCase();
    return files
      .filter((f) => !q || f.path.toLowerCase().includes(q))
      .map((f) => ({ f, m: analysis.metrics[f.id] }))
      .sort((a, b) => {
        const av = col.value(a.f, a.m);
        const bv = col.value(b.f, b.m);
        const cmp = typeof av === "number" && typeof bv === "number" ? av - bv : String(av).localeCompare(String(bv));
        return desc ? -cmp : cmp;
      });
  }, [files, analysis, columns, sortKey, desc, query]);

  const sortBy = (key: string) => {
    if (key === sortKey) setDesc((d) => !d);
    else {
      setSortKey(key);
      setDesc(true);
    }
  };

  return (
    <div>
      <div className="relative mb-3 max-w-xs">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-subtle" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter modules…"
          aria-label="Filter modules"
          className="h-9 w-full rounded-lg border border-line bg-app/60 pl-9 pr-3 text-sm text-fg placeholder:text-subtle focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
        />
      </div>
      <div className="overflow-x-auto rounded-xl border border-line">
        <table className="w-full min-w-[640px] text-sm">
          <thead>
            <tr className="border-b border-line bg-elevated/60 text-left text-[11px] uppercase tracking-wider text-subtle">
              <th className="px-4 py-2.5 font-medium">Module</th>
              <th className="px-3 py-2.5 font-medium">Type</th>
              {columns.map((c) => (
                <th key={c.key} className={cn("px-3 py-2.5 font-medium", c.align === "right" && "text-right")}>
                  <button onClick={() => sortBy(c.key)} className="inline-flex items-center gap-1 uppercase tracking-wider hover:text-fg">
                    {c.label}
                    {sortKey === c.key && (desc ? <ArrowDown className="h-3 w-3" /> : <ArrowUp className="h-3 w-3" />)}
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.slice(0, limit).map(({ f, m }) => (
              <tr key={f.id} onClick={() => onOpen(f.id)} className="cursor-pointer border-b border-line/60 transition-colors last:border-0 hover:bg-elevated/60">
                <td className="max-w-[260px] px-4 py-2.5">
                  <div className="flex items-center gap-2">
                    <span className="truncate font-medium text-fg">{f.stem}</span>
                    {m.inCycle && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-danger" title="In a cycle" />}
                    {hubThreshold !== undefined && m.fanIn + m.fanOut >= hubThreshold && <Badge color="#F59E0B">hub</Badge>}
                  </div>
                  <p className="truncate font-mono text-[10px] text-subtle">{f.path}</p>
                </td>
                <td className="px-3 py-2.5"><KindBadge kind={f.kind} /></td>
                {columns.map((c) => (
                  <td key={c.key} className={cn("px-3 py-2.5 tabular-nums text-muted", c.align === "right" && "text-right")}>
                    {c.render ? c.render(f, m) : c.value(f, m)}
                  </td>
                ))}
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={columns.length + 2} className="px-4 py-10 text-center text-sm text-muted">No modules match “{query}”.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {rows.length > limit && (
        <button onClick={() => setLimit((l) => l + 12)} className="mt-3 text-sm text-primary hover:underline">
          Show more ({rows.length - limit} remaining)
        </button>
      )}
    </div>
  );
}

```

================================================================================
📄 **src\features\analysis\UnusedTab.tsx**
Size: 3.02 KB | Lines: 66
================================================================================

```tsx
import { CheckCircle2, FileX2, PackageX } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Card, CardHeader } from "@/components/ui/Card";
import { Badge, EmptyState, KindIcon } from "@/components/ui/primitives";
import { useArchitectureStore } from "@/stores/architectureStore";
import type { AnalysisResult, Project } from "@/types";

export function UnusedTab({ project, analysis }: { project: Project; analysis: AnalysisResult }) {
  const navigate = useNavigate();
  const select = useArchitectureStore((s) => s.select);
  const orphans = analysis.orphans.map((id) => project.files.find((f) => f.id === id)!).filter(Boolean);
  const prod = project.packages.filter((p) => !p.dev);

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card className="pb-2">
        <CardHeader title="Unused packages" subtitle={`${analysis.unusedPackages.length} of ${prod.length} runtime dependencies are never imported`} />
        {analysis.unusedPackages.length === 0 ? (
          <EmptyState icon={CheckCircle2} title="All packages are used" className="m-5 py-8" />
        ) : (
          <ul className="mt-3 divide-y divide-line">
            {analysis.unusedPackages.map((p) => (
              <li key={p.name} className="flex items-center gap-3 px-5 py-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-warning/12 text-warning"><PackageX className="h-4 w-4" /></span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-mono text-sm text-fg">{p.name}</p>
                  <p className="font-mono text-[11px] text-subtle">{p.version}</p>
                </div>
                <code className="hidden rounded-md bg-elevated px-2 py-1 text-[11px] text-muted sm:block">npm rm {p.name}</code>
              </li>
            ))}
          </ul>
        )}
      </Card>

      <Card className="pb-2">
        <CardHeader title="Orphan files" subtitle="Never imported and not an entry point" />
        {orphans.length === 0 ? (
          <EmptyState icon={CheckCircle2} title="No orphan files" className="m-5 py-8" />
        ) : (
          <ul className="mt-3 divide-y divide-line">
            {orphans.map((f) => (
              <li key={f.id}>
                <button
                  onClick={() => {
                    select(project.id, f.id);
                    navigate("/architecture");
                  }}
                  className="flex w-full items-center gap-3 px-5 py-3 text-left hover:bg-elevated"
                >
                  <KindIcon kind={f.kind} size={32} />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium text-fg">{f.name}</span>
                    <span className="block truncate font-mono text-[11px] text-subtle">{f.path}</span>
                  </span>
                  <Badge><FileX2 className="h-3 w-3" /> {f.loc} lines</Badge>
                </button>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}

```

================================================================================
📄 **src\features\architecture\ArchitecturePage.tsx**
Size: 9.8 KB | Lines: 190
================================================================================

```tsx
import { ArrowLeft, ChevronsDownUp, ChevronsUpDown, FileSearch, Network, Search, X } from "lucide-react";
import { useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { NoProjectState } from "@/components/layout/NoProjectState";
import { CouplingMeter, FileList, FileMetaGrid, Section } from "@/components/shared/FileDetails";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EmptyState, KindBadge, KindIcon } from "@/components/ui/primitives";
import { NODE_KINDS, NODE_KIND_ORDER } from "@/constants";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useProjectData } from "@/hooks/useProjectData";
import { buildTree, collectFolderPaths, folderAncestors, getRelatedFiles } from "@/lib/project";
import { useArchitectureStore } from "@/stores/architectureStore";
import { useGraphStore } from "@/stores/graphStore";
import type { TreeNode } from "@/types";
import { FileTree } from "./FileTree";

function filterTree(node: TreeNode, q: string): TreeNode | null {
  if (!node.isFolder) return node.path.toLowerCase().includes(q) ? node : null;
  const children = node.children.map((c) => filterTree(c, q)).filter((c): c is TreeNode => !!c);
  return children.length || node.name.toLowerCase().includes(q) ? { ...node, children } : null;
}

export default function ArchitecturePage() {
  const { project, analysis, adjacency } = useProjectData();
  const navigate = useNavigate();
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const projectId = project?.id ?? "";
  const expandedList = useArchitectureStore((s) => s.expanded[projectId]);
  const selectedId = useArchitectureStore((s) => s.selected[projectId] ?? null);
  const query = useArchitectureStore((s) => s.query);
  const setExpanded = useArchitectureStore((s) => s.setExpanded);
  const select = useArchitectureStore((s) => s.select);
  const setQuery = useArchitectureStore((s) => s.setQuery);
  const selectNode = useGraphStore((s) => s.select);

  const tree = useMemo(() => (project ? buildTree(project.files) : null), [project]);
  const allFolders = useMemo(() => (tree ? collectFolderPaths(tree) : []), [tree]);
  const expanded = useMemo(() => new Set(expandedList ?? allFolders.filter((p) => p.split("/").length <= 2)), [expandedList, allFolders]);

  const q = query.trim().toLowerCase();
  const visibleTree = useMemo(() => (tree ? (q ? (filterTree(tree, q) ?? { ...tree, children: [] }) : tree) : null), [tree, q]);
  const selected = project?.files.find((f) => f.id === selectedId) ?? null;
  const related = useMemo(() => (project && adjacency && selected ? getRelatedFiles(project, adjacency, selected.id) : null), [project, adjacency, selected]);

  // keep the selected file's ancestors open (e.g. when arriving from search or the graph)
  useEffect(() => {
    if (!selected || !project) return;
    const needed = folderAncestors(selected.path);
    if (needed.some((p) => !expanded.has(p))) setExpanded(project.id, [...new Set([...expanded, ...needed])]);
  }, [selected?.id]);

  if (!project || !analysis || !tree || !visibleTree) return <NoProjectState />;

  const toggle = (path: string) => {
    const next = new Set(expanded);
    if (next.has(path)) next.delete(path);
    else next.add(path);
    setExpanded(project.id, [...next]);
  };
  const pick = (id: string) => select(project.id, id);
  const showTree = isDesktop || !selected;
  const showDetails = isDesktop || !!selected;

  return (
    <div className="mx-auto flex h-full max-w-[1500px] flex-col gap-4 p-4 sm:p-6 lg:flex-row">
      {showTree && (
        <Card className="flex min-h-0 flex-1 flex-col overflow-hidden lg:w-[380px] lg:flex-none">
          <div className="space-y-3 border-b border-line p-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-fg">Project structure</h2>
              <div className="flex gap-1">
                <Button variant="ghost" size="icon" aria-label="Expand all" title="Expand all" onClick={() => setExpanded(project.id, allFolders)}>
                  <ChevronsUpDown className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" aria-label="Collapse all" title="Collapse all" onClick={() => setExpanded(project.id, [])}>
                  <ChevronsDownUp className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-subtle" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search files and folders…"
                aria-label="Search files and folders"
                className="h-9 w-full rounded-lg border border-line bg-app/60 pl-9 pr-8 text-sm text-fg placeholder:text-subtle focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
              {query && (
                <button onClick={() => setQuery("")} aria-label="Clear search" className="absolute right-2 top-1/2 -translate-y-1/2 text-subtle hover:text-fg">
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
            <div className="flex flex-wrap gap-x-3 gap-y-1">
              {NODE_KIND_ORDER.map((k) => (
                <span key={k} className="flex items-center gap-1 text-[10px] text-muted">
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: NODE_KINDS[k].color }} />
                  {NODE_KINDS[k].label}
                </span>
              ))}
            </div>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto p-2">
            {visibleTree.children.length === 0 ? (
              <EmptyState icon={FileSearch} title="No matches" description={`Nothing matches “${query}”.`} className="m-2 py-8" />
            ) : (
              <FileTree node={visibleTree} depth={0} expanded={expanded} forceOpen={!!q} selectedId={selectedId} metrics={analysis.metrics} onToggle={toggle} onSelect={pick} />
            )}
          </div>
        </Card>
      )}

      {showDetails && (
        <Card className="min-h-0 flex-1 overflow-y-auto">
          {!selected || !related ? (
            <div className="flex h-full min-h-[320px] items-center justify-center p-6">
              <EmptyState icon={FileSearch} title="Select a file" description="Pick any file in the tree to see its metadata, direct dependencies and dependents." className="w-full max-w-md border-0" />
            </div>
          ) : (
            <div className="p-5 sm:p-6">
              {!isDesktop && (
                <button onClick={() => select(project.id, null)} className="mb-4 flex items-center gap-1.5 text-sm text-muted hover:text-fg">
                  <ArrowLeft className="h-4 w-4" /> Back to files
                </button>
              )}
              <div className="flex flex-wrap items-start gap-4">
                <KindIcon kind={selected.kind} size={48} />
                <div className="min-w-0 flex-1">
                  <h2 className="truncate text-xl font-semibold text-fg">{selected.name}</h2>
                  <p className="mt-0.5 break-all font-mono text-xs text-subtle">{selected.path}</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <KindBadge kind={selected.kind} />
                  </div>
                </div>
                <Button
                  variant="secondary"
                  size="sm"
                  icon={<Network className="h-4 w-4" />}
                  onClick={() => {
                    selectNode(selected.id);
                    navigate("/graph");
                  }}
                >
                  Show in graph
                </Button>
              </div>

              <div className="mt-6 grid gap-4 xl:grid-cols-[1.4fr_1fr]">
                <FileMetaGrid file={selected} metrics={analysis.metrics[selected.id]} />
                <CouplingMeter metrics={analysis.metrics[selected.id]} />
              </div>

              <div className="mt-6 grid gap-6 md:grid-cols-2">
                <Section title="Direct dependencies" count={related.direct.length}>
                  <FileList files={related.direct.map((f) => ({ file: f }))} onSelect={pick} empty="No outgoing dependencies." maxHeight="16rem" />
                </Section>
                <Section title="Dependent files" count={related.dependents.length}>
                  <FileList files={related.dependents.map((f) => ({ file: f }))} onSelect={pick} empty="No other file imports this one." maxHeight="16rem" />
                </Section>
                <Section title="Indirect dependencies" count={related.indirect.length}>
                  <FileList files={related.indirect} onSelect={pick} empty="No transitive dependencies." maxHeight="16rem" />
                </Section>
                <Section title="Indirect dependents" count={related.indirectDependents.length}>
                  <FileList files={related.indirectDependents} onSelect={pick} empty="No transitive dependents." maxHeight="16rem" />
                </Section>
              </div>

              {selected.externals.length > 0 && (
                <div className="mt-6">
                  <Section title="External packages" count={selected.externals.length}>
                    <div className="flex flex-wrap gap-1.5">
                      {selected.externals.map((e) => (
                        <span key={e} className="rounded-md border border-line bg-elevated px-2 py-0.5 font-mono text-xs text-muted">
                          {e}
                        </span>
                      ))}
                    </div>
                  </Section>
                </div>
              )}
            </div>
          )}
        </Card>
      )}
    </div>
  );
}

```

================================================================================
📄 **src\features\architecture\FileTree.tsx**
Size: 3.08 KB | Lines: 72
================================================================================

```tsx
import { ChevronRight, Folder, FolderOpen } from "lucide-react";
import { NODE_KINDS } from "@/constants";
import type { NodeMetrics, TreeNode } from "@/types";
import { cn } from "@/utils/cn";

interface FileTreeProps {
  node: TreeNode;
  depth: number;
  expanded: Set<string>;
  forceOpen: boolean;
  selectedId: string | null;
  metrics: Record<string, NodeMetrics>;
  onToggle: (path: string) => void;
  onSelect: (id: string) => void;
}

function countFiles(n: TreeNode): number {
  return n.isFolder ? n.children.reduce((s, c) => s + countFiles(c), 0) : 1;
}

export function FileTree({ node, depth, expanded, forceOpen, selectedId, metrics, onToggle, onSelect }: FileTreeProps) {
  return (
    <ul role={depth === 0 ? "tree" : "group"}>
      {node.children.map((child) => {
        if (child.isFolder) {
          const open = forceOpen || expanded.has(child.path);
          return (
            <li key={child.path} role="treeitem" aria-expanded={open}>
              <button
                onClick={() => onToggle(child.path)}
                className="flex w-full items-center gap-1.5 rounded-md py-1.5 pr-2 text-left text-sm text-muted transition-colors hover:bg-elevated hover:text-fg"
                style={{ paddingLeft: depth * 14 + 8 }}
              >
                <ChevronRight className={cn("h-3.5 w-3.5 shrink-0 text-subtle transition-transform", open && "rotate-90")} />
                {open ? <FolderOpen className="h-4 w-4 shrink-0 text-primary" /> : <Folder className="h-4 w-4 shrink-0 text-primary/80" />}
                <span className="flex-1 truncate font-medium">{child.name}</span>
                <span className="text-[10px] tabular-nums text-subtle">{countFiles(child)}</span>
              </button>
              {open && <FileTree {...{ expanded, forceOpen, selectedId, metrics, onToggle, onSelect }} node={child} depth={depth + 1} />}
            </li>
          );
        }
        const file = child.file!;
        const cfg = NODE_KINDS[file.kind];
        const m = metrics[file.id];
        const active = selectedId === file.id;
        return (
          <li key={file.id} role="treeitem" aria-selected={active}>
            <button
              onClick={() => onSelect(file.id)}
              className={cn(
                "flex w-full items-center gap-2 rounded-md py-1.5 pr-2 text-left text-sm transition-colors",
                active ? "bg-primary/15 text-fg" : "text-muted hover:bg-elevated hover:text-fg"
              )}
              style={{ paddingLeft: depth * 14 + 26 }}
            >
              <cfg.icon className="h-3.5 w-3.5 shrink-0" style={{ color: cfg.color }} />
              <span className="flex-1 truncate">{file.name}</span>
              {m?.inCycle && <span title="In circular dependency" className="h-1.5 w-1.5 rounded-full bg-danger" />}
              {m && (
                <span className="hidden font-mono text-[10px] tabular-nums text-subtle sm:inline" title="dependents / dependencies">
                  {m.fanIn}↓ {m.fanOut}↑
                </span>
              )}
            </button>
          </li>
        );
      })}
    </ul>
  );
}

```

================================================================================
📄 **src\features\auth\AuthLayout.tsx**
Size: 4.32 KB | Lines: 85
================================================================================

```tsx
import { motion } from "framer-motion";
import { GitBranch, Network, ShieldCheck } from "lucide-react";
import type { ReactNode } from "react";
import { BrandMark, BrandName } from "@/components/layout/Brand";

const NODES = [
  { x: 60, y: 70, c: "#6366F1" }, { x: 60, y: 190, c: "#6366F1" }, { x: 60, y: 310, c: "#6366F1" },
  { x: 200, y: 40, c: "#22D3EE" }, { x: 200, y: 140, c: "#22D3EE" }, { x: 200, y: 240, c: "#22D3EE" }, { x: 200, y: 340, c: "#22D3EE" },
  { x: 340, y: 90, c: "#8B5CF6" }, { x: 340, y: 210, c: "#10B981" }, { x: 340, y: 320, c: "#10B981" },
  { x: 470, y: 150, c: "#F59E0B" }, { x: 470, y: 270, c: "#EC4899" },
];
const LINKS: Array<[number, number]> = [[0, 3], [0, 4], [1, 4], [1, 5], [2, 5], [2, 6], [3, 7], [4, 7], [4, 8], [5, 8], [5, 9], [6, 9], [7, 10], [8, 10], [8, 11], [9, 11], [10, 8]];

function GraphArt() {
  return (
    <svg viewBox="0 0 540 380" className="w-full max-w-lg" aria-hidden>
      {LINKS.map(([a, b], i) => (
        <motion.line
          key={i}
          x1={NODES[a].x} y1={NODES[a].y} x2={NODES[b].x} y2={NODES[b].y}
          stroke={i === LINKS.length - 1 ? "#EF4444" : "#6366F1"}
          strokeOpacity={0.5}
          strokeWidth={1.5}
          strokeDasharray={i === LINKS.length - 1 ? "5 4" : undefined}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1, delay: 0.2 + i * 0.05 }}
        />
      ))}
      {NODES.map((n, i) => (
        <motion.g key={i} initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.05 }} style={{ transformOrigin: `${n.x}px ${n.y}px` }}>
          <rect x={n.x - 38} y={n.y - 16} width={76} height={32} rx={9} fill="#111C30" stroke={n.c} strokeOpacity={0.7} />
          <rect x={n.x - 30} y={n.y - 5} width={26} height={4} rx={2} fill={n.c} opacity={0.9} />
          <rect x={n.x - 30} y={n.y + 3} width={44} height={3} rx={1.5} fill="#5F6F93" opacity={0.6} />
        </motion.g>
      ))}
    </svg>
  );
}

export function AuthLayout({ title, subtitle, children, footer }: { title: string; subtitle: string; children: ReactNode; footer: ReactNode }) {
  return (
    <div className="grid min-h-dvh bg-app text-fg lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      <div className="flex flex-col px-5 py-8 sm:px-10">
        <div className="flex items-center gap-2.5">
          <BrandMark />
          <BrandName />
        </div>
        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-10">
          <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
          <p className="mb-7 mt-1.5 text-sm text-muted">{subtitle}</p>
          {children}
          <div className="mt-6 text-center text-sm text-muted">{footer}</div>
        </div>
        <p className="text-center text-[11px] text-subtle">Simulated frontend-only authentication · data stays in your browser</p>
      </div>

      <div className="relative hidden overflow-hidden border-l border-line bg-sidebar lg:flex lg:flex-col lg:items-center lg:justify-center lg:p-12">
        <div className="bg-grid absolute inset-0 opacity-70" />
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute -bottom-24 -left-16 h-80 w-80 rounded-full bg-accent/10 blur-3xl" />
        <div className="relative flex w-full flex-col items-center">
          <GraphArt />
          <h2 className="mt-8 text-center text-2xl font-semibold tracking-tight">See your architecture. Fix it before it breaks.</h2>
          <ul className="mt-6 grid max-w-md gap-3 text-sm text-muted">
            {[
              [Network, "Interactive dependency graphs with four layout engines"],
              [GitBranch, "Circular dependency detection with a concrete cycle path"],
              [ShieldCheck, "Health scoring, coupling metrics and refactoring advice"],
            ].map(([Icon, text], i) => {
              const I = Icon as typeof Network;
              return (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-primary/15 text-primary"><I className="h-3.5 w-3.5" /></span>
                  {text as string}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}

```

================================================================================
📄 **src\features\auth\ForgotPasswordPage.tsx**
Size: 2.28 KB | Lines: 55
================================================================================

```tsx
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, CheckCircle2, Mail } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { forgotSchema, type ForgotValues } from "@/lib/schemas";
import { requestPasswordReset } from "@/services/authService";
import { AuthLayout } from "./AuthLayout";

export default function ForgotPasswordPage() {
  const [sentTo, setSentTo] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotValues>({ resolver: zodResolver(forgotSchema), defaultValues: { email: "" } });

  const submit = async ({ email }: ForgotValues) => {
    await requestPasswordReset(email);
    setSentTo(email);
  };

  const back = (
    <Link to="/login" className="inline-flex items-center gap-1.5 font-medium text-primary hover:underline">
      <ArrowLeft className="h-3.5 w-3.5" /> Back to sign in
    </Link>
  );

  return (
    <AuthLayout title="Reset your password" subtitle="We'll send simulated reset instructions to your email." footer={back}>
      {sentTo ? (
        <div className="rounded-xl border border-success/30 bg-success/10 p-5 text-center">
          <CheckCircle2 className="mx-auto h-8 w-8 text-success" />
          <p className="mt-3 text-sm font-medium text-fg">Check your inbox</p>
          <p className="mt-1 text-sm text-muted">
            If an account exists for <b className="text-fg">{sentTo}</b>, a reset link is on its way. (Simulated – no email is sent.)
          </p>
          <Button variant="secondary" size="sm" className="mt-4" onClick={() => setSentTo(null)}>
            Try another email
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit(submit)} className="space-y-4" noValidate>
          <Input id="email" type="email" label="Email" placeholder="you@company.com" leftIcon={<Mail className="h-4 w-4" />} error={errors.email?.message} {...register("email")} />
          <Button type="submit" size="lg" className="w-full" loading={isSubmitting}>
            Send reset link
          </Button>
        </form>
      )}
    </AuthLayout>
  );
}

```

================================================================================
📄 **src\features\auth\LoginPage.tsx**
Size: 3.82 KB | Lines: 100
================================================================================

```tsx
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, Sparkles } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { DEMO_ACCOUNT } from "@/constants";
import { loginSchema, type LoginValues } from "@/lib/schemas";
import { useAuthStore } from "@/stores/authStore";
import { AuthLayout } from "./AuthLayout";
import { PasswordInput } from "./PasswordInput";

export default function LoginPage() {
  const login = useAuthStore((s) => s.login);
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from ?? "/";
  const [formError, setFormError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({ resolver: zodResolver(loginSchema), defaultValues: { email: "", password: "", remember: true } });

  const submit = async (values: LoginValues) => {
    setFormError(null);
    try {
      const user = await login(values.email, values.password, values.remember);
      toast.success(`Welcome back, ${user.name.split(" ")[0]}`);
      navigate(from, { replace: true });
    } catch (e) {
      setFormError(e instanceof Error ? e.message : "Unable to sign in.");
    }
  };

  const useDemo = () => {
    setValue("email", DEMO_ACCOUNT.email, { shouldValidate: true });
    setValue("password", DEMO_ACCOUNT.password, { shouldValidate: true });
    void handleSubmit(submit)();
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to explore your project architecture."
      footer={
        <>
          New to CodeMap?{" "}
          <Link to="/register" className="font-medium text-primary hover:underline">
            Create an account
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit(submit)} className="space-y-4" noValidate>
        <Input id="email" type="email" autoComplete="email" label="Email" placeholder="you@company.com" leftIcon={<Mail className="h-4 w-4" />} error={errors.email?.message} {...register("email")} />
        <PasswordInput
          id="password"
          autoComplete="current-password"
          label="Password"
          placeholder="••••••••"
          error={errors.password?.message}
          labelAside={
            <Link to="/forgot-password" className="text-xs text-primary hover:underline">
              Forgot password?
            </Link>
          }
          {...register("password")}
        />
        <label className="flex cursor-pointer items-center gap-2 text-sm text-muted">
          <input type="checkbox" className="h-4 w-4 rounded border-line accent-primary" {...register("remember")} />
          Remember me for 30 days
        </label>
        {formError && (
          <div role="alert" className="rounded-lg border border-danger/30 bg-danger/10 px-3 py-2 text-sm text-danger">
            {formError}
          </div>
        )}
        <Button type="submit" size="lg" className="w-full" loading={isSubmitting}>
          Sign in
        </Button>
      </form>

      <div className="my-5 flex items-center gap-3 text-xs text-subtle">
        <span className="h-px flex-1 bg-line" /> or <span className="h-px flex-1 bg-line" />
      </div>
      <Button variant="secondary" size="lg" className="w-full" icon={<Sparkles className="h-4 w-4 text-accent" />} onClick={useDemo} disabled={isSubmitting}>
        Continue with demo account
      </Button>
      <p className="mt-3 text-center font-mono text-[11px] text-subtle">
        {DEMO_ACCOUNT.email} · {DEMO_ACCOUNT.password}
      </p>
    </AuthLayout>
  );
}

```

================================================================================
📄 **src\features\auth\PasswordInput.tsx**
Size: 916 B | Lines: 28
================================================================================

```tsx
import { Eye, EyeOff, Lock } from "lucide-react";
import { forwardRef, useState, type ComponentProps } from "react";
import { Input } from "@/components/ui/Input";

type Props = Omit<ComponentProps<typeof Input>, "type" | "rightSlot" | "leftIcon">;

export const PasswordInput = forwardRef<HTMLInputElement, Props>(function PasswordInput(props, ref) {
  const [visible, setVisible] = useState(false);
  return (
    <Input
      ref={ref}
      type={visible ? "text" : "password"}
      leftIcon={<Lock className="h-4 w-4" />}
      rightSlot={
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? "Hide password" : "Show password"}
          className="rounded-md p-2 text-subtle hover:text-fg"
        >
          {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      }
      {...props}
    />
  );
});

```

================================================================================
📄 **src\features\auth\RegisterPage.tsx**
Size: 3.63 KB | Lines: 85
================================================================================

```tsx
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, User } from "lucide-react";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { registerSchema, type RegisterValues } from "@/lib/schemas";
import { useAuthStore } from "@/stores/authStore";
import { cn } from "@/utils/cn";
import { AuthLayout } from "./AuthLayout";
import { PasswordInput } from "./PasswordInput";

function strength(pw: string): number {
  let s = 0;
  if (pw.length >= 8) s++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) s++;
  if (/[0-9]/.test(pw)) s++;
  if (/[^A-Za-z0-9]/.test(pw) || pw.length >= 12) s++;
  return s;
}

export default function RegisterPage() {
  const registerUser = useAuthStore((s) => s.register);
  const navigate = useNavigate();
  const [formError, setFormError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<RegisterValues>({ resolver: zodResolver(registerSchema), defaultValues: { name: "", email: "", password: "", confirm: "" } });
  const pw = useWatch({ control, name: "password" }) ?? "";
  const score = strength(pw);

  const submit = async (values: RegisterValues) => {
    setFormError(null);
    try {
      const user = await registerUser({ name: values.name, email: values.email, password: values.password });
      toast.success(`Account created – welcome, ${user.name.split(" ")[0]}!`, { description: "A complete demo project is ready for you." });
      navigate("/", { replace: true });
    } catch (e) {
      setFormError(e instanceof Error ? e.message : "Unable to create account.");
    }
  };

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Start mapping dependencies in seconds."
      footer={
        <>
          Already have an account?{" "}
          <Link to="/login" className="font-medium text-primary hover:underline">
            Sign in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit(submit)} className="space-y-4" noValidate>
        <Input id="name" autoComplete="name" label="Full name" placeholder="Ada Lovelace" leftIcon={<User className="h-4 w-4" />} error={errors.name?.message} {...register("name")} />
        <Input id="email" type="email" autoComplete="email" label="Work email" placeholder="you@company.com" leftIcon={<Mail className="h-4 w-4" />} error={errors.email?.message} {...register("email")} />
        <div>
          <PasswordInput id="password" autoComplete="new-password" label="Password" placeholder="At least 8 characters" error={errors.password?.message} {...register("password")} />
          <div className="mt-2 flex gap-1" aria-hidden>
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className={cn("h-1 flex-1 rounded-full bg-line transition-colors", i < score && (score <= 1 ? "bg-danger" : score === 2 ? "bg-warning" : "bg-success"))} />
            ))}
          </div>
        </div>
        <PasswordInput id="confirm" autoComplete="new-password" label="Confirm password" placeholder="Repeat password" error={errors.confirm?.message} {...register("confirm")} />
        {formError && (
          <div role="alert" className="rounded-lg border border-danger/30 bg-danger/10 px-3 py-2 text-sm text-danger">
            {formError}
          </div>
        )}
        <Button type="submit" size="lg" className="w-full" loading={isSubmitting}>
          Create account
        </Button>
      </form>
    </AuthLayout>
  );
}

```

================================================================================
📄 **src\features\dashboard\DashboardPage.tsx**
Size: 11.55 KB | Lines: 219
================================================================================

```tsx
import { Activity, AlertTriangle, Boxes, FileCode2, GitFork, Network, PackageX, Play, RefreshCw, Star, Zap } from "lucide-react";
import { useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AreaChart, BarList, DonutChart, ScoreRing, StackedColumns, type ColumnGroup } from "@/components/charts/charts";
import { NoProjectState } from "@/components/layout/NoProjectState";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader, PageHeader } from "@/components/ui/Card";
import { Badge, EmptyState } from "@/components/ui/primitives";
import { EDGE_KINDS, EDGE_KIND_ORDER, NODE_KINDS, NODE_KIND_ORDER, STATUS_STYLES } from "@/constants";
import { getAnalysis, useProjectData } from "@/hooks/useProjectData";
import { useRunAnalysis } from "@/hooks/useRunAnalysis";
import { useAnalysisStore } from "@/stores/analysisStore";
import { useGraphStore } from "@/stores/graphStore";
import { useProjectStore } from "@/stores/projectStore";
import { scoreColor, scoreStatus, timeAgo } from "@/utils/helpers";
import { StatCard } from "./StatCard";

const TRIGGER_LABEL = { manual: "Manual run", commit: "Commit hook", scheduled: "Scheduled" } as const;

export default function DashboardPage() {
  const { project, analysis } = useProjectData();
  const navigate = useNavigate();
  const projects = useProjectStore((s) => s.projects);
  const runs = useAnalysisStore((s) => s.runs);
  const hubThreshold = useAnalysisStore((s) => s.hubThreshold);
  const selectNode = useGraphStore((s) => s.select);
  const { run, running } = useRunAnalysis();

  const overview = useMemo<ColumnGroup[]>(() => {
    if (!project) return [];
    const kindOf = new Map(project.files.map((f) => [f.id, f.kind]));
    return NODE_KIND_ORDER.map((kind) => ({
      label: NODE_KINDS[kind].plural,
      segments: EDGE_KIND_ORDER.map((ek) => ({
        name: EDGE_KINDS[ek].label,
        color: EDGE_KINDS[ek].color,
        value: project.edges.filter((e) => e.kind === ek && kindOf.get(e.source) === kind).length,
      })),
    }));
  }, [project]);

  const projectRuns = useMemo(() => (project ? runs.filter((r) => r.projectId === project.id).slice(0, 10).reverse() : []), [runs, project]);
  const recentProjects = useMemo(() => [...projects].sort((a, b) => +new Date(b.updatedAt) - +new Date(a.updatedAt)).slice(0, 4), [projects]);

  if (!project || !analysis) return <NoProjectState />;

  const openNode = (id: string) => {
    selectNode(id);
    navigate("/graph");
  };
  const top = analysis.hubs[0];
  const topFile = project.files.find((f) => f.id === top?.id);
  const unusedTotal = analysis.unusedPackages.length + analysis.orphans.length;

  return (
    <div className="mx-auto max-w-[1500px] p-4 sm:p-6">
      <PageHeader
        title={project.name}
        description={project.description}
        actions={
          <>
            <Button variant="secondary" size="sm" icon={<Network className="h-4 w-4" />} onClick={() => navigate("/graph")}>
              Open graph
            </Button>
            <Button size="sm" loading={running} icon={<Play className="h-4 w-4" />} onClick={() => run(project)}>
              Run analysis
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
        <StatCard label="Total files" value={analysis.totals.files} icon={FileCode2} color="#6366F1" hint={`${analysis.totals.loc.toLocaleString()} lines of code`} />
        <StatCard label="Dependencies" value={analysis.totals.dependencies} icon={GitFork} color="#22D3EE" hint={`${analysis.edgeKindCounts.dynamic} lazy · ${analysis.edgeKindCounts.type} type-only`} />
        <StatCard label="Modules" value={analysis.totals.modules} icon={Boxes} color="#8B5CF6" hint="Distinct directories" />
        <StatCard label="Circular deps" value={analysis.cycles.length} icon={RefreshCw} color={analysis.cycles.length ? "#EF4444" : "#10B981"} hint={analysis.cycles.length ? "Click to inspect" : "None detected"} onClick={() => { useAnalysisStore.getState().setTab("cycles"); navigate("/analysis"); }} />
        <StatCard label="Unused" value={unusedTotal} icon={PackageX} color="#F59E0B" hint={`${analysis.unusedPackages.length} packages · ${analysis.orphans.length} files`} onClick={() => { useAnalysisStore.getState().setTab("unused"); navigate("/analysis"); }} />
        <StatCard label="Most connected" value={topFile?.stem ?? "—"} icon={Zap} color="#10B981" hint={top ? `${top.fanIn} in · ${top.fanOut} out` : undefined} onClick={top ? () => openNode(top.id) : undefined} />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <Card className="pb-4 lg:col-span-2">
          <CardHeader
            title="Dependency overview"
            subtitle="Outgoing dependencies by source file type"
            action={
              <div className="hidden gap-3 text-[11px] text-muted sm:flex">
                {EDGE_KIND_ORDER.map((k) => (
                  <span key={k} className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-sm" style={{ background: EDGE_KINDS[k].color }} />
                    {EDGE_KINDS[k].label}
                  </span>
                ))}
              </div>
            }
          />
          <div className="px-5 pt-4">
            <StackedColumns data={overview} />
          </div>
        </Card>

        <Card className="flex flex-col pb-4">
          <CardHeader title="Project health" subtitle="Weighted across five architecture indicators" />
          <div className="flex items-center gap-5 px-5 pt-4">
            <ScoreRing score={analysis.healthScore} label="/100" />
            <div className="min-w-0">
              <Badge color={STATUS_STYLES[scoreStatus(analysis.healthScore)].color}>{STATUS_STYLES[scoreStatus(analysis.healthScore)].label}</Badge>
              <p className="mt-2 text-xs text-muted">{analysis.suggestions.length} recommendations available</p>
            </div>
          </div>
          <ul className="mt-4 space-y-3 px-5">
            {analysis.indicators.map((i) => (
              <li key={i.key} title={i.detail}>
                <div className="mb-1 flex justify-between text-xs">
                  <span className="text-muted">{i.label}</span>
                  <span className="font-medium tabular-nums" style={{ color: scoreColor(i.score) }}>{i.score}</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-line">
                  <div className="h-full rounded-full transition-all" style={{ width: `${i.score}%`, background: scoreColor(i.score) }} />
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <Card className="pb-5">
          <CardHeader title="Module distribution" subtitle="Files by architectural role" />
          <div className="flex flex-col items-center gap-5 px-5 pt-4 sm:flex-row">
            <DonutChart
              centerValue={analysis.totals.files}
              centerLabel="files"
              data={NODE_KIND_ORDER.map((k) => ({ label: NODE_KINDS[k].plural, value: analysis.kindCounts[k], color: NODE_KINDS[k].color })).filter((d) => d.value > 0)}
            />
            <ul className="grid w-full grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-1">
              {NODE_KIND_ORDER.map((k) => (
                <li key={k} className="flex items-center gap-2 text-xs">
                  <span className="h-2.5 w-2.5 rounded-sm" style={{ background: NODE_KINDS[k].color }} />
                  <span className="flex-1 text-muted">{NODE_KINDS[k].plural}</span>
                  <span className="font-medium tabular-nums text-fg">{analysis.kindCounts[k]}</span>
                </li>
              ))}
            </ul>
          </div>
        </Card>

        <Card className="pb-5">
          <CardHeader title="Most connected modules" subtitle="Fan-in + fan-out · click to open in graph" />
          <div className="px-5 pt-4">
            <BarList
              items={analysis.hubs.slice(0, 7).map((h) => {
                const f = project.files.find((x) => x.id === h.id)!;
                return { label: f.stem, value: h.fanIn + h.fanOut, color: NODE_KINDS[f.kind].color, sub: `${h.fanIn} in · ${h.fanOut} out`, onClick: () => openNode(h.id) };
              })}
            />
          </div>
        </Card>

        <Card className="pb-4 md:col-span-2 xl:col-span-1">
          <CardHeader title="Health trend" subtitle="Score across the last analysis runs" />
          <div className="px-5 pt-4">
            {projectRuns.length > 1 ? (
              <AreaChart values={projectRuns.map((r) => r.score)} labels={projectRuns.map((r) => timeAgo(r.at))} color={scoreColor(analysis.healthScore)} />
            ) : (
              <EmptyState icon={Activity} title="Not enough history" description="Run the analysis a couple of times to see a trend." className="py-8" />
            )}
          </div>
        </Card>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Card className="pb-2">
          <CardHeader title="Recent projects" action={<Link to="/projects" className="text-xs text-primary hover:underline">View all</Link>} />
          <ul className="mt-2 divide-y divide-line">
            {recentProjects.map((p) => {
              const score = getAnalysis(p, hubThreshold).healthScore;
              return (
                <li key={p.id}>
                  <Link to={`/projects/${p.id}`} className="flex items-center gap-3 px-5 py-3 transition-colors hover:bg-elevated">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/12 text-xs font-semibold text-primary">{p.name.slice(0, 2).toUpperCase()}</span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-1.5 truncate text-sm font-medium text-fg">
                        {p.name}
                        {p.favorite && <Star className="h-3 w-3 fill-warning text-warning" />}
                      </span>
                      <span className="block truncate text-xs text-muted">{p.framework} · {p.files.length} files · updated {timeAgo(p.updatedAt)}</span>
                    </span>
                    <span className="text-sm font-semibold tabular-nums" style={{ color: scoreColor(score) }}>{score}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </Card>

        <Card className="pb-2">
          <CardHeader title="Recent analysis activity" subtitle="Across all projects" />
          <ul className="mt-2 divide-y divide-line">
            {runs.slice(0, 6).map((r) => (
              <li key={r.id} className="flex items-center gap-3 px-5 py-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-elevated text-muted">
                  {r.cycles > 0 ? <AlertTriangle className="h-4 w-4 text-warning" /> : <Activity className="h-4 w-4 text-success" />}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm text-fg">{r.projectName}</span>
                  <span className="block truncate text-xs text-muted">{TRIGGER_LABEL[r.trigger]} · {r.cycles} cycles · {(r.durationMs / 1000).toFixed(1)}s · {timeAgo(r.at)}</span>
                </span>
                <Badge color={scoreColor(r.score)}>{r.score}</Badge>
              </li>
            ))}
            {runs.length === 0 && <li className="px-5 py-8 text-center text-sm text-muted">No analysis runs yet.</li>}
          </ul>
        </Card>
      </div>
    </div>
  );
}

```

================================================================================
📄 **src\features\dashboard\StatCard.tsx**
Size: 1.15 KB | Lines: 36
================================================================================

```tsx
import type { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/Card";

interface StatCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  color: string;
  hint?: string;
  onClick?: () => void;
}

export function StatCard({ label, value, icon: Icon, color, hint, onClick }: StatCardProps) {
  const body = (
    <>
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-muted">{label}</span>
        <span className="flex h-8 w-8 items-center justify-center rounded-lg" style={{ color, background: `color-mix(in srgb, ${color} 14%, transparent)` }}>
          <Icon className="h-4 w-4" />
        </span>
      </div>
      <p className="mt-3 truncate text-2xl font-semibold tabular-nums tracking-tight text-fg">{value}</p>
      {hint && <p className="mt-1 truncate text-xs text-subtle">{hint}</p>}
    </>
  );
  return onClick ? (
    <Card className="p-4 text-left transition-colors hover:border-primary/50">
      <button onClick={onClick} className="block w-full text-left">
        {body}
      </button>
    </Card>
  ) : (
    <Card className="p-4">{body}</Card>
  );
}

```

================================================================================
📄 **src\features\graph\CodeNode.tsx**
Size: 2.66 KB | Lines: 60
================================================================================

```tsx
import { Handle, Position, type NodeProps } from "@xyflow/react";
import { AlertTriangle } from "lucide-react";
import { memo } from "react";
import { NODE_KINDS } from "@/constants";
import { dirOf } from "@/lib/analysis";
import { cn } from "@/utils/cn";
import type { CodeFlowNode } from "./graphModel";

const RELATION_RING: Record<string, string> = {
  self: "#FFFFFF",
  dependency: "#22D3EE",
  dependent: "#A78BFA",
  both: "#F59E0B",
};

function CodeNodeBase({ data }: NodeProps<CodeFlowNode>) {
  const { file, metrics, dimmed, selected, matched, relation, showCycle } = data;
  const cfg = NODE_KINDS[file.kind];
  const Icon = cfg.icon;
  const ring = relation ? RELATION_RING[relation] : matched ? "#FACC15" : undefined;

  return (
    <div
      className={cn("group relative w-[210px] rounded-xl border bg-card px-2.5 py-2 transition-all duration-200", dimmed && "opacity-[0.18]")}
      style={{
        borderColor: showCycle ? "#EF4444" : ring ?? `color-mix(in srgb, ${cfg.color} 38%, var(--line))`,
        boxShadow: selected
          ? `0 0 0 2px ${cfg.color}, 0 10px 30px -8px ${cfg.color}`
          : ring
            ? `0 0 0 1px ${ring}`
            : "0 4px 14px -6px rgb(0 0 0 / 0.35)",
        backgroundImage: `linear-gradient(135deg, color-mix(in srgb, ${cfg.color} 10%, transparent), transparent 55%)`,
      }}
    >
      <Handle type="target" position={Position.Left} />
      <Handle type="source" position={Position.Right} />
      <div className="flex items-center gap-2.5">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg" style={{ color: cfg.color, background: `color-mix(in srgb, ${cfg.color} 18%, transparent)` }}>
          <Icon className="h-4 w-4" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[13px] font-semibold leading-tight text-fg">{file.stem}</p>
          <p className="truncate font-mono text-[10px] leading-tight text-subtle">{dirOf(file.path).replace(/^src\//, "") || "/"}</p>
        </div>
        {showCycle && <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-danger" aria-label="In circular dependency" />}
      </div>
      <div className="mt-1.5 flex items-center justify-between text-[10px] text-muted">
        <span className="rounded px-1 py-px font-medium" style={{ color: cfg.color, background: `color-mix(in srgb, ${cfg.color} 12%, transparent)` }}>
          {cfg.label}
        </span>
        <span className="tabular-nums">
          ↓{metrics.fanIn} <span className="text-subtle">in</span> · ↑{metrics.fanOut} <span className="text-subtle">out</span>
        </span>
      </div>
    </div>
  );
}

export const CodeNode = memo(CodeNodeBase);

```

================================================================================
📄 **src\features\graph\graphModel.ts**
Size: 4.03 KB | Lines: 123
================================================================================

```typescript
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

```

================================================================================
📄 **src\features\graph\GraphPage.tsx**
Size: 8.99 KB | Lines: 216
================================================================================

```tsx
import { Background, BackgroundVariant, Controls, MiniMap, Panel, ReactFlow, ReactFlowProvider, useNodesState, useReactFlow, type NodeMouseHandler } from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useMemo, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { NoProjectState } from "@/components/layout/NoProjectState";
import { EDGE_KINDS, EDGE_KIND_ORDER, NODE_KINDS, NODE_KIND_ORDER } from "@/constants";
import { useProjectData } from "@/hooks/useProjectData";
import { computeLayout } from "@/lib/layout";
import { useArchitectureStore } from "@/stores/architectureStore";
import { useGraphPrefs, useGraphStore } from "@/stores/graphStore";
import type { AnalysisResult, Project } from "@/types";
import type { Adjacency } from "@/lib/graph";
import { CodeNode } from "./CodeNode";
import { buildGraphModel, type CodeFlowNode } from "./graphModel";
import { GraphToolbar } from "./GraphToolbar";
import { NodeDetailsPanel } from "./NodeDetailsPanel";

const nodeTypes = { code: CodeNode };

interface CanvasProps {
  project: Project;
  analysis: AnalysisResult;
  adjacency: Adjacency;
}

function GraphCanvas({ project, analysis, adjacency }: CanvasProps) {
  const navigate = useNavigate();
  const prefs = useGraphPrefs(project.id);
  const setPrefs = useGraphStore((s) => s.setPrefs);
  const savedPositions = useGraphStore((s) => s.positions[project.id]?.[prefs.layout]);
  const layoutVersion = useGraphStore((s) => s.layoutVersion);
  const selectedId = useGraphStore((s) => s.selectedNodeId);
  const query = useGraphStore((s) => s.query);
  const select = useGraphStore((s) => s.select);
  const setNodePosition = useGraphStore((s) => s.setNodePosition);
  const resetPositions = useGraphStore((s) => s.resetPositions);
  const selectInExplorer = useArchitectureStore((s) => s.select);
  const { fitView, setCenter, getNode } = useReactFlow<CodeFlowNode>();

  const [nodes, setNodes, onNodesChange] = useNodesState<CodeFlowNode>([]);

  const computed = useMemo(() => computeLayout(prefs.layout, project.files, project.edges), [prefs.layout, project.files, project.edges]);
  const positions = useMemo(() => ({ ...computed, ...savedPositions }), [computed, savedPositions]);

  const model = useMemo(
    () => buildGraphModel({ project, adjacency, analysis, positions, prefs, selectedId, query }),
    [project, adjacency, analysis, positions, prefs, selectedId, query]
  );

  const focusNode = useCallback(
    (id: string, zoom = 1.05) => {
      const n = getNode(id);
      if (!n) return;
      const w = n.measured?.width ?? 210;
      const h = n.measured?.height ?? 64;
      void setCenter(n.position.x + w / 2, n.position.y + h / 2, { zoom, duration: 500 });
    },
    [getNode, setCenter]
  );

  const lastKey = useRef("");
  useEffect(() => {
    const key = `${project.id}|${prefs.layout}|${layoutVersion}`;
    const relayout = key !== lastKey.current;
    lastKey.current = key;
    setNodes((prev) => {
      const prevById = new Map(prev.map((n) => [n.id, n]));
      return model.nodes.map((n) => {
        const old = prevById.get(n.id);
        return old && !relayout ? { ...old, data: n.data } : n;
      });
    });
    if (relayout) {
      const target = selectedId && model.nodes.some((n) => n.id === selectedId) ? selectedId : null;
      const t = window.setTimeout(() => {
        if (target) focusNode(target);
        else void fitView({ padding: 0.2, duration: 450 });
      }, 120);
      return () => window.clearTimeout(t);
    }
    // selectedId is intentionally omitted: only re-centre when the layout identity changes
  }, [model, project.id, prefs.layout, layoutVersion]);

  const onNodeClick: NodeMouseHandler = useCallback((_, node) => select(node.id === selectedId ? null : node.id), [select, selectedId]);

  const focusAndSelect = useCallback(
    (id: string) => {
      // make sure the target is visible even if its type is filtered out
      const file = project.files.find((f) => f.id === id);
      if (file && prefs.hiddenKinds.includes(file.kind)) setPrefs(project.id, { hiddenKinds: prefs.hiddenKinds.filter((k) => k !== file.kind) });
      select(id);
      useGraphStore.getState().setQuery("");
      window.setTimeout(() => focusNode(id), 80);
    },
    [project, prefs.hiddenKinds, setPrefs, select, focusNode]
  );

  const selectedFile = selectedId ? project.files.find((f) => f.id === selectedId) : undefined;

  return (
    <div className="flex h-full flex-col">
      <GraphToolbar
        project={project}
        analysis={analysis}
        prefs={prefs}
        nodeCount={model.nodes.length}
        edgeCount={model.edges.length}
        onPrefs={(patch) => setPrefs(project.id, patch)}
        onReset={() => resetPositions(project.id, prefs.layout)}
        onFocus={focusAndSelect}
      />
      <div className="relative min-h-0 flex-1">
        <ReactFlow
          nodes={nodes}
          edges={model.edges}
          nodeTypes={nodeTypes}
          onNodesChange={onNodesChange}
          onNodeClick={onNodeClick}
          onPaneClick={() => select(null)}
          onNodeDragStop={(_, node) => setNodePosition(project.id, prefs.layout, node.id, node.position)}
          minZoom={0.1}
          maxZoom={2.2}
          nodesConnectable={false}
          fitView
          fitViewOptions={{ padding: 0.2 }}
          proOptions={{ hideAttribution: true }}
          className="bg-app"
        >
          <Background variant={BackgroundVariant.Dots} gap={22} size={1.2} color="var(--line)" />
          <Controls showInteractive={false} position="bottom-left" />
          {prefs.showMiniMap && (
            <MiniMap
              pannable
              zoomable
              position="bottom-right"
              style={{ right: selectedFile ? 348 : 12, transition: "right .2s" }}
              maskColor="color-mix(in srgb, var(--app) 70%, transparent)"
              nodeColor={(n) => NODE_KINDS[(n as CodeFlowNode).data.file.kind].color}
              nodeStrokeWidth={0}
            />
          )}
          <Panel position="top-left" className="!m-3 hidden md:block">
            <div className="glass flex flex-wrap items-center gap-x-4 gap-y-1.5 rounded-xl border border-line px-3 py-2 text-[11px] text-muted">
              {NODE_KIND_ORDER.map((k) => (
                <span key={k} className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-sm" style={{ background: NODE_KINDS[k].color }} />
                  {NODE_KINDS[k].label}
                </span>
              ))}
              <span className="h-3 w-px bg-line" />
              {EDGE_KIND_ORDER.map((k) => (
                <span key={k} className="flex items-center gap-1.5">
                  <svg width="18" height="6"><line x1="0" y1="3" x2="18" y2="3" stroke={EDGE_KINDS[k].color} strokeWidth="2" strokeDasharray={EDGE_KINDS[k].dash} /></svg>
                  {EDGE_KINDS[k].label}
                </span>
              ))}
              {prefs.showCycles && analysis.cycles.length > 0 && (
                <span className="flex items-center gap-1.5 text-danger">
                  <span className="h-0.5 w-4 bg-danger" /> Cycle
                </span>
              )}
            </div>
          </Panel>
        </ReactFlow>

        {model.nodes.length === 0 && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <p className="rounded-xl border border-dashed border-line bg-card/80 px-5 py-4 text-sm text-muted">All node types are filtered out – adjust the filters.</p>
          </div>
        )}

        <AnimatePresence>
          {selectedFile && (
            <motion.div
              key="details"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 24 }}
              transition={{ duration: 0.18 }}
              className="absolute inset-x-0 bottom-0 z-20 h-[58%] md:inset-x-auto md:bottom-3 md:right-3 md:top-3 md:h-auto md:w-[332px]"
            >
              <NodeDetailsPanel
                project={project}
                analysis={analysis}
                adjacency={adjacency}
                file={selectedFile}
                transitive={prefs.transitive}
                onTransitive={(v) => setPrefs(project.id, { transitive: v })}
                onClose={() => select(null)}
                onFocus={focusAndSelect}
                onOpenExplorer={() => {
                  selectInExplorer(project.id, selectedFile.id);
                  navigate("/architecture");
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function GraphPage() {
  const { project, analysis, adjacency } = useProjectData();
  if (!project || !analysis || !adjacency) return <NoProjectState />;
  return (
    <div className="h-full">
      <ReactFlowProvider>
        <GraphCanvas key={project.id} project={project} analysis={analysis} adjacency={adjacency} />
      </ReactFlowProvider>
    </div>
  );
}

```

================================================================================
📄 **src\features\graph\GraphToolbar.tsx**
Size: 7.77 KB | Lines: 153
================================================================================

```tsx
import { useReactFlow } from "@xyflow/react";
import { Layers, RotateCcw, Search, SlidersHorizontal, X } from "lucide-react";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Popover } from "@/components/ui/Popover";
import { KindIcon, Segmented, Toggle } from "@/components/ui/primitives";
import { EDGE_KINDS, EDGE_KIND_ORDER, NODE_KINDS, NODE_KIND_ORDER } from "@/constants";
import { LAYOUTS } from "@/lib/layout";
import { useGraphStore, type GraphPrefs } from "@/stores/graphStore";
import type { AnalysisResult, CodeFile, EdgeKind, LayoutKind, NodeKind, Project } from "@/types";
import { cn } from "@/utils/cn";

interface Props {
  project: Project;
  analysis: AnalysisResult;
  prefs: GraphPrefs;
  nodeCount: number;
  edgeCount: number;
  onPrefs: (patch: Partial<GraphPrefs>) => void;
  onReset: () => void;
  onFocus: (id: string) => void;
}

export function GraphToolbar({ project, analysis, prefs, nodeCount, edgeCount, onPrefs, onReset, onFocus }: Props) {
  const query = useGraphStore((s) => s.query);
  const setQuery = useGraphStore((s) => s.setQuery);
  const { fitView } = useReactFlow();
  const [focused, setFocused] = useState(false);

  const matches = useMemo<CodeFile[]>(() => {
    const q = query.trim().toLowerCase();
    return q ? project.files.filter((f) => f.path.toLowerCase().includes(q)).slice(0, 7) : [];
  }, [query, project.files]);

  const toggleKind = (k: NodeKind) =>
    onPrefs({ hiddenKinds: prefs.hiddenKinds.includes(k) ? prefs.hiddenKinds.filter((x) => x !== k) : [...prefs.hiddenKinds, k] });
  const toggleEdge = (k: EdgeKind) =>
    onPrefs({ hiddenEdgeKinds: prefs.hiddenEdgeKinds.includes(k) ? prefs.hiddenEdgeKinds.filter((x) => x !== k) : [...prefs.hiddenEdgeKinds, k] });
  const activeFilters = prefs.hiddenKinds.length + prefs.hiddenEdgeKinds.length;

  return (
    <div className="flex flex-wrap items-center gap-2 border-b border-line bg-sidebar/60 px-3 py-2.5 sm:px-4">
      <div className="relative min-w-[180px] flex-1 sm:max-w-xs">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-subtle" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setTimeout(() => setFocused(false), 120)}
          placeholder="Find a node…"
          aria-label="Search graph nodes"
          className="h-9 w-full rounded-lg border border-line bg-card pl-9 pr-8 text-sm text-fg placeholder:text-subtle focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
        />
        {query && (
          <button onClick={() => setQuery("")} aria-label="Clear search" className="absolute right-2 top-1/2 -translate-y-1/2 text-subtle hover:text-fg">
            <X className="h-3.5 w-3.5" />
          </button>
        )}
        {focused && matches.length > 0 && (
          <ul className="absolute left-0 right-0 top-full z-30 mt-1.5 overflow-hidden rounded-xl border border-line bg-card p-1 shadow-2xl">
            {matches.map((f) => (
              <li key={f.id}>
                <button onMouseDown={() => onFocus(f.id)} className="flex w-full items-center gap-2.5 rounded-lg px-2 py-1.5 text-left hover:bg-elevated">
                  <KindIcon kind={f.kind} size={22} />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[13px] text-fg">{f.stem}</span>
                    <span className="block truncate font-mono text-[10px] text-subtle">{f.path}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <Segmented<LayoutKind>
        value={prefs.layout}
        onChange={(layout) => onPrefs({ layout })}
        options={(Object.keys(LAYOUTS) as LayoutKind[]).map((k) => ({ value: k, label: LAYOUTS[k].label }))}
      />

      <Popover
        align="left"
        panelClassName="w-72 p-4"
        trigger={({ toggle }) => (
          <Button variant="secondary" size="sm" icon={<SlidersHorizontal className="h-4 w-4" />} onClick={toggle}>
            Filters
            {activeFilters > 0 && <span className="rounded-full bg-primary px-1.5 text-[10px] text-white">{activeFilters}</span>}
          </Button>
        )}
      >
        {() => (
          <div className="space-y-4">
            <div>
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-subtle">File type</p>
              <div className="space-y-1">
                {NODE_KIND_ORDER.map((k) => {
                  const on = !prefs.hiddenKinds.includes(k);
                  return (
                    <label key={k} className="flex cursor-pointer items-center gap-2.5 rounded-md px-1.5 py-1 hover:bg-elevated">
                      <input type="checkbox" checked={on} onChange={() => toggleKind(k)} className="h-3.5 w-3.5 accent-primary" />
                      <span className="h-2.5 w-2.5 rounded-sm" style={{ background: NODE_KINDS[k].color }} />
                      <span className={cn("flex-1 text-sm", on ? "text-fg" : "text-subtle")}>{NODE_KINDS[k].plural}</span>
                      <span className="text-xs tabular-nums text-subtle">{analysis.kindCounts[k]}</span>
                    </label>
                  );
                })}
              </div>
            </div>
            <div>
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-subtle">Dependency type</p>
              <div className="space-y-1">
                {EDGE_KIND_ORDER.map((k) => {
                  const on = !prefs.hiddenEdgeKinds.includes(k);
                  return (
                    <label key={k} className="flex cursor-pointer items-center gap-2.5 rounded-md px-1.5 py-1 hover:bg-elevated">
                      <input type="checkbox" checked={on} onChange={() => toggleEdge(k)} className="h-3.5 w-3.5 accent-primary" />
                      <svg width="22" height="8"><line x1="0" y1="4" x2="22" y2="4" stroke={EDGE_KINDS[k].color} strokeWidth="2" strokeDasharray={EDGE_KINDS[k].dash} /></svg>
                      <span className={cn("flex-1 text-sm", on ? "text-fg" : "text-subtle")}>{EDGE_KINDS[k].label}</span>
                      <span className="text-xs tabular-nums text-subtle">{analysis.edgeKindCounts[k]}</span>
                    </label>
                  );
                })}
              </div>
            </div>
            <div className="space-y-2.5 border-t border-line pt-3 text-sm text-fg">
              <div className="flex items-center justify-between">Highlight cycles <Toggle checked={prefs.showCycles} onChange={(v) => onPrefs({ showCycles: v })} label="Highlight cycles" /></div>
              <div className="flex items-center justify-between">Show minimap <Toggle checked={prefs.showMiniMap} onChange={(v) => onPrefs({ showMiniMap: v })} label="Show minimap" /></div>
            </div>
            {activeFilters > 0 && (
              <Button variant="ghost" size="sm" className="w-full" onClick={() => onPrefs({ hiddenKinds: [], hiddenEdgeKinds: [] })}>
                Clear filters
              </Button>
            )}
          </div>
        )}
      </Popover>

      <div className="ml-auto flex items-center gap-2">
        <span className="hidden items-center gap-1.5 text-xs text-muted lg:flex">
          <Layers className="h-3.5 w-3.5" /> {nodeCount} nodes · {edgeCount} edges
        </span>
        <Button variant="ghost" size="sm" icon={<RotateCcw className="h-4 w-4" />} onClick={onReset} title="Discard dragged positions and re-run the layout">
          <span className="hidden sm:inline">Reset layout</span>
        </Button>
        <Button variant="outline" size="sm" onClick={() => void fitView({ padding: 0.2, duration: 400 })}>
          Fit view
        </Button>
      </div>
    </div>
  );
}

```

================================================================================
📄 **src\features\graph\NodeDetailsPanel.tsx**
Size: 3.51 KB | Lines: 81
================================================================================

```tsx
import { FolderTree, X } from "lucide-react";
import { useMemo } from "react";
import { CouplingMeter, FileList, FileMetaGrid, Section } from "@/components/shared/FileDetails";
import { Button } from "@/components/ui/Button";
import { KindBadge, KindIcon, Toggle } from "@/components/ui/primitives";
import type { Adjacency } from "@/lib/graph";
import { getRelatedFiles } from "@/lib/project";
import type { AnalysisResult, CodeFile, Project } from "@/types";

interface Props {
  project: Project;
  analysis: AnalysisResult;
  adjacency: Adjacency;
  file: CodeFile;
  transitive: boolean;
  onTransitive: (v: boolean) => void;
  onClose: () => void;
  onFocus: (id: string) => void;
  onOpenExplorer: () => void;
}

export function NodeDetailsPanel({ project, analysis, adjacency, file, transitive, onTransitive, onClose, onFocus, onOpenExplorer }: Props) {
  const related = useMemo(() => getRelatedFiles(project, adjacency, file.id), [project, adjacency, file.id]);
  const metrics = analysis.metrics[file.id];

  return (
    <div className="glass flex h-full flex-col overflow-hidden rounded-t-2xl border border-line shadow-2xl md:rounded-2xl">
      <div className="flex items-start gap-3 border-b border-line p-4">
        <KindIcon kind={file.kind} size={40} />
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-base font-semibold text-fg">{file.stem}</h3>
          <p className="truncate font-mono text-[11px] text-subtle">{file.path}</p>
          <div className="mt-1.5">
            <KindBadge kind={file.kind} />
          </div>
        </div>
        <button onClick={onClose} aria-label="Close details" className="rounded-md p-1.5 text-muted hover:bg-elevated hover:text-fg">
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="min-h-0 flex-1 space-y-5 overflow-y-auto p-4">
        <FileMetaGrid file={file} metrics={metrics} />
        <CouplingMeter metrics={metrics} />

        <div className="flex items-center justify-between rounded-lg border border-line bg-app/50 px-3 py-2.5">
          <div>
            <p className="text-xs font-medium text-fg">Include indirect links</p>
            <p className="text-[11px] text-subtle">Highlight the full transitive chain</p>
          </div>
          <Toggle checked={transitive} onChange={onTransitive} label="Highlight transitive dependencies" />
        </div>

        <Section title="Depends on" count={related.direct.length}>
          <FileList files={related.direct.map((f) => ({ file: f }))} onSelect={onFocus} empty="No outgoing dependencies – a leaf module." />
        </Section>
        <Section title="Used by" count={related.dependents.length}>
          <FileList files={related.dependents.map((f) => ({ file: f }))} onSelect={onFocus} empty="Nothing imports this file." />
        </Section>
        {file.externals.length > 0 && (
          <Section title="External packages" count={file.externals.length}>
            <div className="flex flex-wrap gap-1.5">
              {file.externals.map((e) => (
                <span key={e} className="rounded-md border border-line bg-elevated px-2 py-0.5 font-mono text-[11px] text-muted">
                  {e}
                </span>
              ))}
            </div>
          </Section>
        )}
      </div>

      <div className="border-t border-line p-3">
        <Button variant="secondary" size="sm" className="w-full" icon={<FolderTree className="h-4 w-4" />} onClick={onOpenExplorer}>
          Open in architecture explorer
        </Button>
      </div>
    </div>
  );
}

```

================================================================================
📄 **src\features\insights\ComplexityScatter.tsx**
Size: 2.88 KB | Lines: 68
================================================================================

```tsx
import { useState } from "react";
import { NODE_KINDS } from "@/constants";
import type { AnalysisResult, Project } from "@/types";

interface Props {
  project: Project;
  analysis: AnalysisResult;
  onOpen: (id: string) => void;
}

/** Complexity (y) vs. fan-out (x); bubble size = lines of code. Top-right = refactoring candidates. */
export function ComplexityScatter({ project, analysis, onOpen }: Props) {
  const [hover, setHover] = useState<string | null>(null);
  const W = 560;
  const H = 260;
  const pad = { l: 36, r: 12, t: 12, b: 28 };
  const maxX = Math.max(4, ...project.files.map((f) => analysis.metrics[f.id].fanOut)) + 1;
  const maxY = Math.max(10, ...project.files.map((f) => f.complexity)) + 2;
  const maxLoc = Math.max(...project.files.map((f) => f.loc));
  const sx = (v: number) => pad.l + (v / maxX) * (W - pad.l - pad.r);
  const sy = (v: number) => H - pad.b - (v / maxY) * (H - pad.t - pad.b);
  const active = project.files.find((f) => f.id === hover);

  return (
    <div className="relative">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Complexity versus fan-out scatter plot">
        <rect x={sx(maxX * 0.55)} y={sy(maxY)} width={W - pad.r - sx(maxX * 0.55)} height={sy(maxY * 0.5) - sy(maxY)} fill="#EF4444" opacity={0.06} rx={6} />
        {[0, 0.25, 0.5, 0.75, 1].map((g) => (
          <g key={g}>
            <line x1={pad.l} x2={W - pad.r} y1={sy(maxY * g)} y2={sy(maxY * g)} stroke="var(--line)" strokeDasharray="3 4" />
            <text x={pad.l - 6} y={sy(maxY * g) + 3} textAnchor="end" fontSize="9" fill="var(--subtle)">{Math.round(maxY * g)}</text>
          </g>
        ))}
        <text x={W / 2} y={H - 6} textAnchor="middle" fontSize="10" fill="var(--subtle)">fan-out (dependencies) →</text>
        {project.files.map((f) => {
          const m = analysis.metrics[f.id];
          const r = 4 + (f.loc / maxLoc) * 9;
          return (
            <circle
              key={f.id}
              cx={sx(m.fanOut) + ((f.loc % 7) - 3)}
              cy={sy(f.complexity) + ((f.complexity % 5) - 2)}
              r={r}
              fill={NODE_KINDS[f.kind].color}
              fillOpacity={hover && hover !== f.id ? 0.2 : 0.65}
              stroke={NODE_KINDS[f.kind].color}
              strokeWidth={hover === f.id ? 2 : 1}
              className="cursor-pointer transition-all"
              onMouseEnter={() => setHover(f.id)}
              onMouseLeave={() => setHover(null)}
              onClick={() => onOpen(f.id)}
            />
          );
        })}
      </svg>
      <div className="mt-1 h-5 text-xs text-muted">
        {active ? (
          <>
            <b className="text-fg">{active.stem}</b> · complexity {active.complexity} · {analysis.metrics[active.id].fanOut} deps · {active.loc} lines
          </>
        ) : (
          "Hover a bubble for details · click to open it in the graph."
        )}
      </div>
    </div>
  );
}

```

================================================================================
📄 **src\features\insights\InsightsPage.tsx**
Size: 6.51 KB | Lines: 132
================================================================================

```tsx
import { AlertTriangle, ArrowRight, Braces, FileCode2, Gauge, Ruler } from "lucide-react";
import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { BarList, StackedColumns } from "@/components/charts/charts";
import { NoProjectState } from "@/components/layout/NoProjectState";
import { Card, CardHeader, PageHeader } from "@/components/ui/Card";
import { NODE_KINDS, NODE_KIND_ORDER } from "@/constants";
import { useProjectData } from "@/hooks/useProjectData";
import { useAnalysisStore } from "@/stores/analysisStore";
import { useGraphStore } from "@/stores/graphStore";
import { formatNumber } from "@/utils/helpers";
import { StatCard } from "../dashboard/StatCard";
import { ComplexityScatter } from "./ComplexityScatter";
import { RelationshipMatrix } from "./RelationshipMatrix";
import { SuggestionList } from "./SuggestionList";

const BUCKETS = [
  { label: "<50", max: 50 },
  { label: "50-100", max: 100 },
  { label: "100-200", max: 200 },
  { label: "200-300", max: 300 },
  { label: "300+", max: Infinity },
];

export default function InsightsPage() {
  const { project, analysis } = useProjectData();
  const navigate = useNavigate();
  const select = useGraphStore((s) => s.select);
  const setTab = useAnalysisStore((s) => s.setTab);

  const loc = useMemo(() => {
    if (!project) return [];
    return NODE_KIND_ORDER.map((k) => ({ kind: k, loc: project.files.filter((f) => f.kind === k).reduce((s, f) => s + f.loc, 0) })).filter((x) => x.loc > 0);
  }, [project]);

  const histogram = useMemo(() => {
    if (!project) return [];
    let prev = 0;
    return BUCKETS.map((b) => {
      const n = project.files.filter((f) => f.loc >= prev && f.loc < b.max).length;
      prev = b.max;
      return { label: b.label, segments: [{ name: "Files", value: n, color: "#8B5CF6" }] };
    });
  }, [project]);

  if (!project || !analysis) return <NoProjectState />;

  const openInGraph = (id: string) => {
    select(id);
    navigate("/graph");
  };
  const files = project.files;
  const avgLoc = Math.round(analysis.totals.loc / Math.max(1, files.length));
  const avgComplexity = (files.reduce((s, f) => s + f.complexity, 0) / Math.max(1, files.length)).toFixed(1);
  const largest = [...files].sort((a, b) => b.loc - a.loc)[0];
  const complex = [...files].sort((a, b) => b.complexity - a.complexity).slice(0, 6);

  return (
    <div className="mx-auto max-w-[1500px] p-4 sm:p-6">
      <PageHeader title="Code insights" description="File statistics, module relationships and prioritised refactoring opportunities." />

      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        <StatCard label="Lines of code" value={formatNumber(analysis.totals.loc)} icon={FileCode2} color="#6366F1" hint={`${files.length} files`} />
        <StatCard label="Avg. file size" value={`${avgLoc} loc`} icon={Ruler} color="#22D3EE" hint={largest ? `Largest: ${largest.stem} (${largest.loc})` : undefined} />
        <StatCard label="Avg. complexity" value={avgComplexity} icon={Gauge} color="#F59E0B" hint="Estimated cyclomatic score" />
        <StatCard label="Type-only imports" value={`${Math.round((analysis.edgeKindCounts.type / Math.max(1, analysis.totals.dependencies)) * 100)}%`} icon={Braces} color="#EC4899" hint={`${analysis.edgeKindCounts.type} of ${analysis.totals.dependencies} edges`} />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <Card className="pb-5">
          <CardHeader title="Lines of code by type" />
          <div className="px-5 pt-4">
            <BarList items={loc.map((x) => ({ label: NODE_KINDS[x.kind].plural, value: x.loc, color: NODE_KINDS[x.kind].color, sub: `${x.loc.toLocaleString()} loc` }))} />
          </div>
        </Card>
        <Card className="pb-5">
          <CardHeader title="File size distribution" subtitle="Number of files per LOC bucket" />
          <div className="px-5 pt-4"><StackedColumns data={histogram} height={140} /></div>
        </Card>
        <Card className="pb-5">
          <CardHeader title="Most complex files" subtitle="Click to inspect in graph" />
          <div className="px-5 pt-4">
            <BarList items={complex.map((f) => ({ label: f.stem, value: f.complexity, color: NODE_KINDS[f.kind].color, onClick: () => openInGraph(f.id) }))} />
          </div>
        </Card>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Card className="pb-5">
          <CardHeader title="Module relationships" subtitle="Dependencies flowing between file types" />
          <div className="px-5 pt-4"><RelationshipMatrix project={project} /></div>
        </Card>
        <Card className="pb-5">
          <CardHeader title="Dependency complexity" subtitle="Complexity vs. fan-out · bubble size = LOC" />
          <div className="px-5 pt-4"><ComplexityScatter project={project} analysis={analysis} onOpen={openInGraph} /></div>
        </Card>
      </div>

      {analysis.cycles.length > 0 && (
        <Card className="mt-4 border-danger/30 bg-danger/5 p-5">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-danger" />
            <div className="min-w-0 flex-1">
              <h3 className="text-sm font-semibold text-fg">{analysis.cycles.length} circular dependency warning{analysis.cycles.length > 1 ? "s" : ""}</h3>
              <ul className="mt-2 space-y-1.5">
                {analysis.cycles.map((c) => (
                  <li key={c.id} className="flex flex-wrap items-center gap-1.5 text-xs text-muted">
                    {[...c.path, c.path[0]].map((id, i) => (
                      <span key={i} className="inline-flex items-center gap-1.5">
                        {i > 0 && <ArrowRight className="h-3 w-3 text-danger" />}
                        <span className="font-mono text-fg">{project.files.find((f) => f.id === id)?.stem}</span>
                      </span>
                    ))}
                  </li>
                ))}
              </ul>
              <button onClick={() => { setTab("cycles"); navigate("/analysis"); }} className="mt-3 text-xs font-medium text-primary hover:underline">
                Review and fix cycles →
              </button>
            </div>
          </div>
        </Card>
      )}

      <Card className="mt-4 pb-5">
        <CardHeader title="Architecture suggestions & refactoring opportunities" subtitle={`${analysis.suggestions.length} recommendations ranked by severity`} />
        <div className="px-5 pt-4"><SuggestionList key={project.id} project={project} suggestions={analysis.suggestions} /></div>
      </Card>
    </div>
  );
}

```

================================================================================
📄 **src\features\insights\RelationshipMatrix.tsx**
Size: 2.74 KB | Lines: 64
================================================================================

```tsx
import { useState } from "react";
import { NODE_KINDS, NODE_KIND_ORDER } from "@/constants";
import type { NodeKind, Project } from "@/types";

/** Heat-map of how many dependencies flow from one file type (row) into another (column). */
export function RelationshipMatrix({ project }: { project: Project }) {
  const [hover, setHover] = useState<{ from: NodeKind; to: NodeKind } | null>(null);
  const kindOf = new Map(project.files.map((f) => [f.id, f.kind]));
  const counts = new Map<string, number>();
  project.edges.forEach((e) => {
    const k = `${kindOf.get(e.source)}>${kindOf.get(e.target)}`;
    counts.set(k, (counts.get(k) ?? 0) + 1);
  });
  const max = Math.max(1, ...counts.values());

  return (
    <div>
      <div className="overflow-x-auto">
        <div className="grid min-w-[420px] gap-1" style={{ gridTemplateColumns: `72px repeat(${NODE_KIND_ORDER.length}, minmax(0, 1fr))` }}>
          <span className="text-[10px] text-subtle">from ↓ / to →</span>
          {NODE_KIND_ORDER.map((k) => (
            <span key={k} className="truncate text-center text-[10px] font-medium" style={{ color: NODE_KINDS[k].color }}>
              {NODE_KINDS[k].label}
            </span>
          ))}
          {NODE_KIND_ORDER.map((from) => (
            <div key={from} className="contents">
              <span className="truncate pr-1 text-right text-[10px] font-medium leading-8" style={{ color: NODE_KINDS[from].color }}>
                {NODE_KINDS[from].label}
              </span>
              {NODE_KIND_ORDER.map((to) => {
                const n = counts.get(`${from}>${to}`) ?? 0;
                return (
                  <div
                    key={to}
                    onMouseEnter={() => setHover({ from, to })}
                    onMouseLeave={() => setHover(null)}
                    className="flex h-8 items-center justify-center rounded-md text-[11px] font-medium tabular-nums transition-transform hover:scale-110"
                    style={{
                      background: n ? `color-mix(in srgb, ${NODE_KINDS[from].color} ${Math.round(12 + (n / max) * 70)}%, transparent)` : "var(--elevated)",
                      color: n ? "var(--fg)" : "var(--subtle)",
                    }}
                  >
                    {n || "·"}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
      <p className="mt-3 h-4 text-xs text-muted">
        {hover ? (
          <>
            <b className="text-fg">{counts.get(`${hover.from}>${hover.to}`) ?? 0}</b> dependencies from {NODE_KINDS[hover.from].plural.toLowerCase()} into {NODE_KINDS[hover.to].plural.toLowerCase()}
          </>
        ) : (
          "Hover a cell to see the relationship."
        )}
      </p>
    </div>
  );
}

```

================================================================================
📄 **src\features\insights\SuggestionList.tsx**
Size: 3.98 KB | Lines: 86
================================================================================

```tsx
import { ChevronDown, Hammer, Lightbulb } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Badge, EmptyState, SeverityBadge } from "@/components/ui/primitives";
import { useArchitectureStore } from "@/stores/architectureStore";
import type { Project, Suggestion } from "@/types";
import { cn } from "@/utils/cn";

const CATEGORIES = ["All", "Cycles", "Coupling", "Hygiene", "Layering", "Complexity", "Depth"] as const;

export function SuggestionList({ project, suggestions }: { project: Project; suggestions: Suggestion[] }) {
  const navigate = useNavigate();
  const select = useArchitectureStore((s) => s.select);
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [open, setOpen] = useState<string | null>(suggestions[0]?.id ?? null);
  const byId = new Map(project.files.map((f) => [f.id, f]));
  const visible = suggestions.filter((s) => category === "All" || s.category === category);
  const present = new Set(suggestions.map((s) => s.category));

  if (suggestions.length === 0) {
    return <EmptyState icon={Lightbulb} title="Nothing to improve" description="No architecture issues were detected for this project." />;
  }

  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-1.5">
        {CATEGORIES.filter((c) => c === "All" || present.has(c)).map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={cn("rounded-full border px-3 py-1 text-xs font-medium transition-colors", category === c ? "border-primary bg-primary/15 text-fg" : "border-line text-muted hover:text-fg")}
          >
            {c}
          </button>
        ))}
      </div>
      <ul className="space-y-2">
        {visible.map((s) => {
          const expanded = open === s.id;
          return (
            <li key={s.id} className="overflow-hidden rounded-xl border border-line bg-app/40">
              <button onClick={() => setOpen(expanded ? null : s.id)} className="flex w-full items-start gap-3 p-4 text-left" aria-expanded={expanded}>
                <Hammer className="mt-0.5 h-4 w-4 shrink-0 text-muted" />
                <span className="min-w-0 flex-1">
                  <span className="mb-1.5 flex flex-wrap items-center gap-1.5">
                    <SeverityBadge severity={s.severity} />
                    <Badge>{s.category}</Badge>
                    <Badge>{s.effort} effort</Badge>
                  </span>
                  <span className="block text-sm font-medium text-fg">{s.title}</span>
                </span>
                <ChevronDown className={cn("mt-1 h-4 w-4 shrink-0 text-subtle transition-transform", expanded && "rotate-180")} />
              </button>
              {expanded && (
                <div className="border-t border-line px-4 py-3 pl-11">
                  <p className="text-sm leading-relaxed text-muted">{s.description}</p>
                  {s.targets.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {s.targets.slice(0, 10).map((t) => {
                        const f = byId.get(t);
                        return f ? (
                          <button
                            key={t}
                            onClick={() => {
                              select(project.id, t);
                              navigate("/architecture");
                            }}
                            className="rounded-md border border-line bg-elevated px-2 py-0.5 font-mono text-[11px] text-muted hover:border-primary/50 hover:text-fg"
                          >
                            {f.stem}
                          </button>
                        ) : null;
                      })}
                      {s.targets.length > 10 && <span className="text-xs text-subtle">+{s.targets.length - 10} more</span>}
                    </div>
                  )}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

```

================================================================================
📄 **src\features\projects\DeleteProjectModal.tsx**
Size: 1.33 KB | Lines: 34
================================================================================

```tsx
import { Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { useProjectStore } from "@/stores/projectStore";
import type { Project } from "@/types";

export function DeleteProjectModal({ project, onClose, onDeleted }: { project: Project | null; onClose: () => void; onDeleted?: () => void }) {
  const deleteProject = useProjectStore((s) => s.deleteProject);
  return (
    <Modal open={!!project} onClose={onClose} title="Delete project?" description="This permanently removes the project, its graph layout and analysis data from this browser.">
      <p className="rounded-lg border border-danger/30 bg-danger/10 px-3 py-2.5 text-sm text-fg">
        You are about to delete <b>{project?.name}</b>. This cannot be undone.
      </p>
      <div className="mt-5 flex justify-end gap-2">
        <Button variant="ghost" onClick={onClose}>Cancel</Button>
        <Button
          variant="danger"
          icon={<Trash2 className="h-4 w-4" />}
          onClick={() => {
            if (!project) return;
            deleteProject(project.id);
            toast.success(`${project.name} deleted`);
            onClose();
            onDeleted?.();
          }}
        >
          Delete project
        </Button>
      </div>
    </Modal>
  );
}

```

================================================================================
📄 **src\features\projects\ProjectCard.tsx**
Size: 5.88 KB | Lines: 117
================================================================================

```tsx
import { CheckCircle2, Copy, ExternalLink, MoreHorizontal, Network, Pencil, Star, Trash2 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Popover } from "@/components/ui/Popover";
import { Badge } from "@/components/ui/primitives";
import { STATUS_STYLES } from "@/constants";
import { getAnalysis } from "@/hooks/useProjectData";
import { useAnalysisStore } from "@/stores/analysisStore";
import { useGraphStore } from "@/stores/graphStore";
import { useProjectStore } from "@/stores/projectStore";
import type { Project } from "@/types";
import { cn } from "@/utils/cn";
import { scoreColor, scoreStatus, timeAgo } from "@/utils/helpers";

interface Props {
  project: Project;
  active: boolean;
  onEdit: (p: Project) => void;
  onDelete: (p: Project) => void;
}

export function ProjectCard({ project, active, onEdit, onDelete }: Props) {
  const navigate = useNavigate();
  const hubThreshold = useAnalysisStore((s) => s.hubThreshold);
  const setActive = useProjectStore((s) => s.setActive);
  const duplicate = useProjectStore((s) => s.duplicate);
  const toggleFavorite = useProjectStore((s) => s.toggleFavorite);
  const selectNode = useGraphStore((s) => s.select);
  const a = getAnalysis(project, hubThreshold);
  const status = STATUS_STYLES[scoreStatus(a.healthScore)];

  const activate = () => {
    setActive(project.id);
    selectNode(null);
    toast.success(`Switched to ${project.name}`);
  };

  const item = "flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-sm text-muted hover:bg-elevated hover:text-fg";

  return (
    <div className={cn("group flex flex-col rounded-xl border bg-card p-5 transition-colors hover:border-primary/40", active ? "border-primary/60 shadow-[0_0_0_1px] shadow-primary/30" : "border-line")}>
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary/25 to-accent/15 text-sm font-semibold text-primary">
          {project.name.slice(0, 2).toUpperCase()}
        </span>
        <div className="min-w-0 flex-1">
          <Link to={`/projects/${project.id}`} className="block truncate text-sm font-semibold text-fg hover:text-primary">
            {project.name}
          </Link>
          <p className="truncate font-mono text-[11px] text-subtle">{project.repository || "no repository"}</p>
        </div>
        <button onClick={() => toggleFavorite(project.id)} aria-label={project.favorite ? "Remove from favorites" : "Add to favorites"} className="rounded-md p-1.5 text-subtle hover:bg-elevated">
          <Star className={cn("h-4 w-4", project.favorite && "fill-warning text-warning")} />
        </button>
        <Popover
          panelClassName="w-48 p-1.5"
          trigger={({ toggle }) => (
            <button onClick={toggle} aria-label="Project actions" className="rounded-md p-1.5 text-subtle hover:bg-elevated hover:text-fg">
              <MoreHorizontal className="h-4 w-4" />
            </button>
          )}
        >
          {(close) => (
            <>
              <button className={item} onClick={() => { close(); navigate(`/projects/${project.id}`); }}><ExternalLink className="h-4 w-4" /> Open details</button>
              <button className={item} onClick={() => { close(); onEdit(project); }}><Pencil className="h-4 w-4" /> Edit</button>
              <button className={item} onClick={() => { close(); const c = duplicate(project.id); if (c) toast.success(`Created ${c.name}`); }}><Copy className="h-4 w-4" /> Duplicate</button>
              <button className={cn(item, "hover:bg-danger/10 hover:text-danger")} onClick={() => { close(); onDelete(project); }}><Trash2 className="h-4 w-4" /> Delete</button>
            </>
          )}
        </Popover>
      </div>

      <p className="mt-3 line-clamp-2 min-h-10 text-sm text-muted">{project.description || "No description provided."}</p>

      <div className="mt-3 flex flex-wrap gap-1.5">
        <Badge color="#6366F1">{project.framework}</Badge>
        <Badge>{project.language}</Badge>
        {project.tags.map((t) => <Badge key={t}>#{t}</Badge>)}
      </div>

      <div className="mt-4 grid grid-cols-4 gap-2 border-t border-line pt-4 text-center">
        {[["Files", project.files.length], ["Deps", project.edges.length], ["Cycles", a.cycles.length]].map(([l, v]) => (
          <div key={l}>
            <p className="text-base font-semibold tabular-nums text-fg">{v}</p>
            <p className="text-[10px] uppercase tracking-wider text-subtle">{l}</p>
          </div>
        ))}
        <div>
          <p className="text-base font-semibold tabular-nums" style={{ color: scoreColor(a.healthScore) }}>{a.healthScore}</p>
          <p className="text-[10px] uppercase tracking-wider text-subtle">Health</p>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-2">
        <span className="flex items-center gap-1.5 text-[11px]" style={{ color: status.color }}>
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: status.color }} />
          {status.label} · {timeAgo(project.updatedAt)}
        </span>
        <div className="flex gap-1.5">
          {active ? (
            <span className="flex items-center gap-1 rounded-lg bg-primary/12 px-2.5 py-1.5 text-xs font-medium text-primary"><CheckCircle2 className="h-3.5 w-3.5" /> Active</span>
          ) : (
            <button onClick={activate} className="rounded-lg border border-line px-2.5 py-1.5 text-xs font-medium text-fg hover:border-primary/50">Switch</button>
          )}
          <button
            onClick={() => { if (!active) activate(); navigate("/graph"); }}
            className="flex items-center gap-1 rounded-lg bg-primary/12 px-2.5 py-1.5 text-xs font-medium text-primary hover:bg-primary/20"
          >
            <Network className="h-3.5 w-3.5" /> Graph
          </button>
        </div>
      </div>
    </div>
  );
}

```

================================================================================
📄 **src\features\projects\ProjectDetailPage.tsx**
Size: 6.76 KB | Lines: 120
================================================================================

```tsx
import { ArrowLeft, Copy, FolderTree, GitBranch, Lightbulb, Network, Pencil, Trash2 } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import { BarList, DonutChart, ScoreRing } from "@/components/charts/charts";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader } from "@/components/ui/Card";
import { Badge, EmptyState } from "@/components/ui/primitives";
import { NODE_KINDS, NODE_KIND_ORDER, STATUS_STYLES } from "@/constants";
import { getAnalysis } from "@/hooks/useProjectData";
import { useAnalysisStore } from "@/stores/analysisStore";
import { useProjectStore } from "@/stores/projectStore";
import { scoreColor, scoreStatus, timeAgo } from "@/utils/helpers";
import { DeleteProjectModal } from "./DeleteProjectModal";
import { ProjectFormModal } from "./ProjectFormModal";

export default function ProjectDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = useProjectStore((s) => s.projects.find((p) => p.id === id));
  const activeId = useProjectStore((s) => s.activeProjectId);
  const setActive = useProjectStore((s) => s.setActive);
  const duplicate = useProjectStore((s) => s.duplicate);
  const hubThreshold = useAnalysisStore((s) => s.hubThreshold);
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  if (!project) {
    return (
      <div className="mx-auto max-w-xl p-6 pt-16">
        <EmptyState icon={FolderTree} title="Project not found" description="It may have been deleted." action={{ label: "Back to projects", onClick: () => navigate("/projects") }} />
      </div>
    );
  }

  const a = getAnalysis(project, hubThreshold);
  const status = STATUS_STYLES[scoreStatus(a.healthScore)];
  const open = (path: string) => {
    setActive(project.id);
    navigate(path);
  };

  return (
    <div className="mx-auto max-w-[1300px] p-4 sm:p-6">
      <Link to="/projects" className="mb-4 inline-flex items-center gap-1.5 text-sm text-muted hover:text-fg">
        <ArrowLeft className="h-4 w-4" /> All projects
      </Link>

      <Card className="p-5 sm:p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-semibold tracking-tight text-fg">{project.name}</h1>
              <Badge color={status.color}>{status.label}</Badge>
              {project.id === activeId && <Badge color="#6366F1">Active</Badge>}
            </div>
            <p className="mt-2 max-w-2xl text-sm text-muted">{project.description || "No description provided."}</p>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-muted">
              <Badge color="#6366F1">{project.framework}</Badge>
              <Badge>{project.language}</Badge>
              {project.tags.map((t) => <Badge key={t}>#{t}</Badge>)}
              <span className="font-mono text-subtle">{project.repository}</span>
              <span>· created {timeAgo(project.createdAt)} · updated {timeAgo(project.updatedAt)}</span>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              <Button size="sm" icon={<Network className="h-4 w-4" />} onClick={() => open("/graph")}>Open graph</Button>
              <Button size="sm" variant="secondary" icon={<FolderTree className="h-4 w-4" />} onClick={() => open("/architecture")}>Explorer</Button>
              <Button size="sm" variant="secondary" icon={<GitBranch className="h-4 w-4" />} onClick={() => open("/analysis")}>Analysis</Button>
              <Button size="sm" variant="secondary" icon={<Lightbulb className="h-4 w-4" />} onClick={() => open("/insights")}>Insights</Button>
            </div>
          </div>
          <div className="flex items-center gap-4 lg:flex-col"><ScoreRing score={a.healthScore} size={120} label="health" /></div>
        </div>
        <div className="mt-5 flex flex-wrap gap-2 border-t border-line pt-4">
          <Button size="sm" variant="outline" icon={<Pencil className="h-4 w-4" />} onClick={() => setEditOpen(true)}>Edit</Button>
          <Button size="sm" variant="outline" icon={<Copy className="h-4 w-4" />} onClick={() => { const c = duplicate(project.id); if (c) { toast.success(`Created ${c.name}`); navigate(`/projects/${c.id}`); } }}>Duplicate</Button>
          {project.id !== activeId && <Button size="sm" variant="outline" onClick={() => { setActive(project.id); toast.success(`Switched to ${project.name}`); }}>Make active</Button>}
          <Button size="sm" variant="danger" className="sm:ml-auto" icon={<Trash2 className="h-4 w-4" />} onClick={() => setDeleteOpen(true)}>Delete</Button>
        </div>
      </Card>

      <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
        {[["Files", a.totals.files], ["Dependencies", a.totals.dependencies], ["Circular", a.cycles.length], ["Unused packages", a.unusedPackages.length]].map(([l, v]) => (
          <Card key={l} className="p-4">
            <p className="text-xs text-muted">{l}</p>
            <p className="mt-1 text-2xl font-semibold tabular-nums text-fg">{v}</p>
          </Card>
        ))}
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <Card className="pb-5">
          <CardHeader title="File composition" />
          <div className="flex flex-col items-center gap-5 px-5 pt-4 sm:flex-row">
            <DonutChart size={150} centerValue={a.totals.files} centerLabel="files" data={NODE_KIND_ORDER.map((k) => ({ label: NODE_KINDS[k].plural, value: a.kindCounts[k], color: NODE_KINDS[k].color })).filter((d) => d.value > 0)} />
            <ul className="grid flex-1 grid-cols-2 gap-x-4 gap-y-1.5 text-xs">
              {NODE_KIND_ORDER.map((k) => (
                <li key={k} className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-sm" style={{ background: NODE_KINDS[k].color }} />
                  <span className="flex-1 text-muted">{NODE_KINDS[k].plural}</span>
                  <b className="tabular-nums text-fg">{a.kindCounts[k]}</b>
                </li>
              ))}
            </ul>
          </div>
        </Card>
        <Card className="pb-5">
          <CardHeader title="Health indicators" />
          <div className="px-5 pt-4">
            <BarList max={100} items={a.indicators.map((i) => ({ label: i.label, value: i.score, color: scoreColor(i.score), sub: `${i.score} · ${i.detail}` }))} />
          </div>
        </Card>
      </div>

      <ProjectFormModal open={editOpen} onClose={() => setEditOpen(false)} project={project} />
      <DeleteProjectModal project={deleteOpen ? project : null} onClose={() => setDeleteOpen(false)} onDeleted={() => navigate("/projects")} />
    </div>
  );
}

```

================================================================================
📄 **src\features\projects\ProjectFormModal.tsx**
Size: 4.55 KB | Lines: 99
================================================================================

```tsx
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "@/components/ui/Button";
import { Input, Select, Textarea } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { FRAMEWORKS } from "@/constants";
import { projectSchema, type ProjectFormValues } from "@/lib/schemas";
import { PROJECT_SIZES, type ProjectInput } from "@/services/projectService";
import { useProjectStore } from "@/stores/projectStore";
import { useUIStore } from "@/stores/uiStore";
import type { Framework, Project } from "@/types";

interface Props {
  open: boolean;
  onClose: () => void;
  /** When provided the modal edits this project, otherwise it creates a new one. */
  project?: Project | null;
  onCreated?: (project: Project) => void;
}

const EMPTY: ProjectFormValues = { name: "", description: "", framework: "React", language: "TypeScript", repository: "", tags: "", size: "medium" };

const toInput = (v: ProjectFormValues): ProjectInput => ({
  name: v.name,
  description: v.description,
  framework: v.framework as Framework,
  language: v.language,
  repository: v.repository,
  tags: v.tags.split(",").map((t) => t.trim().toLowerCase()).filter(Boolean).slice(0, 5),
});

export function ProjectFormModal({ open, onClose, project, onCreated }: Props) {
  const addProject = useProjectStore((s) => s.addProject);
  const updateProject = useProjectStore((s) => s.updateProject);
  const notify = useUIStore((s) => s.notify);
  const editing = !!project;
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ProjectFormValues>({ resolver: zodResolver(projectSchema), defaultValues: EMPTY });

  useEffect(() => {
    if (!open) return;
    reset(
      project
        ? { name: project.name, description: project.description, framework: project.framework, language: project.language, repository: project.repository, tags: project.tags.join(", "), size: "medium" }
        : EMPTY
    );
  }, [open, project, reset]);

  const submit = async (values: ProjectFormValues) => {
    const input = toInput(values);
    if (project) {
      updateProject(project.id, input);
      toast.success("Project updated");
    } else {
      await new Promise((r) => setTimeout(r, 700)); // simulated dependency scan
      const created = addProject(input, values.size);
      notify({ title: "Project created", body: `${created.name}: scanned ${created.files.length} files and ${created.edges.length} dependencies.`, tone: "success" });
      toast.success(`${created.name} created`, { description: `Scanned ${created.files.length} files · ${created.edges.length} dependencies` });
      onCreated?.(created);
    }
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title={editing ? "Edit project" : "Create project"} description={editing ? "Update project details." : "A simulated scan generates a dependency graph for the new project."}>
      <form onSubmit={handleSubmit(submit)} className="space-y-4" noValidate>
        <Input id="p-name" label="Project name" placeholder="Acme Dashboard" error={errors.name?.message} {...register("name")} />
        <Textarea id="p-desc" label="Description" placeholder="What does this codebase do?" error={errors.description?.message} {...register("description")} />
        <div className="grid grid-cols-2 gap-3">
          <Select id="p-fw" label="Framework" {...register("framework")}>
            {FRAMEWORKS.map((f) => <option key={f}>{f}</option>)}
          </Select>
          <Select id="p-lang" label="Language" {...register("language")}>
            <option>TypeScript</option>
            <option>JavaScript</option>
          </Select>
        </div>
        <Input id="p-repo" label="Repository" placeholder="github.com/acme/dashboard" error={errors.repository?.message} {...register("repository")} />
        <Input id="p-tags" label="Tags" placeholder="frontend, internal" hint="Comma separated, up to 5" error={errors.tags?.message} {...register("tags")} />
        {!editing && (
          <Select id="p-size" label="Simulated project size" {...register("size")}>
            {Object.entries(PROJECT_SIZES).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
          </Select>
        )}
        <div className="flex justify-end gap-2 pt-2">
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button type="submit" loading={isSubmitting}>{editing ? "Save changes" : "Create & scan"}</Button>
        </div>
      </form>
    </Modal>
  );
}

```

================================================================================
📄 **src\features\projects\ProjectsPage.tsx**
Size: 6.53 KB | Lines: 137
================================================================================

```tsx
import { FolderPlus, FolderSearch, Plus, Search, Star } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/Card";
import { Select } from "@/components/ui/Input";
import { EmptyState, Segmented } from "@/components/ui/primitives";
import { FRAMEWORKS } from "@/constants";
import { getAnalysis } from "@/hooks/useProjectData";
import { useAnalysisStore } from "@/stores/analysisStore";
import { useProjectStore } from "@/stores/projectStore";
import type { Framework, HealthStatus, Project } from "@/types";
import { cn } from "@/utils/cn";
import { scoreStatus } from "@/utils/helpers";
import { DeleteProjectModal } from "./DeleteProjectModal";
import { ProjectCard } from "./ProjectCard";
import { ProjectFormModal } from "./ProjectFormModal";

type StatusFilter = "all" | HealthStatus;
type Sort = "updated" | "name" | "health";

export default function ProjectsPage() {
  const projects = useProjectStore((s) => s.projects);
  const activeId = useProjectStore((s) => s.activeProjectId);
  const restoreDemo = useProjectStore((s) => s.restoreDemo);
  const hubThreshold = useAnalysisStore((s) => s.hubThreshold);
  const [params, setParams] = useSearchParams();

  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<StatusFilter>("all");
  const [framework, setFramework] = useState<"all" | Framework>("all");
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [sort, setSort] = useState<Sort>("updated");
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Project | null>(null);
  const [deleting, setDeleting] = useState<Project | null>(null);

  // `?new=1` (from the project selector) opens the create dialog.
  useEffect(() => {
    if (params.get("new")) {
      setEditing(null);
      setFormOpen(true);
      setParams({}, { replace: true });
    }
  }, [params, setParams]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects
      .filter((p) => !q || [p.name, p.description, p.framework, ...p.tags].some((x) => x.toLowerCase().includes(q)))
      .filter((p) => framework === "all" || p.framework === framework)
      .filter((p) => !favoritesOnly || p.favorite)
      .filter((p) => status === "all" || scoreStatus(getAnalysis(p, hubThreshold).healthScore) === status)
      .sort((a, b) => {
        if (sort === "name") return a.name.localeCompare(b.name);
        if (sort === "health") return getAnalysis(b, hubThreshold).healthScore - getAnalysis(a, hubThreshold).healthScore;
        return +new Date(b.updatedAt) - +new Date(a.updatedAt);
      });
  }, [projects, query, framework, favoritesOnly, status, sort, hubThreshold]);

  const openCreate = () => {
    setEditing(null);
    setFormOpen(true);
  };
  const filtersActive = !!query || status !== "all" || framework !== "all" || favoritesOnly;

  return (
    <div className="mx-auto max-w-[1500px] p-4 sm:p-6">
      <PageHeader
        title="Projects"
        description="Every project keeps its own dependency graph, architecture tree and analysis history."
        actions={<Button icon={<Plus className="h-4 w-4" />} onClick={openCreate}>New project</Button>}
      />

      <div className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-end">
        <div className="relative flex-1 lg:max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-subtle" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, tag or framework…"
            aria-label="Search projects"
            className="h-10 w-full rounded-lg border border-line bg-card pl-9 pr-3 text-sm text-fg placeholder:text-subtle focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>
        <div className="max-w-full overflow-x-auto">
          <Segmented<StatusFilter>
            value={status}
            onChange={setStatus}
            options={[{ value: "all", label: "All" }, { value: "healthy", label: "Healthy" }, { value: "warning", label: "Attention" }, { value: "critical", label: "Critical" }]}
          />
        </div>
        <div className="flex gap-2">
          <Select aria-label="Framework" value={framework} onChange={(e) => setFramework(e.target.value as "all" | Framework)} className="h-10 w-36">
            <option value="all">All frameworks</option>
            {FRAMEWORKS.map((f) => <option key={f}>{f}</option>)}
          </Select>
          <Select aria-label="Sort" value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="h-10 w-36">
            <option value="updated">Recently updated</option>
            <option value="name">Name</option>
            <option value="health">Health score</option>
          </Select>
          <button
            onClick={() => setFavoritesOnly((v) => !v)}
            aria-pressed={favoritesOnly}
            aria-label="Favorites only"
            title="Favorites only"
            className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border", favoritesOnly ? "border-warning/50 bg-warning/10 text-warning" : "border-line text-muted hover:text-fg")}
          >
            <Star className={cn("h-4 w-4", favoritesOnly && "fill-warning")} />
          </button>
        </div>
      </div>

      {projects.length === 0 ? (
        <EmptyState icon={FolderPlus} title="No projects yet" description="Create your first project or restore the bundled demo projects." action={{ label: "Restore demo projects", onClick: restoreDemo }} />
      ) : visible.length === 0 ? (
        <EmptyState
          icon={FolderSearch}
          title="No projects match your filters"
          description="Try a different search term or clear the filters."
          action={filtersActive ? { label: "Clear filters", onClick: () => { setQuery(""); setStatus("all"); setFramework("all"); setFavoritesOnly(false); } } : undefined}
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {visible.map((p) => (
            <ProjectCard key={p.id} project={p} active={p.id === activeId} onEdit={(x) => { setEditing(x); setFormOpen(true); }} onDelete={setDeleting} />
          ))}
        </div>
      )}

      <ProjectFormModal open={formOpen} onClose={() => setFormOpen(false)} project={editing} />
      <DeleteProjectModal project={deleting} onClose={() => setDeleting(null)} />
    </div>
  );
}

```

================================================================================
📄 **src\hooks\useClickOutside.ts**
Size: 638 B | Lines: 17
================================================================================

```typescript
import { useEffect, type RefObject } from "react";

export function useClickOutside(ref: RefObject<HTMLElement | null>, onOutside: () => void, enabled = true): void {
  useEffect(() => {
    if (!enabled) return;
    const handler = (e: MouseEvent | TouchEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onOutside();
    };
    document.addEventListener("mousedown", handler);
    document.addEventListener("touchstart", handler);
    return () => {
      document.removeEventListener("mousedown", handler);
      document.removeEventListener("touchstart", handler);
    };
  }, [ref, onOutside, enabled]);
}

```

================================================================================
📄 **src\hooks\useMediaQuery.ts**
Size: 499 B | Lines: 14
================================================================================

```typescript
import { useEffect, useState } from "react";

export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(() => (typeof window === "undefined" ? false : window.matchMedia(query).matches));
  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = () => setMatches(mql.matches);
    onChange();
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, [query]);
  return matches;
}

```

================================================================================
📄 **src\hooks\useProjectData.ts**
Size: 1.62 KB | Lines: 47
================================================================================

```typescript
import { useMemo } from "react";
import { analyzeProject } from "@/lib/analysis";
import type { Adjacency } from "@/lib/graph";
import { adjacencyFor } from "@/lib/project";
import { useAnalysisStore } from "@/stores/analysisStore";
import { useActiveProject } from "@/stores/projectStore";
import type { AnalysisResult, Project } from "@/types";

const cache = new WeakMap<Project, Map<number, AnalysisResult>>();
const adjCache = new WeakMap<Project, Adjacency>();

/** Memoised analysis – projects are immutable snapshots so identity is a safe cache key. */
export function getAnalysis(project: Project, hubThreshold: number): AnalysisResult {
  let byThreshold = cache.get(project);
  if (!byThreshold) {
    byThreshold = new Map();
    cache.set(project, byThreshold);
  }
  let result = byThreshold.get(hubThreshold);
  if (!result) {
    result = analyzeProject(project, { hubThreshold });
    byThreshold.set(hubThreshold, result);
  }
  return result;
}

export function getAdjacency(project: Project): Adjacency {
  let adj = adjCache.get(project);
  if (!adj) {
    adj = adjacencyFor(project);
    adjCache.set(project, adj);
  }
  return adj;
}

export function useAnalysis(project: Project | null): AnalysisResult | null {
  const hubThreshold = useAnalysisStore((s) => s.hubThreshold);
  return useMemo(() => (project ? getAnalysis(project, hubThreshold) : null), [project, hubThreshold]);
}

export function useProjectData() {
  const project = useActiveProject();
  const analysis = useAnalysis(project);
  const adjacency = useMemo(() => (project ? getAdjacency(project) : null), [project]);
  return { project, analysis, adjacency };
}

```

================================================================================
📄 **src\hooks\useRunAnalysis.ts**
Size: 1.83 KB | Lines: 49
================================================================================

```typescript
import { useCallback, useState } from "react";
import { toast } from "sonner";
import { getAnalysis } from "@/hooks/useProjectData";
import { useAnalysisStore } from "@/stores/analysisStore";
import { useUIStore } from "@/stores/uiStore";
import type { Project } from "@/types";
import { uid } from "@/utils/helpers";

/** Simulates a full re-analysis, records it in the activity log and raises a notification. */
export function useRunAnalysis() {
  const [running, setRunning] = useState(false);
  const addRun = useAnalysisStore((s) => s.addRun);
  const hubThreshold = useAnalysisStore((s) => s.hubThreshold);
  const notify = useUIStore((s) => s.notify);

  const run = useCallback(
    (project: Project) => {
      if (running) return;
      setRunning(true);
      const started = performance.now();
      const id = toast.loading(`Analysing ${project.name}…`);
      window.setTimeout(() => {
        const result = getAnalysis(project, hubThreshold);
        addRun({
          id: uid("run"),
          projectId: project.id,
          projectName: project.name,
          at: new Date().toISOString(),
          score: result.healthScore,
          cycles: result.cycles.length,
          files: project.files.length,
          durationMs: Math.round(performance.now() - started),
          trigger: "manual",
        });
        notify({
          title: "Analysis completed",
          body: `${project.name} scored ${result.healthScore}/100 with ${result.cycles.length} circular chain${result.cycles.length === 1 ? "" : "s"}.`,
          tone: result.healthScore >= 80 ? "success" : result.healthScore >= 60 ? "warning" : "danger",
        });
        toast.success(`Analysis complete · health ${result.healthScore}/100`, { id });
        setRunning(false);
      }, 1100);
    },
    [running, addRun, hubThreshold, notify]
  );

  return { run, running };
}

```

================================================================================
📄 **src\index.css**
Size: 2.88 KB | Lines: 147
================================================================================

```css
@import "tailwindcss";

:root {
  --app: #080d1a;
  --sidebar: #0d1424;
  --card: #111c30;
  --elevated: #172540;
  --line: #1f2d49;
  --fg: #e7ebf6;
  --muted: #94a1bf;
  --subtle: #5f6f93;
  color-scheme: dark;
}

html.light {
  --app: #f3f5fb;
  --sidebar: #ffffff;
  --card: #ffffff;
  --elevated: #eef1f8;
  --line: #e0e5f0;
  --fg: #0f172a;
  --muted: #4b5877;
  --subtle: #8692ad;
  color-scheme: light;
}

@theme inline {
  --color-app: var(--app);
  --color-sidebar: var(--sidebar);
  --color-card: var(--card);
  --color-elevated: var(--elevated);
  --color-line: var(--line);
  --color-fg: var(--fg);
  --color-muted: var(--muted);
  --color-subtle: var(--subtle);
  --color-primary: #6366f1;
  --color-secondary: #8b5cf6;
  --color-accent: #22d3ee;
  --color-success: #10b981;
  --color-warning: #f59e0b;
  --color-danger: #ef4444;
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, monospace;
}

html,
body,
#root {
  height: 100%;
}

body {
  margin: 0;
  background: var(--app);
  color: var(--fg);
  font-family: var(--font-sans);
  -webkit-font-smoothing: antialiased;
}

* {
  scrollbar-width: thin;
  scrollbar-color: var(--line) transparent;
}

::selection {
  background: rgb(99 102 241 / 0.35);
}

.bg-grid {
  background-image: radial-gradient(circle at 1px 1px, rgb(148 163 184 / 0.12) 1px, transparent 0);
  background-size: 22px 22px;
}

.glass {
  background: color-mix(in srgb, var(--card) 78%, transparent);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
}

@keyframes shimmer {
  0% { background-position: -400px 0; }
  100% { background-position: 400px 0; }
}

.skeleton {
  background: linear-gradient(90deg, var(--elevated) 25%, var(--line) 50%, var(--elevated) 75%);
  background-size: 800px 100%;
  animation: shimmer 1.4s infinite linear;
  border-radius: 8px;
}

/* React Flow theming */
.react-flow {
  --xy-background-color: transparent;
  --xy-edge-label-background-color: var(--card);
  --xy-edge-label-color: var(--fg);
}

.react-flow__controls {
  box-shadow: none !important;
  border: 1px solid var(--line);
  border-radius: 10px;
  overflow: hidden;
}

.react-flow__controls-button {
  background: var(--card) !important;
  color: var(--fg) !important;
  border-bottom: 1px solid var(--line) !important;
  fill: var(--fg) !important;
}

.react-flow__controls-button:hover {
  background: var(--elevated) !important;
}

.react-flow__controls-button svg {
  fill: currentColor !important;
}

.react-flow__minimap {
  background: var(--card) !important;
  border: 1px solid var(--line);
  border-radius: 10px;
  overflow: hidden;
}

.react-flow__handle {
  width: 6px;
  height: 6px;
  opacity: 0;
}

.react-flow__node {
  transition: opacity 0.2s ease;
}

.react-flow__edge-path {
  transition: opacity 0.2s ease, stroke 0.2s ease;
}

@media (max-width: 640px) {
  .react-flow__minimap {
    display: none;
  }
}

```

================================================================================
📄 **src\lib\analysis.ts**
Size: 10.63 KB | Lines: 271
================================================================================

```typescript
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

```

================================================================================
📄 **src\lib\graph.ts**
Size: 5.25 KB | Lines: 183
================================================================================

```typescript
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

```

================================================================================
📄 **src\lib\layout.ts**
Size: 6.21 KB | Lines: 171
================================================================================

```typescript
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

```

================================================================================
📄 **src\lib\project.ts**
Size: 2.82 KB | Lines: 79
================================================================================

```typescript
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

```

================================================================================
📄 **src\lib\schemas.ts**
Size: 1.52 KB | Lines: 41
================================================================================

```typescript
import { z } from "zod";
import { FRAMEWORKS } from "@/constants";

const email = z.string().trim().min(1, "Email is required").pipe(z.email("Enter a valid email address"));

export const loginSchema = z.object({
  email,
  password: z.string().min(1, "Password is required"),
  remember: z.boolean(),
});

export const registerSchema = z
  .object({
    name: z.string().trim().min(2, "Name must be at least 2 characters").max(60, "Name is too long"),
    email,
    password: z
      .string()
      .min(8, "At least 8 characters")
      .regex(/[A-Z]/, "Include an uppercase letter")
      .regex(/[0-9]/, "Include a number"),
    confirm: z.string().min(1, "Confirm your password"),
  })
  .refine((v) => v.password === v.confirm, { path: ["confirm"], message: "Passwords do not match" });

export const forgotSchema = z.object({ email });

export const projectSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(48, "Max 48 characters"),
  description: z.string().trim().max(160, "Max 160 characters"),
  framework: z.enum(FRAMEWORKS as [string, ...string[]]),
  language: z.enum(["TypeScript", "JavaScript"]),
  repository: z.string().trim().max(80, "Max 80 characters"),
  tags: z.string().max(80, "Max 80 characters"),
  size: z.enum(["small", "medium", "large"]),
});

export type LoginValues = z.infer<typeof loginSchema>;
export type RegisterValues = z.infer<typeof registerSchema>;
export type ForgotValues = z.infer<typeof forgotSchema>;
export type ProjectFormValues = z.infer<typeof projectSchema>;

```

================================================================================
📄 **src\lib\storage.ts**
Size: 1.83 KB | Lines: 73
================================================================================

```typescript
import { createJSONStorage, type StateStorage } from "zustand/middleware";

/**
 * SSR/hydration-safe localStorage helpers. Every access is guarded so a
 * disabled/blocked storage never crashes the app.
 */
export function safeGet(key: string): string | null {
  try {
    return typeof window === "undefined" ? null : window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function safeSet(key: string, value: string): void {
  try {
    if (typeof window !== "undefined") window.localStorage.setItem(key, value);
  } catch {
    /* quota exceeded or storage blocked – ignore */
  }
}

export function safeRemove(key: string): void {
  try {
    if (typeof window !== "undefined") window.localStorage.removeItem(key);
  } catch {
    /* ignore */
  }
}

export function readJSON<T>(key: string, fallback: T): T {
  const raw = safeGet(key);
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeJSON(key: string, value: unknown): void {
  safeSet(key, JSON.stringify(value));
}

/** Debounced storage so high-frequency updates (node dragging) do not thrash localStorage. */
const pending = new Map<string, string>();
let timer: ReturnType<typeof setTimeout> | null = null;

function flush() {
  pending.forEach((value, key) => safeSet(key, value));
  pending.clear();
  timer = null;
}

if (typeof window !== "undefined") {
  window.addEventListener("beforeunload", flush);
}

const debouncedStorage: StateStorage = {
  getItem: (name) => pending.get(name) ?? safeGet(name),
  setItem: (name, value) => {
    pending.set(name, value);
    if (timer) clearTimeout(timer);
    timer = setTimeout(flush, 250);
  },
  removeItem: (name) => {
    pending.delete(name);
    safeRemove(name);
  },
};

export const persistStorage = createJSONStorage(() => debouncedStorage);

```

================================================================================
📄 **src\main.tsx**
Size: 230 B | Lines: 11
================================================================================

```tsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);

```

================================================================================
📄 **src\services\authService.ts**
Size: 3.95 KB | Lines: 125
================================================================================

```typescript
import { AVATAR_COLORS, DEMO_ACCOUNT, STORAGE_KEYS } from "@/constants";
import { readJSON, safeRemove, writeJSON } from "@/lib/storage";
import type { StoredUser, User } from "@/types";
import { hashString, uid } from "@/utils/helpers";

/**
 * SIMULATED authentication for portfolio purposes only.
 * Accounts live in localStorage – this is NOT real security.
 */

interface Session {
  userId: string;
  remember: boolean;
  expiresAt: number;
}

export class AuthError extends Error {}

const delay = (ms = 650) => new Promise((r) => setTimeout(r, ms));
const hashPassword = (pw: string) => `${hashString(`codemap::${pw}`).toString(36)}${pw.length}`;
const normalize = (email: string) => email.trim().toLowerCase();

const toUser = ({ passwordHash: _hash, ...user }: StoredUser): User => user;

function readUsers(): StoredUser[] {
  return readJSON<StoredUser[]>(STORAGE_KEYS.users, []);
}

export function ensureDemoUser(): void {
  const users = readUsers();
  if (users.some((u) => u.email === DEMO_ACCOUNT.email)) return;
  users.push({
    id: "user_demo",
    name: DEMO_ACCOUNT.name,
    email: DEMO_ACCOUNT.email,
    role: DEMO_ACCOUNT.role,
    company: DEMO_ACCOUNT.company,
    avatarColor: AVATAR_COLORS[0],
    createdAt: new Date(Date.now() - 90 * 86_400_000).toISOString(),
    passwordHash: hashPassword(DEMO_ACCOUNT.password),
  });
  writeJSON(STORAGE_KEYS.users, users);
}

function saveSession(userId: string, remember: boolean): void {
  const session: Session = { userId, remember, expiresAt: Date.now() + (remember ? 30 : 1) * 86_400_000 };
  writeJSON(STORAGE_KEYS.session, session);
  try {
    if (!remember) window.sessionStorage.setItem(STORAGE_KEYS.sessionActive, "1");
  } catch {
    /* ignore */
  }
}

export function clearSession(): void {
  safeRemove(STORAGE_KEYS.session);
  try {
    window.sessionStorage.removeItem(STORAGE_KEYS.sessionActive);
  } catch {
    /* ignore */
  }
}

/** Restores a persisted session, honouring "Remember me" semantics. */
export function restoreSession(): User | null {
  ensureDemoUser();
  const session = readJSON<Session | null>(STORAGE_KEYS.session, null);
  if (!session) return null;
  let sessionAlive = true;
  try {
    sessionAlive = window.sessionStorage.getItem(STORAGE_KEYS.sessionActive) === "1";
  } catch {
    sessionAlive = true;
  }
  if (session.expiresAt < Date.now() || (!session.remember && !sessionAlive)) {
    clearSession();
    return null;
  }
  const user = readUsers().find((u) => u.id === session.userId);
  return user ? toUser(user) : null;
}

export async function login(email: string, password: string, remember: boolean): Promise<User> {
  await delay();
  ensureDemoUser();
  const user = readUsers().find((u) => u.email === normalize(email));
  if (!user || user.passwordHash !== hashPassword(password)) {
    throw new AuthError("Invalid email or password.");
  }
  saveSession(user.id, remember);
  return toUser(user);
}

export async function register(input: { name: string; email: string; password: string }): Promise<User> {
  await delay(800);
  ensureDemoUser();
  const users = readUsers();
  const email = normalize(input.email);
  if (users.some((u) => u.email === email)) throw new AuthError("An account with this email already exists.");
  const stored: StoredUser = {
    id: uid("user"),
    name: input.name.trim(),
    email,
    role: "Software Engineer",
    company: "Independent",
    avatarColor: AVATAR_COLORS[users.length % AVATAR_COLORS.length],
    createdAt: new Date().toISOString(),
    passwordHash: hashPassword(input.password),
  };
  writeJSON(STORAGE_KEYS.users, [...users, stored]);
  saveSession(stored.id, true);
  return toUser(stored);
}

export async function requestPasswordReset(email: string): Promise<void> {
  await delay(900);
  // Always succeeds so account existence is never leaked.
  void email;
}

export function updateStoredUser(user: User): void {
  const users = readUsers().map((u) => (u.id === user.id ? { ...u, ...user } : u));
  writeJSON(STORAGE_KEYS.users, users);
}

```

================================================================================
📄 **src\services\generator.ts**
Size: 11.1 KB | Lines: 260
================================================================================

```typescript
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

```

================================================================================
📄 **src\services\projectService.ts**
Size: 4.99 KB | Lines: 125
================================================================================

```typescript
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

```

================================================================================
📄 **src\services\seedSpecs.ts**
Size: 10.11 KB | Lines: 184
================================================================================

```typescript
/**
 * Curated mock projects. Format: "path|kind|loc|imports|externals"
 * imports: stem, `type:Stem` (type-only) or `dyn:Stem` (dynamic import()).
 */

export const NIMBUS_SPECS: string[] = [
  // Pages
  "src/pages/HomePage.tsx|page|182|HeroBanner,ProductGrid,CategoryNav,Newsletter,useProducts,analytics|react",
  "src/pages/ProductPage.tsx|page|246|ProductGallery,ReviewList,AddToCartButton,PriceTag,useProduct,useCart,type:Product|react,react-router-dom",
  "src/pages/CartPage.tsx|page|164|CartItemRow,OrderSummary,PriceTag,useCart|react,react-router-dom",
  "src/pages/CheckoutPage.tsx|page|322|CheckoutForm,OrderSummary,useCart,useCheckout,paymentService,analytics|react",
  "src/pages/AccountPage.tsx|page|212|ProfileCard,OrderHistory,useAuth|react",
  "src/pages/LoginPage.tsx|page|138|LoginForm,useAuth|react,react-router-dom",
  "src/pages/SearchPage.tsx|page|152|ProductGrid,FilterSidebar,SearchBar,useSearch|react,react-router-dom",
  "src/pages/AdminPage.tsx|page|386|DataTable,RevenueChart,useAuth,adminService,Modal|react",
  // Layout & feature components
  "src/components/layout/Header.tsx|component|124|Logo,SearchBar,CartBadge,UserMenu,useAuth|react",
  "src/components/layout/Footer.tsx|component|62|Logo,Newsletter|react",
  "src/components/layout/Logo.tsx|component|30||react",
  "src/components/layout/ErrorBoundary.tsx|component|64|Button|react",
  "src/components/search/SearchBar.tsx|component|92|useSearch,useDebounce,cn|react",
  "src/components/search/FilterSidebar.tsx|component|154|useSearch,Button,cn|react",
  "src/components/cart/CartBadge.tsx|component|42|useCart|react",
  "src/components/cart/CartItemRow.tsx|component|96|PriceTag,useCart,Button|react",
  "src/components/cart/OrderSummary.tsx|component|112|PriceTag,useCart,formatCurrency|react",
  "src/components/account/UserMenu.tsx|component|112|useAuth,Avatar,Dropdown|react",
  "src/components/account/ProfileCard.tsx|component|90|Avatar,useAuth,Button,type:User|react",
  "src/components/account/OrderHistory.tsx|component|142|useOrders,formatDate,PriceTag,type:Order|react",
  "src/components/account/LoginForm.tsx|component|124|Button,useAuth,validators|react,zod",
  "src/components/catalog/HeroBanner.tsx|component|86|Button,ImageLoader|react",
  "src/components/catalog/ProductGrid.tsx|component|132|ProductCard,Spinner,type:Product|react",
  "src/components/catalog/ProductCard.tsx|component|142|PriceTag,AddToCartButton,RatingStars,ImageLoader,type:Product|react",
  "src/components/catalog/AddToCartButton.tsx|component|76|Button,useCart,notifier|react",
  "src/components/catalog/ProductGallery.tsx|component|162|ImageLoader,Modal|react",
  "src/components/catalog/ReviewList.tsx|component|132|RatingStars,Avatar,useReviews,formatDate|react",
  "src/components/catalog/CategoryNav.tsx|component|82|useCategories,cn|react,react-router-dom",
  "src/components/checkout/CheckoutForm.tsx|component|262|Button,useCheckout,validators,paymentService,type:Order|react,react-hook-form,zod",
  "src/components/marketing/Newsletter.tsx|component|72|Button,validators,emailService|react",
  "src/components/admin/RevenueChart.tsx|component|182|formatCurrency|react,recharts",
  // Design-system primitives
  "src/components/ui/Avatar.tsx|component|40|cn|react",
  "src/components/ui/Dropdown.tsx|component|96|useClickOutside,cn|react,framer-motion",
  "src/components/ui/Button.tsx|component|72|Spinner,cn|react",
  "src/components/ui/Spinner.tsx|component|26|cn|react",
  "src/components/ui/Modal.tsx|component|122|useClickOutside,Button,cn|react,framer-motion",
  "src/components/ui/DataTable.tsx|component|224|Button,cn,useDebounce|react",
  "src/components/ui/ImageLoader.tsx|component|70|Spinner|react",
  "src/components/ui/RatingStars.tsx|component|50|cn|react",
  "src/components/ui/PriceTag.tsx|component|36|formatCurrency|react",
  // Hooks
  "src/hooks/useAuth.ts|hook|92|AuthContext,authService,type:User|react",
  "src/hooks/useCart.ts|hook|148|cartService,useAuth,storage,notifier,type:Cart|react",
  "src/hooks/useProducts.ts|hook|84|productService,type:Product|react",
  "src/hooks/useProduct.ts|hook|66|productService,type:Product|react",
  "src/hooks/useSearch.ts|hook|118|productService,useDebounce,type:Product|react,react-router-dom",
  "src/hooks/useCheckout.ts|hook|132|orderService,paymentService,useCart,type:Order|react",
  "src/hooks/useReviews.ts|hook|58|productService|react",
  "src/hooks/useCategories.ts|hook|40|productService|react",
  "src/hooks/useOrders.ts|hook|62|orderService,useAuth,type:Order|react",
  "src/hooks/useDebounce.ts|hook|24||react",
  "src/hooks/useClickOutside.ts|hook|30||react",
  "src/hooks/useLocalStorage.ts|hook|48|storage|react",
  // Services
  "src/services/apiClient.ts|service|160|env,httpErrors,cache|axios",
  "src/services/authService.ts|service|142|apiClient,storage,type:User,type:ApiTypes",
  "src/services/productService.ts|service|192|apiClient,cartService,cache,type:Product,type:ApiTypes",
  "src/services/cartService.ts|service|172|apiClient,productService,storage,type:Cart",
  "src/services/orderService.ts|service|150|apiClient,type:Order,type:ApiTypes",
  "src/services/paymentService.ts|service|212|apiClient,type:Order,dyn:stripeLoader",
  "src/services/stripeLoader.ts|service|34||@stripe/stripe-js",
  "src/services/emailService.ts|service|58|apiClient",
  "src/services/analytics.ts|service|92|apiClient,env",
  "src/services/adminService.ts|service|112|apiClient,type:ApiTypes",
  // Utilities
  "src/utils/formatCurrency.ts|util|24|",
  "src/utils/formatDate.ts|util|30||date-fns",
  "src/utils/cn.ts|util|10||clsx",
  "src/utils/validators.ts|util|82||zod",
  "src/utils/storage.ts|util|62|",
  "src/utils/cache.ts|util|90|",
  "src/utils/httpErrors.ts|util|52|",
  "src/utils/notifier.ts|util|40||sonner",
  "src/utils/legacyHelpers.ts|util|146|formatDate",
  // Modules
  "src/main.tsx|module|22|App|react-dom",
  "src/App.tsx|module|74|AppRoutes,Header,Footer,AuthContext,ErrorBoundary|react",
  "src/AppRoutes.tsx|module|68|dyn:HomePage,dyn:ProductPage,dyn:CartPage,dyn:CheckoutPage,dyn:AccountPage,dyn:LoginPage,dyn:SearchPage,dyn:AdminPage|react-router-dom",
  "src/context/AuthContext.tsx|module|84|authService,useCart,type:User|react",
  "src/config/env.ts|module|30|",
  // Types
  "src/types/Product.ts|type|42|",
  "src/types/Cart.ts|type|30|type:Product",
  "src/types/Order.ts|type|46|type:Cart,type:User",
  "src/types/User.ts|type|26|",
  "src/types/ApiTypes.ts|type|38|",
];

export const NIMBUS_PACKAGES: string[] = [
  "react@^19.0.0",
  "react-dom@^19.0.0",
  "react-router-dom@^7.1.0",
  "axios@^1.7.4",
  "date-fns@^4.1.0",
  "clsx@^2.1.1",
  "zod@^3.24.0",
  "react-hook-form@^7.54.0",
  "framer-motion@^11.15.0",
  "recharts@^2.15.0",
  "sonner@^1.7.0",
  "@stripe/stripe-js@^5.4.0",
  "lodash@^4.17.21",
  "moment@^2.30.1",
  "-typescript@^5.7.0",
  "-vite@^6.0.0",
  "-vitest@^2.1.0",
  "-eslint@^9.17.0",
];

export const PULSE_SPECS: string[] = [
  "src/server.ts|module|64|app,config,logger,dyn:metricsPlugin|fastify",
  "src/app.ts|module|96|authRoutes,userRoutes,orderRoutes,billingRoutes,healthRoutes,requestLogger,errorHandler,rateLimiter|fastify",
  "src/config/config.ts|module|44||zod,dotenv",
  "src/plugins/metricsPlugin.ts|module|88|logger,config,redisClient|prom-client",
  "src/infra/logger.ts|module|34|config|pino",
  "src/infra/database.ts|module|78|config,logger|pg",
  "src/infra/redisClient.ts|module|52|config,logger|ioredis",
  "src/routes/authRoutes.ts|page|58|AuthController,authGuard,validate",
  "src/routes/userRoutes.ts|page|64|UserController,authGuard,rbac,validate",
  "src/routes/orderRoutes.ts|page|72|OrderController,authGuard,validate",
  "src/routes/billingRoutes.ts|page|66|BillingController,authGuard,rbac,validate",
  "src/routes/healthRoutes.ts|page|26|HealthController",
  "src/controllers/AuthController.ts|component|132|authService,tokenService,logger,type:UserDto",
  "src/controllers/UserController.ts|component|118|userService,logger,type:UserDto",
  "src/controllers/OrderController.ts|component|166|orderService,inventoryService,type:OrderDto",
  "src/controllers/BillingController.ts|component|188|billingService,orderService,type:OrderDto",
  "src/controllers/HealthController.ts|component|40|database,redisClient",
  "src/middleware/authGuard.ts|hook|72|tokenService,userService,logger",
  "src/middleware/rbac.ts|hook|48|type:UserDto",
  "src/middleware/validate.ts|hook|40||zod",
  "src/middleware/requestLogger.ts|hook|36|logger",
  "src/middleware/errorHandler.ts|hook|64|logger,AppError",
  "src/middleware/rateLimiter.ts|hook|58|redisClient,config",
  "src/services/authService.ts|service|156|userService,tokenService,passwordHasher,emailService",
  "src/services/userService.ts|service|144|userRepository,cacheService,authService,type:UserDto",
  "src/services/orderService.ts|service|220|orderRepository,inventoryService,billingService,eventBus,type:OrderDto",
  "src/services/billingService.ts|service|238|orderService,paymentGateway,eventBus,type:OrderDto",
  "src/services/inventoryService.ts|service|132|inventoryRepository,eventBus,cacheService",
  "src/services/tokenService.ts|service|96|config,redisClient|jsonwebtoken",
  "src/services/emailService.ts|service|84|config,logger,templateRenderer",
  "src/services/cacheService.ts|service|70|redisClient",
  "src/services/paymentGateway.ts|service|142|config,logger,AppError",
  "src/services/eventBus.ts|service|58|logger",
  "src/repositories/userRepository.ts|service|104|database,type:UserDto",
  "src/repositories/orderRepository.ts|service|126|database,type:OrderDto",
  "src/repositories/inventoryRepository.ts|service|92|database",
  "src/utils/AppError.ts|util|30|",
  "src/utils/passwordHasher.ts|util|36||bcrypt",
  "src/utils/templateRenderer.ts|util|64||handlebars",
  "src/utils/legacyXmlParser.ts|util|180||xml2js",
  "src/models/UserDto.ts|type|34|",
  "src/models/OrderDto.ts|type|48|type:UserDto",
];

export const PULSE_PACKAGES: string[] = [
  "fastify@^5.1.0",
  "pg@^8.13.0",
  "ioredis@^5.4.1",
  "zod@^3.24.0",
  "dotenv@^16.4.5",
  "pino@^9.5.0",
  "jsonwebtoken@^9.0.2",
  "prom-client@^15.1.3",
  "bcrypt@^5.1.1",
  "handlebars@^4.7.8",
  "xml2js@^0.6.2",
  "moment@^2.30.1",
  "lodash@^4.17.21",
  "uuid@^11.0.3",
  "-typescript@^5.7.0",
  "-tsx@^4.19.0",
  "-vitest@^2.1.0",
  "-eslint@^9.17.0",
];

```

================================================================================
📄 **src\stores\analysisStore.ts**
Size: 1.49 KB | Lines: 46
================================================================================

```typescript
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { STORAGE_KEYS } from "@/constants";
import { persistStorage } from "@/lib/storage";
import { buildSeedRuns } from "@/services/projectService";
import type { AnalysisRun, Project } from "@/types";

export type AnalysisTab = "overview" | "cycles" | "dependencies" | "coupling" | "unused";

interface AnalysisState {
  runs: AnalysisRun[];
  seeded: boolean;
  hubThreshold: number;
  ignoredCycles: string[];
  tab: AnalysisTab;
  seedIfNeeded: (projects: Project[]) => void;
  addRun: (run: AnalysisRun) => void;
  setHubThreshold: (n: number) => void;
  toggleIgnoreCycle: (id: string) => void;
  setTab: (tab: AnalysisTab) => void;
}

export const useAnalysisStore = create<AnalysisState>()(
  persist(
    (set, get) => ({
      runs: [],
      seeded: false,
      hubThreshold: 8,
      ignoredCycles: [],
      tab: "overview",
      seedIfNeeded: (projects) => {
        if (get().seeded) return;
        set({ runs: buildSeedRuns(projects), seeded: true });
      },
      addRun: (run) => set((s) => ({ runs: [run, ...s.runs].slice(0, 200) })),
      setHubThreshold: (hubThreshold) => set({ hubThreshold }),
      toggleIgnoreCycle: (id) =>
        set((s) => ({
          ignoredCycles: s.ignoredCycles.includes(id) ? s.ignoredCycles.filter((c) => c !== id) : [...s.ignoredCycles, id],
        })),
      setTab: (tab) => set({ tab }),
    }),
    { name: STORAGE_KEYS.analysis, version: 1, storage: persistStorage }
  )
);

```

================================================================================
📄 **src\stores\architectureStore.ts**
Size: 1.03 KB | Lines: 33
================================================================================

```typescript
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { STORAGE_KEYS } from "@/constants";
import { persistStorage } from "@/lib/storage";

interface ArchitectureState {
  expanded: Record<string, string[]>;
  selected: Record<string, string | null>;
  query: string;
  setExpanded: (projectId: string, paths: string[]) => void;
  select: (projectId: string, fileId: string | null) => void;
  setQuery: (q: string) => void;
}

export const useArchitectureStore = create<ArchitectureState>()(
  persist(
    (set) => ({
      expanded: {},
      selected: {},
      query: "",
      setExpanded: (projectId, paths) => set((s) => ({ expanded: { ...s.expanded, [projectId]: paths } })),
      select: (projectId, fileId) => set((s) => ({ selected: { ...s.selected, [projectId]: fileId } })),
      setQuery: (query) => set({ query }),
    }),
    {
      name: STORAGE_KEYS.architecture,
      version: 1,
      storage: persistStorage,
      partialize: (s) => ({ expanded: s.expanded, selected: s.selected }),
    }
  )
);

```

================================================================================
📄 **src\stores\authStore.ts**
Size: 1.47 KB | Lines: 47
================================================================================

```typescript
import { create } from "zustand";
import * as auth from "@/services/authService";
import type { User } from "@/types";

type Status = "loading" | "authenticated" | "unauthenticated";

interface AuthState {
  user: User | null;
  status: Status;
  /** Restores the persisted session. Runs on the client only, after first render – prevents hydration mismatches. */
  hydrate: () => void;
  login: (email: string, password: string, remember: boolean) => Promise<User>;
  register: (input: { name: string; email: string; password: string }) => Promise<User>;
  logout: () => void;
  updateProfile: (patch: Partial<Pick<User, "name" | "role" | "company">>) => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  status: "loading",
  hydrate: () => {
    const user = auth.restoreSession();
    set({ user, status: user ? "authenticated" : "unauthenticated" });
  },
  login: async (email, password, remember) => {
    const user = await auth.login(email, password, remember);
    set({ user, status: "authenticated" });
    return user;
  },
  register: async (input) => {
    const user = await auth.register(input);
    set({ user, status: "authenticated" });
    return user;
  },
  logout: () => {
    auth.clearSession();
    set({ user: null, status: "unauthenticated" });
  },
  updateProfile: (patch) => {
    const current = get().user;
    if (!current) return;
    const user = { ...current, ...patch };
    auth.updateStoredUser(user);
    set({ user });
  },
}));

```

================================================================================
📄 **src\stores\graphStore.ts**
Size: 2.7 KB | Lines: 82
================================================================================

```typescript
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { STORAGE_KEYS } from "@/constants";
import type { Positions } from "@/lib/layout";
import { persistStorage } from "@/lib/storage";
import type { EdgeKind, LayoutKind, NodeKind, Point } from "@/types";

export interface GraphPrefs {
  layout: LayoutKind;
  hiddenKinds: NodeKind[];
  hiddenEdgeKinds: EdgeKind[];
  transitive: boolean;
  showCycles: boolean;
  showMiniMap: boolean;
}

export const DEFAULT_GRAPH_PREFS: GraphPrefs = {
  layout: "layered",
  hiddenKinds: [],
  hiddenEdgeKinds: [],
  transitive: false,
  showCycles: true,
  showMiniMap: true,
};

interface GraphState {
  prefs: Record<string, GraphPrefs>;
  positions: Record<string, Partial<Record<LayoutKind, Positions>>>;
  /** Bumps whenever positions are reset so the canvas re-applies the computed layout. */
  layoutVersion: number;
  // transient UI state (not persisted)
  selectedNodeId: string | null;
  query: string;
  setPrefs: (projectId: string, patch: Partial<GraphPrefs>) => void;
  setNodePosition: (projectId: string, layout: LayoutKind, id: string, point: Point) => void;
  resetPositions: (projectId: string, layout: LayoutKind) => void;
  select: (id: string | null) => void;
  setQuery: (q: string) => void;
}

export const useGraphStore = create<GraphState>()(
  persist(
    (set) => ({
      prefs: {},
      positions: {},
      layoutVersion: 0,
      selectedNodeId: null,
      query: "",
      setPrefs: (projectId, patch) =>
        set((s) => ({
          prefs: { ...s.prefs, [projectId]: { ...DEFAULT_GRAPH_PREFS, ...s.prefs[projectId], ...patch } },
          layoutVersion: patch.layout ? s.layoutVersion + 1 : s.layoutVersion,
        })),
      setNodePosition: (projectId, layout, id, point) =>
        set((s) => {
          const forProject = s.positions[projectId] ?? {};
          const forLayout = forProject[layout] ?? {};
          return {
            positions: { ...s.positions, [projectId]: { ...forProject, [layout]: { ...forLayout, [id]: point } } },
          };
        }),
      resetPositions: (projectId, layout) =>
        set((s) => ({
          positions: { ...s.positions, [projectId]: { ...s.positions[projectId], [layout]: {} } },
          layoutVersion: s.layoutVersion + 1,
        })),
      select: (id) => set({ selectedNodeId: id }),
      setQuery: (query) => set({ query }),
    }),
    {
      name: STORAGE_KEYS.graph,
      version: 1,
      storage: persistStorage,
      partialize: (s) => ({ prefs: s.prefs, positions: s.positions }),
    }
  )
);

export function useGraphPrefs(projectId: string | undefined): GraphPrefs {
  return useGraphStore((s) => (projectId ? s.prefs[projectId] : undefined)) ?? DEFAULT_GRAPH_PREFS;
}

```

================================================================================
📄 **src\stores\projectStore.ts**
Size: 2.72 KB | Lines: 77
================================================================================

```typescript
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { STORAGE_KEYS } from "@/constants";
import { persistStorage } from "@/lib/storage";
import {
  buildSeedProjects,
  createProject,
  duplicateProject,
  type ProjectInput,
  type ProjectSize,
} from "@/services/projectService";
import type { Project } from "@/types";

interface ProjectState {
  projects: Project[];
  activeProjectId: string | null;
  addProject: (input: ProjectInput, size: ProjectSize) => Project;
  updateProject: (id: string, patch: Partial<ProjectInput>) => void;
  deleteProject: (id: string) => void;
  duplicate: (id: string) => Project | null;
  setActive: (id: string) => void;
  toggleFavorite: (id: string) => void;
  restoreDemo: () => void;
}

export const useProjectStore = create<ProjectState>()(
  persist(
    (set, get) => {
      const seeds = buildSeedProjects();
      return {
        projects: seeds,
        activeProjectId: seeds[0].id,
        addProject: (input, size) => {
          const project = createProject(input, size);
          set((s) => ({ projects: [project, ...s.projects], activeProjectId: project.id }));
          return project;
        },
        updateProject: (id, patch) =>
          set((s) => ({
            projects: s.projects.map((p) => (p.id === id ? { ...p, ...patch, updatedAt: new Date().toISOString() } : p)),
          })),
        deleteProject: (id) =>
          set((s) => {
            const projects = s.projects.filter((p) => p.id !== id);
            return {
              projects,
              activeProjectId: s.activeProjectId === id ? (projects[0]?.id ?? null) : s.activeProjectId,
            };
          }),
        duplicate: (id) => {
          const source = get().projects.find((p) => p.id === id);
          if (!source) return null;
          const copy = duplicateProject(source);
          set((s) => ({ projects: [copy, ...s.projects] }));
          return copy;
        },
        setActive: (id) => set({ activeProjectId: id }),
        toggleFavorite: (id) =>
          set((s) => ({ projects: s.projects.map((p) => (p.id === id ? { ...p, favorite: !p.favorite } : p)) })),
        restoreDemo: () => {
          const demo = buildSeedProjects();
          set((s) => {
            const ids = new Set(s.projects.map((p) => p.id));
            const projects = [...s.projects, ...demo.filter((d) => !ids.has(d.id))];
            return { projects, activeProjectId: s.activeProjectId ?? projects[0].id };
          });
        },
      };
    },
    { name: STORAGE_KEYS.projects, version: 1, storage: persistStorage }
  )
);

export function useActiveProject(): Project | null {
  return useProjectStore((s) => s.projects.find((p) => p.id === s.activeProjectId) ?? s.projects[0] ?? null);
}

```

================================================================================
📄 **src\stores\uiStore.ts**
Size: 2.45 KB | Lines: 69
================================================================================

```typescript
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { STORAGE_KEYS } from "@/constants";
import { persistStorage } from "@/lib/storage";
import { buildSeedNotifications } from "@/services/projectService";
import type { AppNotification } from "@/types";
import { uid } from "@/utils/helpers";

export type Theme = "dark" | "light";

export function applyTheme(theme: Theme): void {
  if (typeof document === "undefined") return;
  document.documentElement.classList.toggle("light", theme === "light");
  document.documentElement.classList.toggle("dark", theme === "dark");
}

interface UIState {
  theme: Theme;
  sidebarCollapsed: boolean;
  notifications: AppNotification[];
  mobileNavOpen: boolean;
  searchOpen: boolean;
  setTheme: (t: Theme) => void;
  toggleTheme: () => void;
  toggleSidebar: () => void;
  setMobileNav: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  notify: (n: Omit<AppNotification, "id" | "at" | "read">) => void;
  markRead: (id: string) => void;
  markAllRead: () => void;
  clearNotifications: () => void;
}

export const useUIStore = create<UIState>()(
  persist(
    (set, get) => ({
      theme: "dark",
      sidebarCollapsed: false,
      notifications: buildSeedNotifications(),
      mobileNavOpen: false,
      searchOpen: false,
      setTheme: (theme) => {
        applyTheme(theme);
        set({ theme });
      },
      toggleTheme: () => get().setTheme(get().theme === "dark" ? "light" : "dark"),
      toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
      setMobileNav: (mobileNavOpen) => set({ mobileNavOpen }),
      setSearchOpen: (searchOpen) => set({ searchOpen }),
      notify: (n) =>
        set((s) => ({
          notifications: [{ ...n, id: uid("n"), at: new Date().toISOString(), read: false }, ...s.notifications].slice(0, 30),
        })),
      markRead: (id) => set((s) => ({ notifications: s.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)) })),
      markAllRead: () => set((s) => ({ notifications: s.notifications.map((n) => ({ ...n, read: true })) })),
      clearNotifications: () => set({ notifications: [] }),
    }),
    {
      name: STORAGE_KEYS.ui,
      version: 1,
      storage: persistStorage,
      partialize: (s) => ({ theme: s.theme, sidebarCollapsed: s.sidebarCollapsed, notifications: s.notifications }),
      onRehydrateStorage: () => (state) => {
        if (state) applyTheme(state.theme);
      },
    }
  )
);

```

================================================================================
📄 **src\types\index.ts**
Size: 3.37 KB | Lines: 172
================================================================================

```typescript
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

```

================================================================================
📄 **src\utils\cn.ts**
Size: 169 B | Lines: 7
================================================================================

```typescript
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

```

================================================================================
📄 **src\utils\helpers.ts**
Size: 2.03 KB | Lines: 72
================================================================================

```typescript
/** Small deterministic helpers shared across the app. */

export function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Mulberry32 seeded RNG – deterministic mock data. */
export function createRng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function uid(prefix = "id"): string {
  return `${prefix}_${Math.random().toString(36).slice(2, 8)}${Date.now().toString(36).slice(-4)}`;
}

export function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n));
}

export function timeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  return new Date(iso).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
}

export function formatNumber(n: number): string {
  return n >= 1000 ? `${(n / 1000).toFixed(n >= 10000 ? 0 : 1)}k` : String(n);
}

export function scoreColor(score: number): string {
  if (score >= 80) return "#10B981";
  if (score >= 60) return "#F59E0B";
  return "#EF4444";
}

export function scoreStatus(score: number): "healthy" | "warning" | "critical" {
  if (score >= 80) return "healthy";
  if (score >= 60) return "warning";
  return "critical";
}

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");
}

export function unique<T>(items: T[]): T[] {
  return Array.from(new Set(items));
}

```

================================================================================
📄 **src\vite-env.d.ts**
Size: 38 B | Lines: 2
================================================================================

```typescript
/// <reference types="vite/client" />

```

================================================================================
📄 **tsconfig.json**
Size: 681 B | Lines: 32
================================================================================

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "types": ["node"],

    /* Bundler mode */
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",

    /* Path mapping */
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    },

    /* Linting */
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["src", "vite.config.ts"]
}

```

================================================================================
📄 **vite.config.ts**
Size: 538 B | Lines: 20
================================================================================

```typescript
import path from "path";
import { fileURLToPath } from "url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), viteSingleFile()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
});

```

---
*Generated by Codebase Prompt Packer for VS Code*
*Total files processed: 77 | Generated on: 11/28/2026, 9:28:23 PM*
