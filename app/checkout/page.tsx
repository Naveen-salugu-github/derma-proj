import type { Metadata } from "next";
import { CheckoutForm } from "@/components/CheckoutForm";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Preview checkout for the Solenne shop. No payment is taken.",
};

export default function CheckoutPage() {
  return <CheckoutForm />;
}
