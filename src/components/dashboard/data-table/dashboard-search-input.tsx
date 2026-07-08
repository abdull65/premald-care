"use client";

import { Search } from "lucide-react";

import { Input } from "@/src/components/ui/input";

type DashboardSearchInputProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
};

export function DashboardSearchInput({
  value,
  onChange,
  placeholder = "Search...",
}: DashboardSearchInputProps) {
  return (
    <div className="relative w-full sm:max-w-sm">
      <Search className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-slate-400" />

      <Input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="h-11 rounded-2xl border-slate-200 bg-white pl-10 focus-visible:ring-[#0B1F5B]/10"
      />
    </div>
  );
}
