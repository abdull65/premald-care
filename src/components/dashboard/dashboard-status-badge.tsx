import type { ReactNode } from "react";

import { cn } from "@/src/lib/utils";

export type DashboardStatusBadgeVariant =
  | "success"
  | "warning"
  | "info"
  | "neutral"
  | "danger";

type DashboardStatusBadgeProps = {
  children: ReactNode;
  variant?: DashboardStatusBadgeVariant;
  className?: string;
};

const variants: Record<DashboardStatusBadgeVariant, string> = {
  success: "bg-emerald-50 text-emerald-700",
  warning: "bg-amber-50 text-amber-700",
  info: "bg-blue-50 text-[#0B1F5B]",
  neutral: "bg-slate-100 text-slate-600",
  danger: "bg-red-50 text-red-700",
};

export function DashboardStatusBadge({
  children,
  variant = "neutral",
  className,
}: DashboardStatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold",
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
