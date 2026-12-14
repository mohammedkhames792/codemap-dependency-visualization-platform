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
