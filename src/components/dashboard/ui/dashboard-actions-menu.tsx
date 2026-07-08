"use client";

import type { ReactNode } from "react";
import { MoreHorizontal } from "lucide-react";

import { Button } from "@/src/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/src/components/ui/dropdown-menu";

type DashboardActionsMenuProps = {
  children: ReactNode;
  align?: "start" | "center" | "end";
};

export function DashboardActionsMenu({
  children,
  align = "end",
}: DashboardActionsMenuProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <Button
          variant="outline"
          size="icon"
          className="size-10 shrink-0 rounded-2xl border-slate-200 bg-white"
        >
          <MoreHorizontal className="size-4" />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align={align}
        className="w-52 rounded-2xl bg-white p-2 shadow-xl"
      >
        {children}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
