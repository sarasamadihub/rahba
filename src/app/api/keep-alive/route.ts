import { pingDatabase } from "@/lib/registrations";

/**
 * Called once a day by Vercel Cron (vercel.json). A free Supabase project is paused after about a week without
 * activity; this daily read keeps it awake, at no cost. If CRON_SECRET is set in Vercel, only Vercel can call it.
 */
export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (secret && request.headers.get("authorization") !== `Bearer ${secret}`) {
    return Response.json({ ok: false }, { status: 401 });
  }
  try {
    return Response.json(await pingDatabase(), { headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    console.error("[keep-alive]", err);
    return Response.json({ ok: false }, { status: 500 });
  }
}
