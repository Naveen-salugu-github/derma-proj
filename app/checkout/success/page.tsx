import type { Metadata } from "next";
import { OrderSuccess } from "@/components/OrderSuccess";

export const metadata: Metadata = {
  title: "Order confirmed",
  description: "Preview order confirmation.",
};

export default function SuccessPage() {
  return <OrderSuccess />;
}
