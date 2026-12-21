import { NextRequest, NextResponse } from "next/server";
import { SESSION_COOKIE } from "@/lib/auth/cookie";

export function GET(req: NextRequest) {
  const target = new URL("/login", req.nextUrl);
  if (req.nextUrl.searchParams.get("denied") === "1") target.searchParams.set("denied", "1");
  const response = NextResponse.redirect(target);
  response.cookies.delete(SESSION_COOKIE);
  return response;
}
