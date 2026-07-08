import type { ReactNode } from "react";

type FormSectionHeaderProps = {
  icon?: ReactNode;
  title: string;
  description?: string;
};

export function FormSectionHeader({
  icon,
  title,
  description,
}: FormSectionHeaderProps) {
  return (
    <div className="mb-7 flex items-start gap-4">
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
          <p className="mt-2 text-sm leading-5 text-slate-500">{description}</p>
        ) : null}
      </div>
    </div>
  );
}
