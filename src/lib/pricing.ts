import type { Product } from "./catalog";

export type CartLine = {
  sku: string;
  slug: string;
  title: string;
  size: string;
  quantity: number;
  price: number;
  image: string;
  category: Product["category"];
  colorId: string;
  styleSlug: string;
};

export type PricedCart = {
  lines: CartLine[];
  subtotal: number;
  pantyBundleDiscount: number;
  setDiscount: number;
  discount: number;
  shipping: number;
  total: number;
  freeShippingRemaining: number;
  pantyCount: number;
};

const FREE_SHIPPING = 75;
const SHIPPING_FEE = 8;
const PANTY_BUNDLE_SIZE = 5;
const PANTY_BUNDLE_PRICE = 45;

export function priceCart(lines: CartLine[]): PricedCart {
  const subtotal = lines.reduce((sum, line) => sum + line.price * line.quantity, 0);

  const pantyUnits: number[] = [];
  for (const line of lines) {
    if (line.category === "panties") {
      for (let i = 0; i < line.quantity; i += 1) pantyUnits.push(line.price);
    }
  }
  pantyUnits.sort((a, b) => b - a);
  const bundles = Math.floor(pantyUnits.length / PANTY_BUNDLE_SIZE);
  let pantyBundleDiscount = 0;
  for (let b = 0; b < bundles; b += 1) {
    const slice = pantyUnits.slice(b * PANTY_BUNDLE_SIZE, b * PANTY_BUNDLE_SIZE + PANTY_BUNDLE_SIZE);
    const regular = slice.reduce((sum, price) => sum + price, 0);
    pantyBundleDiscount += Math.max(0, regular - PANTY_BUNDLE_PRICE);
  }

  const bras = lines.filter((line) => line.category === "bras");
  const panties = lines.filter((line) => line.category === "panties");
  let setDiscount = 0;
  const usedPanty = new Set<string>();
  for (const bra of bras) {
    const match = panties.find(
      (panty) => panty.colorId === bra.colorId && !usedPanty.has(`${panty.sku}-${panty.size}`),
    );
    if (match) {
      usedPanty.add(`${match.sku}-${match.size}`);
      const pairQty = Math.min(bra.quantity, match.quantity);
      setDiscount += (bra.price + match.price) * pairQty * 0.15;
    }
  }

  const discount = Math.round((pantyBundleDiscount + setDiscount) * 100) / 100;
  const afterDiscount = Math.max(0, subtotal - discount);
  const shipping = afterDiscount >= FREE_SHIPPING || afterDiscount === 0 ? 0 : SHIPPING_FEE;
  return {
    lines,
    subtotal,
    pantyBundleDiscount: Math.round(pantyBundleDiscount * 100) / 100,
    setDiscount: Math.round(setDiscount * 100) / 100,
    discount,
    shipping,
    total: Math.round((afterDiscount + shipping) * 100) / 100,
    freeShippingRemaining: Math.max(0, FREE_SHIPPING - afterDiscount),
    pantyCount: pantyUnits.length,
  };
}
