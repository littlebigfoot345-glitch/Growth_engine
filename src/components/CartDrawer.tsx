"use client";

import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/catalog";
import { useStore } from "./StoreProvider";

export function CartDrawer() {
  const { bagOpen, setBagOpen, priced, updateQty, removeItem } = useStore();
  if (!bagOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60">
      <button className="flex-1" aria-label="Close bag" onClick={() => setBagOpen(false)} />
      <aside className="flex h-full w-full max-w-md flex-col bg-[#140e12] shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <h2 className="font-serif text-2xl">Your Bag</h2>
          <button onClick={() => setBagOpen(false)} className="text-sm tracking-widest uppercase">
            Close
          </button>
        </div>
        <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
          {priced.lines.length === 0 ? (
            <p className="text-sm text-[#f6efe6]/70">Your bag is empty. Start with a lace set.</p>
          ) : (
            priced.lines.map((line) => (
              <div key={`${line.sku}-${line.size}`} className="flex gap-3">
                <Image
                  src={line.image}
                  alt={line.title}
                  width={72}
                  height={96}
                  className="h-24 w-18 rounded object-cover"
                />
                <div className="flex-1">
                  <p className="text-sm">{line.title}</p>
                  <p className="text-xs text-[#e8d5b5]/80">Size {line.size}</p>
                  <p className="text-sm text-[#c6a46a]">{formatPrice(line.price)}</p>
                  <div className="mt-2 flex items-center gap-2">
                    <button
                      className="h-7 w-7 rounded border border-white/20"
                      onClick={() => updateQty(line.sku, line.size, line.quantity - 1)}
                    >
                      −
                    </button>
                    <span className="text-sm">{line.quantity}</span>
                    <button
                      className="h-7 w-7 rounded border border-white/20"
                      onClick={() => updateQty(line.sku, line.size, line.quantity + 1)}
                    >
                      +
                    </button>
                    <button
                      className="ml-auto text-xs uppercase tracking-widest text-[#e8d5b5]/70"
                      onClick={() => removeItem(line.sku, line.size)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
        <div className="space-y-2 border-t border-white/10 px-5 py-4 text-sm">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>{formatPrice(priced.subtotal)}</span>
          </div>
          {priced.pantyBundleDiscount > 0 ? (
            <div className="flex justify-between text-[#e8d5b5]">
              <span>5 panties for $45</span>
              <span>−{formatPrice(priced.pantyBundleDiscount)}</span>
            </div>
          ) : null}
          {priced.setDiscount > 0 ? (
            <div className="flex justify-between text-[#e8d5b5]">
              <span>Matching set 15% off</span>
              <span>−{formatPrice(priced.setDiscount)}</span>
            </div>
          ) : null}
          <div className="flex justify-between">
            <span>Shipping</span>
            <span>{priced.shipping === 0 ? "Free" : formatPrice(priced.shipping)}</span>
          </div>
          {priced.freeShippingRemaining > 0 ? (
            <p className="text-xs text-[#f6efe6]/65">
              {formatPrice(priced.freeShippingRemaining)} away from free discreet shipping.
            </p>
          ) : (
            <p className="text-xs text-[#e8d5b5]">Free discreet shipping unlocked.</p>
          )}
          <div className="flex justify-between pt-2 text-base">
            <span>Total</span>
            <span>{formatPrice(priced.total)}</span>
          </div>
          <Link
            href="/checkout"
            onClick={() => setBagOpen(false)}
            className="mt-3 block rounded-md bg-[#9b1c2e] py-3 text-center text-xs tracking-[0.2em] uppercase"
          >
            Checkout
          </Link>
        </div>
      </aside>
    </div>
  );
}
