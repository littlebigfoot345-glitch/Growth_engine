import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import Stripe from "stripe";
import { z } from "zod";
import { getProduct } from "@/lib/catalog";
import { sql } from "@/lib/db";
import { priceCart, type CartLine } from "@/lib/pricing";

const lineSchema = z.object({
  sku: z.string().min(3).max(40),
  slug: z.string().min(3).max(80),
  size: z.string().min(1).max(8),
  quantity: z.number().int().min(1).max(12),
});

const schema = z.object({
  email: z.string().trim().email().max(180),
  name: z.string().trim().min(2).max(80),
  address: z.string().trim().min(4).max(160),
  city: z.string().trim().min(2).max(80),
  region: z.string().trim().min(2).max(80),
  postal: z.string().trim().min(3).max(20),
  country: z.string().trim().min(2).max(80),
  discreet: z.boolean(),
  items: z.array(lineSchema).min(1).max(40),
});

function orderNumber() {
  return `VV-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
}

export async function POST(request: Request) {
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Check your details and try again." }, { status: 400 });
  }

  const lines: CartLine[] = [];
  for (const item of parsed.data.items) {
    const product = getProduct(item.slug);
    if (!product || product.sku !== item.sku || !product.sizes.includes(item.size)) {
      return NextResponse.json({ error: "One of the items is no longer available." }, { status: 400 });
    }
    lines.push({
      sku: product.sku,
      slug: product.slug,
      title: product.title,
      size: item.size,
      quantity: item.quantity,
      price: product.price,
      image: product.image,
      category: product.category,
      colorId: product.colorId,
      styleSlug: product.styleSlug,
    });
  }

  const priced = priceCart(lines);
  const id = randomUUID();
  const number = orderNumber();
  const shipping = {
    name: parsed.data.name,
    address: parsed.data.address,
    city: parsed.data.city,
    region: parsed.data.region,
    postal: parsed.data.postal,
    country: parsed.data.country,
  };

  await sql(
    `insert into store_orders (
      id, order_number, email, customer_name, shipping, items, discreet_packaging,
      subtotal, discount, shipping_amount, total, status
    ) values ($1,$2,$3,$4,$5::jsonb,$6::jsonb,$7,$8,$9,$10,$11,$12)`,
    [
      id,
      number,
      parsed.data.email.toLowerCase(),
      parsed.data.name,
      JSON.stringify(shipping),
      JSON.stringify(priced.lines),
      parsed.data.discreet,
      priced.subtotal,
      priced.discount,
      priced.shipping,
      priced.total,
      "pending_payment",
    ],
  );

  const secret = process.env.STRIPE_SECRET_KEY?.trim() ?? "";
  if (secret) {
    const origin = new URL(request.url).origin;
    const stripe = new Stripe(secret);
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      customer_email: parsed.data.email,
      success_url: `${origin}/order/${id}?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/checkout`,
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: "usd",
            unit_amount: Math.round(priced.total * 100),
            product_data: { name: `Velvet & Vow order ${number}` },
          },
        },
      ],
      metadata: { orderId: id },
    });
    await sql(`update store_orders set stripe_session_id = $1 where id = $2`, [session.id, id]);
    return NextResponse.json({ ok: true, orderId: id, checkoutUrl: session.url });
  }

  return NextResponse.json({ ok: true, orderId: id, reservation: true });
}
