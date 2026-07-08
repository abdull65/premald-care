"use client";

import { useMemo, useState } from "react";

import { DashboardPagination } from "@/src/components/dashboard/ui/dashboard-pagination";
import { DashboardTableContainer } from "@/src/components/dashboard/data-table/dashboard-table-container";

import { careerVacancies, type CareerStatus } from "../data/careers.mock";

import { CareersToolbar } from "./careers-toolbar";
import { CareersTable } from "./careers-table";

export type CareerFilter = "ALL" | CareerStatus;

export function CareersManager() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<CareerFilter>("ALL");
  const [page, setPage] = useState(1);

  const pageSize = 6;

  const filteredVacancies = useMemo(() => {
    return careerVacancies.filter((vacancy) => {
      const matchesFilter = filter === "ALL" || vacancy.status === filter;

      const search = query.toLowerCase();

      const matchesSearch =
        vacancy.title.toLowerCase().includes(search) ||
        vacancy.department.toLowerCase().includes(search) ||
        vacancy.location.toLowerCase().includes(search);

      return matchesFilter && matchesSearch;
    });
  }, [query, filter]);

  const paginatedVacancies = useMemo(() => {
    const start = (page - 1) * pageSize;

    return filteredVacancies.slice(start, start + pageSize);
  }, [filteredVacancies, page]);

  const counts = {
    ALL: careerVacancies.length,
    OPEN: careerVacancies.filter((v) => v.status === "OPEN").length,
    DRAFT: careerVacancies.filter((v) => v.status === "DRAFT").length,
    CLOSED: careerVacancies.filter((v) => v.status === "CLOSED").length,
  };

  return (
    <div className="space-y-6">
      <CareersToolbar
        query={query}
        onQueryChange={(value) => {
          setQuery(value);
          setPage(1);
        }}
        filter={filter}
        onFilterChange={(value) => {
          setFilter(value);
          setPage(1);
        }}
        counts={counts}
      />

      <DashboardTableContainer>
        <div className="flex-1">
          <CareersTable vacancies={paginatedVacancies} />
        </div>

        <DashboardPagination
          page={page}
          pageSize={pageSize}
          totalItems={filteredVacancies.length}
          onPageChange={setPage}
        />
      </DashboardTableContainer>
    </div>
  );
}
