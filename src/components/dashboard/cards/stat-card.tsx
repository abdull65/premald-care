import { LucideIcon } from "lucide-react";

export function StatCard({
  title,
  value,
  description,
  icon: Icon,
}: {
  title: string;
  value: string;
  description: string;
  icon: LucideIcon;
}) {
  return (
    <div className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className="mt-4 font-heading text-4xl tracking-[-0.04em] text-primary">
            {value}
          </p>
        </div>

        <div className="flex size-12 items-center justify-center rounded-2xl bg-gold/15 text-primary">
          <Icon className="size-5" />
        </div>
      </div>

      <p className="mt-5 text-sm leading-6 text-slate-500">{description}</p>
    </div>
  );
}
