import Image from "next/image";
import Link from "next/link";
import { Images } from "lucide-react";

import { galleryAlbums } from "../gallery.mock";
import { AlbumActionsMenu } from "./album-actions-menu";
import { DashboardStatusBadge } from "@/src/components/dashboard/dashboard-status-badge";

export function GalleryAlbumsGrid() {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {galleryAlbums.map((album) => (
        <article
          key={album.id}
          className="overflow-hidden rounded-[28px] border border-slate-200/70 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
        >
          <Link href={`/dashboard/gallery/${album.id}`} className="block">
            <div className="relative aspect-[4/3] bg-slate-100">
              <Image
                src={album.coverImage}
                alt={album.title}
                fill
                className="object-cover"
              />

              <div className="absolute left-4 top-4">
                <DashboardStatusBadge
                  variant={album.status === "PUBLISHED" ? "success" : "warning"}
                >
                  {album.status === "PUBLISHED" ? "Published" : "Draft"}
                </DashboardStatusBadge>
              </div>
            </div>
          </Link>

          <div className="p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="font-heading text-2xl leading-tight text-[#0B1F5B]">
                  {album.title}
                </h2>
                <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-500">
                  {album.description}
                </p>
              </div>

              <AlbumActionsMenu album={album} />
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5">
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <Images className="size-4 text-[#0B1F5B]" />
                {album.imageCount} images
              </div>

              <p className="text-xs text-slate-400">{album.updatedAt}</p>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
