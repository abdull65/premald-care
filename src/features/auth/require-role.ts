import { redirect } from "next/navigation";
import { AdminRole } from "@prisma/client";

import { requireAuth } from "./require-auth";

export async function requireRole(roles: AdminRole[]) {
  const session = await requireAuth();

  if (!roles.includes(session.role)) {
    redirect("/dashboard");
  }

  return session;
}
