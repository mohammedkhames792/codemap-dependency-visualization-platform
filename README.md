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
- [Developer](#developer)

---

### Live Demo

- **Live Preview:** [https://codemap-dependency-visualization-pl.vercel.app/](https://codemap-dependency-visualization-pl.vercel.app/)
- **GitHub Repository:** [https://github.com/mohammedkhames792/codemap-dependency-visualizer](https://github.com/mohammedkhames792/codemap-dependency-visualizer)
- **Demo Access:** Use the built-in **Demo Account** option on the Login screen to explore preloaded sample codebases immediately without manual sign-up.

---

## Screenshots & Preview

|                   Dashboard (Dark Mode)                    |                    Dashboard (Light Mode)                    |
| :--------------------------------------------------------: | :----------------------------------------------------------: |
| ![Dashboard Dark](./public/screenshots/dashboard-dark.jpg) | ![Dashboard Light](./public/screenshots/dashboard-light.jpg) |

|                  Interactive Dependency Graph                  |                        Projects Overview                         |
| :------------------------------------------------------------: | :--------------------------------------------------------------: |
| ![Dependency Graph](./public/screenshots/dependency-graph.jpg) | ![Projects Overview](./public/screenshots/projects-overview.jpg) |

|                      Mobile Responsive View                      |
| :--------------------------------------------------------------: |
| ![Mobile Responsive](./public/screenshots/mobile-responsive.jpg) |

---

## Key Highlights & Architecture Principles

- **100% Frontend & Browser-Persisted:** No backend server, no API routes, no database, and no external auth providers. All sessions, projects, graph node layouts, and analysis results persist locally in `localStorage`.
- **Interactive Graph Engine:** Powered by **React Flow (`@xyflow/react`)** with custom typed nodes (`Component`, `Page`, `Hook`, `Utility`, `Service`, `Type`, `Module`), edge dependency highlighting, MiniMap, layout switching, and persistent node coordinates.
- **Hydration-Safe State Management:** Modular Zustand stores (`persist` middleware with SSR-safe hydration guards) cleanly isolate Auth, Projects, Graph state, Architecture trees, Analysis metrics, and UI Preferences.
- **Strict TypeScript & Schema Validation:** End-to-end TypeScript models paired with `zod` schemas and `react-hook-form` for project forms, authentication flows, and workspace controls.

---

## Tech Stack

| Category                | Technology                   | Purpose                                                             |
| :---------------------- | :--------------------------- | :------------------------------------------------------------------ |
| **Framework**           | Next.js (App Router)         | Route structure, protected route guards, layout composition         |
| **Language**            | TypeScript (Strict Mode)     | Type-safe graph models, AST-like structures, and store contracts    |
| **Graph Visualization** | React Flow (`@xyflow/react`) | Interactive dependency nodes, directional edges, MiniMap, pan/zoom  |
| **Styling**             | Tailwind CSS                 | Dark-first navy design tokens, light/dark themes, responsive layout |
| **Global State**        | Zustand (`persist`)          | Domain stores and `localStorage` synchronization                    |
| **Forms & Validation**  | React Hook Form + Zod        | Form state, client-side validation, error messaging                 |
| **Icons & Motion**      | Lucide React + Framer Motion | Node/file iconography, smooth transitions, panel micro-interactions |
| **Feedback**            | Sonner                       | Toast notifications for project CRUD, graph resets, and auth events |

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

| Store                    | Responsibilities                                                                | Persisted in `localStorage`    |
| :----------------------- | :------------------------------------------------------------------------------ | :----------------------------- |
| **Authentication Store** | Session state, user profile, login/register/logout/demo access                  | Yes (Session & User Profile)   |
| **Project Store**        | Project list, active project selection, create/edit/delete/duplicate CRUD       | Yes                            |
| **Graph Store**          | React Flow nodes/edges, custom node positions, active layout, node/edge filters | Yes (Layout & Node Positions)  |
| **Architecture Store**   | Folder/file tree expansion state, selected file, search query                   | Optional / Derived per project |
| **Analysis Store**       | Computed dependency depth, circular chains, unused modules, health score        | Derived per active project     |
| **UI Preferences Store** | Theme (`dark` / `light`), sidebar collapsed state, inspector panel preferences  | Yes                            |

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
