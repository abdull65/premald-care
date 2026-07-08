import type { ReactNode } from "react";

import { DashboardCard } from "@/src/components/dashboard/ui/dashboard-card";

type DashboardFormCardProps = {
  children: ReactNode;
  className?: string;
};

export function DashboardFormCard({
  children,
  className,
}: DashboardFormCardProps) {
  return (
    <DashboardCard className={className}>
      {children}
    </DashboardCard>
  );
}