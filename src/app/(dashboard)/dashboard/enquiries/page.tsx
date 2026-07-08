import { Inbox } from "lucide-react";

import { DashboardPage } from "@/src/components/dashboard/ui/dashboard-page";
import { DashboardPageHeader } from "@/src/components/dashboard/ui/dashboard-page-header";
import { DashboardSectionHeader } from "@/src/components/dashboard/ui/dashboard-section-header";
import { DashboardCard } from "@/src/components/dashboard/ui/dashboard-card";
import { EnquiriesManager } from "@/src/features/enquiries/components/enquiries-manager";
import { EnquiriesStats } from "@/src/features/enquiries/components/enquiries-stats";

export default function EnquiriesPage() {
  return (
    <DashboardPage>
      <DashboardPageHeader
        title="Enquiries"
        description="Review contact enquiries from families, clients, and visitors."
      />

      <EnquiriesStats />

      <DashboardCard>
        <DashboardSectionHeader
          icon={<Inbox size={20} />}
          title="Contact Enquiries"
          description="Track new, read, and archived enquiries from the website."
        />

        <div className="mt-8">
          <EnquiriesManager />
        </div>
      </DashboardCard>
    </DashboardPage>
  );
}
