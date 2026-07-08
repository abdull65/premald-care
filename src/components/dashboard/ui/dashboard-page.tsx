import type { ReactNode } from "react";

type DashboardPageProps = {
  children: ReactNode;
};

export function DashboardPage({ children }: DashboardPageProps) {
  return <div className="space-y-8">{children}</div>;
}
