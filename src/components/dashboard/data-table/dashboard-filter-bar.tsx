"use client";

import { Button } from "@/src/components/ui/button";

type DashboardFilterOption<TValue extends string> = {
  label: string;
  value: TValue;
  count?: number;
};

type DashboardFilterBarProps<TValue extends string> = {
  value: TValue;
  options: DashboardFilterOption<TValue>[];
  onChange: (value: TValue) => void;
};

export function DashboardFilterBar<TValue extends string>({
  value,
  options,
  onChange,
}: DashboardFilterBarProps<TValue>) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => {
        const active = value === option.value;

        return (
          <Button
            key={option.value}
            type="button"
            variant={active ? "default" : "outline"}
            onClick={() => onChange(option.value)}
            className={
              active
                ? "h-11 rounded-2xl bg-[#0B1F5B] px-5 text-white hover:bg-[#122C78]"
                : "h-11 rounded-2xl border-slate-200 bg-white px-5 text-slate-600"
            }
          >
            {option.label}

            {typeof option.count === "number" ? (
              <span className="ml-2 rounded-full bg-white/20 px-2 py-0.5 text-xs">
                {option.count}
              </span>
            ) : null}
          </Button>
        );
      })}
    </div>
  );
}
