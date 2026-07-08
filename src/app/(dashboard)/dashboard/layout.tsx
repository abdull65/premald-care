// src/app/(dashboard)/dashboard/layout.tsx

import { DashboardHeader } from "@/src/components/dashboard/layout/dashboard-header";
import { DashboardSidebar } from "@/src/components/dashboard/layout/dashboard-sidebar";
import { MobileDashboardNav } from "@/src/components/dashboard/layout/mobile-dashboard-nav";
import { requireAuth } from "@/src/features/auth/require-auth";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireAuth();

  return (
    <div className="min-h-screen bg-[#F5F7FA]">
      <DashboardSidebar />

      <div className="min-h-screen lg:pl-[280px]">
        <DashboardHeader />

        <main className="px-4 pb-24 pt-6 sm:px-6 lg:px-8 lg:pb-10 lg:pt-8">
          <div className="mx-auto max-w-[1560px]">{children}</div>
        </main>
      </div>

      <MobileDashboardNav />
    </div>
  );
}
