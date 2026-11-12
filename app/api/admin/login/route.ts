import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import {
  createAdminSessionToken,
  SESSION_DURATION_SECONDS,
} from "@/lib/admin-session";

function matchesAdminPassword(password: unknown, configuredPassword: string) {
  if (typeof password !== "string") return false;

  const passwordBytes = Buffer.from(password);
  const configuredBytes = Buffer.from(configuredPassword);
  return (
    passwordBytes.length === configuredBytes.length &&
    timingSafeEqual(passwordBytes, configuredBytes)
  );
}

export async function POST(request: Request) {
  const configuredPassword = process.env.ADMIN_PASSWORD;
  const sessionToken = await createAdminSessionToken();

  if (!configuredPassword || !sessionToken) {
    console.error(
      "Admin login requires ADMIN_PASSWORD and ADMIN_SESSION_SECRET to be configured."
    );
    return NextResponse.json(
      { error: "Admin authentication is not configured." },
      { status: 500 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const password =
    typeof body === "object" && body !== null && "password" in body
      ? body.password
      : undefined;

  if (!matchesAdminPassword(password, configuredPassword)) {
    return NextResponse.json({ error: "Invalid password." }, { status: 401 });
  }

  const response = NextResponse.json({ success: true });
  response.cookies.set("admin_session", sessionToken, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure: process.env.NODE_ENV === "production",
    maxAge: SESSION_DURATION_SECONDS,
  });
  return response;
}
