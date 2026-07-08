import {
  BriefcaseBusiness,
  CheckCircle2,
  FileClock,
  XCircle,
} from "lucide-react";

import { DashboardStatsGrid } from "@/src/components/dashboard/ui/dashboard-stats-grid";
import { careerVacancies } from "../data/careers.mock";

export function CareersStats() {
  const total = careerVacancies.length;
  const open = careerVacancies.filter((item) => item.status === "OPEN").length;
  const draft = careerVacancies.filter(
    (item) => item.status === "DRAFT",
  ).length;
  const closed = careerVacancies.filter(
    (item) => item.status === "CLOSED",
  ).length;

  return (
    <DashboardStatsGrid
      stats={[
        {
          label: "Total Vacancies",
          value: total,
          icon: BriefcaseBusiness,
        },
        {
          label: "Open",
          value: open,
          icon: CheckCircle2,
        },
        {
          label: "Draft",
          value: draft,
          icon: FileClock,
        },
        {
          label: "Closed",
          value: closed,
          icon: XCircle,
        },
      ]}
    />
  );
}
