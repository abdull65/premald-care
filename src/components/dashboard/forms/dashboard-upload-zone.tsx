import { Upload } from "lucide-react";

type DashboardUploadZoneProps = {
  title?: string;
  description?: string;
  helperText?: string;
};

export function DashboardUploadZone({
  title = "Drag files here to upload",
  description = "or click to browse files from your device",
  helperText,
}: DashboardUploadZoneProps) {
  return (
    <div className="flex min-h-[220px] flex-col items-center justify-center rounded-[28px] border border-dashed border-slate-300 bg-[#F8FAFC] px-6 text-center">
      <div className="mb-5 flex size-20 items-center justify-center rounded-full bg-white text-[#0B1F5B] shadow-sm">
        <Upload size={34} />
      </div>

      <p className="text-base font-semibold text-[#0B1F5B]">{title}</p>

      <p className="mt-2 text-sm text-slate-500">{description}</p>

      {helperText ? (
        <p className="mt-4 text-xs text-slate-400">{helperText}</p>
      ) : null}
    </div>
  );
}
