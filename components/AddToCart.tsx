"use client";

import { useState } from "react";
import { useCart } from "@/components/CartProvider";

export function AddToCart({
  slug,
  withQuantity = false,
  compact = false,
}: {
  slug: string;
  withQuantity?: boolean;
  compact?: boolean;
}) {
  const { add, ready } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  return (
    <div className={compact ? "" : "flex flex-wrap items-center gap-3"}>
      {withQuantity && (
        <div className="inline-flex items-center rounded-full border border-line bg-card">
          <button
            type="button"
            className="px-3 py-2 text-lg leading-none"
            aria-label="Decrease quantity"
            onClick={() => setQty((value) => Math.max(1, value - 1))}
          >
            –
          </button>
          <span className="min-w-6 text-center text-sm tabular-nums">{qty}</span>
          <button
            type="button"
            className="px-3 py-2 text-lg leading-none"
            aria-label="Increase quantity"
            onClick={() => setQty((value) => Math.min(5, value + 1))}
          >
            +
          </button>
        </div>
      )}
      <button
        type="button"
        disabled={!ready}
        onClick={() => {
          add(slug, withQuantity ? qty : 1);
          setAdded(true);
          window.setTimeout(() => setAdded(false), 1400);
        }}
        className={
          compact
            ? "rounded-full border border-ink/15 px-3 py-1.5 text-xs tracking-wide text-ink transition-colors hover:border-clay hover:text-clay disabled:opacity-40"
            : "rounded-full bg-ink px-5 py-3 text-sm text-paper transition-colors hover:bg-clay disabled:opacity-40"
        }
      >
        {added ? "Added" : compact ? "Add" : "Add to cart"}
      </button>
    </div>
  );
}
