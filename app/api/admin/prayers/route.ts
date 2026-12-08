import { NextRequest } from "next/server";
import { authorized, unauthorized } from "@/lib/admin-auth";
import { getMonths, getSets, getPoints } from "@/lib/prayers";

// Read-only view of the prayer archive, for Mekabot. No Telegram code lives here.
export async function GET(req: NextRequest) {
  if (!authorized(req)) return unauthorized();

  const year = req.nextUrl.searchParams.get("year");
  const month = req.nextUrl.searchParams.get("month");

  if (year && month) {
    return Response.json({
      ok: true,
      year,
      month,
      sets: getSets(year, month).map((set) => ({ set, points: getPoints(year, month, set) })),
    });
  }

  const months = getMonths().slice(0, Number(req.nextUrl.searchParams.get("limit") ?? 12));
  return Response.json({ ok: true, months });
}