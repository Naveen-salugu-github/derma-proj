"use client";

import Link from "next/link";
import { useCart } from "@/components/CartProvider";
import { Container } from "@/components/Container";
import { toneWash, Vessel } from "@/components/Vessel";
import { getProduct } from "@/lib/catalog";
import { formatINR, shippingFor } from "@/lib/format";
import { site } from "@/lib/site";

export function CartView() {
  const { lines, ready, setQty, remove } = useCart();
  const detailed = lines
    .map((line) => {
      const product = getProduct(line.slug);
      return product ? { ...line, product } : null;
    })
    .filter((line): line is NonNullable<typeof line> => Boolean(line));

  const subtotal = detailed.reduce((sum, line) => sum + line.product.price * line.qty, 0);
  const shipping = shippingFor(subtotal);
  const total = subtotal + shipping;
  const remaining = Math.max(0, site.freeShippingOver - subtotal);

  if (!ready) {
    return (
      <Container className="py-16">
        <p className="text-muted">Opening your cart…</p>
      </Container>
    );
  }

  return (
    <Container className="py-12 sm:py-16">
      <p className="text-[11px] uppercase tracking-[0.18em] text-clay">Cart</p>
      <h1 className="mt-2 font-serif text-4xl tracking-tight sm:text-5xl">Your cart</h1>

      {detailed.length === 0 ? (
        <div className="mt-10 max-w-lg">
          <p className="text-muted">Nothing here yet. Start from a concern, or look through the cabinet.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/concerns" className="rounded-full bg-ink px-5 py-3 text-sm text-paper">
              Browse concerns
            </Link>
            <Link href="/shop" className="rounded-full border border-line px-5 py-3 text-sm">
              Shop all
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-10 grid gap-10 lg:grid-cols-[1.4fr_0.8fr]">
          <ul className="divide-y divide-line border-y border-line">
            {detailed.map((line) => (
              <li key={line.slug} className="flex gap-4 py-5">
                <Link
                  href={`/products/${line.product.slug}`}
                  className="grid h-24 w-20 shrink-0 place-items-center rounded-2xl"
                  style={{ backgroundColor: toneWash[line.product.tone] }}
                >
                  <Vessel tone={line.product.tone} vessel={line.product.vessel} className="h-20 w-16" />
                </Link>
                <div className="flex flex-1 flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <Link href={`/products/${line.product.slug}`} className="font-serif text-xl">
                        {line.product.name}
                      </Link>
                      <p className="text-sm text-muted">
                        {line.product.type} · {line.product.size}
                      </p>
                    </div>
                    <p className="tabular-nums">{formatINR(line.product.price * line.qty)}</p>
                  </div>
                  <div className="mt-3 flex items-center gap-4">
                    <div className="inline-flex items-center rounded-full border border-line">
                      <button
                        type="button"
                        className="px-3 py-1.5"
                        aria-label={`Decrease ${line.product.name}`}
                        onClick={() =>
                          line.qty <= 1 ? remove(line.slug) : setQty(line.slug, line.qty - 1)
                        }
                      >
                        –
                      </button>
                      <span className="min-w-5 text-center text-sm tabular-nums">{line.qty}</span>
                      <button
                        type="button"
                        className="px-3 py-1.5"
                        aria-label={`Increase ${line.product.name}`}
                        onClick={() => setQty(line.slug, line.qty + 1)}
                      >
                        +
                      </button>
                    </div>
                    <button type="button" className="text-sm text-muted hover:text-clay" onClick={() => remove(line.slug)}>
                      Remove
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <aside className="h-fit rounded-[1.4rem] bg-card p-6">
            <h2 className="font-serif text-2xl">Summary</h2>
            <dl className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted">Subtotal</dt>
                <dd className="tabular-nums">{formatINR(subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">Shipping</dt>
                <dd className="tabular-nums">{shipping === 0 ? "Free" : formatINR(shipping)}</dd>
              </div>
              <div className="flex justify-between border-t border-line pt-3 text-base">
                <dt>Total</dt>
                <dd className="tabular-nums">{formatINR(total)}</dd>
              </div>
            </dl>
            <p className="mt-3 text-sm text-muted">
              {remaining > 0
                ? `Add ${formatINR(remaining)} for complimentary shipping on this preview.`
                : "Complimentary shipping applies to this preview order."}
            </p>
            {site.preview && (
              <p className="mt-3 text-sm leading-relaxed text-moss">
                This preview does not take payment and does not ship a parcel.
              </p>
            )}
            <Link
              href="/checkout"
              className="mt-5 block rounded-full bg-ink px-5 py-3 text-center text-sm text-paper hover:bg-clay"
            >
              Continue
            </Link>
          </aside>
        </div>
      )}
    </Container>
  );
}
