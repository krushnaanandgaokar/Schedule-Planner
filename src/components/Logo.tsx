import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg viewBox="0 0 64 64" className="size-10 shrink-0 text-primary" aria-hidden="true">
        <circle cx="32" cy="32" r="24" fill="none" stroke="currentColor" strokeWidth="7" />
        <path
          d="M21 32l8 8 18-20"
          fill="none"
          stroke="currentColor"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="flex flex-col leading-none font-display">
        <span className="text-xl font-bold tracking-tight text-foreground">Schedule</span>
        <span className="text-base font-semibold tracking-wide text-primary">Planner</span>
      </span>
    </span>
  );
}
