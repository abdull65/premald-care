import type { ReactNode } from "react";

type DashboardSectionHeaderProps = {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
};

export function DashboardSectionHeader({
  icon,
  title,
  description,
  action,
}: DashboardSectionHeaderProps) {
  return (
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
      <div className="flex items-start gap-4">
        {icon ? (
          <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-[#F5F7FA] text-[#0B1F5B]">
            {icon}
          </div>
        ) : null}

        <div>
          <h2 className="font-heading text-2xl leading-none text-[#0B1F5B]">
            {title}
          </h2>

          {description ? (
            <p className="mt-2 text-sm leading-5 text-slate-500">
              {description}
            </p>
          ) : null}
        </div>
      </div>

      {action ? <div>{action}</div> : null}
    </div>
  );
}
