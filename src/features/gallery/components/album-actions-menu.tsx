"use client";

import Link from "next/link";
import {
  Edit3,
  ExternalLink,
  MoreHorizontal,
  Send,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";

import {
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/src/components/ui/dropdown-menu";
import { ConfirmActionDialog } from "@/src/components/shared/confirm-action-dialog";
import type { GalleryAlbum } from "../gallery.mock";
import { AlbumFormDialog } from "./album-form-dialog";
import { DashboardActionsMenu } from "@/src/components/dashboard/ui/dashboard-actions-menu";

type AlbumActionsMenuProps = {
  album: GalleryAlbum;
};

export function AlbumActionsMenu({ album }: AlbumActionsMenuProps) {
  return (
    <DashboardActionsMenu>
      <DropdownMenuItem className="cursor-pointer rounded-xl">
        <Link href={`/dashboard/gallery/${album.id}`} className="inline-flex items-center">
          <ExternalLink className="mr-2 size-4" />
          Open Album
        </Link>
      </DropdownMenuItem>

      <AlbumFormDialog
        mode="edit"
        initialData={{
          title: album.title,
          slug: album.slug,
          description: album.description,
          status: album.status,
          coverImage: album.coverImage,
        }}
        trigger={
          <DropdownMenuItem
            onSelect={(event) => event.preventDefault()}
            className="cursor-pointer rounded-xl"
          >
            <Edit3 className="mr-2 size-4" />
            Edit Album
          </DropdownMenuItem>
        }
      />

      <DropdownMenuItem
        className="cursor-pointer rounded-xl"
        onClick={() => {
          toast.success(
            album.status === "PUBLISHED"
              ? "Album unpublished successfully"
              : "Album published successfully",
          );
        }}
      >
        <Send className="mr-2 size-4" />
        {album.status === "PUBLISHED" ? "Unpublish" : "Publish"}
      </DropdownMenuItem>

      <DropdownMenuSeparator />

      <ConfirmActionDialog
        title="Delete album?"
        description={`This will remove "${album.title}" and all images inside this album from the dashboard.`}
        actionLabel="Delete Album"
        onConfirm={() => {
          console.log("Delete album:", album.id);
          toast.success("Album deleted successfully");
        }}
        trigger={
          <DropdownMenuItem
            onSelect={(event) => event.preventDefault()}
            className="cursor-pointer rounded-xl text-red-600 focus:text-red-700"
          >
            <Trash2 className="mr-2 size-4" />
            Delete Album
          </DropdownMenuItem>
        }
      />
    </DashboardActionsMenu>
  );
}
