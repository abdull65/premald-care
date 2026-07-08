import { AdminRole } from "@prisma/client";

export type AdminSession = {
  id: string;
  email: string;
  role: AdminRole;
};
