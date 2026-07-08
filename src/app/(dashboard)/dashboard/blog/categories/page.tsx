import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { BlogCategoriesTable } from "@/src/features/blog/components/blog-categories-table";
import { CategoryFormDialog } from "@/src/features/blog/components/category-form-dialog";
import { DashboardPage } from "@/src/components/dashboard/ui/dashboard-page";

export default function BlogCategoriesPage() {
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
            Blog Categories
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
            Organise Premald Care articles into clear, helpful resource groups.
          </p>
        </div>

        <CategoryFormDialog />
      </div>

      <section className="rounded-[28px] border border-slate-200/70 bg-white p-6 shadow-sm">
        <div className="mb-6">
          <h2 className="font-heading text-2xl text-[#0B1F5B]">Categories</h2>
          <p className="mt-2 text-sm text-slate-500">
            Manage category names, slugs, and article grouping.
          </p>
        </div>
      </section>
      <BlogCategoriesTable />
    </DashboardPage>
  );
}
