"use client";

import { useMemo } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { FileText } from "lucide-react";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";

import {
  articleEditorSchema,
  type ArticleEditorValues,
} from "@/src/features/blog/blog.schema";
import { Input } from "@/src/components/ui/input";
import { Textarea } from "@/src/components/ui/textarea";

import { EditorShell } from "./editor-shell";
import { PublishingPanel } from "./publishing-panel";
import { SeoPreview } from "./seo-preview";
import { UploadDropzone } from "./upload-dropzone";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { blogCategories } from "../data/blog.mock";
import { DashboardFormCard } from "@/src/components/dashboard/forms/dashboard-form-card";
import { DashboardFormSection } from "@/src/components/dashboard/forms/dashboard-form-section";
import { DashboardFormField } from "@/src/components/dashboard/forms/dashboard-form-field";
import { DashboardPage } from "@/src/components/dashboard/ui/dashboard-page";

function createSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

type ArticleEditorFormProps = {
  mode?: "create" | "edit";
  initialData?: Partial<ArticleEditorValues>;
};

export function ArticleEditorForm({
  mode = "create",
  initialData,
}: ArticleEditorFormProps) {
  const router = useRouter();

  const form = useForm<ArticleEditorValues>({
    resolver: zodResolver(articleEditorSchema),
    defaultValues: {
      title: initialData?.title ?? "",
      slug: initialData?.slug ?? "",
      categoryId: initialData?.categoryId ?? "",
      status: initialData?.status ?? "DRAFT",
      excerpt: initialData?.excerpt ?? "",
      content: initialData?.content ?? "",
      coverImage: initialData?.coverImage ?? "",
      seoTitle: initialData?.seoTitle ?? "",
      seoDescription: initialData?.seoDescription ?? "",
    },
  });

  const title = form.watch("title");
  const slug = form.watch("slug");
  const seoTitle = form.watch("seoTitle");
  const seoDescription = form.watch("seoDescription");

  const generatedSlug = useMemo(() => createSlug(title), [title]);

  const mutation = useMutation({
    mutationFn: async (values: ArticleEditorValues) => {
      console.log(
        mode === "edit" ? "Update article payload:" : "Create article payload:",
        values,
      );
      await new Promise((resolve) => setTimeout(resolve, 700));
      return values;
    },
    onSuccess: () => {
      toast.success(
        mode === "edit"
          ? "Article updated successfully"
          : "Article saved successfully",
      );
      router.push("/dashboard/blog");
    },
    onError: () => {
      toast.error("Something went wrong");
    },
  });

  function onSubmit(values: ArticleEditorValues) {
    mutation.mutate(values);
  }

  function saveAsDraft() {
    form.setValue("status", "DRAFT");
    form.handleSubmit(onSubmit)();
  }

  function publishArticle() {
    form.setValue("status", "PUBLISHED");
    form.handleSubmit(onSubmit)();
  }

  return (
    <form className="space-y-8">
      <div className="grid gap-6 xl:grid-cols-[1fr_380px]">
        <DashboardPage>
          <DashboardFormCard>
            <DashboardFormSection
              icon={<FileText size={20} />}
              title="Article Details"
              description="Add the core information for this article."
            >
              <DashboardFormField
                label="Article title"
                required
                error={form.formState.errors.title?.message}
              >
                <Input
                  placeholder="e.g. How to choose the right home care support"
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
                description="This will be used in the article URL."
                error={form.formState.errors.slug?.message}
              >
                <Input
                  placeholder="article-url-slug"
                  className="h-12 rounded-2xl border-slate-200 bg-white focus-visible:ring-[#0B1F5B]/10"
                  {...form.register("slug")}
                />
              </DashboardFormField>

              <div className="grid gap-5 md:grid-cols-2">
                <DashboardFormField
                  label="Category"
                  required
                  error={form.formState.errors.categoryId?.message}
                >
                  <Select
                    value={form.watch("categoryId")}
                    onValueChange={(value) =>
                      form.setValue("categoryId", value as string, {
                        shouldValidate: true,
                      })
                    }
                  >
                    <SelectTrigger className="h-12 rounded-2xl border-slate-200 bg-white">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>

                    <SelectContent>
                      {blogCategories.map((category) => (
                        <SelectItem key={category.id} value={category.id}>
                          {category.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </DashboardFormField>

                <DashboardFormField label="Status" required>
                  <Select
                    value={form.watch("status")}
                    onValueChange={(value) =>
                      form.setValue(
                        "status",
                        value as ArticleEditorValues["status"],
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

              <DashboardFormField
                label="Excerpt"
                required
                error={form.formState.errors.excerpt?.message}
              >
                <Textarea
                  placeholder="Short summary shown on the blog page..."
                  className="min-h-28 rounded-2xl border-slate-200 bg-white focus-visible:ring-[#0B1F5B]/10"
                  maxLength={160}
                  {...form.register("excerpt")}
                />

                <p className="mt-2 text-right text-xs text-slate-400">
                  {form.watch("excerpt")?.length || 0} / 160 characters
                </p>
              </DashboardFormField>
            </DashboardFormSection>
          </DashboardFormCard>

          <EditorShell register={form.register("content")} />

          <DashboardFormCard>
            <DashboardFormSection
              title="SEO Settings"
              description="Improve how your article appears in search engines."
            >
              <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
                <div className="grid gap-5 sm:grid-cols-2">
                  <DashboardFormField label="SEO Title">
                    <Input
                      placeholder="Enter SEO title"
                      maxLength={60}
                      className="h-12 rounded-2xl border-slate-200 bg-white focus-visible:ring-[#0B1F5B]/10"
                      {...form.register("seoTitle")}
                    />

                    <p className="mt-2 text-xs text-slate-400">
                      {seoTitle?.length || 0} / 60 characters
                    </p>
                  </DashboardFormField>

                  <DashboardFormField label="SEO Description">
                    <Textarea
                      placeholder="Enter SEO description"
                      maxLength={160}
                      className="min-h-12 rounded-2xl border-slate-200 bg-white focus-visible:ring-[#0B1F5B]/10"
                      {...form.register("seoDescription")}
                    />

                    <p className="mt-2 text-right text-xs text-slate-400">
                      {seoDescription?.length || 0} / 160 characters
                    </p>
                  </DashboardFormField>
                </div>

                <SeoPreview
                  title={seoTitle || title}
                  slug={slug || generatedSlug}
                  description={seoDescription}
                />
              </div>
            </DashboardFormSection>
          </DashboardFormCard>
        </DashboardPage>

        <aside className="space-y-6 xl:sticky xl:top-28 xl:self-start">
          <UploadDropzone />

          <PublishingPanel
            isPending={mutation.isPending}
            onSaveDraft={saveAsDraft}
            onPublish={publishArticle}
          />
        </aside>
      </div>
    </form>
  );
}
