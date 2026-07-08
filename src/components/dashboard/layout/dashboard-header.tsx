// src/components/dashboard/layout/dashboard-header.tsx

import { Bell, Search } from "lucide-react";

export function DashboardHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-[#F5F7FA]/85 px-4 py-4 backdrop-blur-xl sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-[1560px] items-center justify-between gap-5">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold">
            Premald Care
          </p>
          <h1 className="mt-1 font-heading text-3xl tracking-[-0.03em] text-primary">
            Good morning,
          </h1>
        </div>

        <div className="hidden flex-1 justify-center lg:flex">
          <div className="flex h-12 w-full max-w-md items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 shadow-sm">
            <Search className="size-4 text-slate-400" />
            <input
              placeholder="Search articles, enquiries or gallery..."
              className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button className="hidden size-12 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-500 shadow-sm transition hover:text-primary sm:flex">
            <Bell className="size-5" />
          </button>

          <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-3 py-2 shadow-sm">
            <div className="flex size-9 items-center justify-center rounded-xl bg-gold text-sm font-bold text-primary">
              PA
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-semibold text-primary">
                Premald Admin
              </p>
              <p className="text-xs text-slate-500">Super Admin</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
