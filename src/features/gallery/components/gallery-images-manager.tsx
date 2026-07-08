"use client";

import { useState } from "react";
import { GripVertical, Save, SlidersHorizontal, X } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/src/components/ui/button";
import { galleryImages } from "../gallery.mock";
import { GalleryImagesGrid } from "./gallery-images-grid";
import Image from "next/image";

type GalleryImagesManagerProps = {
  albumId: string;
};

export function GalleryImagesManager({ albumId }: GalleryImagesManagerProps) {
  const [isOrdering, setIsOrdering] = useState(false);

  const images = galleryImages.filter((image) => image.albumId === albumId);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 rounded-[28px] border border-slate-200/70 bg-white p-5 shadow-sm sm:flex-row sm:items-center">
        <div>
          <h2 className="font-heading text-2xl text-[#0B1F5B]">Album Images</h2>
          <p className="mt-1 text-sm text-slate-500">
            {isOrdering
              ? "Drag ordering is coming later. For now, this shows the ordering interface."
              : `${images.length} images in this album.`}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {isOrdering ? (
            <>
              <Button
                variant="outline"
                className="h-11 rounded-2xl border-slate-200"
                onClick={() => setIsOrdering(false)}
              >
                <X className="mr-2 size-4" />
                Cancel
              </Button>

              <Button
                className="h-11 rounded-2xl bg-[#0B1F5B] px-5 text-white hover:bg-[#122C78]"
                onClick={() => {
                  setIsOrdering(false);
                  toast.success("Image order saved successfully");
                }}
              >
                <Save className="mr-2 size-4" />
                Save Order
              </Button>
            </>
          ) : (
            <Button
              variant="outline"
              className="h-11 rounded-2xl border-slate-200 bg-white"
              onClick={() => setIsOrdering(true)}
            >
              <SlidersHorizontal className="mr-2 size-4" />
              Manage Order
            </Button>
          )}
        </div>
      </div>

      {isOrdering ? (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {images.map((image, index) => (
            <article
              key={image.id}
              className="overflow-hidden rounded-[28px] border border-dashed border-[#0B1F5B]/30 bg-white shadow-sm"
            >
              <div className="relative aspect-[4/3] bg-slate-100">
                <Image
                  src={image.imageUrl}
                  alt={image.title}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  fill
                  className="size-full object-cover"
                />

                <div className="absolute left-4 top-4 flex size-10 items-center justify-center rounded-2xl bg-white text-sm font-bold text-[#0B1F5B] shadow-sm">
                  {index + 1}
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 p-5">
                <div>
                  <h3 className="font-semibold text-[#0B1F5B]">
                    {image.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">
                    Current position #{index + 1}
                  </p>
                </div>

                <div className="flex size-10 items-center justify-center rounded-2xl bg-[#F8FAFC] text-slate-400">
                  <GripVertical className="size-5" />
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <GalleryImagesGrid albumId={albumId} />
      )}
    </div>
  );
}
