import { DashboardStatusBadgeVariant } from "../components/dashboard/dashboard-status-badge";
import { EnquiryStatus } from "../features/enquiries/enquiries.mock";

export function getEnquiryStatus(status: EnquiryStatus): {
  label: string;
  variant: DashboardStatusBadgeVariant;
} {
  switch (status) {
    case "NEW":
      return {
        label: "New",
        variant: "info",
      };

    case "READ":
      return {
        label: "Read",
        variant: "neutral",
      };

    case "ARCHIVED":
      return {
        label: "Archived",
        variant: "warning",
      };
  }
}
