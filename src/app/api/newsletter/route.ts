import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { sql } from "@/lib/db";

const schema = z.object({
  email: z.string().trim().email().max(180),
});

export async function POST(request: Request) {
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "Enter a valid email." }, { status: 400 });
  }
  try {
    await sql(
      `insert into newsletter_subscribers (id, email) values ($1, $2)
       on conflict (email) do nothing`,
      [randomUUID(), parsed.data.email.toLowerCase()],
    );
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "Could not save your email." }, { status: 500 });
  }
}
