import { NextRequest, NextResponse } from "next/server";
import { BIRTHDAY_RECOMMENDATIONS, TRAVEL_DATA } from "@/data/travelData";
import { COOKIE_NAME, hasValidAccessToken } from "@/lib/access";

export async function GET(request: NextRequest) {
  const token = request.cookies.get(COOKIE_NAME)?.value;
  if (!(await hasValidAccessToken(token))) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }

  return NextResponse.json(
    { countries: TRAVEL_DATA, recommendations: BIRTHDAY_RECOMMENDATIONS },
    { headers: { "Cache-Control": "private, no-store" } },
  );
}
