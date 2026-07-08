"use client";

import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { Building2, Globe, ImageIcon, MapPin, Save } from "lucide-react";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";

import { Input } from "@/src/components/ui/input";
import { Button } from "@/src/components/ui/button";

import { DashboardFormCard } from "@/src/components/dashboard/forms/dashboard-form-card";
import { DashboardFormField } from "@/src/components/dashboard/forms/dashboard-form-field";
import { DashboardFormSection } from "@/src/components/dashboard/forms/dashboard-form-section";
import { DashboardUploadZone } from "@/src/components/dashboard/forms/dashboard-upload-zone";

import {
  settingsFormSchema,
  type SettingsFormValues,
} from "../settings.schema";
import { Textarea } from "@/src/components/ui/textarea";
import { SeoPreview } from "../../blog/components/seo-preview";

type SettingsFormProps = {
  initialData: SettingsFormValues;
};

export function SettingsForm({ initialData }: SettingsFormProps) {
  const router = useRouter();

  const form = useForm<SettingsFormValues>({
    resolver: zodResolver(settingsFormSchema),
    defaultValues: initialData,
  });

  const mutation = useMutation({
    mutationFn: async (values: SettingsFormValues) => {
      console.log("Settings payload", values);

      await new Promise((resolve) => setTimeout(resolve, 700));

      return values;
    },
    onSuccess: () => {
      toast.success("Settings updated successfully");
      router.refresh();
    },
  });

  return (
    <form
      onSubmit={form.handleSubmit((values) => mutation.mutate(values))}
      className="grid gap-6 xl:grid-cols-[1fr_360px]"
    >
      <div className="space-y-8">
        {/* General Information */}
        <DashboardFormCard>
          <DashboardFormSection
            icon={<Building2 size={20} />}
            title="General Information"
            description="Company, contact, and address information shown across the website."
          >
            <div className="grid gap-5 md:grid-cols-2">
              <DashboardFormField
                label="Company Name"
                required
                error={form.formState.errors.companyName?.message}
              >
                <Input {...form.register("companyName")} />
              </DashboardFormField>

              <DashboardFormField label="Tagline">
                <Input {...form.register("tagline")} />
              </DashboardFormField>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              <DashboardFormField
                label="Email"
                required
                error={form.formState.errors.email?.message}
              >
                <Input {...form.register("email")} />
              </DashboardFormField>

              <DashboardFormField
                label="Phone"
                required
                error={form.formState.errors.phone?.message}
              >
                <Input {...form.register("phone")} />
              </DashboardFormField>

              <DashboardFormField label="WhatsApp">
                <Input {...form.register("whatsapp")} />
              </DashboardFormField>
            </div>

            <DashboardFormField
              label="Address Line 1"
              required
              error={form.formState.errors.addressLine1?.message}
            >
              <Input {...form.register("addressLine1")} />
            </DashboardFormField>

            <DashboardFormField label="Address Line 2">
              <Input {...form.register("addressLine2")} />
            </DashboardFormField>

            <div className="grid gap-5 md:grid-cols-3">
              <DashboardFormField
                label="City"
                required
                error={form.formState.errors.city?.message}
              >
                <Input {...form.register("city")} />
              </DashboardFormField>

              <DashboardFormField
                label="Postcode"
                required
                error={form.formState.errors.postcode?.message}
              >
                <Input {...form.register("postcode")} />
              </DashboardFormField>

              <DashboardFormField
                label="Country"
                required
                error={form.formState.errors.country?.message}
              >
                <Input {...form.register("country")} />
              </DashboardFormField>
            </div>
          </DashboardFormSection>
        </DashboardFormCard>

        {/* Brand Assets */}
        <DashboardFormCard>
          <DashboardFormSection
            icon={<ImageIcon size={20} />}
            title="Brand Assets"
            description="Upload your company logo and favicon."
          >
            <div className="grid gap-6 lg:grid-cols-2">
              <DashboardUploadZone
                title="Company Logo"
                description="PNG, SVG or WebP"
                helperText="Recommended: transparent logo"
              />

              <DashboardUploadZone
                title="Favicon"
                description="Square image"
                helperText="512 × 512 recommended"
              />
            </div>
          </DashboardFormSection>
        </DashboardFormCard>

        {/* Online Presence */}
        <DashboardFormCard>
          <DashboardFormSection
            icon={<Globe size={20} />}
            title="Online Presence"
            description="Social links and default website metadata."
          >
            <div className="grid gap-5 md:grid-cols-3">
              <DashboardFormField label="Facebook">
                <Input {...form.register("facebook")} />
              </DashboardFormField>

              <DashboardFormField label="Instagram">
                <Input {...form.register("instagram")} />
              </DashboardFormField>

              <DashboardFormField label="LinkedIn">
                <Input {...form.register("linkedin")} />
              </DashboardFormField>
            </div>

            <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
              <div className="space-y-5">
                <DashboardFormField label="SEO Title">
                  <Input {...form.register("seoTitle")} />
                </DashboardFormField>

                <DashboardFormField label="SEO Description">
                  <Textarea
                    className="min-h-28"
                    {...form.register("seoDescription")}
                  />
                </DashboardFormField>
              </div>

              <SeoPreview
                title={form.watch("seoTitle")}
                slug=""
                description={form.watch("seoDescription")}
              />
            </div>
          </DashboardFormSection>
        </DashboardFormCard>
      </div>

      <aside className="space-y-6 xl:sticky xl:top-28 xl:self-start">
        <section className="rounded-[28px] bg-[#0B1F5B] p-7 text-white shadow-sm">
          <h2 className="font-heading text-2xl">Website Settings</h2>

          <p className="mt-2 text-sm leading-6 text-white/70">
            Save global website information used across Premald Care.
          </p>

          <div className="mt-6 space-y-4 rounded-2xl bg-white/10 p-4 text-sm">
            <div className="flex justify-between gap-4">
              <span className="text-white/60">Status</span>
              <span className="font-medium">Live</span>
            </div>

            <div className="flex justify-between gap-4">
              <span className="text-white/60">Last updated</span>
              <span className="font-medium">Today</span>
            </div>

            <div className="flex justify-between gap-4">
              <span className="text-white/60">Logo</span>
              <span className="font-medium">Pending upload</span>
            </div>

            <div className="flex justify-between gap-4">
              <span className="text-white/60">Favicon</span>
              <span className="font-medium">Pending upload</span>
            </div>
          </div>

          <Button
            type="submit"
            className="mt-6 h-12 w-full rounded-2xl bg-[#F3B71B] text-[#0B1F5B] hover:bg-[#f6c640]"
            disabled={mutation.isPending}
          >
            <Save className="mr-2 size-4" />
            Save Settings
          </Button>
        </section>
      </aside>
    </form>
  );
}
