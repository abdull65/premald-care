import { NextResponse } from "next/server";

import { clearAdminSession } from "@/src/features/auth/auth.session";

export async function POST() {
  await clearAdminSession();

  return NextResponse.json({
    message: "Logout successful.",
  });
}
