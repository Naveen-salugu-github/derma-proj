import type { Metadata } from "next";
import { Suspense } from "react";
import { Container } from "@/components/Container";
import { ShopBrowser } from "@/components/ShopBrowser";

export const metadata: Metadata = {
  title: "Shop",
  description: "Browse placeholder skin and hair formulas by concern.",
};

export default function ShopPage() {
  return (
    <Suspense fallback={<ShopFallback />}>
      <ShopBrowser />
    </Suspense>
  );
}

function ShopFallback() {
  return (
    <Container className="py-16">
      <div className="h-10 w-40 rounded-full bg-paper-deep" />
      <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="aspect-[4/5] rounded-[1.4rem] bg-paper-deep" />
        ))}
      </div>
    </Container>
  );
}
