import { redirect } from "next/navigation";

import { getAdminSession } from "./auth.session";

export async function requireAuth() {
  const session = await getAdminSession();

  if (!session) {
    redirect("/login");
  }

  return session;
}
