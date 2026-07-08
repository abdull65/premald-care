import type { ReactNode } from "react";

import { DashboardCard } from "./dashboard-card";

type DashboardToolbarProps = {
  children: ReactNode;
  className?: string;
};

export function DashboardToolbar({
  children,
  className,
}: DashboardToolbarProps) {
  return (
    <DashboardCard className={className}>
      <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
        {children}
      </div>
    </DashboardCard>
  );
}
