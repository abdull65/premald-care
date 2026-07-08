import Link from "next/link";
import { LucideIcon } from "lucide-react";

export function QuickActionCard({
  title,
  description,
  href,
  icon: Icon,
}: {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
}) {
  return (
    <Link
      href={href}
      className="group block rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-gold/50 hover:shadow-lg"
    >
      <div className="flex size-12 items-center justify-center rounded-2xl bg-primary text-white transition group-hover:bg-gold group-hover:text-primary">
        <Icon className="size-5" />
      </div>

      <h3 className="mt-5 text-base font-semibold text-primary">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-500">{description}</p>
    </Link>
  );
}
