import type { ReactNode } from "react";

type DashboardFormActionsProps = {
  children: ReactNode;
};

export function DashboardFormActions({ children }: DashboardFormActionsProps) {
  return (
    <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:justify-end">
      {children}
    </div>
  );
}
