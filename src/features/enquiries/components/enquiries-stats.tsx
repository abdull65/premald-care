import { Archive, Inbox, MailOpen, MailPlus } from "lucide-react";

import { DashboardStatsGrid } from "@/src/components/dashboard/ui/dashboard-stats-grid";
import { contactEnquiries } from "../enquiries.mock";

export function EnquiriesStats() {
  const total = contactEnquiries.length;
  const newCount = contactEnquiries.filter(
    (item) => item.status === "NEW",
  ).length;
  const readCount = contactEnquiries.filter(
    (item) => item.status === "READ",
  ).length;
  const archivedCount = contactEnquiries.filter(
    (item) => item.status === "ARCHIVED",
  ).length;

  return (
    <DashboardStatsGrid
      stats={[
        {
          label: "Total Enquiries",
          value: total,
          icon: Inbox,
        },
        {
          label: "New",
          value: newCount,
          icon: MailPlus,
        },
        {
          label: "Read",
          value: readCount,
          icon: MailOpen,
        },
        {
          label: "Archived",
          value: archivedCount,
          icon: Archive,
        },
      ]}
    />
  );
}
