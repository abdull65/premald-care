import { Settings } from "lucide-react";

import { DashboardPage } from "@/src/components/dashboard/ui/dashboard-page";
import { DashboardPageHeader } from "@/src/components/dashboard/ui/dashboard-page-header";
import { SettingsForm } from "@/src/features/settings/components/settings-form";
import { settingsMock } from "@/src/features/settings/settings.mock";

export default function SettingsPage() {
  return (
    <DashboardPage>
      <DashboardPageHeader
        title="Website Settings"
        description="Manage global company information, contact details, branding, and SEO defaults."
      />

      <SettingsForm initialData={settingsMock} />
    </DashboardPage>
  );
}
