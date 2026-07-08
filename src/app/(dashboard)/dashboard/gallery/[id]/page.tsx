import Link from "next/link";
import { ArrowLeft, Images, Upload } from "lucide-react";

import { Button } from "@/src/components/ui/button";

import { galleryAlbums } from "@/src/features/gallery/gallery.mock";
import { UploadImagesDialog } from "@/src/features/gallery/components/upload-images-dialog";
import { GalleryImagesManager } from "@/src/features/gallery/components/gallery-images-manager";
import { DashboardPage } from "@/src/components/dashboard/ui/dashboard-page";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function GalleryAlbumPage({ params }: PageProps) {
  const { id } = await params;

  const album = galleryAlbums.find((album) => album.id === id);

  if (!album) {
    return (
      <div className="rounded-[28px] bg-white p-8 shadow-sm">
        <h1 className="font-heading text-3xl text-[#0B1F5B]">
          Album not found
        </h1>
      </div>
    );
  }

  return (
    <DashboardPage>
      <div>
        <Link
          href="/dashboard/gallery"
          className="mb-4 inline-flex items-center text-sm font-medium text-slate-500 transition hover:text-[#0B1F5B]"
        >
          <ArrowLeft className="mr-2 size-4" />
          Back to gallery
        </Link>

        <div className="rounded-[28px] border border-slate-200/70 bg-white p-7 shadow-sm">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#D89B00]">
                Gallery Album
              </p>

              <h1 className="font-heading text-4xl tracking-[-0.03em] text-[#0B1F5B] lg:text-5xl">
                {album.title}
              </h1>

              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500">
                {album.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                <span className="rounded-full bg-slate-100 px-4 py-2 text-xs font-semibold text-slate-600">
                  {album.status === "PUBLISHED" ? "Published" : "Draft"}
                </span>

                <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-xs font-semibold text-[#0B1F5B]">
                  <Images className="size-4" />
                  {album.imageCount} images
                </span>

                <span className="rounded-full bg-slate-100 px-4 py-2 text-xs font-semibold text-slate-500">
                  Updated {album.updatedAt}
                </span>
              </div>
            </div>

            <UploadImagesDialog
              albumId={album.id}
              trigger={
                <Button className="h-11 rounded-2xl bg-[#0B1F5B] px-5 text-white hover:bg-[#122C78]">
                  <Upload className="mr-2 size-4" />
                  Upload Images
                </Button>
              }
            />
          </div>
        </div>
      </div>

      <GalleryImagesManager albumId={album.id} />
    </DashboardPage>
  );
}
