import { NextResponse } from "next/server";

import { loginAdmin } from "@/src/features/auth/auth.service";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const result = await loginAdmin({
      email: body.email,
      password: body.password,
    });

    if (!result.success) {
      return NextResponse.json({ message: result.message }, { status: 401 });
    }

    return NextResponse.json({
      message: "Login successful.",
      admin: result.admin,
    });
  } catch {
    return NextResponse.json(
      { message: "Something went wrong. Please try again." },
      { status: 500 },
    );
  }
}
