import { UserCircle } from "lucide-react";

import { DashboardPage } from "@/src/components/dashboard/ui/dashboard-page";
import { DashboardPageHeader } from "@/src/components/dashboard/ui/dashboard-page-header";
import { DashboardCard } from "@/src/components/dashboard/ui/dashboard-card";
import { DashboardSectionHeader } from "@/src/components/dashboard/ui/dashboard-section-header";

import { ProfileForm } from "@/src/features/profile/components/profile-form";
import { ChangePasswordForm } from "@/src/features/profile/components/change-password-form";
import { profileMock } from "@/src/features/profile/profile.mock";

export default function ProfilePage() {
  return (
    <DashboardPage>
      <DashboardPageHeader
        title="Profile"
        description="Manage your admin account information and password."
      />

      <DashboardCard>
        <DashboardSectionHeader
          title="Admin Account"
          description="Keep your personal account details secure and up to date."
        />

        <div className="mt-8 space-y-8">
          <ProfileForm initialData={profileMock} />

          <ChangePasswordForm />
        </div>
      </DashboardCard>
    </DashboardPage>
  );
}
