import { DashboardStatusBadge } from "@/src/components/dashboard/dashboard-status-badge";
import type { ArticleStatus } from "../data/blog.mock";

type ArticleStatusBadgeProps = {
  status: ArticleStatus;
};

export function ArticleStatusBadge({ status }: ArticleStatusBadgeProps) {
  const isPublished = status === "PUBLISHED";

  return (
    <DashboardStatusBadge variant={isPublished ? "success" : "warning"}>
      {isPublished ? "Published" : "Draft"}
    </DashboardStatusBadge>
  );
}
