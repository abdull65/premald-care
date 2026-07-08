import type { ReactNode } from "react";

type DashboardFormFieldProps = {
  label: string;
  required?: boolean;
  description?: string;
  error?: string;
  children: ReactNode;
};

export function DashboardFormField({
  label,
  required,
  description,
  error,
  children,
}: DashboardFormFieldProps) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-[#0B1F5B]">
        {label} {required ? <span className="text-red-500">*</span> : null}
      </label>

      {children}

      {description ? (
        <p className="mt-2 text-xs leading-5 text-slate-500">{description}</p>
      ) : null}

      {error ? (
        <p className="mt-2 text-xs leading-5 text-red-500">{error}</p>
      ) : null}
    </div>
  );
}
