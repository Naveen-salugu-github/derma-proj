"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/components/CartProvider";
import { Container } from "@/components/Container";
import { getProduct } from "@/lib/catalog";
import { formatINR, shippingFor } from "@/lib/format";
import { ORDER_KEY, type PreviewOrder } from "@/lib/order";
import { site } from "@/lib/site";

type Fields = {
  name: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  pincode: string;
  notes: string;
};

const empty: Fields = {
  name: "",
  phone: "",
  email: "",
  address: "",
  city: "",
  pincode: "",
  notes: "",
};

function digits(value: string) {
  return value.replace(/\D/g, "");
}

export function CheckoutForm() {
  const router = useRouter();
  const { lines, ready, clear } = useCart();
  const [fields, setFields] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});

  const detailed = lines
    .map((line) => {
      const product = getProduct(line.slug);
      return product ? { line, product } : null;
    })
    .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry));

  const subtotal = detailed.reduce((sum, entry) => sum + entry.product.price * entry.line.qty, 0);
  const shipping = shippingFor(subtotal);
  const total = subtotal + shipping;

  function update(key: keyof Fields, value: string) {
    setFields((current) => ({ ...current, [key]: value }));
  }

  function validate() {
    const next: Partial<Record<keyof Fields, string>> = {};
    if (fields.name.trim().length < 2) next.name = "Add the name for the order.";
    const phone = digits(fields.phone);
    const phoneOk = phone.length === 10 || (phone.length === 12 && phone.startsWith("91"));
    if (!phoneOk) next.phone = "Use a 10-digit mobile number.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) next.email = "Add a valid email.";
    if (fields.address.trim().length < 6) next.address = "Add the delivery address.";
    if (fields.city.trim().length < 2) next.city = "Add the city.";
    if (!/^\d{6}$/.test(fields.pincode.trim())) next.pincode = "Use a 6-digit PIN code.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function placeOrder(event: React.FormEvent) {
    event.preventDefault();
    if (!validate() || detailed.length === 0) return;

    const order: PreviewOrder = {
      id: `SLN-${Math.floor(100000 + Math.random() * 900000)}`,
      placedAt: new Date().toISOString(),
      customer: {
        name: fields.name.trim(),
        phone: fields.phone.trim(),
        email: fields.email.trim(),
        address: fields.address.trim(),
        city: fields.city.trim(),
        pincode: fields.pincode.trim(),
        notes: fields.notes.trim(),
      },
      items: detailed.map(({ line, product }) => ({
        slug: product.slug,
        name: product.name,
        qty: line.qty,
        price: product.price,
        size: product.size,
      })),
      subtotal,
      shipping,
      total,
    };

    sessionStorage.setItem(ORDER_KEY, JSON.stringify(order));
    clear();
    router.push("/checkout/success");
  }

  if (!ready) {
    return (
      <Container className="py-16">
        <p className="text-muted">Preparing checkout…</p>
      </Container>
    );
  }

  if (detailed.length === 0) {
    return (
      <Container className="py-16">
        <h1 className="font-serif text-4xl">Your cart is empty</h1>
        <p className="mt-3 text-muted">Add a product before checkout.</p>
        <Link href="/shop" className="mt-6 inline-block rounded-full bg-ink px-5 py-3 text-sm text-paper">
          Back to the shop
        </Link>
      </Container>
    );
  }

  return (
    <Container className="py-12 sm:py-16">
      <p className="text-[11px] uppercase tracking-[0.18em] text-clay">Checkout</p>
      <h1 className="mt-2 font-serif text-4xl tracking-tight sm:text-5xl">Delivery details</h1>
      <p className="mt-3 max-w-xl text-muted">
        {site.preview
          ? "This confirms what a customer would see. No payment is taken and nothing is shipped."
          : "Enter the address for this order."}
      </p>

      <form onSubmit={placeOrder} className="mt-10 grid gap-10 lg:grid-cols-[1.2fr_0.8fr]" noValidate>
        <div className="space-y-4">
          <Field label="Full name" error={errors.name}>
            <input
              value={fields.name}
              onChange={(event) => update("name", event.target.value)}
              autoComplete="name"
              className={inputClass}
            />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Mobile" error={errors.phone}>
              <input
                value={fields.phone}
                onChange={(event) => update("phone", event.target.value)}
                inputMode="tel"
                autoComplete="tel"
                className={inputClass}
              />
            </Field>
            <Field label="Email" error={errors.email}>
              <input
                value={fields.email}
                onChange={(event) => update("email", event.target.value)}
                autoComplete="email"
                className={inputClass}
              />
            </Field>
          </div>
          <Field label="Address" error={errors.address}>
            <textarea
              value={fields.address}
              onChange={(event) => update("address", event.target.value)}
              rows={3}
              autoComplete="street-address"
              className={inputClass}
            />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="City" error={errors.city}>
              <input
                value={fields.city}
                onChange={(event) => update("city", event.target.value)}
                autoComplete="address-level2"
                className={inputClass}
              />
            </Field>
            <Field label="PIN code" error={errors.pincode}>
              <input
                value={fields.pincode}
                onChange={(event) => update("pincode", event.target.value)}
                inputMode="numeric"
                autoComplete="postal-code"
                className={inputClass}
              />
            </Field>
          </div>
          <Field label="Notes for the order (optional)">
            <textarea
              value={fields.notes}
              onChange={(event) => update("notes", event.target.value)}
              rows={2}
              className={inputClass}
            />
          </Field>

          <fieldset className="rounded-[1.4rem] border border-line p-4">
            <legend className="px-1 text-sm">Payment</legend>
            <label className="mt-2 flex items-start gap-3 text-sm">
              <input type="radio" name="payment" defaultChecked className="mt-1" />
              <span>
                <span className="block">Preview confirmation</span>
                <span className="text-muted">Places a sample order in this browser only.</span>
              </span>
            </label>
            <label className="mt-3 flex items-start gap-3 text-sm text-muted">
              <input type="radio" name="payment" disabled className="mt-1" />
              <span>
                <span className="block">UPI or card</span>
                <span>Connect a payment provider when you are ready for real orders.</span>
              </span>
            </label>
          </fieldset>

          <button type="submit" className="rounded-full bg-ink px-6 py-3 text-sm text-paper hover:bg-clay">
            Place preview order
          </button>
        </div>

        <aside className="h-fit rounded-[1.4rem] bg-card p-6">
          <h2 className="font-serif text-2xl">Order</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {detailed.map(({ line, product }) => (
              <li key={product.slug} className="flex justify-between gap-3">
                <span>
                  {product.name}
                  <span className="text-muted"> × {line.qty}</span>
                </span>
                <span className="tabular-nums">{formatINR(product.price * line.qty)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-4 space-y-2 border-t border-line pt-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted">Subtotal</dt>
              <dd className="tabular-nums">{formatINR(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">Shipping</dt>
              <dd className="tabular-nums">{shipping === 0 ? "Free" : formatINR(shipping)}</dd>
            </div>
            <div className="flex justify-between text-base">
              <dt>Total</dt>
              <dd className="tabular-nums">{formatINR(total)}</dd>
            </div>
          </dl>
        </aside>
      </form>
    </Container>
  );
}

const inputClass = "w-full rounded-2xl border border-line bg-card px-4 py-3 text-sm outline-none";

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block text-sm">
      <span className="mb-1.5 block text-muted">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-clay">{error}</span>}
    </label>
  );
}
