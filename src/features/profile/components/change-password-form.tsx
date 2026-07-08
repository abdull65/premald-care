"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { KeyRound, Lock, Save } from "lucide-react";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";

import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { DashboardFormCard } from "@/src/components/dashboard/forms/dashboard-form-card";
import { DashboardFormField } from "@/src/components/dashboard/forms/dashboard-form-field";
import { DashboardFormSection } from "@/src/components/dashboard/forms/dashboard-form-section";

import {
  changePasswordSchema,
  type ChangePasswordValues,
} from "../profile.schema";

export function ChangePasswordForm() {
  const form = useForm<ChangePasswordValues>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const mutation = useMutation({
    mutationFn: async (values: ChangePasswordValues) => {
      console.log("Change password payload:", values);
      await new Promise((resolve) => setTimeout(resolve, 700));
      return values;
    },
    onSuccess: () => {
      toast.success("Password changed successfully");
      form.reset();
    },
    onError: () => {
      toast.error("Something went wrong");
    },
  });

  return (
    <DashboardFormCard>
      <form onSubmit={form.handleSubmit((values) => mutation.mutate(values))}>
        <DashboardFormSection
          icon={<KeyRound size={20} />}
          title="Change Password"
          description="Update the password used to access your admin account."
        >
          <div className="grid gap-5 lg:grid-cols-3">
            <DashboardFormField
              label="Current password"
              required
              error={form.formState.errors.currentPassword?.message}
            >
              <Input
                type="password"
                className="h-12 rounded-2xl border-slate-200 bg-white focus-visible:ring-[#0B1F5B]/10"
                {...form.register("currentPassword")}
              />
            </DashboardFormField>

            <DashboardFormField
              label="New password"
              required
              error={form.formState.errors.newPassword?.message}
            >
              <Input
                type="password"
                className="h-12 rounded-2xl border-slate-200 bg-white focus-visible:ring-[#0B1F5B]/10"
                {...form.register("newPassword")}
              />
            </DashboardFormField>

            <DashboardFormField
              label="Confirm password"
              required
              error={form.formState.errors.confirmPassword?.message}
            >
              <Input
                type="password"
                className="h-12 rounded-2xl border-slate-200 bg-white focus-visible:ring-[#0B1F5B]/10"
                {...form.register("confirmPassword")}
              />
            </DashboardFormField>
          </div>

          <div className="flex justify-end border-t border-slate-100 pt-6">
            <Button
              type="submit"
              disabled={mutation.isPending}
              className="h-11 rounded-2xl bg-[#0B1F5B] px-6 hover:bg-[#122C78]"
            >
              <Lock className="mr-2 size-4" />
              Update Password
            </Button>
          </div>
        </DashboardFormSection>
      </form>
    </DashboardFormCard>
  );
}
