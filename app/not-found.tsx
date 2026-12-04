import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <Container className="py-24">
      <p className="text-[11px] uppercase tracking-[0.18em] text-clay">Missing page</p>
      <h1 className="mt-3 font-serif text-5xl">This page is not on the shelf.</h1>
      <p className="mt-4 max-w-md text-muted">The link may be old, or the product has not been added yet.</p>
      <Link href="/shop" className="mt-8 inline-block rounded-full bg-ink px-5 py-3 text-sm text-paper">
        Back to the shop
      </Link>
    </Container>
  );
}
