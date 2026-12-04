"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Container } from "@/components/Container";
import { formatINR } from "@/lib/format";
import { ORDER_KEY, type PreviewOrder } from "@/lib/order";
import { site } from "@/lib/site";

export function OrderSuccess() {
  const [order, setOrder] = useState<PreviewOrder | null | undefined>(undefined);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(ORDER_KEY);
      setOrder(raw ? (JSON.parse(raw) as PreviewOrder) : null);
    } catch {
      setOrder(null);
    }
  }, []);

  if (order === undefined) {
    return (
      <Container className="py-16">
        <p className="text-muted">Loading the confirmation…</p>
      </Container>
    );
  }

  if (!order) {
    return (
      <Container className="py-16">
        <h1 className="font-serif text-4xl">No recent order</h1>
        <p className="mt-3 max-w-md text-muted">
          Preview orders stay in this browser only. Start again from the shop if you want to walk through checkout.
        </p>
        <Link href="/shop" className="mt-6 inline-block rounded-full bg-ink px-5 py-3 text-sm text-paper">
          Back to the shop
        </Link>
      </Container>
    );
  }

  const placed = new Date(order.placedAt).toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  });

  return (
    <Container className="py-14 sm:py-20">
      <p className="text-[11px] uppercase tracking-[0.18em] text-clay">Confirmation</p>
      <h1 className="mt-2 max-w-xl font-serif text-4xl tracking-tight sm:text-6xl">
        Order {order.id} is noted.
      </h1>
      <p className="mt-4 max-w-xl text-muted">
        {site.preview
          ? `${order.customer.name}, this is a preview confirmation. No payment was taken and nothing will be delivered.`
          : `Thank you, ${order.customer.name}. Your order is confirmed.`}
      </p>
      <p className="mt-2 text-sm text-muted">{placed}</p>

      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <section className="rounded-[1.4rem] bg-card p-6">
          <h2 className="font-serif text-2xl">Items</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {order.items.map((item) => (
              <li key={item.slug} className="flex justify-between gap-3">
                <span>
                  {item.name}
                  <span className="text-muted">
                    {" "}
                    · {item.size} × {item.qty}
                  </span>
                </span>
                <span className="tabular-nums">{formatINR(item.price * item.qty)}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 border-t border-line pt-4 text-sm">
            Total <span className="float-right tabular-nums">{formatINR(order.total)}</span>
          </p>
        </section>
        <section className="rounded-[1.4rem] bg-paper-deep p-6">
          <h2 className="font-serif text-2xl">Deliver to</h2>
          <p className="mt-4 text-sm leading-relaxed">
            {order.customer.name}
            <br />
            {order.customer.address}
            <br />
            {order.customer.city} {order.customer.pincode}
            <br />
            {order.customer.phone}
            <br />
            {order.customer.email}
          </p>
          {order.customer.notes && <p className="mt-4 text-sm text-muted">Note: {order.customer.notes}</p>}
        </section>
      </div>

      <Link href="/shop" className="mt-10 inline-block text-sm text-clay">
        Continue browsing
      </Link>
    </Container>
  );
}
