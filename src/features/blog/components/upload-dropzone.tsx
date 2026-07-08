import { ImageIcon } from "lucide-react";

import { DashboardFormCard } from "@/src/components/dashboard/forms/dashboard-form-card";
import { DashboardFormSection } from "@/src/components/dashboard/forms/dashboard-form-section";
import { DashboardUploadZone } from "@/src/components/dashboard/forms/dashboard-upload-zone";

export function UploadDropzone() {
  return (
    <DashboardFormCard>
      <DashboardFormSection
        icon={<ImageIcon size={20} />}
        title="Cover Image"
        description="Upload a high-quality image that represents your article."
      >
        <DashboardUploadZone
          title="Upload cover image"
          description="Drag & drop or click to browse"
          helperText="Recommended: 1200 × 800px · JPG, PNG, WebP"
        />
      </DashboardFormSection>
    </DashboardFormCard>
  );
}
