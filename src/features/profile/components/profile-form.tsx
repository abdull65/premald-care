"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Save, UserCircle } from "lucide-react";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";

import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { DashboardFormCard } from "@/src/components/dashboard/forms/dashboard-form-card";
import { DashboardFormField } from "@/src/components/dashboard/forms/dashboard-form-field";
import { DashboardFormSection } from "@/src/components/dashboard/forms/dashboard-form-section";
import { DashboardUploadZone } from "@/src/components/dashboard/forms/dashboard-upload-zone";

import { profileFormSchema, type ProfileFormValues } from "../profile.schema";

type ProfileFormProps = {
  initialData: ProfileFormValues;
};

export function ProfileForm({ initialData }: ProfileFormProps) {
  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: initialData,
  });

  const mutation = useMutation({
    mutationFn: async (values: ProfileFormValues) => {
      console.log("Profile payload:", values);
      await new Promise((resolve) => setTimeout(resolve, 700));
      return values;
    },
    onSuccess: () => {
      toast.success("Profile updated successfully");
    },
    onError: () => {
      toast.error("Something went wrong");
    },
  });

  return (
    <DashboardFormCard>
      <form onSubmit={form.handleSubmit((values) => mutation.mutate(values))}>
        <DashboardFormSection
          icon={<UserCircle size={20} />}
          title="Profile Information"
          description="Update your admin profile and account details."
        >
          <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
            <DashboardUploadZone
              title="Profile Photo"
              description="Upload avatar"
              helperText="Square image recommended"
            />

            <div className="space-y-5">
              <DashboardFormField
                label="Name"
                required
                error={form.formState.errors.name?.message}
              >
                <Input
                  className="h-12 rounded-2xl border-slate-200 bg-white focus-visible:ring-[#0B1F5B]/10"
                  {...form.register("name")}
                />
              </DashboardFormField>

              <DashboardFormField
                label="Email"
                required
                error={form.formState.errors.email?.message}
              >
                <Input
                  className="h-12 rounded-2xl border-slate-200 bg-white focus-visible:ring-[#0B1F5B]/10"
                  {...form.register("email")}
                />
              </DashboardFormField>

              <DashboardFormField label="Role">
                <Input
                  disabled
                  className="h-12 rounded-2xl border-slate-200 bg-slate-50 text-slate-500"
                  {...form.register("role")}
                />
              </DashboardFormField>
            </div>
          </div>

          <div className="flex justify-end border-t border-slate-100 pt-6">
            <Button
              type="submit"
              disabled={mutation.isPending}
              className="h-11 rounded-2xl bg-[#0B1F5B] px-6 hover:bg-[#122C78]"
            >
              <Save className="mr-2 size-4" />
              Save Profile
            </Button>
          </div>
        </DashboardFormSection>
      </form>
    </DashboardFormCard>
  );
}
