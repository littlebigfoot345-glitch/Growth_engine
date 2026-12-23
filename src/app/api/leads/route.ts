import { createHash, randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { sql } from "@/lib/db";
import { leadSchema } from "@/lib/validation";

export const runtime = "nodejs";

const WINDOW_MS = 60 * 60 * 1000;
const MAX_PER_WINDOW = 8;

function hashIp(ip: string) {
  return createHash("sha256").update(`growth-engine:${ip}`).digest("hex");
}

function clientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    return NextResponse.json({ error: "Send JSON." }, { status: 415 });
  }

  const raw = await request.text();
  if (raw.length > 20_000) {
    return NextResponse.json({ error: "Request is too large." }, { status: 413 });
  }

  let parsedJson: unknown;
  try {
    parsedJson = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: "Invalid JSON." }, { status: 400 });
  }

  const parsed = leadSchema.safeParse(parsedJson);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return NextResponse.json({ error: "Check the highlighted fields.", fieldErrors }, { status: 400 });
  }

  const data = parsed.data;
  if (data.website) {
    return NextResponse.json({ ok: true });
  }

  const ipHash = hashIp(clientIp(request));
  const recent = await sql<{ count: string }>(
    "select count(*)::text as count from leads where ip_hash = $1 and created_at > now() - ($2::int * interval '1 millisecond')",
    [ipHash, WINDOW_MS],
  );
  if (Number(recent[0]?.count ?? 0) >= MAX_PER_WINDOW) {
    return NextResponse.json(
      { error: "Too many requests from this network. Try again in a bit." },
      { status: 429 },
    );
  }

  await sql(
    `insert into leads (
      id, kind, name, email, company, team_size, bottleneck, preferred_window,
      checklist_payload, top_workflow, top_score, guardrail_count,
      utm_source, utm_medium, utm_campaign, utm_content, utm_term,
      referrer, landing_path, ip_hash
    ) values (
      $1, $2, $3, $4, $5, $6, $7, $8,
      $9::jsonb, $10, $11, $12,
      $13, $14, $15, $16, $17,
      $18, $19, $20
    )`,
    [
      randomUUID(),
      data.kind,
      data.name || null,
      data.email.toLowerCase(),
      data.company || null,
      data.team_size || null,
      data.bottleneck || null,
      data.preferred_window || null,
      data.checklist_payload ? JSON.stringify(data.checklist_payload) : null,
      data.top_workflow || null,
      data.top_score ?? null,
      data.guardrail_count ?? null,
      data.utm_source || null,
      data.utm_medium || null,
      data.utm_campaign || null,
      data.utm_content || null,
      data.utm_term || null,
      data.referrer || null,
      data.landing_path || null,
      ipHash,
    ],
  );

  return NextResponse.json({ ok: true });
}
