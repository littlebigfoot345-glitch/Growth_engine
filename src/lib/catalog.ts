export type Category = "bras" | "panties" | "sets";
export type Badge = "Bestseller" | "New" | "21+ Bold" | "Bundle Save";
export type StockStatus = "in_stock" | "low_stock" | "preorder";
export type SizeSystem = "bra" | "alpha";

export type Colorway = {
  id: string;
  name: string;
  hex: string;
};

export type Product = {
  sku: string;
  slug: string;
  title: string;
  category: Category;
  style: string;
  styleSlug: string;
  colorway: string;
  colorId: string;
  hex: string;
  price: number;
  compareAt: number | null;
  fabric: string;
  support: string;
  coverage: string;
  sizes: string[];
  sizeSystem: SizeSystem;
  care: string;
  stock: StockStatus;
  badge: Badge | null;
  image: string;
  gallery: string[];
  description: string;
  featured: boolean;
  bestseller: boolean;
  newest: boolean;
  createdAt: string;
};

export const BRAND = "Velvet & Vow";

export const COLORWAYS: Colorway[] = [
  { id: "midnight-black", name: "Midnight Black", hex: "#141014" },
  { id: "crimson-red", name: "Crimson Red", hex: "#9b1c2e" },
  { id: "deep-burgundy", name: "Deep Burgundy", hex: "#6b1d2a" },
  { id: "champagne-ivory", name: "Champagne Ivory", hex: "#f3e6d0" },
  { id: "emerald-velvet", name: "Emerald Velvet", hex: "#1f5a45" },
  { id: "blush-rose", name: "Blush Rose", hex: "#e4a0ae" },
  { id: "sapphire-dusk", name: "Sapphire Dusk", hex: "#1e3a6e" },
  { id: "plum-orchid", name: "Plum Orchid", hex: "#6d3a6e" },
  { id: "espresso-noir", name: "Espresso Noir", hex: "#3b2a24" },
  { id: "ruby-satin", name: "Ruby Satin", hex: "#b4233a" },
  { id: "pearl-sheer", name: "Pearl Sheer", hex: "#f7f1ea" },
];

const CORE_COLORS = COLORWAYS.slice(0, 8);

type PhotoPools = Record<Category, string[]>;

const PHOTO_POOLS: Record<string, PhotoPools> = {
  "Midnight Black": {
    bras: [
      "/images/models/black-lace-garter.jpg",
      "/images/models/black-strappy-bra.jpg",
      "/images/models/black-demi-bra.jpg",
      "/images/models/black-lace-bralette.jpg",
      "/images/models/black-lace-editorial.jpg",
      "/images/models/black-lace-classic.jpg",
      "/images/models/black-lace-set.jpg",
      "/images/models/black-lace-portrait.jpg",
      "/images/models/black-lace-studio.jpg",
    ],
    panties: [
      "/images/models/black-lace-panty.jpg",
      "/images/models/black-panty-closeup.jpg",
      "/images/models/black-lace-set.jpg",
      "/images/models/black-lace-classic.jpg",
      "/images/models/black-lace-stockings.jpg",
      "/images/models/black-lace-garter.jpg",
      "/images/models/black-lace-heels.jpg",
    ],
    sets: [
      "/images/models/black-lace-stockings.jpg",
      "/images/models/black-lace-set.jpg",
      "/images/models/black-lace-bodysuit.jpg",
      "/images/models/black-lace-classic.jpg",
      "/images/models/black-embroidered-bodysuit.jpg",
      "/images/models/black-lace-back.jpg",
      "/images/models/black-lace-balcony.jpg",
      "/images/models/black-lace-heels.jpg",
    ],
  },
  "Crimson Red": {
    bras: [
      "/images/models/crimson-lace-set.jpg",
      "/images/models/crimson-lace-portrait.jpg",
      "/images/models/crimson-lace-teddy.jpg",
      "/images/models/ruby-lace-standing.jpg",
    ],
    panties: [
      "/images/models/crimson-lace-set.jpg",
      "/images/models/crimson-lace-recline.jpg",
      "/images/models/crimson-lace-teddy.jpg",
      "/images/models/ruby-lace-armchair.jpg",
    ],
    sets: [
      "/images/models/crimson-lace-set.jpg",
      "/images/models/crimson-lace-bodysuit.jpg",
      "/images/models/crimson-bodysuit-window.jpg",
      "/images/models/crimson-lace-teddy.jpg",
      "/images/models/crimson-lace-recline.jpg",
      "/images/models/ruby-lace-bodysuit.jpg",
      "/images/models/ruby-lace-moody.jpg",
    ],
  },
  "Deep Burgundy": {
    bras: [
      "/images/models/burgundy-corset.jpg",
      "/images/models/burgundy-lace-bodysuit.jpg",
      "/images/models/burgundy-corset-straps.jpg",
      "/images/models/burgundy-corset-standing.jpg",
    ],
    panties: [
      "/images/models/burgundy-lace-bodysuit.jpg",
      "/images/models/burgundy-lace-chair.jpg",
      "/images/models/burgundy-lace-standing.jpg",
    ],
    sets: [
      "/images/models/burgundy-lace-bodysuit.jpg",
      "/images/models/burgundy-corset.jpg",
      "/images/models/burgundy-lace-chair.jpg",
      "/images/models/burgundy-lace-standing.jpg",
      "/images/models/burgundy-corset-standing.jpg",
    ],
  },
  "Champagne Ivory": {
    bras: [
      "/images/models/ivory-lace-set.jpg",
      "/images/models/ivory-bustier-set.jpg",
      "/images/models/ivory-lace-portrait.jpg",
      "/images/models/ivory-lace-profile.jpg",
      "/images/models/champagne-lace-profile.jpg",
      "/images/models/champagne-studio-portrait.jpg",
    ],
    panties: [
      "/images/models/ivory-lace-set.jpg",
      "/images/models/ivory-studio-set.jpg",
      "/images/models/ivory-bustier-set.jpg",
      "/images/models/champagne-lace-standing.jpg",
      "/images/models/champagne-window-lace.jpg",
    ],
    sets: [
      "/images/models/ivory-lace-set.jpg",
      "/images/models/ivory-studio-set.jpg",
      "/images/models/ivory-bustier-set.jpg",
      "/images/models/ivory-lace-lookback.jpg",
      "/images/models/champagne-bathroom-set.jpg",
      "/images/models/champagne-window-lace.jpg",
    ],
  },
  "Emerald Velvet": {
    bras: [
      "/images/models/emerald-lace-lilies.jpg",
      "/images/models/emerald-lace-flowers.jpg",
      "/images/models/emerald-lace-close.jpg",
    ],
    panties: [
      "/images/models/emerald-lace-outdoor.jpg",
      "/images/models/emerald-lace-flowers.jpg",
      "/images/models/emerald-lace-lilies.jpg",
    ],
    sets: [
      "/images/models/emerald-lace-outdoor.jpg",
      "/images/models/emerald-lace-lilies.jpg",
      "/images/models/emerald-lace-flowers.jpg",
    ],
  },
  "Blush Rose": {
    bras: [
      "/images/models/blush-lace-set.jpg",
      "/images/models/blush-studio.jpg",
      "/images/models/blush-lace-sofa.jpg",
      "/images/models/blush-lace-cushion.jpg",
    ],
    panties: [
      "/images/models/blush-lace-set.jpg",
      "/images/models/blush-lace-recline.jpg",
      "/images/models/blush-satin-bed.jpg",
    ],
    sets: [
      "/images/models/blush-lace-set.jpg",
      "/images/models/blush-studio.jpg",
      "/images/models/blush-lace-recline.jpg",
      "/images/models/blush-satin-bed.jpg",
      "/images/models/blush-lace-sofa.jpg",
    ],
  },
  "Sapphire Dusk": {
    bras: [
      "/images/models/sapphire-lace-standing.jpg",
      "/images/models/sapphire-lace-set.jpg",
      "/images/models/sapphire-lace-bra.jpg",
    ],
    panties: [
      "/images/models/sapphire-lace-standing.jpg",
      "/images/models/sapphire-lace-towel.jpg",
      "/images/models/sapphire-lace-bathroom.jpg",
    ],
    sets: [
      "/images/models/sapphire-lace-standing.jpg",
      "/images/models/sapphire-lace-set.jpg",
      "/images/models/sapphire-lace-mirror.jpg",
      "/images/models/sapphire-lace-bathroom.jpg",
    ],
  },
  "Plum Orchid": {
    bras: [
      "/images/models/plum-lace-set.jpg",
      "/images/models/plum-lace-kneeling.jpg",
      "/images/models/plum-lace-bed.jpg",
    ],
    panties: [
      "/images/models/plum-lace-set.jpg",
      "/images/models/plum-lace-bodysuit.jpg",
      "/images/models/plum-lace-kneeling.jpg",
    ],
    sets: [
      "/images/models/plum-lace-set.jpg",
      "/images/models/plum-lace-bodysuit.jpg",
      "/images/models/plum-lace-kneeling.jpg",
      "/images/models/plum-lace-bed.jpg",
    ],
  },
  "Espresso Noir": {
    bras: [
      "/images/models/black-lace-classic.jpg",
      "/images/models/black-lace-editorial.jpg",
      "/images/models/espresso-lace-bodysuit.jpg",
      "/images/models/espresso-lace-rug.jpg",
    ],
    panties: [
      "/images/models/black-lace-panty.jpg",
      "/images/models/espresso-lace-bodysuit.jpg",
      "/images/models/black-lace-classic.jpg",
      "/images/models/espresso-lace-rug.jpg",
    ],
    sets: [
      "/images/models/espresso-lace-bodysuit.jpg",
      "/images/models/espresso-sheer-bodysuit.jpg",
      "/images/models/black-lace-classic.jpg",
      "/images/models/espresso-lace-rug.jpg",
    ],
  },
  "Ruby Satin": {
    bras: [
      "/images/models/ruby-lace-standing.jpg",
      "/images/models/crimson-lace-portrait.jpg",
      "/images/models/ruby-lace-armchair.jpg",
    ],
    panties: [
      "/images/models/crimson-lace-set.jpg",
      "/images/models/crimson-lace-recline.jpg",
      "/images/models/ruby-lace-standing.jpg",
    ],
    sets: [
      "/images/models/ruby-lace-bodysuit.jpg",
      "/images/models/ruby-lace-moody.jpg",
      "/images/models/crimson-lace-teddy.jpg",
      "/images/models/ruby-lace-armchair.jpg",
    ],
  },
  "Pearl Sheer": {
    bras: [
      "/images/models/ivory-lace-set.jpg",
      "/images/models/ivory-studio-set.jpg",
      "/images/models/pearl-sheer-bodysuit.jpg",
    ],
    panties: [
      "/images/models/ivory-lace-set.jpg",
      "/images/models/ivory-studio-set.jpg",
      "/images/models/pearl-sheer-lookback.jpg",
    ],
    sets: [
      "/images/models/pearl-sheer-bodysuit.jpg",
      "/images/models/pearl-sheer-lookback.jpg",
      "/images/models/ivory-lace-set.jpg",
      "/images/models/pearl-lace-robe.jpg",
    ],
  },
};

const BRA_STYLES = [
  { name: "Push-Up Lace", slug: "push-up-lace", support: "Push-up lift", coverage: "Full cup", price: 68, fabric: "Floral lace overlay, recycled nylon, silk-touch lining" },
  { name: "Balconette", slug: "balconette", support: "Balconette lift", coverage: "Open neckline", price: 64, fabric: "Scalloped lace, power mesh wings, satin straps" },
  { name: "Deep Plunge", slug: "deep-plunge", support: "Plunge support", coverage: "Low center gore", price: 72, fabric: "Stretch lace, Italian tulle, bonded edges" },
  { name: "Unlined Sheer Mesh", slug: "unlined-sheer-mesh", support: "Light unlined", coverage: "Sheer cup", price: 58, fabric: "Sheer mesh, embroidered lace, no padding" },
  { name: "Strappy Cage", slug: "strappy-cage", support: "Medium support", coverage: "Open cage", price: 62, fabric: "Velvet-touch straps, lace cups, gold-tone hardware" },
  { name: "Scalloped Lace Bralette", slug: "scalloped-lace-bralette", support: "Soft wireless", coverage: "Bralette", price: 48, fabric: "Scalloped lace, stretch lining, adjustable straps" },
  { name: "Bustier & Corset", slug: "bustier-corset", support: "Structured cinch", coverage: "Longline", price: 98, fabric: "Boned lace, satin panels, hook-and-eye back" },
  { name: "Demi Underwire", slug: "demi-underwire", support: "Underwire demi", coverage: "Half cup", price: 66, fabric: "Demi lace cups, microfiber band, coated wire" },
  { name: "Front-Clasp Racerback", slug: "front-clasp-racerback", support: "Everyday support", coverage: "Full cup", price: 54, fabric: "Smooth lace, racerback mesh, front clasp" },
  { name: "Strapless Lace", slug: "strapless-lace", support: "Strapless grip", coverage: "Bandeau-balconette", price: 74, fabric: "Grip lace, silicone edge, removable straps" },
];

const PANTY_STYLES = [
  { name: "Scalloped Lace Thong", slug: "scalloped-lace-thong", support: "Minimal", coverage: "Thong", price: 22, fabric: "Scalloped lace, cotton gusset" },
  { name: "Strappy G-String", slug: "strappy-g-string", support: "Minimal", coverage: "G-string", price: 24, fabric: "Lace front, strappy back, gold rings" },
  { name: "Cheeky Lace", slug: "cheeky-lace", support: "Light", coverage: "Cheeky", price: 26, fabric: "Floral lace, stretch waist, cotton gusset" },
  { name: "Brazilian Cut", slug: "brazilian-cut", support: "Light", coverage: "Brazilian", price: 26, fabric: "Lace and mesh, mid-rise, no-show edges" },
  { name: "High-Waist Lace Brief", slug: "high-waist-lace-brief", support: "Smoothing", coverage: "Full brief", price: 32, fabric: "High-waist lace, power mesh lining" },
  { name: "Sheer Mesh Hipster", slug: "sheer-mesh-hipster", support: "Light", coverage: "Hipster", price: 24, fabric: "Sheer mesh, lace trim, cotton gusset" },
  { name: "Tie-Side Lace Bikini", slug: "tie-side-lace-bikini", support: "Light", coverage: "Bikini", price: 28, fabric: "Lace bikini, satin ties, adjustable sides" },
  { name: "Satin & Lace Boyshort", slug: "satin-lace-boyshort", support: "Smoothing", coverage: "Boyshort", price: 30, fabric: "Satin body, lace legs, soft waistband" },
  { name: "Cutout Strappy Cheeky", slug: "cutout-strappy-cheeky", support: "Minimal", coverage: "Cheeky cutout", price: 28, fabric: "Lace cheeky, cutout straps, gold hardware" },
  { name: "Velvet Trim Thong", slug: "velvet-trim-thong", support: "Minimal", coverage: "Thong", price: 24, fabric: "Lace thong, velvet trim, cotton gusset" },
];

const SET_STYLES = [
  { name: "2-Piece Bra & Panty Set", slug: "two-piece-set", support: "Matched support", coverage: "Bra and panty", price: 88, fabric: "Coordinated lace bra and panty, silk-touch lining" },
  { name: "3-Piece Garter Belt Set", slug: "garter-set", support: "Statement support", coverage: "Bra, panty, garter", price: 128, fabric: "Lace bra, thong, and garter belt with gold clips" },
  { name: "Sheer Lace Bodysuit & Teddy", slug: "bodysuit-teddy", support: "Sculpting", coverage: "Bodysuit", price: 108, fabric: "Sheer lace teddy, snap gusset, adjustable straps" },
];

const BRA_BANDS = ["30", "32", "34", "36", "38", "40", "42"];
const BRA_CUPS = ["A", "B", "C", "D", "DD", "DDD"];
const ALPHA_SIZES = ["XS", "S", "M", "L", "XL", "2XL", "3XL"];

export const BRA_SIZES = BRA_BANDS.flatMap((band) => BRA_CUPS.map((cup) => `${band}${cup}`));
export const PANTY_SIZES = ALPHA_SIZES;

function slugify(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function pickPhotos(category: Category, colorName: string, index: number) {
  const pools = PHOTO_POOLS[colorName] ?? PHOTO_POOLS["Midnight Black"];
  const pool = pools[category];
  const image = pool[index % pool.length];
  const gallery = [image, pool[(index + 1) % pool.length], pool[(index + 2) % pool.length]].filter(
    (src, i, arr) => arr.indexOf(src) === i,
  );
  return { image, gallery };
}

function badgeFor(index: number, category: Category): Badge | null {
  if (index % 11 === 0) return "Bestseller";
  if (index % 9 === 0) return "New";
  if (index % 13 === 0) return "21+ Bold";
  if (category === "sets" || index % 7 === 0) return "Bundle Save";
  return null;
}

function stockFor(index: number): StockStatus {
  if (index % 17 === 0) return "preorder";
  if (index % 8 === 0) return "low_stock";
  return "in_stock";
}

function buildProducts(): Product[] {
  const products: Product[] = [];
  let n = 0;

  for (const style of BRA_STYLES) {
    for (const color of CORE_COLORS) {
      const photos = pickPhotos("bras", color.name, n);
      const wireless = style.slug.includes("bralette");
      const price = style.price + (color.id === "emerald-velvet" || color.id === "sapphire-dusk" ? 4 : 0);
      products.push({
        sku: `VV-BRA-${style.slug.slice(0, 6).toUpperCase()}-${color.id.slice(0, 3).toUpperCase()}-${String(n + 1).padStart(3, "0")}`,
        slug: `${color.id}-${style.slug}-bra`,
        title: `${color.name} ${style.name} Bra`,
        category: "bras",
        style: style.name,
        styleSlug: style.slug,
        colorway: color.name,
        colorId: color.id,
        hex: color.hex,
        price,
        compareAt: n % 4 === 0 ? price + 16 : null,
        fabric: style.fabric,
        support: style.support,
        coverage: style.coverage,
        sizes: wireless ? ALPHA_SIZES : BRA_SIZES,
        sizeSystem: wireless ? "alpha" : "bra",
        care: "Hand wash cold, lay flat to dry. Do not bleach or tumble dry.",
        stock: stockFor(n),
        badge: badgeFor(n, "bras"),
        image: photos.image,
        gallery: photos.gallery,
        description: `${style.name} in ${color.name}. ${style.support} with ${style.coverage.toLowerCase()} coverage, cut for evening and everyday wear.`,
        featured: n % 6 === 0,
        bestseller: n % 11 === 0,
        newest: n % 9 === 0,
        createdAt: `2026-${String((n % 12) + 1).padStart(2, "0")}-12`,
      });
      n += 1;
    }
  }

  for (const style of PANTY_STYLES) {
    for (const color of CORE_COLORS) {
      const photos = pickPhotos("panties", color.name, n + 3);
      const price = style.price;
      products.push({
        sku: `VV-PTY-${style.slug.slice(0, 6).toUpperCase()}-${color.id.slice(0, 3).toUpperCase()}-${String(n + 1).padStart(3, "0")}`,
        slug: `${color.id}-${style.slug}-panty`,
        title: `${color.name} ${style.name}`,
        category: "panties",
        style: style.name,
        styleSlug: style.slug,
        colorway: color.name,
        colorId: color.id,
        hex: color.hex,
        price,
        compareAt: n % 5 === 0 ? price + 8 : null,
        fabric: style.fabric,
        support: style.support,
        coverage: style.coverage,
        sizes: PANTY_SIZES,
        sizeSystem: "alpha",
        care: "Hand wash cold, lay flat to dry. Wash darks separately.",
        stock: stockFor(n),
        badge: badgeFor(n, "panties"),
        image: photos.image,
        gallery: photos.gallery,
        description: `${style.name} in ${color.name}. Mix-and-match lace with ${style.coverage.toLowerCase()} coverage.`,
        featured: n % 7 === 0,
        bestseller: n % 11 === 0,
        newest: n % 9 === 0,
        createdAt: `2026-${String((n % 12) + 1).padStart(2, "0")}-18`,
      });
      n += 1;
    }
  }

  for (const style of SET_STYLES) {
    for (const color of COLORWAYS) {
      const photos = pickPhotos("sets", color.name, n + 1);
      const price = style.price + (color.id === "ruby-satin" ? 6 : 0);
      const alpha = style.slug === "bodysuit-teddy";
      products.push({
        sku: `VV-SET-${style.slug.slice(0, 6).toUpperCase()}-${color.id.slice(0, 3).toUpperCase()}-${String(n + 1).padStart(3, "0")}`,
        slug: `${color.id}-${style.slug}`,
        title: `${color.name} ${style.name}`,
        category: "sets",
        style: style.name,
        styleSlug: style.slug,
        colorway: color.name,
        colorId: color.id,
        hex: color.hex,
        price,
        compareAt: price + 22,
        fabric: style.fabric,
        support: style.support,
        coverage: style.coverage,
        sizes: alpha ? ALPHA_SIZES : BRA_SIZES,
        sizeSystem: alpha ? "alpha" : "bra",
        care: "Hand wash cold, lay flat to dry. Store flat to protect lace.",
        stock: stockFor(n),
        badge: badgeFor(n, "sets"),
        image: photos.image,
        gallery: photos.gallery,
        description: `${style.name} in ${color.name}. A complete look with matching lace, designed to be worn together.`,
        featured: true,
        bestseller: n % 5 === 0,
        newest: n % 4 === 0,
        createdAt: `2026-${String((n % 12) + 1).padStart(2, "0")}-22`,
      });
      n += 1;
    }
  }

  return products;
}

export const PRODUCTS = buildProducts();

export const STYLES = {
  bras: BRA_STYLES,
  panties: PANTY_STYLES,
  sets: SET_STYLES,
};

export function getProduct(slug: string) {
  return PRODUCTS.find((product) => product.slug === slug) ?? null;
}

export function siblingsFor(product: Product) {
  return PRODUCTS.filter(
    (item) => item.category === product.category && item.styleSlug === product.styleSlug,
  );
}

export function completeTheLook(product: Product) {
  const opposite: Category = product.category === "bras" ? "panties" : "bras";
  return PRODUCTS.filter(
    (item) => item.colorId === product.colorId && item.category === (product.category === "sets" ? "bras" : opposite),
  ).slice(0, 4);
}

export function formatPrice(value: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);
}

export function categoryLabel(category: Category) {
  if (category === "bras") return "Bras";
  if (category === "panties") return "Panties";
  return "Matching Sets";
}

export { slugify };
