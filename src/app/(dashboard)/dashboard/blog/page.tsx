import Link from "next/link";
import { Plus } from "lucide-react";

import { Button } from "@/src/components/ui/button";
import { ArticlesTable } from "@/src/features/blog/components/articles-table";
import { blogArticles } from "@/src/features/blog/data/blog.mock";
import { PageHeader } from "@/src/components/shared/page-header";
import { DashboardPage } from "@/src/components/dashboard/ui/dashboard-page";

export default function BlogPage() {
  return (
    <DashboardPage>
      <PageHeader
        eyebrow="Content Management"
        title="Blog & Resources"
        description="Create, edit and manage articles published on the Premald Care website."
        action={
          <Button
            asChild
            className="h-12 rounded-2xl bg-primary px-6 hover:bg-primary/90"
          >
            <Link href="/dashboard/blog/new">
              <Plus className="mr-2 size-4" />
              New Article
            </Link>
          </Button>
        }
      />

      <ArticlesTable articles={blogArticles} />
    </DashboardPage>
  );
}
