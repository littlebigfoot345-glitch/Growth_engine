"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { formatPrice } from "@/lib/catalog";
import { useStore } from "./StoreProvider";

export function CheckoutForm() {
  const { priced, clear } = useStore();
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [discreet, setDiscreet] = useState(true);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (priced.lines.length === 0) {
      setError("Your bag is empty.");
      return;
    }
    setPending(true);
    setError("");
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: String(form.get("email") ?? ""),
        name: String(form.get("name") ?? ""),
        address: String(form.get("address") ?? ""),
        city: String(form.get("city") ?? ""),
        region: String(form.get("region") ?? ""),
        postal: String(form.get("postal") ?? ""),
        country: String(form.get("country") ?? ""),
        discreet,
        items: priced.lines.map((line) => ({
          sku: line.sku,
          slug: line.slug,
          size: line.size,
          quantity: line.quantity,
        })),
      }),
    });
    const data = (await response.json()) as { orderId?: string; checkoutUrl?: string; error?: string };
    setPending(false);
    if (!response.ok || !data.orderId) {
      setError(data.error || "Checkout could not be completed.");
      return;
    }
    clear();
    if (data.checkoutUrl) {
      window.location.href = data.checkoutUrl;
      return;
    }
    router.push(`/order/${data.orderId}`);
  }

  return (
    <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 lg:grid-cols-[1.2fr_0.8fr]">
      <form onSubmit={onSubmit} className="space-y-4 rounded-3xl border border-white/10 bg-[#140e12] p-6">
        <h1 className="font-serif text-4xl">Checkout</h1>
        <p className="text-sm text-[#f6efe6]/70">
          Card charging activates when Stripe is connected. Until then, this saves a pre-order reservation.
        </p>
        {[
          ["email", "Email", "email"],
          ["name", "Full name", "text"],
          ["address", "Street address", "text"],
          ["city", "City", "text"],
          ["region", "State / region", "text"],
          ["postal", "Postal code", "text"],
          ["country", "Country", "text"],
        ].map(([name, label, type]) => (
          <label key={name} className="block text-sm">
            <span className="mb-1 block text-[#e8d5b5]">{label}</span>
            <input
              name={name}
              type={type}
              required
              className="w-full rounded-md border border-white/15 bg-black/30 px-3 py-2"
            />
          </label>
        ))}
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={discreet} onChange={(event) => setDiscreet(event.target.checked)} />
          Discreet packaging
        </label>
        {error ? <p className="text-sm text-[#e8a0a8]">{error}</p> : null}
        <button
          disabled={pending}
          className="w-full rounded-md bg-[#9b1c2e] py-3 text-xs tracking-[0.2em] uppercase disabled:opacity-60"
        >
          {pending ? "Saving…" : "Place reservation"}
        </button>
      </form>
      <aside className="h-fit rounded-3xl border border-white/10 bg-[#140e12] p-6">
        <h2 className="font-serif text-2xl">Order summary</h2>
        <div className="mt-4 space-y-3 text-sm">
          {priced.lines.map((line) => (
            <div key={`${line.sku}-${line.size}`} className="flex justify-between gap-3">
              <span>
                {line.title} · {line.size} × {line.quantity}
              </span>
              <span>{formatPrice(line.price * line.quantity)}</span>
            </div>
          ))}
          <div className="flex justify-between border-t border-white/10 pt-3">
            <span>Subtotal</span>
            <span>{formatPrice(priced.subtotal)}</span>
          </div>
          {priced.discount > 0 ? (
            <div className="flex justify-between text-[#e8d5b5]">
              <span>Discounts</span>
              <span>−{formatPrice(priced.discount)}</span>
            </div>
          ) : null}
          <div className="flex justify-between">
            <span>Shipping</span>
            <span>{priced.shipping === 0 ? "Free" : formatPrice(priced.shipping)}</span>
          </div>
          <div className="flex justify-between text-base">
            <span>Total</span>
            <span>{formatPrice(priced.total)}</span>
          </div>
        </div>
      </aside>
    </div>
  );
}
