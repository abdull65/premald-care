"use client";

import { Archive, Calendar, Mail, Phone, Trash2, User } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/src/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/src/components/ui/sheet";
import { getEnquiryStatus } from "@/src/lib/enquiry-status";
import { ContactEnquiry } from "../enquiries.mock";
import { DashboardStatusBadge } from "@/src/components/dashboard/dashboard-status-badge";

type EnquiryDetailDrawerProps = {
  enquiry: ContactEnquiry | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function EnquiryDetailDrawer({
  enquiry,
  open,
  onOpenChange,
}: EnquiryDetailDrawerProps) {
  if (!enquiry) return null;

  const status = getEnquiryStatus(enquiry.status);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full overflow-y-auto bg-white p-6 border-l-slate-200 sm:max-w-xl">
        <SheetHeader className="pb-6">
          <SheetTitle className="font-heading text-3xl text-[#0B1F5B]">
            {enquiry.fullName}
          </SheetTitle>

          <SheetDescription>Review and manage this enquiry.</SheetDescription>
        </SheetHeader>

        <div className="space-y-8">
          <DashboardStatusBadge variant={status.variant}>
            {status.label}
          </DashboardStatusBadge>

          <section className="space-y-4 rounded-3xl border border-slate-200 bg-[#F8FAFC] p-5">
            <h3 className="font-semibold text-[#0B1F5B]">
              Contact Information
            </h3>

            <div className="space-y-4 text-sm">
              <div className="flex items-center gap-3">
                <User className="size-4 text-slate-400" />
                <span>{enquiry.fullName}</span>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="size-4 text-slate-400" />
                <span>{enquiry.email}</span>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="size-4 text-slate-400" />
                <span>{enquiry.phone}</span>
              </div>

              <div className="flex items-center gap-3">
                <Calendar className="size-4 text-slate-400" />
                <span>{enquiry.submittedAt}</span>
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-400">
                Service
              </p>

              <p className="mt-2 font-medium text-[#0B1F5B]">
                {enquiry.service}
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-400">
                Message
              </p>

              <div className="mt-3 rounded-3xl bg-[#F8FAFC] p-5 text-sm leading-7 text-slate-600">
                {enquiry.message}
              </div>
            </div>
          </section>

          <div className="flex flex-col gap-3 border-t border-slate-200 pt-6">
            <Button
              className="h-11 rounded-2xl bg-[#0B1F5B] hover:bg-[#122C78]"
              onClick={() => toast.success("Marked as read")}
            >
              Mark as Read
            </Button>

            <Button
              variant="outline"
              className="h-11 rounded-2xl border-slate-200"
              onClick={() => toast.success("Enquiry archived")}
            >
              <Archive className="mr-2 size-4" />
              Archive
            </Button>

            <Button
              variant="outline"
              className="h-11 rounded-2xl border-red-200 text-red-600 hover:bg-red-50"
              onClick={() => toast.success("Enquiry deleted")}
            >
              <Trash2 className="mr-2 size-4" />
              Delete
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
