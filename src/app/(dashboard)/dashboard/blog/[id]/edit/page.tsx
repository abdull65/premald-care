import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/src/components/ui/button";
import { ArticleEditorForm } from "@/src/features/blog/components/article-editor-form";
import { DashboardPage } from "@/src/components/dashboard/ui/dashboard-page";

const mockArticle = {
  title: "How to Choose the Right Home Care Support",
  slug: "how-to-choose-the-right-home-care-support",
  categoryId: "home-care",
  status: "DRAFT" as const,
  excerpt:
    "A helpful guide for families choosing safe, compassionate and reliable home care support.",
  content:
    "Choosing the right home care support starts with understanding the needs of your loved one. Families should consider daily routines, companionship, personal care needs, and the level of specialist support required.",
  coverImage: "",
  seoTitle: "How to Choose the Right Home Care Support",
  seoDescription:
    "Learn how to choose trusted home care support for your loved one with confidence.",
};

export default function EditArticlePage() {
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
            Edit Article
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
            Update article details, content, publishing status, and SEO
            settings.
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

      <ArticleEditorForm mode="edit" initialData={mockArticle} />
    </DashboardPage>
  );
}
