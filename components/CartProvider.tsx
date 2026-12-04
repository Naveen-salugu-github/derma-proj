"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { getProduct } from "@/lib/catalog";

const STORAGE_KEY = "solenne-cart-v1";

export type CartLine = { slug: string; qty: number };

type CartContextValue = {
  ready: boolean;
  lines: CartLine[];
  count: number;
  add: (slug: string, qty?: number) => void;
  setQty: (slug: string, qty: number) => void;
  remove: (slug: string) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

function clamp(qty: number) {
  return Math.min(5, Math.max(1, qty));
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CartLine[];
        if (Array.isArray(parsed)) {
          setLines(
            parsed.filter(
              (line) =>
                line &&
                typeof line.slug === "string" &&
                typeof line.qty === "number" &&
                getProduct(line.slug),
            ),
          );
        }
      }
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  }, [lines, ready]);

  const value = useMemo<CartContextValue>(() => {
    return {
      ready,
      lines,
      count: lines.reduce((sum, line) => sum + line.qty, 0),
      add: (slug, qty = 1) => {
        if (!getProduct(slug)) return;
        setLines((current) => {
          const found = current.find((line) => line.slug === slug);
          if (!found) return [...current, { slug, qty: clamp(qty) }];
          return current.map((line) =>
            line.slug === slug ? { ...line, qty: clamp(line.qty + qty) } : line,
          );
        });
      },
      setQty: (slug, qty) => {
        setLines((current) =>
          current.map((line) => (line.slug === slug ? { ...line, qty: clamp(qty) } : line)),
        );
      },
      remove: (slug) => {
        setLines((current) => current.filter((line) => line.slug !== slug));
      },
      clear: () => setLines([]),
    };
  }, [lines, ready]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const value = useContext(CartContext);
  if (!value) throw new Error("useCart must be used within CartProvider");
  return value;
}
