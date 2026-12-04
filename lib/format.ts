import { site } from "@/lib/site";

export function formatINR(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function shippingFor(subtotal: number) {
  if (subtotal <= 0 || subtotal >= site.freeShippingOver) return 0;
  return site.shippingFee;
}
