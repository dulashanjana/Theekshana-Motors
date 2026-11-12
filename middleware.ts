import { NextRequest, NextResponse } from "next/server";
import { isValidAdminSessionToken } from "@/lib/admin-session";

export async function middleware(request: NextRequest) {
  const sessionToken = request.cookies.get("admin_session")?.value;

  if (!(await isValidAdminSessionToken(sessionToken))) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
