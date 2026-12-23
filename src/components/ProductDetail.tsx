"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  completeTheLook,
  formatPrice,
  siblingsFor,
  type Product,
} from "@/lib/catalog";
import { ProductCard } from "./ProductCard";
import { useStore } from "./StoreProvider";

export function ProductDetail({ product }: { product: Product }) {
  const siblings = useMemo(() => siblingsFor(product), [product]);
  const recs = useMemo(() => completeTheLook(product), [product]);
  const [activeImage, setActiveImage] = useState(product.gallery[0] ?? product.image);
  const [size, setSize] = useState(product.sizes[Math.min(2, product.sizes.length - 1)]);
  const [qty, setQty] = useState(1);
  const [guideOpen, setGuideOpen] = useState(false);
  const { addItem } = useStore();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <div className="relative aspect-[3/4] overflow-hidden rounded-3xl">
            <Image
              src={activeImage}
              alt={`${product.title} modeled`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className={`object-cover ${
                product.category === "panties"
                  ? "object-[center_78%]"
                  : product.category === "bras"
                    ? "object-[center_30%]"
                    : "object-center"
              }`}
            />
          </div>
          <div className="mt-3 grid grid-cols-3 gap-3">
            {product.gallery.map((src) => (
              <button
                key={src}
                onClick={() => setActiveImage(src)}
                className={`relative aspect-[3/4] overflow-hidden rounded-xl border ${
                  activeImage === src ? "border-[#e8d5b5]" : "border-white/10"
                }`}
              >
                <Image
                  src={src}
                  alt={`${product.title} alternate view`}
                  fill
                  className={`object-cover ${
                    product.category === "panties" ? "object-[center_78%]" : "object-center"
                  }`}
                  sizes="20vw"
                />
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="text-xs tracking-[0.2em] uppercase text-[#c6a46a]">{product.style}</p>
          <h1 className="mt-2 font-serif text-4xl">{product.title}</h1>
          <p className="mt-3 text-xl text-[#e8d5b5]">
            {formatPrice(product.price)}
            {product.compareAt ? (
              <span className="ml-3 text-sm text-white/40 line-through">{formatPrice(product.compareAt)}</span>
            ) : null}
          </p>
          {product.badge ? (
            <span className="mt-3 inline-block rounded-full bg-[#9b1c2e] px-3 py-1 text-[10px] tracking-[0.16em] uppercase">
              {product.badge}
            </span>
          ) : null}
          <p className="mt-5 text-sm leading-7 text-[#f6efe6]/75">{product.description}</p>

          <div className="mt-6">
            <p className="mb-2 text-xs tracking-[0.16em] uppercase">Colorway · {product.colorway}</p>
            <div className="flex flex-wrap gap-2">
              {siblings.map((sibling) => (
                <Link
                  key={sibling.sku}
                  href={`/product/${sibling.slug}`}
                  title={sibling.colorway}
                  className={`h-7 w-7 rounded-full border ${
                    sibling.sku === product.sku ? "border-[#e8d5b5]" : "border-white/30"
                  }`}
                  style={{ background: sibling.hex }}
                />
              ))}
            </div>
          </div>

          <div className="mt-6">
            <div className="mb-2 flex items-center justify-between">
              <p className="text-xs tracking-[0.16em] uppercase">Size</p>
              <button onClick={() => setGuideOpen(true)} className="text-xs text-[#e8d5b5] underline">
                Size guide
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((option) => (
                <button
                  key={option}
                  onClick={() => setSize(option)}
                  className={`rounded-md border px-3 py-2 text-xs ${
                    size === option ? "border-[#e8d5b5] bg-white/10" : "border-white/15"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center gap-3">
            <div className="flex items-center rounded-md border border-white/15">
              <button className="px-3 py-2" onClick={() => setQty((value) => Math.max(1, value - 1))}>
                −
              </button>
              <span className="px-3">{qty}</span>
              <button className="px-3 py-2" onClick={() => setQty((value) => value + 1)}>
                +
              </button>
            </div>
            <button
              onClick={() => addItem(product, size, qty)}
              className="flex-1 rounded-md bg-[#9b1c2e] py-3 text-xs tracking-[0.2em] uppercase"
            >
              Add to Bag
            </button>
          </div>

          <dl className="mt-8 grid gap-3 text-sm text-[#f6efe6]/75">
            <div>
              <dt className="text-[#c6a46a]">Fabric</dt>
              <dd>{product.fabric}</dd>
            </div>
            <div>
              <dt className="text-[#c6a46a]">Support & coverage</dt>
              <dd>
                {product.support} · {product.coverage}
              </dd>
            </div>
            <div>
              <dt className="text-[#c6a46a]">Care</dt>
              <dd>{product.care}</dd>
            </div>
            <div>
              <dt className="text-[#c6a46a]">SKU</dt>
              <dd>{product.sku}</dd>
            </div>
          </dl>
        </div>
      </div>

      <section className="mt-16">
        <h2 className="font-serif text-3xl">Complete the Look</h2>
        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
          {recs.map((item) => (
            <ProductCard key={item.sku} product={item} />
          ))}
        </div>
      </section>

      {guideOpen ? (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/60">
          <button className="flex-1" onClick={() => setGuideOpen(false)} aria-label="Close size guide" />
          <aside className="h-full w-full max-w-md overflow-y-auto bg-[#140e12] p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-2xl">Size Guide</h2>
              <button onClick={() => setGuideOpen(false)}>Close</button>
            </div>
            <p className="mt-4 text-sm leading-6 text-[#f6efe6]/75">
              Measure underbust for band and fullest bust for cup. Sister sizes keep cup volume when you change the
              band: 34C ≈ 32D ≈ 36B.
            </p>
            <Link href="/size-guide" className="mt-4 inline-block text-sm text-[#e8d5b5] underline">
              Open the full fit guide
            </Link>
          </aside>
        </div>
      ) : null}
    </div>
  );
}
