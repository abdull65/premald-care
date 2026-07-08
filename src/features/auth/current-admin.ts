import { prisma } from "@/src/lib/prisma";

import { getAdminSession } from "./auth.session";

export async function getCurrentAdmin() {
  const session = await getAdminSession();

  if (!session) return null;

  return prisma.admin.findUnique({
    where: {
      id: session.id,
    },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      isActive: true,
      createdAt: true,
    },
  });
}
