"use client";

import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export function SidebarFooter() {
  const router = useRouter();

  async function handleLogout() {
    try {
      await fetch("/api/admin/logout", {
        method: "POST",
      });

      toast.success("Logged out successfully.");
      router.push("/login");
      router.refresh();
    } catch {
      toast.error("Unable to logout. Please try again.");
    }
  }

  return (
    <div className="space-y-4 border-t border-white/10 pt-5">
      <div className="rounded-3xl bg-white/8 p-4">
        <div className="flex items-center gap-3">
          <div className="flex size-11 items-center justify-center rounded-2xl bg-gold text-sm font-bold text-primary">
            PA
          </div>

          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-white">
              Premald Admin
            </p>
            <p className="mt-1 text-xs font-medium uppercase tracking-[0.16em] text-white/45">
              Super Admin
            </p>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={handleLogout}
        className="flex h-12 w-full items-center gap-3 rounded-2xl px-4 text-sm font-semibold text-white/70 transition hover:bg-white/8 hover:text-white"
      >
        <LogOut className="size-5" strokeWidth={1.9} />
        Logout
      </button>
    </div>
  );
}
