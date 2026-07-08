"use client";

import { useState } from "react";
import { cn } from "@/src/lib/utils";
import { Mail, Phone } from "lucide-react";

import { DashboardCard } from "@/src/components/dashboard/ui/dashboard-card";

import { EnquiryDetailDrawer } from "./enquiry-detail-drawer";
import { DashboardStatusBadge } from "@/src/components/dashboard/dashboard-status-badge";
import { ContactEnquiry } from "../enquiries.mock";
import { getEnquiryStatus } from "@/src/lib/enquiry-status";
import { Checkbox } from "@/components/ui/checkbox";
import { Inbox } from "lucide-react";
import { DashboardEmptyState } from "@/src/components/dashboard/ui/dashboard-empty-state";

type EnquiriesTableProps = {
  enquiries: ContactEnquiry[];
  selectedIds: string[];
  onSelectedIdsChange: (ids: string[]) => void;
};

export function EnquiriesTable({
  enquiries,
  selectedIds,
  onSelectedIdsChange,
}: EnquiriesTableProps) {
  const [selectedEnquiry, setSelectedEnquiry] = useState<ContactEnquiry | null>(
    null,
  );

  function toggleSelected(id: string) {
    const isSelected = selectedIds.includes(id);

    onSelectedIdsChange(
      isSelected
        ? selectedIds.filter((selectedId) => selectedId !== id)
        : [...selectedIds, id],
    );
  }

  function isSelected(id: string) {
    return selectedIds.includes(id);
  }
  if (enquiries.length === 0) {
    return (
      <DashboardEmptyState
        icon={<Inbox size={24} />}
        title="No enquiries found"
        description="Try adjusting your search or filter to find the enquiry you're looking for."
      />
    );
  }
  return (
    <>
      <DashboardCard padded={false}>
        <div className="divide-y divide-slate-100">
          {enquiries.map((enquiry) => {
            const status = getEnquiryStatus(enquiry.status);
            const selected = isSelected(enquiry.id);

            return (
              <div
                key={enquiry.id}
                className={cn(
                  "grid w-full gap-6 p-6 text-left transition hover:bg-slate-50 lg:grid-cols-[40px_1.2fr_220px_180px]",
                  selected &&
                    "bg-blue-50/60 first:rounded-tr-2xl last:rounded-bl-2xl first:rounded-tl-2xl last:rounded-br-2xl",
                )}
              >
                <div className="pt-1">
                  <Checkbox
                    checked={isSelected(enquiry.id)}
                    onCheckedChange={() => toggleSelected(enquiry.id)}
                  />
                </div>

                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedEnquiry(enquiry)}
                  className="cursor-pointer"
                >
                  <div>
                    <h3 className="font-semibold text-[#0B1F5B]">
                      {enquiry.fullName}
                    </h3>

                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-500">
                      {enquiry.message}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-4 text-xs text-slate-400">
                      <span className="inline-flex items-center gap-2">
                        <Mail className="size-3.5" />
                        {enquiry.email}
                      </span>

                      <span className="inline-flex items-center gap-2">
                        <Phone className="size-3.5" />
                        {enquiry.phone}
                      </span>
                    </div>
                  </div>

                  <div className="text-sm">
                    <p className="font-medium text-[#0B1F5B]">
                      {enquiry.service}
                    </p>

                    <p className="mt-2 text-xs text-slate-400">
                      {enquiry.submittedAt}
                    </p>
                  </div>

                  <div className="lg:text-right">
                    <DashboardStatusBadge variant={status.variant}>
                      {status.label}
                    </DashboardStatusBadge>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </DashboardCard>

      <EnquiryDetailDrawer
        enquiry={selectedEnquiry}
        open={Boolean(selectedEnquiry)}
        onOpenChange={(open) => {
          if (!open) setSelectedEnquiry(null);
        }}
      />
    </>
  );
}
