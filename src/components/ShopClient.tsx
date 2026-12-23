"use client";

import { useMemo, useState } from "react";
import { COLORWAYS, PRODUCTS, STYLES, type Category, type Product } from "@/lib/catalog";
import { ProductCard } from "./ProductCard";

const PAGE_SIZE = 24;

export function ShopClient({
  initialCategory,
  hideIntro = false,
}: {
  initialCategory?: Category | "all";
  hideIntro?: boolean;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category | "all">(initialCategory ?? "all");
  const [style, setStyle] = useState("all");
  const [color, setColor] = useState("all");
  const [size, setSize] = useState("all");
  const [maxPrice, setMaxPrice] = useState(140);
  const [sort, setSort] = useState("featured");
  const [visible, setVisible] = useState(PAGE_SIZE);

  const styles = useMemo(() => {
    if (category === "all") return [...STYLES.bras, ...STYLES.panties, ...STYLES.sets];
    return STYLES[category];
  }, [category]);

  const filtered = useMemo(() => {
    let list: Product[] = PRODUCTS.filter((product) => {
      if (category !== "all" && product.category !== category) return false;
      if (style !== "all" && product.styleSlug !== style) return false;
      if (color !== "all" && product.colorId !== color) return false;
      if (size !== "all" && !product.sizes.includes(size)) return false;
      if (product.price > maxPrice) return false;
      if (query) {
        const hay = `${product.title} ${product.style} ${product.colorway} ${product.sku}`.toLowerCase();
        if (!hay.includes(query.toLowerCase())) return false;
      }
      return true;
    });

    list = [...list].sort((a, b) => {
      if (sort === "price-asc") return a.price - b.price;
      if (sort === "price-desc") return b.price - a.price;
      if (sort === "newest") return b.createdAt.localeCompare(a.createdAt);
      if (sort === "bestsellers") return Number(b.bestseller) - Number(a.bestseller);
      return Number(b.featured) - Number(a.featured);
    });
    return list;
  }, [category, style, color, size, maxPrice, query, sort]);

  const shown = filtered.slice(0, visible);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      {hideIntro ? null : (
        <div className="mb-8">
          <p className="text-xs tracking-[0.22em] uppercase text-[#c6a46a]">The Collection</p>
          <h1 className="mt-2 font-serif text-4xl md:text-5xl">Shop Velvet & Vow</h1>
          <p className="mt-3 max-w-2xl text-sm text-[#f6efe6]/70">
            {PRODUCTS.length} variations across bras, panties, and matching sets — each photographed on a model.
          </p>
        </div>
      )}

      <div className="mb-8 grid gap-3 rounded-2xl border border-white/10 bg-[#140e12] p-4 md:grid-cols-3 lg:grid-cols-6">
        <input
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setVisible(PAGE_SIZE);
          }}
          placeholder="Search lace, color, SKU"
          className="rounded-md border border-white/15 bg-black/30 px-3 py-2 text-sm md:col-span-2"
        />
        <select
          value={category}
          onChange={(event) => {
            setCategory(event.target.value as Category | "all");
            setStyle("all");
            setVisible(PAGE_SIZE);
          }}
          className="rounded-md border border-white/15 bg-black/30 px-3 py-2 text-sm"
        >
          <option value="all">All categories</option>
          <option value="bras">Bras</option>
          <option value="panties">Panties</option>
          <option value="sets">Matching Sets</option>
        </select>
        <select
          value={style}
          onChange={(event) => {
            setStyle(event.target.value);
            setVisible(PAGE_SIZE);
          }}
          className="rounded-md border border-white/15 bg-black/30 px-3 py-2 text-sm"
        >
          <option value="all">All styles</option>
          {styles.map((item) => (
            <option key={item.slug} value={item.slug}>
              {item.name}
            </option>
          ))}
        </select>
        <select
          value={size}
          onChange={(event) => {
            setSize(event.target.value);
            setVisible(PAGE_SIZE);
          }}
          className="rounded-md border border-white/15 bg-black/30 px-3 py-2 text-sm"
        >
          <option value="all">All sizes</option>
          {["XS", "S", "M", "L", "XL", "2XL", "3XL", "32B", "34C", "36D", "38DD"].map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <select
          value={sort}
          onChange={(event) => setSort(event.target.value)}
          className="rounded-md border border-white/15 bg-black/30 px-3 py-2 text-sm"
        >
          <option value="featured">Featured</option>
          <option value="bestsellers">Bestsellers</option>
          <option value="price-asc">Price Low–High</option>
          <option value="price-desc">Price High–Low</option>
          <option value="newest">Newest</option>
        </select>
      </div>

      <div className="mb-6 flex flex-wrap items-center gap-2">
        <button
          onClick={() => setColor("all")}
          className={`rounded-full px-3 py-1 text-xs ${color === "all" ? "bg-[#9b1c2e]" : "border border-white/15"}`}
        >
          All colors
        </button>
        {COLORWAYS.map((item) => (
          <button
            key={item.id}
            title={item.name}
            onClick={() => {
              setColor(item.id);
              setVisible(PAGE_SIZE);
            }}
            className={`h-6 w-6 rounded-full border ${color === item.id ? "border-[#e8d5b5]" : "border-white/30"}`}
            style={{ background: item.hex }}
          />
        ))}
        <label className="ml-auto flex items-center gap-2 text-xs text-[#f6efe6]/70">
          Max {maxPrice}
          <input
            type="range"
            min={20}
            max={140}
            value={maxPrice}
            onChange={(event) => setMaxPrice(Number(event.target.value))}
          />
        </label>
      </div>

      <p className="mb-4 text-sm text-[#f6efe6]/65">{filtered.length} variations</p>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {shown.map((product) => (
          <ProductCard key={product.sku} product={product} />
        ))}
      </div>
      {visible < filtered.length ? (
        <div className="mt-8 text-center">
          <button
            onClick={() => setVisible((value) => value + PAGE_SIZE)}
            className="rounded-full border border-[#c6a46a]/50 px-6 py-3 text-xs tracking-[0.18em] uppercase"
          >
            Load More
          </button>
        </div>
      ) : null}
    </div>
  );
}
