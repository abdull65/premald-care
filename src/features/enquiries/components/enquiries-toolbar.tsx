"use client";

import { Archive, CheckCheck, Trash2 } from "lucide-react";

import { Button } from "@/src/components/ui/button";
import { DashboardToolbar } from "@/src/components/dashboard/ui/dashboard-toolbar";
import { DashboardSearchInput } from "@/src/components/dashboard/data-table/dashboard-search-input";
import { DashboardFilterBar } from "@/src/components/dashboard/data-table/dashboard-filter-bar";
import { DashboardBulkToolbar } from "@/src/components/dashboard/data-table/dashboard-bulk-toolbar";

import type { EnquiryFilter } from "./enquiries-manager";

type EnquiriesToolbarProps = {
  query: string;
  onQueryChange: (value: string) => void;
  filter: EnquiryFilter;
  onFilterChange: (value: EnquiryFilter) => void;
  counts: Record<EnquiryFilter, number>;
  selectedCount: number;
  onClearSelection: () => void;
  onBulkMarkRead: () => void;
  onBulkArchive: () => void;
  onBulkDelete: () => void;
};

const filters: { label: string; value: EnquiryFilter }[] = [
  { label: "All", value: "ALL" },
  { label: "New", value: "NEW" },
  { label: "Read", value: "READ" },
  { label: "Archived", value: "ARCHIVED" },
];

export function EnquiriesToolbar({
  query,
  onQueryChange,
  filter,
  onFilterChange,
  counts,
  selectedCount,
  onClearSelection,
  onBulkMarkRead,
  onBulkArchive,
  onBulkDelete,
}: EnquiriesToolbarProps) {
  const hasSelection = selectedCount > 0;

  return (
    <DashboardToolbar>
      {hasSelection ? (
        <DashboardBulkToolbar
          selectedCount={selectedCount}
          onClearSelection={onClearSelection}
        >
          <Button
            type="button"
            variant="outline"
            className="h-11 rounded-2xl border-slate-200 bg-white"
            onClick={onBulkMarkRead}
          >
            <CheckCheck className="mr-2 size-4" />
            Mark Read
          </Button>

          <Button
            type="button"
            variant="outline"
            className="h-11 rounded-2xl border-slate-200 bg-white"
            onClick={onBulkArchive}
          >
            <Archive className="mr-2 size-4" />
            Archive
          </Button>

          <Button
            type="button"
            variant="outline"
            className="h-11 rounded-2xl border-red-200 text-red-600 hover:bg-red-50"
            onClick={onBulkDelete}
          >
            <Trash2 className="mr-2 size-4" />
            Delete
          </Button>
        </DashboardBulkToolbar>
      ) : (
        <>
          <DashboardSearchInput
            value={query}
            onChange={onQueryChange}
            placeholder="Search enquiries..."
          />

          <DashboardFilterBar
            value={filter}
            onChange={onFilterChange}
            options={filters.map((item) => ({
              ...item,
              count: counts[item.value],
            }))}
          />
        </>
      )}
    </DashboardToolbar>
  );
}
