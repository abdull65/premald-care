"use client";

import type { ReactNode } from "react";
import { useMemo } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { FolderPlus, ImagePlus, Loader2, Save } from "lucide-react";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";

import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Textarea } from "@/src/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/src/components/ui/dialog";
import { albumFormSchema, AlbumFormValues } from "../gallery.schema";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { DashboardFormField } from "@/src/components/dashboard/forms/dashboard-form-field";
import { DashboardUploadZone } from "@/src/components/dashboard/forms/dashboard-upload-zone";
import { DashboardFormActions } from "@/src/components/dashboard/forms/dashboard-form-actions";

type AlbumFormDialogProps = {
  mode?: "create" | "edit";
  initialData?: Partial<AlbumFormValues>;
  trigger?: ReactNode;
};

function createSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function AlbumFormDialog({
  mode = "create",
  initialData,
  trigger,
}: AlbumFormDialogProps) {
  const form = useForm<AlbumFormValues>({
    resolver: zodResolver(albumFormSchema),
    defaultValues: {
      title: initialData?.title ?? "",
      slug: initialData?.slug ?? "",
      description: initialData?.description ?? "",
      status: initialData?.status ?? "DRAFT",
      coverImage: initialData?.coverImage ?? "",
    },
  });

  const title = form.watch("title");
  const generatedSlug = useMemo(() => createSlug(title), [title]);

  const mutation = useMutation({
    mutationFn: async (values: AlbumFormValues) => {
      console.log(
        mode === "edit" ? "Update album payload:" : "Create album payload:",
        values,
      );

      await new Promise((resolve) => setTimeout(resolve, 700));
      return values;
    },
    onSuccess: () => {
      toast.success(
        mode === "edit"
          ? "Album updated successfully"
          : "Album created successfully",
      );

      if (mode === "create") {
        form.reset();
      }
    },
    onError: () => {
      toast.error("Something went wrong");
    },
  });

  function onSubmit(values: AlbumFormValues) {
    mutation.mutate(values);
  }

  return (
    <Dialog>
      <DialogTrigger>
        {trigger ?? (
          <Button className="h-11 rounded-2xl bg-[#0B1F5B] px-5 text-white hover:bg-[#122C78]">
            <FolderPlus className="mr-2 size-4" />
            Create Album
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="w-[calc(100vw-2rem)] max-w-none sm:max-w-3xl overflow-hidden rounded-[30px] border-slate-200 p-0 shadow-2xl">
        <div className="bg-[#0B1F5B] px-7 py-7 text-white">
          <DialogHeader>
            <div className="mb-5 flex size-13 items-center justify-center rounded-[22px] bg-white/10">
              <FolderPlus size={24} />
            </div>

            <DialogTitle className="font-heading text-3xl font-normal tracking-[-0.03em]">
              {mode === "edit" ? "Edit Album" : "Create Album"}
            </DialogTitle>

            <DialogDescription className="pt-2 text-sm leading-6 text-white/70">
              {mode === "edit"
                ? "Update this gallery album and keep the visual story organised."
                : "Create a beautiful album for organising Premald Care gallery images."}
            </DialogDescription>
          </DialogHeader>
        </div>

        <form onSubmit={form.handleSubmit(onSubmit)} className="px-7 py-7">
          <div className="grid gap-6 md:grid-cols-[1fr_240px]">
            <div className="space-y-5">
              <DashboardFormField
                label="Album title"
                required
                error={form.formState.errors.title?.message}
              >
                <Input
                  placeholder="e.g. Companionship"
                  className="h-12 rounded-2xl border-slate-200 bg-white focus-visible:ring-[#0B1F5B]/10"
                  {...form.register("title", {
                    onChange: (event) => {
                      form.setValue("slug", createSlug(event.target.value), {
                        shouldValidate: true,
                      });
                    },
                  })}
                />
              </DashboardFormField>

              <DashboardFormField
                label="Slug"
                required
                description={`Preview: /gallery/${form.watch("slug") || generatedSlug}`}
                error={form.formState.errors.slug?.message}
              >
                <Input
                  placeholder="companionship"
                  className="h-12 rounded-2xl border-slate-200 bg-white focus-visible:ring-[#0B1F5B]/10"
                  {...form.register("slug")}
                />
              </DashboardFormField>

              <DashboardFormField label="Status">
                <Select
                  value={form.watch("status")}
                  onValueChange={(value) =>
                    form.setValue(
                      "status",
                      value as AlbumFormValues["status"],
                      {
                        shouldValidate: true,
                      },
                    )
                  }
                >
                  <SelectTrigger className="h-12 rounded-2xl border-slate-200 bg-white">
                    <SelectValue />
                  </SelectTrigger>

                  <SelectContent>
                    <SelectItem value="DRAFT">Draft</SelectItem>
                    <SelectItem value="PUBLISHED">Published</SelectItem>
                  </SelectContent>
                </Select>
              </DashboardFormField>
            </div>

            <DashboardFormField label="Cover Image">
              <DashboardUploadZone
                title="Upload cover"
                description="JPG, PNG or WebP"
                helperText="Recommended square image"
              />
            </DashboardFormField>
          </div>

          <div className="mt-6">
            <DashboardFormField label="Description">
              <Textarea
                placeholder="Short description for this album..."
                className="min-h-28 rounded-2xl border-slate-200 bg-white focus-visible:ring-[#0B1F5B]/10"
                {...form.register("description")}
              />
            </DashboardFormField>
          </div>

          <div className="mt-7">
            <DashboardFormActions>
              <Button
                type="button"
                variant="outline"
                className="h-11 rounded-2xl border-slate-200"
              >
                Cancel
              </Button>

              <Button
                type="submit"
                disabled={mutation.isPending}
                className="h-11 rounded-2xl bg-[#0B1F5B] px-5 text-white hover:bg-[#122C78]"
              >
                {mutation.isPending ? (
                  <Loader2 className="mr-2 size-4 animate-spin" />
                ) : (
                  <Save className="mr-2 size-4" />
                )}
                {mode === "edit" ? "Save Changes" : "Create Album"}
              </Button>
            </DashboardFormActions>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
