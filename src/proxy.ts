import { NextRequest, NextResponse } from "next/server";
import { SESSION_COOKIE } from "@/lib/auth/cookie";

const publicPaths = ["/login", "/auth/clear"];

export default function proxy(req: NextRequest) {
  const path = req.nextUrl.pathname;
  if (publicPaths.includes(path)) return NextResponse.next();
  if (!req.cookies.get(SESSION_COOKIE)?.value) {
    return NextResponse.redirect(new URL("/login", req.nextUrl));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:png|svg|ttf)$).*)"],
};
