"use client";

import type { ReactNode } from "react";
import { AlertTriangle, Loader2 } from "lucide-react";

import { Button } from "@/src/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/src/components/ui/dialog";

type ConfirmActionDialogProps = {
  trigger: ReactNode;
  title: string;
  description: string;
  actionLabel?: string;
  isPending?: boolean;
  onConfirm: () => void;
};

export function ConfirmActionDialog({
  trigger,
  title,
  description,
  actionLabel = "Confirm",
  isPending = false,
  onConfirm,
}: ConfirmActionDialogProps) {
  return (
    <Dialog>
      <DialogTrigger>{trigger}</DialogTrigger>

      <DialogContent className="max-w-md rounded-[28px] border-slate-200 p-0 shadow-xl">
        <div className="px-7 py-7">
          <DialogHeader>
            <div className="mb-5 flex size-12 items-center justify-center rounded-2xl bg-red-50 text-red-600">
              <AlertTriangle size={22} />
            </div>

            <DialogTitle className="font-heading text-3xl font-normal text-[#0B1F5B]">
              {title}
            </DialogTitle>

            <DialogDescription className="pt-2 text-sm leading-6 text-slate-500">
              {description}
            </DialogDescription>
          </DialogHeader>

          <div className="mt-7 flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:justify-end">
            <Button
              type="button"
              variant="outline"
              className="h-11 rounded-2xl border-slate-200"
            >
              Cancel
            </Button>

            <Button
              type="button"
              disabled={isPending}
              onClick={onConfirm}
              className="h-11 rounded-2xl bg-red-600 px-5 text-white hover:bg-red-700"
            >
              {isPending ? (
                <Loader2 className="mr-2 size-4 animate-spin" />
              ) : null}
              {actionLabel}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
