import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/src/components/ui/button";
import { DashboardPage } from "@/src/components/dashboard/ui/dashboard-page";
import { DashboardPageHeader } from "@/src/components/dashboard/ui/dashboard-page-header";
import { CareerEditorForm } from "@/src/features/careers/components/career-editor-form";

export default function NewCareerPage() {
  return (
    <DashboardPage>
      <DashboardPageHeader
        title="New Vacancy"
        description="Create a new job vacancy for the Premald Care careers page."
        backLink={
          <Link
            href="/dashboard/careers"
            className="mb-4 inline-flex items-center text-sm font-medium text-slate-500 transition hover:text-[#0B1F5B]"
          >
            <ArrowLeft className="mr-2 size-4" />
            Back to vacancies
          </Link>
        }
        action={
          <Button
            asChild
            variant="outline"
            className="h-11 rounded-2xl border-slate-200 bg-white"
          >
            <Link href="/dashboard/careers">Cancel</Link>
          </Button>
        }
      />

      <CareerEditorForm mode="create" />
    </DashboardPage>
  );
}
