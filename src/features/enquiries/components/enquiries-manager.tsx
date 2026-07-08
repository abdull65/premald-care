"use client";

import { useMemo, useState } from "react";

import { EnquiriesToolbar } from "./enquiries-toolbar";
import { contactEnquiries, EnquiryStatus } from "../enquiries.mock";
import { DashboardPagination } from "@/src/components/dashboard/ui/dashboard-pagination";
import { DashboardTableContainer } from "@/src/components/dashboard/data-table/dashboard-table-container";
import { EnquiriesTable } from "./enquiry-table";
import { toast } from "sonner";

export type EnquiryFilter = "ALL" | EnquiryStatus;

export function EnquiriesManager() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<EnquiryFilter>("ALL");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [page, setPage] = useState(1);
  const pageSize = 5;

  const filteredEnquiries = useMemo(() => {
    return contactEnquiries.filter((enquiry) => {
      const matchesFilter = filter === "ALL" || enquiry.status === filter;

      const search = query.toLowerCase();

      const matchesSearch =
        enquiry.fullName.toLowerCase().includes(search) ||
        enquiry.email.toLowerCase().includes(search) ||
        enquiry.phone.toLowerCase().includes(search) ||
        enquiry.service.toLowerCase().includes(search) ||
        enquiry.message.toLowerCase().includes(search);

      return matchesFilter && matchesSearch;
    });
  }, [query, filter]);

  const paginatedEnquiries = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filteredEnquiries.slice(start, start + pageSize);
  }, [filteredEnquiries, page]);

  const counts = {
    ALL: contactEnquiries.length,
    NEW: contactEnquiries.filter((item) => item.status === "NEW").length,
    READ: contactEnquiries.filter((item) => item.status === "READ").length,
    ARCHIVED: contactEnquiries.filter((item) => item.status === "ARCHIVED")
      .length,
  };

  return (
    <div className="space-y-6">
      <EnquiriesToolbar
        query={query}
        onQueryChange={setQuery}
        filter={filter}
        onFilterChange={setFilter}
        counts={counts}
        selectedCount={selectedIds.length}
        onClearSelection={() => setSelectedIds([])}
        onBulkMarkRead={() => {
          toast.success(`${selectedIds.length} enquiries marked as read`);
          setSelectedIds([]);
        }}
        onBulkArchive={() => {
          toast.success(`${selectedIds.length} enquiries archived`);
          setSelectedIds([]);
        }}
        onBulkDelete={() => {
          toast.success(`${selectedIds.length} enquiries deleted`);
          setSelectedIds([]);
        }}
      />

      <DashboardTableContainer>
        <div className="flex-1">
          <EnquiriesTable
            enquiries={paginatedEnquiries}
            selectedIds={selectedIds}
            onSelectedIdsChange={setSelectedIds}
          />
        </div>

        <DashboardPagination
          page={page}
          pageSize={pageSize}
          totalItems={filteredEnquiries.length}
          onPageChange={setPage}
        />
      </DashboardTableContainer>
    </div>
  );
}
