"use client";

import { useState } from "react";
import { Crown, Eye, ImagePlus, Trash2 } from "lucide-react";
import { toast } from "sonner";

import {
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/src/components/ui/dropdown-menu";
import { ConfirmActionDialog } from "@/src/components/shared/confirm-action-dialog";
import type { GalleryImage } from "../gallery.mock";
import { GalleryImagePreviewDialog } from "./gallery-image-preview-dialog";
import { DashboardActionsMenu } from "@/src/components/dashboard/ui/dashboard-actions-menu";

type GalleryImageActionsMenuProps = {
  image: GalleryImage;
};

export function GalleryImageActionsMenu({
  image,
}: GalleryImageActionsMenuProps) {
  const [previewOpen, setPreviewOpen] = useState(false);

  return (
    <>
      <DashboardActionsMenu>
        <DropdownMenuItem
          className="cursor-pointer rounded-xl"
          onClick={() => setPreviewOpen(true)}
        >
          <Eye className="mr-2 size-4" />
          Preview Image
        </DropdownMenuItem>

        <DropdownMenuItem
          className="cursor-pointer rounded-xl"
          onClick={() => toast.success("Replace image coming soon")}
        >
          <ImagePlus className="mr-2 size-4" />
          Replace Image
        </DropdownMenuItem>

        <DropdownMenuItem
          className="cursor-pointer rounded-xl"
          onClick={() => toast.success("Cover image updated successfully")}
        >
          <Crown className="mr-2 size-4" />
          Set as Cover
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        <ConfirmActionDialog
          title="Delete image?"
          description={`This will remove "${image.title}" from this gallery album.`}
          actionLabel="Delete Image"
          onConfirm={() => {
            console.log("Delete gallery image:", image.id);
            toast.success("Image deleted successfully");
          }}
          trigger={
            <DropdownMenuItem
              onSelect={(event) => event.preventDefault()}
              className="cursor-pointer rounded-xl text-red-600 focus:text-red-700"
            >
              <Trash2 className="mr-2 size-4" />
              Delete Image
            </DropdownMenuItem>
          }
        />
      </DashboardActionsMenu>

      <GalleryImagePreviewDialog
        image={image}
        open={previewOpen}
        onOpenChange={setPreviewOpen}
      />
    </>
  );
}
