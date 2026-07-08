"use client";

import { useMemo } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { FolderPlus, Loader2, Save } from "lucide-react";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";

import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Textarea } from "@/src/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/src/components/ui/dialog";

import type { ReactNode } from "react";

import {
  categoryFormSchema,
  type CategoryFormValues,
} from "@/src/features/blog/blog-category.schema";
import { DashboardFormField } from "@/src/components/dashboard/forms/dashboard-form-field";
import { DashboardFormActions } from "@/src/components/dashboard/forms/dashboard-form-actions";

type CategoryFormDialogProps = {
  mode?: "create" | "edit";
  initialData?: Partial<CategoryFormValues>;
  trigger?: React.ReactNode;
};

function createSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function CategoryFormDialog({
  mode = "create",
  initialData,
  trigger,
}: CategoryFormDialogProps) {
  const form = useForm<CategoryFormValues>({
    resolver: zodResolver(categoryFormSchema),
    defaultValues: {
      name: initialData?.name ?? "",
      slug: initialData?.slug ?? "",
      description: initialData?.description ?? "",
    },
  });

  const name = form.watch("name");
  const generatedSlug = useMemo(() => createSlug(name), [name]);

  const mutation = useMutation({
    mutationFn: async (values: CategoryFormValues) => {
      console.log(
        mode === "edit"
          ? "Update category payload:"
          : "Create category payload:",
        values,
      );
      await new Promise((resolve) => setTimeout(resolve, 600));
      return values;
    },
    onSuccess: () => {
      toast.success(
        mode === "edit"
          ? "Category updated successfully"
          : "Category created successfully",
      );
      form.reset();
    },
    onError: () => {
      toast.error("Something went wrong");
    },
  });

  function onSubmit(values: CategoryFormValues) {
    mutation.mutate(values);
  }

  return (
    <Dialog>
      <DialogTrigger>
        <Button className="h-11 rounded-2xl bg-[#0B1F5B] px-5 text-white hover:bg-[#122C78]">
          <FolderPlus className="mr-2 size-4" />
          {mode === "edit" ? "Edit Category" : "Add Category"}
        </Button>
      </DialogTrigger>

      <DialogContent className="max-w-xl rounded-[28px] border-slate-200 p-0 shadow-xl">
        <div className="rounded-t-[28px] bg-[#0B1F5B] px-7 py-6 text-white">
          <DialogHeader>
            <div className="mb-4 flex size-12 items-center justify-center rounded-2xl bg-white/10">
              <FolderPlus size={22} />
            </div>

            <DialogTitle className="font-heading text-3xl font-normal">
              Add Category
            </DialogTitle>

            <DialogDescription className="pt-2 text-sm leading-6 text-white/70">
              {mode === "edit"
                ? "Update this article category and keep your resources organised."
                : "Create a clean article category for organising Premald Care resources."}
            </DialogDescription>
          </DialogHeader>
        </div>

        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-6 px-7 py-7"
        >
          <DashboardFormField
            label="Category name"
            required
            error={form.formState.errors.name?.message}
          >
            <Input
              placeholder="e.g. Dementia Care"
              className="h-12 rounded-2xl border-slate-200 bg-white focus-visible:ring-[#0B1F5B]/10"
              {...form.register("name", {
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
            description={`Preview: /blog/category/${form.watch("slug") || generatedSlug}`}
            error={form.formState.errors.slug?.message}
          >
            <Input
              placeholder="dementia-care"
              className="h-12 rounded-2xl border-slate-200 bg-white focus-visible:ring-[#0B1F5B]/10"
              {...form.register("slug")}
            />
          </DashboardFormField>

          <DashboardFormField label="Description">
            <Textarea
              placeholder="Short internal description for this category..."
              className="min-h-28 rounded-2xl border-slate-200 bg-white focus-visible:ring-[#0B1F5B]/10"
              {...form.register("description")}
            />
          </DashboardFormField>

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
              {mode === "edit" ? "Save Changes" : "Save Category"}
            </Button>
          </DashboardFormActions>
        </form>
      </DialogContent>
    </Dialog>
  );
}
