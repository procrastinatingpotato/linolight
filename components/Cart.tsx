"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getProduct, type Product } from "@/lib/products";
import { site } from "@/lib/site";

export type Line = { slug: string; variant?: string; qty: number };
export type FullLine = Line & { product: Product; key: string; variantName?: string };

type Cart = {
  lines: FullLine[];
  count: number;
  subtotal: number;
  shipping: number;
  total: number;
  open: boolean;
  setOpen: (o: boolean) => void;
  add: (slug: string, variant: string | undefined, qty: number) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
};

const CartContext = createContext<Cart | null>(null);
const KEY = "lino-light-bag-v1";
const lineKey = (l: Line) => `${l.slug}${l.variant ? `:${l.variant}` : ""}`;

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [raw, setRaw] = useState<Line[]>([]);
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(KEY);
      if (saved) setRaw(JSON.parse(saved));
    } catch {
      /* storage unavailable: start with an empty bag */
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      window.localStorage.setItem(KEY, JSON.stringify(raw));
    } catch {
      /* ignore */
    }
  }, [raw, loaded]);

  const add = useCallback((slug: string, variant: string | undefined, qty: number) => {
    setRaw((prev) => {
      const k = lineKey({ slug, variant, qty });
      const found = prev.find((l) => lineKey(l) === k);
      if (found) return prev.map((l) => (lineKey(l) === k ? { ...l, qty: Math.min(10, l.qty + qty) } : l));
      return [...prev, { slug, variant, qty }];
    });
    setOpen(true);
  }, []);

  const setQty = useCallback((key: string, qty: number) => {
    setRaw((prev) =>
      qty <= 0 ? prev.filter((l) => lineKey(l) !== key) : prev.map((l) => (lineKey(l) === key ? { ...l, qty: Math.min(10, qty) } : l)),
    );
  }, []);

  const remove = useCallback((key: string) => setRaw((prev) => prev.filter((l) => lineKey(l) !== key)), []);
  const clear = useCallback(() => setRaw([]), []);

  const value = useMemo<Cart>(() => {
    const lines: FullLine[] = raw.flatMap((l) => {
      const product = getProduct(l.slug);
      if (!product) return [];
      const variantName = product.variants?.find((v) => v.id === l.variant)?.name;
      return [{ ...l, product, key: lineKey(l), variantName }];
    });
    const count = lines.reduce((n, l) => n + l.qty, 0);
    const subtotal = lines.reduce((n, l) => n + l.qty * l.product.price, 0);
    const shipping = subtotal === 0 || subtotal > site.freeShippingAbove ? 0 : site.flatShipping;
    return { lines, count, subtotal, shipping, total: subtotal + shipping, open, setOpen, add, setQty, remove, clear };
  }, [raw, open, add, setQty, remove, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const c = useContext(CartContext);
  if (!c) throw new Error("useCart must be used inside CartProvider");
  return c;
}
