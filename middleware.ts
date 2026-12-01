import { NextRequest, NextResponse } from "next/server";
import { COOKIE_NAME, hasValidAccessToken } from "@/lib/access";

export async function middleware(request: NextRequest) {
  if (request.nextUrl.pathname === "/access" || request.nextUrl.pathname === "/api/access") {
    return NextResponse.next();
  }

  const token = request.cookies.get(COOKIE_NAME)?.value;
  if (await hasValidAccessToken(token)) return NextResponse.next();

  const accessUrl = request.nextUrl.clone();
  accessUrl.pathname = "/access";
  return NextResponse.rewrite(accessUrl);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
