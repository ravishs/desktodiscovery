import { NextResponse } from "next/server";
import {
  COOKIE_MAX_AGE,
  COOKIE_NAME,
  createAccessToken,
  isAccessConfigured,
  isValidPassword,
} from "@/lib/access";

export async function POST(request: Request) {
  if (!isAccessConfigured()) {
    return NextResponse.json({ error: "Site access is not configured." }, { status: 503 });
  }

  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > 4096) {
    return NextResponse.json({ error: "Request is too large." }, { status: 413 });
  }

  let body: { password?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Enter the access password." }, { status: 400 });
  }

  if (!isValidPassword(body?.password)) {
    return NextResponse.json({ error: "That password isn’t correct. Try again." }, { status: 401 });
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set(COOKIE_NAME, await createAccessToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: COOKIE_MAX_AGE,
  });
  return response;
}
