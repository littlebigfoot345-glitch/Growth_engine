import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { PRODUCTS, formatPrice } from "@/lib/catalog";

const CATEGORIES = [
  { href: "/shop/bras", label: "Bras", image: "/images/models/black-lace-set.jpg" },
  { href: "/shop/panties", label: "Panties", image: "/images/models/crimson-lace-set.jpg" },
  { href: "/shop/sets", label: "Matching Sets", image: "/images/models/black-lace-stockings.jpg" },
  { href: "/shop?sort=newest", label: "New Arrivals", image: "/images/models/sapphire-lace-standing.jpg" },
];

export default function HomePage() {
  const bestsellers = PRODUCTS.filter((product) => product.bestseller).slice(0, 8);
  const pairBra = PRODUCTS.find((product) => product.slug === "midnight-black-push-up-lace-bra");
  const pairPanty = PRODUCTS.find((product) => product.slug === "midnight-black-scalloped-lace-thong-panty");

  return (
    <div>
      <section className="relative min-h-[78vh] overflow-hidden">
        <Image
          src="/images/models/crimson-lace-bodysuit.jpg"
          alt="Model wearing a crimson lace bodysuit"
          fill
          priority
          className="object-cover object-[center_18%]"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0c090b]/88 via-[#0c090b]/35 to-transparent" />
        <div className="relative mx-auto flex min-h-[78vh] max-w-7xl flex-col justify-end px-4 py-16 md:justify-center">
          <p className="text-xs tracking-[0.28em] uppercase text-[#c6a46a]">The Midnight Collection</p>
          <h1 className="mt-4 max-w-xl font-serif text-5xl leading-tight md:text-7xl">
            Lace that stays after the lights go down.
          </h1>
          <p className="mt-4 max-w-lg text-sm leading-7 text-[#f6efe6]/80">
            Bras, panties, and matching sets in eleven colorways — photographed on models, cut for a precise fit.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/shop/bras" className="rounded-full bg-[#9b1c2e] px-6 py-3 text-xs tracking-[0.18em] uppercase">
              Shop Bras
            </Link>
            <Link href="/shop/panties" className="rounded-full border border-[#e8d5b5]/50 px-6 py-3 text-xs tracking-[0.18em] uppercase">
              Shop Panties
            </Link>
            <Link href="/shop/sets" className="rounded-full border border-[#e8d5b5]/50 px-6 py-3 text-xs tracking-[0.18em] uppercase">
              Shop Sets
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-4 px-4 py-14 md:grid-cols-4">
        {CATEGORIES.map((item) => (
          <Link key={item.href} href={item.href} className="group relative aspect-[3/4] overflow-hidden rounded-2xl">
            <Image src={item.image} alt={`${item.label} modeled`} fill className="object-cover transition group-hover:scale-105" sizes="25vw" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
            <span className="absolute bottom-4 left-4 font-serif text-2xl">{item.label}</span>
          </Link>
        ))}
      </section>

      <section className="mx-auto max-w-7xl px-4 py-6">
        <div className="mb-6 flex items-end justify-between">
          <h2 className="font-serif text-4xl">Bestsellers</h2>
          <Link href="/shop" className="text-xs tracking-[0.18em] uppercase text-[#e8d5b5]">
            View all
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {bestsellers.map((product) => (
            <ProductCard key={product.sku} product={product} />
          ))}
        </div>
      </section>

      {pairBra && pairPanty ? (
        <section className="mx-auto mt-10 grid max-w-7xl gap-6 px-4 md:grid-cols-2">
          <div className="relative min-h-[360px] overflow-hidden rounded-3xl">
            <Image
              src="/images/models/black-lace-set.jpg"
              alt="Model wearing a black lace matching set"
              fill
              className="object-cover"
              sizes="50vw"
            />
          </div>
          <div className="flex flex-col justify-center rounded-3xl border border-white/10 bg-[#140e12] p-8">
            <p className="text-xs tracking-[0.2em] uppercase text-[#c6a46a]">Complete the Set</p>
            <h2 className="mt-3 font-serif text-4xl">Build a 2-piece and save 15%</h2>
            <p className="mt-3 text-sm leading-7 text-[#f6efe6]/75">
              Pair {pairBra.title} with {pairPanty.title}. The discount applies automatically in your bag.
            </p>
            <p className="mt-4 text-[#e8d5b5]">
              {formatPrice(pairBra.price)} + {formatPrice(pairPanty.price)}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href={`/product/${pairBra.slug}`} className="rounded-full bg-[#9b1c2e] px-5 py-3 text-xs tracking-[0.16em] uppercase">
                Shop the bra
              </Link>
              <Link href={`/product/${pairPanty.slug}`} className="rounded-full border border-white/20 px-5 py-3 text-xs tracking-[0.16em] uppercase">
                Shop the panty
              </Link>
            </div>
          </div>
        </section>
      ) : null}

      <section className="mx-auto mt-14 max-w-7xl px-4">
        <div className="grid overflow-hidden rounded-3xl border border-white/10 md:grid-cols-2">
          <div className="relative min-h-[320px]">
            <Image
              src="/images/models/blush-lace-set.jpg"
              alt="Model wearing blush lace lingerie"
              fill
              className="object-cover"
              sizes="50vw"
            />
          </div>
          <div className="bg-[#6b1d2a] p-8 md:p-12">
            <p className="text-xs tracking-[0.2em] uppercase text-[#e8d5b5]">Mix & Match</p>
            <h2 className="mt-3 font-serif text-4xl">5 panties for $45</h2>
            <p className="mt-3 text-sm leading-7 text-[#f6efe6]/85">
              Choose any five panties across colorways and cuts. The bundle price applies in the bag, and free discreet
              shipping starts at $75.
            </p>
            <Link href="/shop/panties" className="mt-6 inline-block rounded-full bg-[#0c090b] px-6 py-3 text-xs tracking-[0.18em] uppercase">
              Shop panties
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-14 max-w-7xl px-4">
        <div className="rounded-3xl border border-white/10 bg-[#140e12] p-8 md:flex md:items-center md:justify-between">
          <div>
            <h2 className="font-serif text-3xl">Fit, measured properly</h2>
            <p className="mt-2 max-w-xl text-sm text-[#f6efe6]/70">
              Band, cup, sister sizing, and alpha sizes for bralettes, panties, and bodysuits.
            </p>
          </div>
          <Link href="/size-guide" className="mt-4 inline-block rounded-full border border-[#c6a46a]/50 px-6 py-3 text-xs tracking-[0.18em] uppercase md:mt-0">
            Open size guide
          </Link>
        </div>
      </section>
    </div>
  );
}
