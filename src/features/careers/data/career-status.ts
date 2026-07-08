import { DashboardStatusBadgeVariant } from "@/src/components/dashboard/dashboard-status-badge";
import type { CareerStatus } from "../data/careers.mock";

export function getCareerStatus(status: CareerStatus): {
  label: string;
  variant: DashboardStatusBadgeVariant;
} {
  switch (status) {
    case "OPEN":
      return {
        label: "Open",
        variant: "success",
      };

    case "DRAFT":
      return {
        label: "Draft",
        variant: "warning",
      };

    case "CLOSED":
      return {
        label: "Closed",
        variant: "danger",
      };
  }
}
