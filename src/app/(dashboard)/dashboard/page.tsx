import {
  BriefcaseBusiness,
  Image,
  Mail,
  Newspaper,
  PencilLine,
  Upload,
} from "lucide-react";

import { QuickActionCard } from "@/src/components/dashboard/cards/quick-action-card";
import { StatCard } from "@/src/components/dashboard/cards/stat-card";
import { DashboardSection } from "@/src/components/shared/dashboard-section";
import { StatusBadge } from "@/src/components/shared/status-badge";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <section className="rounded-[32px] bg-primary p-8 text-white shadow-xl shadow-primary/10">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">
          Website overview
        </p>
        <h1 className="mt-4 font-heading text-4xl tracking-[-0.04em]">
          Welcome back, Premald Care
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-white/70">
          Here&apos;s an overview of your website content, enquiries, and recent
          publishing activity.
        </p>
      </section>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Published Articles"
          value="12"
          description="Helpful care resources currently live."
          icon={Newspaper}
        />
        <StatCard
          title="Unread Enquiries"
          value="4"
          description="New messages waiting for review."
          icon={Mail}
        />
        <StatCard
          title="Gallery Images"
          value="36"
          description="Published moments across the gallery."
          icon={Image}
        />
        <StatCard
          title="Active Vacancies"
          value="0"
          description="No current recruitment roles live."
          icon={BriefcaseBusiness}
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_0.85fr]">
        <DashboardSection
          title="Recent articles"
          description="Latest blog and care resource updates."
        >
          <div className="space-y-3">
            {[
              "Understanding Dementia Care",
              "Choosing Home Care Support",
              "Respite Care for Families",
            ].map((article, index) => (
              <div
                key={article}
                className="flex items-center justify-between gap-4 rounded-2xl border border-slate-100 p-4"
              >
                <div>
                  <p className="font-medium text-primary">{article}</p>
                  <p className="mt-1 text-sm text-slate-500">
                    Updated {index + 1} day{index === 0 ? "" : "s"} ago
                  </p>
                </div>
                <StatusBadge variant={index === 2 ? "warning" : "success"}>
                  {index === 2 ? "Draft" : "Published"}
                </StatusBadge>
              </div>
            ))}
          </div>
        </DashboardSection>

        <DashboardSection
          title="Recent enquiries"
          description="Newest messages from the contact form."
        >
          <div className="space-y-3">
            {["Margaret Wilson", "James Peterson", "Helen Carter"].map(
              (name, index) => (
                <div
                  key={name}
                  className="rounded-2xl border border-slate-100 p-4"
                >
                  <div className="flex items-center justify-between gap-4">
                    <p className="font-medium text-primary">{name}</p>
                    <StatusBadge variant={index === 0 ? "warning" : "neutral"}>
                      {index === 0 ? "New" : "Read"}
                    </StatusBadge>
                  </div>
                  <p className="mt-2 text-sm text-slate-500">
                    Interested in {index === 0 ? "Dementia Care" : "Home Help"}
                  </p>
                </div>
              ),
            )}
          </div>
        </DashboardSection>
      </div>

      <DashboardSection
        title="Quick actions"
        description="Shortcuts to the most common website tasks."
      >
        <div className="grid gap-5 md:grid-cols-3">
          <QuickActionCard
            title="Write article"
            description="Create a new care resource or blog post."
            href="/dashboard/blog/new"
            icon={PencilLine}
          />
          <QuickActionCard
            title="Upload image"
            description="Add new moments to the public gallery."
            href="/dashboard/gallery"
            icon={Upload}
          />
          <QuickActionCard
            title="View enquiries"
            description="Review and respond to new client messages."
            href="/dashboard/enquiries"
            icon={Mail}
          />
        </div>
      </DashboardSection>
    </div>
  );
}
