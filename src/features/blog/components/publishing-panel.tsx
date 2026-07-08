import { Eye, FileText, Loader2, Save, Send } from "lucide-react";

import { Button } from "@/src/components/ui/button";

type PublishingPanelProps = {
  isPending: boolean;
  onSaveDraft: () => void;
  onPublish: () => void;
};

export function PublishingPanel({
  isPending,
  onSaveDraft,
  onPublish,
}: PublishingPanelProps) {
  return (
    <section className="rounded-[28px] bg-[#0B1F5B] p-6 text-white shadow-sm lg:p-7">
      <div className="mb-6 flex items-start gap-4">
        <div className="flex size-11 items-center justify-center rounded-2xl bg-white/10">
          <Send size={20} />
        </div>

        <div>
          <h2 className="font-heading text-2xl">Publishing</h2>
          <p className="mt-2 text-sm text-white/70">
            Save this article as draft or publish it when ready.
          </p>
        </div>
      </div>

      <div className="mb-5 rounded-2xl bg-white/10 p-4">
        <div className="flex gap-3">
          <FileText className="mt-0.5 size-5 text-white/70" />
          <p className="text-sm leading-6 text-white/80">
            Drafts are only visible to admins. Published articles will be
            public.
          </p>
        </div>
      </div>

      <div className="space-y-3">
        <Button
          type="button"
          variant="secondary"
          className="h-12 w-full rounded-2xl bg-white text-[#0B1F5B] hover:bg-white/90"
          onClick={onSaveDraft}
          disabled={isPending}
        >
          {isPending ? (
            <Loader2 className="mr-2 size-4 animate-spin" />
          ) : (
            <Save className="mr-2 size-4" />
          )}
          Save Draft
        </Button>

        <Button
          type="button"
          className="h-12 w-full rounded-2xl bg-[#F3B71B] text-[#0B1F5B] hover:bg-[#f6c640]"
          onClick={onPublish}
          disabled={isPending}
        >
          <Send className="mr-2 size-4" />
          Publish Article
        </Button>

        <Button
          type="button"
          variant="ghost"
          className="h-12 w-full rounded-2xl text-white hover:bg-white/10 hover:text-white"
        >
          <Eye className="mr-2 size-4" />
          Preview Article
        </Button>
      </div>
    </section>
  );
}
