"use client";

import { useMemo } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { BriefcaseBusiness, Loader2, Save, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";

import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Textarea } from "@/src/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { DashboardFormCard } from "@/src/components/dashboard/forms/dashboard-form-card";
import { DashboardFormSection } from "@/src/components/dashboard/forms/dashboard-form-section";
import { DashboardFormField } from "@/src/components/dashboard/forms/dashboard-form-field";

import { careerEditorSchema, type CareerEditorValues } from "../career.schema";

type CareerEditorFormProps = {
  mode?: "create" | "edit";
  initialData?: Partial<CareerEditorValues>;
};

function createSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function CareerEditorForm({
  mode = "create",
  initialData,
}: CareerEditorFormProps) {
  const router = useRouter();

  const form = useForm<CareerEditorValues>({
    resolver: zodResolver(careerEditorSchema),
    defaultValues: {
      title: initialData?.title ?? "",
      slug: initialData?.slug ?? "",
      department: initialData?.department ?? "",
      location: initialData?.location ?? "",
      type: initialData?.type ?? "",
      salary: initialData?.salary ?? "",
      status: initialData?.status ?? "DRAFT",
      shortDescription: initialData?.shortDescription ?? "",
      description: initialData?.description ?? "",
      requirements: initialData?.requirements ?? "",
      responsibilities: initialData?.responsibilities ?? "",
      benefits: initialData?.benefits ?? "",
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
    mutationFn: async (values: CareerEditorValues) => {
      console.log(
        mode === "edit" ? "Update vacancy payload:" : "Create vacancy payload:",
        values,
      );

      await new Promise((resolve) => setTimeout(resolve, 700));
      return values;
    },
    onSuccess: () => {
      toast.success(
        mode === "edit"
          ? "Vacancy updated successfully"
          : "Vacancy created successfully",
      );
      router.push("/dashboard/careers");
    },
    onError: () => {
      toast.error("Something went wrong");
    },
  });

  function onSubmit(values: CareerEditorValues) {
    mutation.mutate(values);
  }

  function saveAsDraft() {
    form.setValue("status", "DRAFT");
    form.handleSubmit(onSubmit)();
  }

  function publishVacancy() {
    form.setValue("status", "OPEN");
    form.handleSubmit(onSubmit)();
  }

  return (
    <form className="space-y-8">
      <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
        <div className="space-y-8">
          <DashboardFormCard>
            <DashboardFormSection
              icon={<BriefcaseBusiness size={20} />}
              title="Vacancy Details"
              description="Add the core information for this job vacancy."
            >
              <DashboardFormField
                label="Job title"
                required
                error={form.formState.errors.title?.message}
              >
                <Input
                  placeholder="e.g. Care Assistant"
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
                description={`Preview: /careers/${slug || generatedSlug || "job-slug"}`}
                error={form.formState.errors.slug?.message}
              >
                <Input
                  placeholder="care-assistant"
                  className="h-12 rounded-2xl border-slate-200 bg-white focus-visible:ring-[#0B1F5B]/10"
                  {...form.register("slug")}
                />
              </DashboardFormField>

              <div className="grid gap-5 md:grid-cols-2">
                <DashboardFormField
                  label="Department"
                  required
                  error={form.formState.errors.department?.message}
                >
                  <Input
                    placeholder="Care Team"
                    className="h-12 rounded-2xl border-slate-200 bg-white focus-visible:ring-[#0B1F5B]/10"
                    {...form.register("department")}
                  />
                </DashboardFormField>

                <DashboardFormField
                  label="Location"
                  required
                  error={form.formState.errors.location?.message}
                >
                  <Input
                    placeholder="London, UK"
                    className="h-12 rounded-2xl border-slate-200 bg-white focus-visible:ring-[#0B1F5B]/10"
                    {...form.register("location")}
                  />
                </DashboardFormField>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <DashboardFormField
                  label="Employment type"
                  required
                  error={form.formState.errors.type?.message}
                >
                  <Input
                    placeholder="Full-time"
                    className="h-12 rounded-2xl border-slate-200 bg-white focus-visible:ring-[#0B1F5B]/10"
                    {...form.register("type")}
                  />
                </DashboardFormField>

                <DashboardFormField label="Salary">
                  <Input
                    placeholder="Optional"
                    className="h-12 rounded-2xl border-slate-200 bg-white focus-visible:ring-[#0B1F5B]/10"
                    {...form.register("salary")}
                  />
                </DashboardFormField>
              </div>

              <DashboardFormField label="Status" required>
                <Select
                  value={form.watch("status")}
                  onValueChange={(value) =>
                    form.setValue(
                      "status",
                      value as CareerEditorValues["status"],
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
                    <SelectItem value="OPEN">Open</SelectItem>
                    <SelectItem value="CLOSED">Closed</SelectItem>
                  </SelectContent>
                </Select>
              </DashboardFormField>
            </DashboardFormSection>
          </DashboardFormCard>

          <DashboardFormCard>
            <DashboardFormSection
              title="Job Content"
              description="Write the vacancy details shown on the careers page."
            >
              <DashboardFormField
                label="Short description"
                required
                error={form.formState.errors.shortDescription?.message}
              >
                <Textarea
                  placeholder="Short summary of the vacancy..."
                  className="min-h-28 rounded-2xl border-slate-200 bg-white focus-visible:ring-[#0B1F5B]/10"
                  {...form.register("shortDescription")}
                />
              </DashboardFormField>

              <DashboardFormField
                label="Full description"
                required
                error={form.formState.errors.description?.message}
              >
                <Textarea
                  placeholder="Describe the role, expectations, and ideal candidate..."
                  className="min-h-[220px] rounded-2xl border-slate-200 bg-white focus-visible:ring-[#0B1F5B]/10"
                  {...form.register("description")}
                />
              </DashboardFormField>

              <div className="grid gap-5 lg:grid-cols-3">
                <DashboardFormField label="Responsibilities">
                  <Textarea
                    placeholder="Key responsibilities..."
                    className="min-h-40 rounded-2xl border-slate-200 bg-white focus-visible:ring-[#0B1F5B]/10"
                    {...form.register("responsibilities")}
                  />
                </DashboardFormField>

                <DashboardFormField label="Requirements">
                  <Textarea
                    placeholder="Required experience or qualities..."
                    className="min-h-40 rounded-2xl border-slate-200 bg-white focus-visible:ring-[#0B1F5B]/10"
                    {...form.register("requirements")}
                  />
                </DashboardFormField>

                <DashboardFormField label="Benefits">
                  <Textarea
                    placeholder="Benefits and support..."
                    className="min-h-40 rounded-2xl border-slate-200 bg-white focus-visible:ring-[#0B1F5B]/10"
                    {...form.register("benefits")}
                  />
                </DashboardFormField>
              </div>
            </DashboardFormSection>
          </DashboardFormCard>

          <DashboardFormCard>
            <DashboardFormSection
              title="SEO Settings"
              description="Improve how this vacancy appears in search engines."
            >
              <div className="grid gap-5 md:grid-cols-2">
                <DashboardFormField label="SEO Title">
                  <Input
                    placeholder="SEO title"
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
                    placeholder="SEO description"
                    maxLength={160}
                    className="min-h-12 rounded-2xl border-slate-200 bg-white focus-visible:ring-[#0B1F5B]/10"
                    {...form.register("seoDescription")}
                  />

                  <p className="mt-2 text-right text-xs text-slate-400">
                    {seoDescription?.length || 0} / 160 characters
                  </p>
                </DashboardFormField>
              </div>
            </DashboardFormSection>
          </DashboardFormCard>
        </div>

        <aside className="space-y-6 xl:sticky xl:top-28 xl:self-start">
          <section className="rounded-[28px] bg-[#0B1F5B] p-7 text-white shadow-sm">
            <h2 className="font-heading text-2xl">Publishing</h2>

            <p className="mt-2 text-sm leading-6 text-white/70">
              Save this vacancy as draft or publish it to the careers page.
            </p>

            <div className="mt-6 space-y-3">
              <Button
                type="button"
                variant="secondary"
                className="h-12 w-full rounded-2xl bg-white text-[#0B1F5B] hover:bg-white/90"
                onClick={saveAsDraft}
                disabled={mutation.isPending}
              >
                {mutation.isPending ? (
                  <Loader2 className="mr-2 size-4 animate-spin" />
                ) : (
                  <Save className="mr-2 size-4" />
                )}
                Save Draft
              </Button>

              <Button
                type="button"
                className="h-12 w-full rounded-2xl bg-[#F3B71B] text-[#0B1F5B] hover:bg-[#f6c640]"
                onClick={publishVacancy}
                disabled={mutation.isPending}
              >
                <Send className="mr-2 size-4" />
                Publish Vacancy
              </Button>
            </div>
          </section>
        </aside>
      </div>
    </form>
  );
}
