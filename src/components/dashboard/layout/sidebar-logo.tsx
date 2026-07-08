import Link from "next/link";

export function SidebarLogo() {
  return (
    <Link href="/dashboard" className="block">
      <div className="flex items-center gap-3">
        <div className="flex size-12 items-center justify-center rounded-2xl bg-white shadow-lg shadow-black/10">
          <span className="font-heading text-2xl leading-none text-primary">
            P
          </span>
        </div>

        <div>
          <p className="font-heading text-2xl leading-none tracking-[-0.03em] text-white">
            Premald
          </p>
          <p className="mt-1 text-xs font-medium uppercase tracking-[0.22em] text-white/55">
            Admin
          </p>
        </div>
      </div>
    </Link>
  );
}
