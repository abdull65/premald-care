import { prisma } from "@/src/lib/prisma";

import { createAdminSession } from "./auth.session";
import { verifyPassword } from "./auth.password";

type LoginAdminInput = {
  email: string;
  password: string;
};

export async function loginAdmin({ email, password }: LoginAdminInput) {
  const admin = await prisma.admin.findUnique({
    where: {
      email: email.toLowerCase().trim(),
    },
  });

  if (!admin || !admin.isActive) {
    return {
      success: false,
      message: "Invalid email or password.",
    };
  }

  const passwordIsValid = await verifyPassword(password, admin.password);

  if (!passwordIsValid) {
    return {
      success: false,
      message: "Invalid email or password.",
    };
  }

  await createAdminSession({
    id: admin.id,
    email: admin.email,
    role: admin.role,
  });

  return {
    success: true,
    admin: {
      id: admin.id,
      name: admin.name,
      email: admin.email,
      role: admin.role,
    },
  };
}
