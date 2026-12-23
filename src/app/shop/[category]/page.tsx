import Image from "next/image";
import { notFound } from "next/navigation";
import { ShopClient } from "@/components/ShopClient";
import { categoryLabel, type Category } from "@/lib/catalog";

const CATEGORIES: Category[] = ["bras", "panties", "sets"];

const BANNERS: Record<Category, { image: string; alt: string; position: string }> = {
  bras: {
    image: "/images/models/black-lace-set.jpg",
    alt: "Model wearing a black lace bra and panty set",
    position: "object-[center_35%]",
  },
  panties: {
    image: "/images/models/crimson-lace-set.jpg",
    alt: "Model wearing a crimson lace bra and panty",
    position: "object-[center_82%]",
  },
  sets: {
    image: "/images/models/black-lace-stockings.jpg",
    alt: "Model wearing a black lace matching set with garters",
    position: "object-[center_72%]",
  },
};

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  if (!CATEGORIES.includes(category as Category)) notFound();
  const key = category as Category;
  const banner = BANNERS[key];
  return (
    <div>
      <section className="relative h-[28rem] overflow-hidden md:h-[34rem]">
        <Image
          src={banner.image}
          alt={banner.alt}
          fill
          priority
          className={`object-cover ${banner.position}`}
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0c090b] via-[#0c090b]/25 to-transparent" />
        <div className="absolute bottom-8 left-0 right-0 mx-auto max-w-7xl px-4">
          <p className="text-xs tracking-[0.22em] uppercase text-[#c6a46a]">Modeled looks</p>
          <h1 className="font-serif text-5xl">{categoryLabel(key)}</h1>
        </div>
      </section>
      <ShopClient initialCategory={key} hideIntro />
    </div>
  );
}
