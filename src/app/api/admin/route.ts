import { NextResponse } from "next/server";
import { PRODUCTS } from "@/lib/catalog";
import { sql } from "@/lib/db";

export async function GET() {
  const orders = await sql<{
    order_number: string;
    total: string;
    status: string;
    created_at: string;
    item_count: number;
  }>(
    `select order_number, total, status, created_at,
            jsonb_array_length(items) as item_count
     from store_orders
     order by created_at desc
     limit 20`,
  );
  const subscribers = await sql<{ count: string }>(`select count(*)::text as count from newsletter_subscribers`);
  const orderCount = await sql<{ count: string }>(`select count(*)::text as count from store_orders`);

  return NextResponse.json({
    variations: PRODUCTS.length,
    bras: PRODUCTS.filter((product) => product.category === "bras").length,
    panties: PRODUCTS.filter((product) => product.category === "panties").length,
    sets: PRODUCTS.filter((product) => product.category === "sets").length,
    subscribers: Number(subscribers[0]?.count ?? 0),
    orders: Number(orderCount[0]?.count ?? 0),
    recentOrders: orders.map((order) => ({
      orderNumber: order.order_number,
      total: Number(order.total),
      status: order.status,
      createdAt: order.created_at,
      itemCount: Number(order.item_count),
    })),
  });
}
