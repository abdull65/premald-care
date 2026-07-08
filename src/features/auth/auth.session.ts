import { cookies } from "next/headers";
import { jwtVerify, SignJWT } from "jose";

import {
  ADMIN_SESSION_COOKIE,
  ADMIN_SESSION_EXPIRES_IN,
  ADMIN_SESSION_MAX_AGE,
} from "./auth.constants";
import { AdminSession } from "./auth.types";

const secret = new TextEncoder().encode(process.env.ADMIN_JWT_SECRET);

export async function signAdminToken(payload: AdminSession) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(ADMIN_SESSION_EXPIRES_IN)
    .sign(secret);
}

export async function verifyAdminToken(
  token: string,
): Promise<AdminSession | null> {
  try {
    const { payload } = await jwtVerify(token, secret);

    return {
      id: payload.id as string,
      email: payload.email as string,
      role: payload.role as AdminSession["role"],
    };
  } catch {
    return null;
  }
}

export async function createAdminSession(payload: AdminSession) {
  const token = await signAdminToken(payload);
  const cookieStore = await cookies();

  cookieStore.set(ADMIN_SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: ADMIN_SESSION_MAX_AGE,
  });

  return token;
}

export async function getAdminSession(): Promise<AdminSession | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;

  if (!token) return null;

  return verifyAdminToken(token);
}

export async function clearAdminSession() {
  const cookieStore = await cookies();
  cookieStore.delete(ADMIN_SESSION_COOKIE);
}
