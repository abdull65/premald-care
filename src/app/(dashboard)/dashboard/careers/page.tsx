import Link from "next/link";
import { BriefcaseBusiness, Plus } from "lucide-react";

import { Button } from "@/src/components/ui/button";
import { DashboardPage } from "@/src/components/dashboard/ui/dashboard-page";
import { DashboardPageHeader } from "@/src/components/dashboard/ui/dashboard-page-header";
import { DashboardCard } from "@/src/components/dashboard/ui/dashboard-card";
import { DashboardSectionHeader } from "@/src/components/dashboard/ui/dashboard-section-header";

import { CareersStats } from "@/src/features/careers/components/careers-stats";
import { CareersManager } from "@/src/features/careers/components/careers-manager";

export default function CareersPage() {
  return (
    <DashboardPage>
      <DashboardPageHeader
        title="Careers"
        description="Manage job vacancies, applications, and recruitment visibility."
        action={
          <Button
            asChild
            className="h-11 rounded-2xl bg-[#0B1F5B] px-5 hover:bg-[#122C78]"
          >
            <Link href="/dashboard/careers/new">
              <Plus className="mr-2 size-4" />
              New Vacancy
            </Link>
          </Button>
        }
      />

      <CareersStats />

      <DashboardCard>
        <DashboardSectionHeader
          icon={<BriefcaseBusiness size={20} />}
          title="Vacancies"
          description="Create, publish, and manage career opportunities shown on the website."
        />

        <div className="mt-8">
          <CareersManager />
        </div>
      </DashboardCard>
    </DashboardPage>
  );
}
