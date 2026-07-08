import Image from "next/image";
import { Crown } from "lucide-react";

import { galleryImages } from "../gallery.mock";
import { GalleryImageActionsMenu } from "./gallery-image-actions-menu";

type GalleryImagesGridProps = {
  albumId: string;
};

export function GalleryImagesGrid({ albumId }: GalleryImagesGridProps) {
  const images = galleryImages.filter((image) => image.albumId === albumId);

  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {images.map((image) => (
        <article
          key={image.id}
          className="overflow-hidden rounded-[28px] border border-slate-200/70 bg-white shadow-sm"
        >
          <div className="relative aspect-[4/3] bg-slate-100">
            <Image
              src={image.imageUrl}
              alt={image.title}
              fill
              className="object-cover"
            />

            {image.isCover ? (
              <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-[#F3B71B] px-3 py-1 text-xs font-semibold text-[#0B1F5B]">
                <Crown className="size-3.5" />
                Cover
              </div>
            ) : null}
          </div>

          <div className="flex items-center justify-between gap-4 p-5">
            <div>
              <h3 className="font-semibold text-[#0B1F5B]">{image.title}</h3>
              <p className="mt-1 text-xs text-slate-400">
                Uploaded {image.uploadedAt}
              </p>
            </div>

            <GalleryImageActionsMenu image={image} />
          </div>
        </article>
      ))}
    </div>
  );
}
