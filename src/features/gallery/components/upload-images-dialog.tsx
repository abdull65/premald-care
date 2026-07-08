"use client";

import type { ReactNode } from "react";
import { ImagePlus, Loader2, Upload, X } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";

import { Button } from "@/src/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/src/components/ui/dialog";

type UploadImagesDialogProps = {
  albumId: string;
  trigger: ReactNode;
};

export function UploadImagesDialog({
  albumId,
  trigger,
}: UploadImagesDialogProps) {
  const mutation = useMutation({
    mutationFn: async () => {
      console.log("Upload images to album:", albumId);
      await new Promise((resolve) => setTimeout(resolve, 800));
    },
    onSuccess: () => {
      toast.success("Images uploaded successfully");
    },
    onError: () => {
      toast.error("Something went wrong");
    },
  });

  return (
    <Dialog>
      <DialogTrigger>{trigger}</DialogTrigger>

      <DialogContent className="w-[calc(100vw-2rem)] max-w-none overflow-hidden rounded-[30px] border-slate-200 p-0 shadow-2xl sm:max-w-2xl">
        <div className="bg-[#0B1F5B] px-7 py-7 text-white">
          <DialogHeader>
            <div className="mb-5 flex size-12 items-center justify-center rounded-2xl bg-white/10">
              <ImagePlus size={23} />
            </div>

            <DialogTitle className="font-heading text-3xl font-normal tracking-[-0.03em]">
              Upload Images
            </DialogTitle>

            <DialogDescription className="pt-2 text-sm leading-6 text-white/70">
              Add high-quality photos to this Premald Care gallery album.
            </DialogDescription>
          </DialogHeader>
        </div>

        <div className="space-y-6 px-7 py-7">
          <div className="flex min-h-[260px] flex-col items-center justify-center rounded-[28px] border border-dashed border-slate-300 bg-[#F8FAFC] px-6 text-center">
            <div className="mb-5 flex size-20 items-center justify-center rounded-full bg-white text-[#0B1F5B] shadow-sm">
              <Upload size={34} />
            </div>

            <p className="text-base font-semibold text-[#0B1F5B]">
              Drag images here to upload
            </p>

            <p className="mt-2 text-sm text-slate-500">
              or click below to browse files from your device
            </p>

            <Button
              type="button"
              variant="outline"
              className="mt-5 h-11 rounded-2xl border-slate-200 bg-white"
            >
              Browse Files
            </Button>

            <p className="mt-4 text-xs text-slate-400">
              JPG, PNG or WebP · Multiple images supported
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm font-semibold text-[#0B1F5B]">
                Selected Images
              </p>

              <p className="text-xs text-slate-400">Mock preview</p>
            </div>

            <div className="space-y-3">
              {["daily-care-support.jpg", "companionship-moment.jpg"].map(
                (file) => (
                  <div
                    key={file}
                    className="flex items-center justify-between rounded-2xl bg-[#F8FAFC] px-4 py-3"
                  >
                    <div>
                      <p className="text-sm font-medium text-slate-700">
                        {file}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        Ready to upload
                      </p>
                    </div>

                    <button
                      type="button"
                      className="flex size-8 items-center justify-center rounded-xl text-slate-400 hover:bg-white hover:text-red-500"
                    >
                      <X size={16} />
                    </button>
                  </div>
                ),
              )}
            </div>
          </div>

          <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:justify-end">
            <Button
              type="button"
              variant="outline"
              className="h-11 rounded-2xl border-slate-200"
            >
              Cancel
            </Button>

            <Button
              type="button"
              disabled={mutation.isPending}
              onClick={() => mutation.mutate()}
              className="h-11 rounded-2xl bg-[#0B1F5B] px-5 text-white hover:bg-[#122C78]"
            >
              {mutation.isPending ? (
                <Loader2 className="mr-2 size-4 animate-spin" />
              ) : (
                <Upload className="mr-2 size-4" />
              )}
              Upload Images
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
