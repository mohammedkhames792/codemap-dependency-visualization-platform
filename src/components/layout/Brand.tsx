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
