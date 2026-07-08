import type { ReactNode } from "react";

import { DashboardSectionHeader } from "@/src/components/dashboard/ui/dashboard-section-header";

type DashboardFormSectionProps = {
  title: string;
  description?: string;
  icon?: ReactNode;
  children: ReactNode;
};

export function DashboardFormSection({
  title,
  description,
  icon,
  children,
}: DashboardFormSectionProps) {
  return (
    <div>
      <DashboardSectionHeader
        icon={icon}
        title={title}
        description={description}
      />

      <div className="mt-7 space-y-6">{children}</div>
    </div>
  );
}
