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

  let body: unknown;
  try {
    const reader = request.body?.getReader();
    if (!reader) {
      return NextResponse.json({ error: "Enter the access password." }, { status: 400 });
    }
    const chunks: Uint8Array[] = [];
    let totalSize = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      totalSize += value.byteLength;
      if (totalSize > 4096) {
        await reader.cancel();
        return NextResponse.json({ error: "Request is too large." }, { status: 413 });
      }
      chunks.push(value);
    }
    const bytes = new Uint8Array(totalSize);
    let offset = 0;
    for (const chunk of chunks) {
      bytes.set(chunk, offset);
      offset += chunk.byteLength;
    }
    body = JSON.parse(new TextDecoder().decode(bytes));
  } catch {
    return NextResponse.json({ error: "Enter the access password." }, { status: 400 });
  }

  if (!body || typeof body !== "object" || !isValidPassword((body as { password?: unknown }).password)) {
    return NextResponse.json({ error: "That password isn’t correct. Try again." }, { status: 401 });
  }

  const response = NextResponse.json({ ok: true });
  response.headers.set("Cache-Control", "no-store");
  response.cookies.set(COOKIE_NAME, await createAccessToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: COOKIE_MAX_AGE,
  });
  return response;
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.headers.set("Cache-Control", "no-store");
  response.cookies.set(COOKIE_NAME, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 0,
    expires: new Date(0),
  });
  return response;
}
