"use client";

import { Briefcase, MapPin, Send, Trash2, Users, Pencil } from "lucide-react";
import { toast } from "sonner";

import { DashboardActionsMenu } from "@/src/components/dashboard/ui/dashboard-actions-menu";
import { ConfirmActionDialog } from "@/src/components/shared/confirm-action-dialog";
import {
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/src/components/ui/dropdown-menu";

import type { CareerVacancy } from "../data/careers.mock";
import { getCareerStatus } from "../data/career-status";
import { DashboardStatusBadge } from "@/src/components/dashboard/dashboard-status-badge";
import Link from "next/link";

type CareersTableProps = {
  vacancies: CareerVacancy[];
};

export function CareersTable({ vacancies }: CareersTableProps) {
  return (
    <div className="divide-y divide-slate-100">
      {vacancies.map((vacancy) => {
        const status = getCareerStatus(vacancy.status);

        return (
          <div
            key={vacancy.id}
            className="grid gap-6 p-6 transition hover:bg-slate-50 lg:grid-cols-[1.3fr_220px_160px_130px_80px]"
          >
            <div>
              <h3 className="font-semibold text-[#0B1F5B]">{vacancy.title}</h3>

              <div className="mt-3 flex flex-wrap gap-4 text-xs text-slate-400">
                <span className="inline-flex items-center gap-2">
                  <Briefcase className="size-3.5" />
                  {vacancy.department}
                </span>

                <span className="inline-flex items-center gap-2">
                  <Users className="size-3.5" />
                  {vacancy.applications} applications
                </span>
              </div>
            </div>

            <div>
              <p className="inline-flex items-center gap-2 text-sm font-medium text-[#0B1F5B]">
                <MapPin className="size-4 text-slate-400" />
                {vacancy.location}
              </p>

              <p className="mt-2 text-xs text-slate-400">{vacancy.type}</p>
            </div>

            <div>
              <DashboardStatusBadge variant={status.variant}>
                {status.label}
              </DashboardStatusBadge>
            </div>

            <p className="text-sm text-slate-500">{vacancy.updatedAt}</p>

            <div className="flex justify-end">
              <DashboardActionsMenu>
                <DropdownMenuItem className="cursor-pointer rounded-xl">
                  <Link
                    href={`/dashboard/careers/${vacancy.id}/edit`}
                    className="inline-flex items-center"
                  >
                    <Pencil className="mr-2 size-4" />
                    Edit Vacancy
                  </Link>
                </DropdownMenuItem>

                <DropdownMenuItem
                  className="cursor-pointer rounded-xl"
                  onClick={() => {
                    toast.success(
                      vacancy.status === "OPEN"
                        ? "Vacancy closed successfully"
                        : "Vacancy published successfully",
                    );
                  }}
                >
                  <Send className="mr-2 size-4" />
                  {vacancy.status === "OPEN" ? "Close Vacancy" : "Publish"}
                </DropdownMenuItem>

                <DropdownMenuSeparator />

                <ConfirmActionDialog
                  title="Delete vacancy?"
                  description={`This will remove "${vacancy.title}" from the careers page.`}
                  actionLabel="Delete Vacancy"
                  onConfirm={() => {
                    console.log("Delete vacancy:", vacancy.id);
                    toast.success("Vacancy deleted successfully");
                  }}
                  trigger={
                    <DropdownMenuItem
                      onSelect={(event) => event.preventDefault()}
                      className="cursor-pointer rounded-xl text-red-600 focus:text-red-700"
                    >
                      <Trash2 className="mr-2 size-4" />
                      Delete Vacancy
                    </DropdownMenuItem>
                  }
                />
              </DashboardActionsMenu>
            </div>
          </div>
        );
      })}
    </div>
  );
}
