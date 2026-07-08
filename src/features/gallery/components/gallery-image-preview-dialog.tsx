"use client";

import Image from "next/image";
import { Calendar, Crown, ImageIcon } from "lucide-react";

import { Dialog, DialogContent } from "@/src/components/ui/dialog";
import type { GalleryImage } from "../gallery.mock";

type GalleryImagePreviewDialogProps = {
  image: GalleryImage;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function GalleryImagePreviewDialog({
  image,
  open,
  onOpenChange,
}: GalleryImagePreviewDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[calc(100vw-2rem)] max-w-none overflow-hidden rounded-[30px] border-slate-200 p-0 shadow-2xl sm:max-w-4xl">
        <div className="grid bg-white lg:grid-cols-[1fr_320px]">
          <div className="relative min-h-[360px] bg-slate-100 lg:min-h-[620px]">
            <Image
              src={image.imageUrl}
              alt={image.title}
              fill
              className="object-cover"
            />
          </div>

          <aside className="flex flex-col justify-between p-7">
            <div>
              <div className="mb-5 flex size-12 items-center justify-center rounded-2xl bg-[#F5F7FA] text-[#0B1F5B]">
                <ImageIcon size={22} />
              </div>

              <h2 className="font-heading text-3xl tracking-[-0.03em] text-[#0B1F5B]">
                {image.title}
              </h2>

              <div className="mt-6 space-y-3">
                {image.isCover ? (
                  <div className="inline-flex items-center gap-2 rounded-full bg-[#F3B71B] px-3 py-1 text-xs font-semibold text-[#0B1F5B]">
                    <Crown className="size-3.5" />
                    Cover Image
                  </div>
                ) : null}

                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <Calendar className="size-4" />
                  Uploaded {image.uploadedAt}
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-2xl bg-[#F8FAFC] p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
                Image URL
              </p>
              <p className="mt-2 break-all text-xs leading-5 text-slate-500">
                {image.imageUrl}
              </p>
            </div>
          </aside>
        </div>
      </DialogContent>
    </Dialog>
  );
}