import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { ArticleEditorForm } from "@/src/features/blog/components/article-editor-form";
import { Button } from "@/src/components/ui/button";
import { DashboardPage } from "@/src/components/dashboard/ui/dashboard-page";

export default function NewArticlePage() {
  return (
    <DashboardPage>
      <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <div>
          <Link
            href="/dashboard/blog"
            className="mb-4 inline-flex items-center text-sm font-medium text-slate-500 transition hover:text-[#0B1F5B]"
          >
            <ArrowLeft className="mr-2 size-4" />
            Back to articles
          </Link>

          <h1 className="font-heading text-4xl tracking-[-0.03em] text-[#0B1F5B] lg:text-5xl">
            New Article
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
            Create helpful care resources for families, clients, and visitors.
          </p>
        </div>

        <Button
          asChild
          variant="outline"
          className="h-11 rounded-2xl border-slate-200 bg-white"
        >
          <Link href="/dashboard/blog">Cancel</Link>
        </Button>
      </div>

      <ArticleEditorForm />
    </DashboardPage>
  );
}
