import type { LucideIcon } from "lucide-react";

import { DashboardCard } from "./dashboard-card";

type DashboardStatItem = {
  label: string;
  value: string | number;
  icon: LucideIcon;
};

type DashboardStatsGridProps = {
  stats: DashboardStatItem[];
};

export function DashboardStatsGrid({ stats }: DashboardStatsGridProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <DashboardCard key={stat.label}>
            <div className="flex items-center justify-between gap-5">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  {stat.label}
                </p>

                <p className="mt-3 font-heading text-4xl text-[#0B1F5B]">
                  {stat.value}
                </p>
              </div>

              <div className="flex size-12 items-center justify-center rounded-2xl bg-[#F5F7FA] text-[#0B1F5B]">
                <Icon size={22} />
              </div>
            </div>
          </DashboardCard>
        );
      })}
    </div>
  );
}
