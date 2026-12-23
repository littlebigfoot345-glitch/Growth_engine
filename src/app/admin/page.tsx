"use client";

import { useEffect, useState } from "react";
import { formatPrice } from "@/lib/catalog";

type AdminData = {
  variations: number;
  bras: number;
  panties: number;
  sets: number;
  subscribers: number;
  orders: number;
  recentOrders: { orderNumber: string; total: number; status: string; createdAt: string; itemCount: number }[];
};

export default function AdminPage() {
  const [data, setData] = useState<AdminData | null>(null);

  useEffect(() => {
    fetch("/api/admin")
      .then((response) => response.json())
      .then((payload: AdminData) => setData(payload))
      .catch(() => setData(null));
  }, []);

  if (!data) return <p className="px-4 py-16 text-center">Loading store overview…</p>;

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <h1 className="font-serif text-4xl">Store overview</h1>
      <div className="mt-8 grid gap-4 md:grid-cols-4">
        {[
          ["Variations", data.variations],
          ["Orders", data.orders],
          ["VIP subscribers", data.subscribers],
          ["Bras / panties / sets", `${data.bras} / ${data.panties} / ${data.sets}`],
        ].map(([label, value]) => (
          <div key={String(label)} className="rounded-2xl border border-white/10 bg-[#140e12] p-5">
            <p className="text-xs tracking-[0.16em] uppercase text-[#c6a46a]">{label}</p>
            <p className="mt-2 font-serif text-3xl">{value}</p>
          </div>
        ))}
      </div>
      <h2 className="mt-10 font-serif text-2xl">Recent reservations</h2>
      <div className="mt-4 overflow-x-auto rounded-2xl border border-white/10">
        <table className="w-full text-left text-sm">
          <thead className="bg-white/5 text-[#e8d5b5]">
            <tr>
              <th className="px-4 py-3">Order</th>
              <th className="px-4 py-3">Items</th>
              <th className="px-4 py-3">Total</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {data.recentOrders.length === 0 ? (
              <tr>
                <td className="px-4 py-4 text-[#f6efe6]/60" colSpan={4}>
                  No reservations yet.
                </td>
              </tr>
            ) : (
              data.recentOrders.map((order) => (
                <tr key={order.orderNumber} className="border-t border-white/10">
                  <td className="px-4 py-3">{order.orderNumber}</td>
                  <td className="px-4 py-3">{order.itemCount}</td>
                  <td className="px-4 py-3">{formatPrice(order.total)}</td>
                  <td className="px-4 py-3">{order.status}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
