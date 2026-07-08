"use client";

import Link from "next/link";
import { Eye, Pencil, Send, Trash2 } from "lucide-react";
import { toast } from "sonner";

import {
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/src/components/ui/dropdown-menu";
import { ConfirmActionDialog } from "@/src/components/shared/confirm-action-dialog";
import { BlogArticle } from "../data/blog.mock";
import { DashboardActionsMenu } from "@/src/components/dashboard/ui/dashboard-actions-menu";

type ArticleActionsMenuProps = {
  article: BlogArticle;
};

export function ArticleActionsMenu({ article }: ArticleActionsMenuProps) {
  return (
    <DashboardActionsMenu>
      <DropdownMenuItem className="cursor-pointer rounded-xl">
        <Link href={`/dashboard/blog/${article.id}/edit`} className="inline-flex items-center">
          <Pencil className="mr-2 size-4" />
          Edit Article
        </Link>
      </DropdownMenuItem>

      <DropdownMenuItem className="cursor-pointer rounded-xl">
        <Eye className="mr-2 size-4" />
        Preview Article
      </DropdownMenuItem>

      <DropdownMenuItem
        className="cursor-pointer rounded-xl"
        onClick={() => {
          toast.success(
            article.status === "PUBLISHED"
              ? "Article unpublished successfully"
              : "Article published successfully",
          );
        }}
      >
        <Send className="mr-2 size-4" />
        {article.status === "PUBLISHED" ? "Unpublish" : "Publish"}
      </DropdownMenuItem>

      <DropdownMenuSeparator />

      <ConfirmActionDialog
        title="Delete article?"
        description={`This will permanently remove "${article.title}" from the blog list.`}
        actionLabel="Delete Article"
        onConfirm={() => {
          console.log("Delete article:", article.id);
          toast.success("Article deleted successfully");
        }}
        trigger={
          <DropdownMenuItem
            onSelect={(event) => event.preventDefault()}
            className="cursor-pointer rounded-xl text-red-600 focus:text-red-700"
          >
            <Trash2 className="mr-2 size-4" />
            Delete Article
          </DropdownMenuItem>
        }
      />
    </DashboardActionsMenu>
  );
}
