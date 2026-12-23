"use client";

import { Suspense, useEffect, useState } from "react";
import { useParams, useSearchParams } from "next/navigation";
import { formatPrice } from "@/lib/catalog";

type Order = {
  orderNumber: string;
  email: string;
  name: string;
  items: { title: string; size: string; quantity: number; price: number }[];
  discreet: boolean;
  subtotal: number;
  discount: number;
  shippingAmount: number;
  total: number;
  status: string;
  stripeReady: boolean;
};

function OrderConfirmation() {
  const params = useParams<{ id: string }>();
  const search = useSearchParams();
  const [order, setOrder] = useState<Order | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const session = search.get("session_id");
    const query = session ? `?session_id=${encodeURIComponent(session)}` : "";
    fetch(`/api/orders/${params.id}${query}`)
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Order not found");
        setOrder(data as Order);
      })
      .catch((err: Error) => setError(err.message));
  }, [params.id, search]);

  if (error) return <p className="px-4 py-16 text-center">{error}</p>;
  if (!order) return <p className="px-4 py-16 text-center">Loading confirmation…</p>;

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <p className="text-xs tracking-[0.2em] uppercase text-[#c6a46a]">Order {order.orderNumber}</p>
      <h1 className="mt-2 font-serif text-4xl">Thank you, {order.name.split(" ")[0]}.</h1>
      <p className="mt-4 text-sm leading-7 text-[#f6efe6]/75">
        {order.status === "paid"
          ? "Payment received. Your order is confirmed."
          : "This is a pre-order reservation saved to the store. Live card charging activates once Stripe is connected with STRIPE_SECRET_KEY."}
      </p>
      <div className="mt-8 space-y-3 rounded-3xl border border-white/10 bg-[#140e12] p-6 text-sm">
        {order.items.map((item, index) => (
          <div key={`${item.title}-${index}`} className="flex justify-between gap-3">
            <span>
              {item.title} · {item.size} × {item.quantity}
            </span>
            <span>{formatPrice(item.price * item.quantity)}</span>
          </div>
        ))}
        <div className="flex justify-between border-t border-white/10 pt-3">
          <span>Total</span>
          <span>{formatPrice(order.total)}</span>
        </div>
        <p className="text-[#f6efe6]/65">
          Confirmation sent for {order.email}. {order.discreet ? "Discreet packaging selected." : "Standard packaging selected."}
        </p>
      </div>
    </div>
  );
}

export default function OrderPage() {
  return (
    <Suspense fallback={<p className="px-4 py-16 text-center">Loading confirmation…</p>}>
      <OrderConfirmation />
    </Suspense>
  );
}
