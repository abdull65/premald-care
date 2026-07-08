import { Images } from "lucide-react";

import { AlbumFormDialog } from "@/src/features/gallery/components/album-form-dialog";
import { GalleryAlbumsGrid } from "@/src/features/gallery/components/gallery-albums-grid";

import { DashboardPageHeader } from "@/src/components/dashboard/ui/dashboard-page-header";
import { DashboardSectionHeader } from "@/src/components/dashboard/ui/dashboard-section-header";
import { DashboardCard } from "@/src/components/dashboard/ui/dashboard-card";
import { DashboardPage } from "@/src/components/dashboard/ui/dashboard-page";

export default function GalleryPage() {
  return (
    <DashboardPage>
      <DashboardPageHeader
        title="Gallery"
        description="Manage photo albums and visual moments that represent Premald Care."
        action={<AlbumFormDialog />}
      />

      <DashboardCard>
        <div className="p-6">
          <DashboardSectionHeader
            icon={<Images size={20} />}
            title="Albums"
            description="Create and organise albums that showcase Premald Care services and community."
          />

          <div className="mt-8">
            <GalleryAlbumsGrid />
          </div>
        </div>
      </DashboardCard>
    </DashboardPage>
  );
}
