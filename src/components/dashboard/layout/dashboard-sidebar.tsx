"use client";

import { SidebarFooter } from "./sidebar-footer";
import { SidebarLogo } from "./sidebar-logo";
import { SidebarNav } from "./sidebar-nav";

export function DashboardSidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-[280px] p-5 lg:block">
      <div className="flex h-full flex-col rounded-[28px] bg-gradient-to-b from-[#0B1F5B] to-[#122C78] shadow-2xl shadow-[#0B1F5B]/20">
        {/* Logo */}
        <div className="px-6 pb-8 pt-7">
          <SidebarLogo />
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto px-4">
          <SidebarNav />
        </div>

        {/* Footer */}
        <div className="px-4 pb-5">
          <SidebarFooter />
        </div>
      </div>
    </aside>
  );
}
