import type { ReactNode } from "react";

import { DashboardCard } from "./dashboard-card";

type DashboardEmptyStateProps = {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
};

export function DashboardEmptyState({
  icon,
  title,
  description,
  action,
}: DashboardEmptyStateProps) {
  return (
    <DashboardCard>
      <div className="flex min-h-[280px] flex-col items-center justify-center px-4 py-12 text-center">
        {icon ? (
          <div className="mb-5 flex size-14 items-center justify-center rounded-2xl bg-[#F5F7FA] text-[#0B1F5B]">
            {icon}
          </div>
        ) : null}

        <h3 className="font-heading text-2xl text-[#0B1F5B]">{title}</h3>

        {description ? (
          <p className="mt-2 max-w-lg text-sm leading-6 text-slate-500">
            {description}
          </p>
        ) : null}

        {action ? <div className="mt-6">{action}</div> : null}
      </div>
    </DashboardCard>
  );
}
