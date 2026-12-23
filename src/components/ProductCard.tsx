"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { formatPrice, siblingsFor, type Product } from "@/lib/catalog";
import { useStore } from "./StoreProvider";

export function ProductCard({ product }: { product: Product }) {
  const siblings = useMemo(() => siblingsFor(product), [product]);
  const [active, setActive] = useState(product);
  const [size, setSize] = useState(active.sizes[Math.min(2, active.sizes.length - 1)]);
  const { addItem } = useStore();

  return (
    <article className="group overflow-hidden rounded-2xl border border-white/10 bg-[#140e12]">
      <Link href={`/product/${active.slug}`} className="relative block aspect-[3/4] overflow-hidden">
        <Image
          src={active.image}
          alt={`${active.title} modeled`}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className={`object-cover transition duration-500 group-hover:scale-105 ${
            active.category === "panties"
              ? "object-[center_78%]"
              : active.category === "bras"
                ? "object-[center_32%]"
                : "object-center"
          }`}
        />
        {active.badge ? (
          <span className="absolute left-3 top-3 rounded-full bg-[#9b1c2e] px-2 py-1 text-[10px] tracking-[0.16em] uppercase">
            {active.badge}
          </span>
        ) : null}
        <span
          className="absolute bottom-3 right-3 h-4 w-4 rounded-full border border-white/70"
          style={{ background: active.hex }}
          title={active.colorway}
        />
      </Link>
      <div className="space-y-3 p-4">
        <div>
          <p className="text-[11px] tracking-[0.16em] uppercase text-[#c6a46a]">{active.style}</p>
          <Link href={`/product/${active.slug}`} className="font-serif text-lg leading-tight">
            {active.title}
          </Link>
          <p className="mt-1 text-sm text-[#e8d5b5]">
            {formatPrice(active.price)}
            {active.compareAt ? (
              <span className="ml-2 text-xs text-white/40 line-through">{formatPrice(active.compareAt)}</span>
            ) : null}
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {siblings.map((sibling) => (
            <button
              key={sibling.sku}
              title={sibling.colorway}
              onClick={() => {
                setActive(sibling);
                setSize(sibling.sizes[Math.min(2, sibling.sizes.length - 1)]);
              }}
              className={`h-4 w-4 rounded-full border ${
                sibling.sku === active.sku ? "border-[#e8d5b5]" : "border-white/30"
              }`}
              style={{ background: sibling.hex }}
            />
          ))}
        </div>
        <div className="flex gap-2">
          <select
            value={size}
            onChange={(event) => setSize(event.target.value)}
            className="flex-1 rounded-md border border-white/15 bg-black/30 px-2 py-2 text-xs"
          >
            {active.sizes.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <button
            onClick={() => addItem(active, size)}
            className="rounded-md bg-[#9b1c2e] px-3 py-2 text-[11px] tracking-[0.14em] uppercase"
          >
            Add
          </button>
        </div>
      </div>
    </article>
  );
}
