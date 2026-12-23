"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Product } from "@/lib/catalog";
import { priceCart, type CartLine, type PricedCart } from "@/lib/pricing";

type StoreContextValue = {
  lines: CartLine[];
  priced: PricedCart;
  bagOpen: boolean;
  setBagOpen: (open: boolean) => void;
  addItem: (product: Product, size: string, quantity?: number) => void;
  updateQty: (sku: string, size: string, quantity: number) => void;
  removeItem: (sku: string, size: string) => void;
  clear: () => void;
};

const StoreContext = createContext<StoreContextValue | null>(null);
const STORAGE_KEY = "velvet-vow-bag";

export function StoreProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setLines(JSON.parse(raw) as CartLine[]);
    } catch {
      setLines([]);
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  }, [lines, ready]);

  const addItem = useCallback((product: Product, size: string, quantity = 1) => {
    setLines((current) => {
      const existing = current.find((line) => line.sku === product.sku && line.size === size);
      if (existing) {
        return current.map((line) =>
          line.sku === product.sku && line.size === size
            ? { ...line, quantity: line.quantity + quantity }
            : line,
        );
      }
      return [
        ...current,
        {
          sku: product.sku,
          slug: product.slug,
          title: product.title,
          size,
          quantity,
          price: product.price,
          image: product.image,
          category: product.category,
          colorId: product.colorId,
          styleSlug: product.styleSlug,
        },
      ];
    });
    setBagOpen(true);
  }, []);

  const updateQty = useCallback((sku: string, size: string, quantity: number) => {
    setLines((current) =>
      current
        .map((line) => (line.sku === sku && line.size === size ? { ...line, quantity } : line))
        .filter((line) => line.quantity > 0),
    );
  }, []);

  const removeItem = useCallback((sku: string, size: string) => {
    setLines((current) => current.filter((line) => !(line.sku === sku && line.size === size)));
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const priced = useMemo(() => priceCart(lines), [lines]);

  const value = useMemo(
    () => ({ lines, priced, bagOpen, setBagOpen, addItem, updateQty, removeItem, clear }),
    [lines, priced, bagOpen, addItem, updateQty, removeItem, clear],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const value = useContext(StoreContext);
  if (!value) throw new Error("useStore must be used within StoreProvider");
  return value;
}
