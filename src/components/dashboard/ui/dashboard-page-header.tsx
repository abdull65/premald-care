import type { ReactNode } from "react";

type DashboardPageHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: ReactNode;
  backLink?: ReactNode;
};

export function DashboardPageHeader({
  eyebrow,
  title,
  description,
  action,
  backLink,
}: DashboardPageHeaderProps) {
  return (
    <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
      <div>
        {backLink}

        {eyebrow ? (
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#D89B00]">
            {eyebrow}
          </p>
        ) : null}

        <h1 className="font-heading text-4xl tracking-[-0.03em] text-[#0B1F5B] lg:text-5xl">
          {title}
        </h1>

        {description ? (
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
            {description}
          </p>
        ) : null}
      </div>

      {action ? <div>{action}</div> : null}
    </div>
  );
}
