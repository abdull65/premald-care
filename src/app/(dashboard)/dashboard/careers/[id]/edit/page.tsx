import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/src/components/ui/button";
import { DashboardPage } from "@/src/components/dashboard/ui/dashboard-page";
import { DashboardPageHeader } from "@/src/components/dashboard/ui/dashboard-page-header";
import { CareerEditorForm } from "@/src/features/careers/components/career-editor-form";

const mockVacancy = {
  title: "Care Assistant",
  slug: "care-assistant",
  department: "Care Team",
  location: "London, UK",
  type: "Full-time",
  salary: "Competitive salary",
  status: "OPEN" as const,
  shortDescription:
    "Join Premald Care as a compassionate care assistant supporting clients at home.",
  description:
    "We are looking for a caring and reliable care assistant to provide high-quality support to clients in their own homes.",
  responsibilities:
    "Support daily routines, provide companionship, assist with personal care, and communicate clearly with families and coordinators.",
  requirements:
    "A caring personality, reliability, good communication skills, and willingness to support vulnerable adults.",
  benefits:
    "Flexible hours, training, supportive team, career development, and meaningful work.",
  seoTitle: "Care Assistant Vacancy | Premald Care",
  seoDescription:
    "Apply for a Care Assistant role with Premald Care and support clients with compassionate home care.",
};

export default function EditCareerPage() {
  return (
    <DashboardPage>
      <DashboardPageHeader
        title="Edit Vacancy"
        description="Update vacancy details, publishing status, and SEO settings."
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

      <CareerEditorForm mode="edit" initialData={mockVacancy} />
    </DashboardPage>
  );
}
