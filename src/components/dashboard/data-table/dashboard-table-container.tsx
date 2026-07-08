import type { ReactNode } from "react";

import { cn } from "@/src/lib/utils";

type DashboardTableContainerProps = {
  children: ReactNode;
  className?: string;
};

export function DashboardTableContainer({
  children,
  className,
}: DashboardTableContainerProps) {
  return (
    <div
      className={cn(
        "flex min-h-[620px] flex-col overflow-hidden rounded-[28px] border border-slate-200/70 bg-white shadow-sm",
        className,
      )}
    >
      {children}
    </div>
  );
}
