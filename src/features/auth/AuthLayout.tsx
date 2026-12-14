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
