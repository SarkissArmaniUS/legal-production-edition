import { NextResponse } from "next/server";
import { leadSchema } from "@/lib/schema";
import { sendEmail, sendTelegram } from "@/lib/leads"; // sendCrm

export const runtime = "nodejs";

const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 600_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] ?? "unknown";
  if (limited(ip)) return NextResponse.json({ ok: false, error: "Too many attempts. Please try again later." }, { status: 429 });

  const parsed = leadSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ ok: false, error: parsed.error.issues[0]?.message }, { status: 400 });
  if (parsed.data.website) return NextResponse.json({ ok: true }); // bot: silently ignore

  const results = await Promise.allSettled([sendTelegram(parsed.data), sendEmail(parsed.data)]); // sendCrm(parsed.data)
  results.forEach((r, i) => r.status === "rejected" && console.error("lead channel failed", i, r.reason));
  if (results.every((r) => r.status === "rejected"))
    return NextResponse.json({ ok: false, error: "Failed to send. Please call us." }, { status: 502 });
  return NextResponse.json({ ok: true });
}
