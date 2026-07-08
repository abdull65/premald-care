import {
  Bold,
  ImageIcon,
  Italic,
  LinkIcon,
  List,
  ListOrdered,
  Quote,
  Redo2,
  Table,
  Underline,
  Undo2,
} from "lucide-react";
import type { UseFormRegisterReturn } from "react-hook-form";

import { Textarea } from "@/src/components/ui/textarea";

import { FormCard } from "./form-card";
import { FormSectionHeader } from "./form-section-header";

type EditorShellProps = {
  register: UseFormRegisterReturn;
};

export function EditorShell({ register }: EditorShellProps) {
  return (
    <FormCard>
      <FormSectionHeader
        icon={<Bold size={20} />}
        title="Article Content"
        description="Write the full article content. You can format and style your content below."
      />

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="flex min-h-12 flex-wrap items-center gap-1 border-b border-slate-200 bg-[#F8FAFC] px-3">
          <button type="button" className="rounded-lg px-3 py-2 text-sm">
            Paragraph
          </button>

          {[
            Bold,
            Italic,
            Underline,
            List,
            ListOrdered,
            Quote,
            LinkIcon,
            ImageIcon,
            Table,
            Undo2,
            Redo2,
          ].map((Icon, index) => (
            <button
              key={index}
              type="button"
              className="flex size-9 items-center justify-center rounded-lg text-slate-600 hover:bg-white"
            >
              <Icon size={16} />
            </button>
          ))}
        </div>

        <Textarea
          placeholder="Start writing your article content here..."
          className="min-h-[260px] resize-none rounded-none border-0 focus-visible:ring-0"
          {...register}
        />

        <div className="border-t border-slate-100 px-4 py-3 text-right text-xs text-slate-400">
          0 words
        </div>
      </div>
    </FormCard>
  );
}
