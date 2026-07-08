import type { ReactNode } from "react";

import { cn } from "@/src/lib/utils";

type FormCardProps = {
  children: ReactNode;
  className?: string;
};

export function FormCard({ children, className }: FormCardProps) {
  return (
    <section
      className={cn(
        "rounded-[28px] border border-slate-200/70 bg-white p-6 shadow-sm lg:p-7",
        className,
      )}
    >
      {children}
    </section>
  );
}
