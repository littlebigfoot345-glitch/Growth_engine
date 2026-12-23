import { NextResponse } from "next/server";
import Stripe from "stripe";
import { sql } from "@/lib/db";

type OrderRow = {
  id: string;
  order_number: string;
  email: string;
  customer_name: string;
  shipping: unknown;
  items: unknown;
  discreet_packaging: boolean;
  subtotal: string;
  discount: string;
  shipping_amount: string;
  total: string;
  status: string;
  stripe_session_id: string | null;
  created_at: string;
};

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const rows = await sql<OrderRow>(`select * from store_orders where id = $1`, [id]);
  const order = rows[0];
  if (!order) return NextResponse.json({ error: "Order not found." }, { status: 404 });

  const sessionId = new URL(request.url).searchParams.get("session_id");
  const secret = process.env.STRIPE_SECRET_KEY?.trim() ?? "";
  if (secret && sessionId && order.stripe_session_id === sessionId && order.status !== "paid") {
    const stripe = new Stripe(secret);
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    if (session.payment_status === "paid") {
      await sql(`update store_orders set status = $1 where id = $2`, ["paid", id]);
      order.status = "paid";
    }
  }

  return NextResponse.json({
    id: order.id,
    orderNumber: order.order_number,
    email: order.email,
    name: order.customer_name,
    shipping: order.shipping,
    items: order.items,
    discreet: order.discreet_packaging,
    subtotal: Number(order.subtotal),
    discount: Number(order.discount),
    shippingAmount: Number(order.shipping_amount),
    total: Number(order.total),
    status: order.status,
    createdAt: order.created_at,
    stripeReady: Boolean(secret),
  });
}
