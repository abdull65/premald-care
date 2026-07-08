"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/src/components/ui/button";

type DashboardPaginationProps = {
  page: number;
  pageSize: number;
  totalItems: number;
  onPageChange: (page: number) => void;
};

export function DashboardPagination({
  page,
  pageSize,
  totalItems,
  onPageChange,
}: DashboardPaginationProps) {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const start = totalItems === 0 ? 0 : (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, totalItems);

  return (
    <div className="flex flex-col justify-between gap-4 border-t border-slate-100 px-6 py-4 sm:flex-row sm:items-center">
      <p className="text-sm text-slate-500">
        Showing <span className="font-medium text-[#0B1F5B]">{start}</span> to{" "}
        <span className="font-medium text-[#0B1F5B]">{end}</span> of{" "}
        <span className="font-medium text-[#0B1F5B]">{totalItems}</span>
      </p>

      <div className="flex items-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="rounded-xl border-slate-200"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
        >
          <ChevronLeft className="mr-1 size-4" />
          Previous
        </Button>

        <span className="px-3 text-sm font-medium text-slate-500">
          Page {page} of {totalPages}
        </span>

        <Button
          type="button"
          variant="outline"
          size="sm"
          className="rounded-xl border-slate-200"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
        >
          Next
          <ChevronRight className="ml-1 size-4" />
        </Button>
      </div>
    </div>
  );
}
