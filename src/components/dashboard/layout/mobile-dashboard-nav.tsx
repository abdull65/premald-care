"use client";

import { Menu } from "lucide-react";

export function MobileDashboardNav() {
  return (
    <div className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 px-4 py-3 backdrop-blur lg:hidden">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
            Premald Care
          </p>

          <p className="font-heading text-xl text-primary">Admin</p>
        </div>

        <button
          className="flex size-11 items-center justify-center rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:border-primary"
          aria-label="Open navigation"
        >
          <Menu className="size-5 text-primary" />
        </button>
      </div>
    </div>
  );
}
