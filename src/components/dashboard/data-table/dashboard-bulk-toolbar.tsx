"use client";

import type { ReactNode } from "react";
import { X } from "lucide-react";

import { Button } from "@/src/components/ui/button";

type DashboardBulkToolbarProps = {
  selectedCount: number;
  onClearSelection: () => void;
  children: ReactNode;
};

export function DashboardBulkToolbar({
  selectedCount,
  onClearSelection,
  children,
}: DashboardBulkToolbarProps) {
  return (
    <>
      <div className="flex items-center gap-3">
        <Button
          type="button"
          variant="outline"
          size="icon"
          className="size-10 rounded-2xl border-slate-200"
          onClick={onClearSelection}
        >
          <X className="size-4" />
        </Button>

        <p className="text-sm font-semibold text-[#0B1F5B]">
          {selectedCount} selected
        </p>
      </div>

      <div className="flex flex-wrap gap-2">{children}</div>
    </>
  );
}
