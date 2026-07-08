import type { ReactNode } from "react";

import { cn } from "@/src/lib/utils";

type DashboardCardProps = {
  children: ReactNode;
  className?: string;
  padded?: boolean;
};

export function DashboardCard({
  children,
  className,
  padded = true,
}: DashboardCardProps) {
  return (
    <section
      className={cn(
        "rounded-[28px] border border-slate-200/70 bg-white shadow-sm",
        padded && "p-6",
        className,
      )}
    >
      {children}
    </section>
  );
}
