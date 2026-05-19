import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type BadgeVariant = "gold" | "emerald" | "blue" | "red" | "amber" | "purple" | "default";

const variantStyles: Record<BadgeVariant, string> = {
  gold:    "border-gold/30 bg-gold/10 text-gold",
  emerald: "border-emerald-400/25 bg-emerald-400/10 text-emerald-200",
  blue:    "border-blue-400/25 bg-blue-400/10 text-blue-200",
  red:     "border-red-400/25 bg-red-400/10 text-red-200",
  amber:   "border-amber-400/25 bg-amber-400/10 text-amber-200",
  purple:  "border-purple-400/25 bg-purple-400/10 text-purple-200",
  default: "border-white/15 bg-white/10 text-white",
};

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

export function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-medium",
        variantStyles[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Map a status string to the right badge variant */
export function statusVariant(status: string): BadgeVariant {
  const map: Record<string, BadgeVariant> = {
    Published: "emerald", PUBLISHED: "emerald",
    Confirmed: "emerald", CONFIRMED: "emerald",
    Completed: "default", COMPLETED: "default",
    Pending:   "amber",   PENDING:   "amber",
    Review:    "amber",
    Scheduled: "blue",    SCHEDULED: "blue",
    Draft:     "default", DRAFT:     "default",
    Rejected:  "red",     REJECTED:  "red",
    Cancelled: "red",     CANCELLED: "red",
    Archived:  "default", ARCHIVED:  "default",
    Active:    "emerald",
    Inactive:  "default",
  };
  return map[status] ?? "default";
}
