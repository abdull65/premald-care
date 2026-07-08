"use client";

import { Search } from "lucide-react";

import { DashboardToolbar } from "@/src/components/dashboard/ui/dashboard-toolbar";
import { DashboardSearchInput } from "@/src/components/dashboard/data-table/dashboard-search-input";
import { DashboardFilterBar } from "@/src/components/dashboard/data-table/dashboard-filter-bar";

import type { CareerStatus } from "../data/careers.mock";

export type CareerFilter = "ALL" | CareerStatus;

type CareersToolbarProps = {
  query: string;
  onQueryChange: (value: string) => void;
  filter: CareerFilter;
  onFilterChange: (value: CareerFilter) => void;
  counts: Record<CareerFilter, number>;
};

const filters = [
  { label: "All", value: "ALL" },
  { label: "Open", value: "OPEN" },
  { label: "Draft", value: "DRAFT" },
  { label: "Closed", value: "CLOSED" },
] satisfies {
  label: string;
  value: CareerFilter;
}[];

export function CareersToolbar({
  query,
  onQueryChange,
  filter,
  onFilterChange,
  counts,
}: CareersToolbarProps) {
  return (
    <DashboardToolbar>
      <DashboardSearchInput
        value={query}
        onChange={onQueryChange}
        placeholder="Search vacancies..."
      />

      <DashboardFilterBar
        value={filter}
        onChange={onFilterChange}
        options={filters.map((item) => ({
          ...item,
          count: counts[item.value],
        }))}
      />
    </DashboardToolbar>
  );
}
