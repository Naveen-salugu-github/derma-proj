import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CareNote } from "@/components/CareNote";
import { Container } from "@/components/Container";
import { ProductGrid } from "@/components/ProductCard";
import { concerns, getConcern, productsForConcern } from "@/lib/catalog";

export function generateStaticParams() {
  return concerns.map((concern) => ({ slug: concern.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const concern = getConcern(slug);
  if (!concern) return { title: "Concern" };
  return { title: concern.name, description: concern.detail };
}

export default async function ConcernPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const concern = getConcern(slug);
  if (!concern) notFound();

  const matches = productsForConcern(concern.slug);
  const together = matches.slice(0, 3);

  return (
    <Container className="py-12 sm:py-16">
      <p className="text-[11px] uppercase tracking-[0.18em] text-clay">
        <Link href="/concerns" className="hover:text-clay-deep">
          Concerns
        </Link>
        <span className="text-muted"> / {concern.category}</span>
      </p>
      <h1 className="mt-3 max-w-3xl font-serif text-4xl tracking-tight sm:text-6xl">{concern.name}</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{concern.detail}</p>
      <CareNote className="mt-4 max-w-2xl" />

      {together.length > 0 && (
        <section className="mt-12">
          <h2 className="font-serif text-2xl">Often kept together</h2>
          <ol className="mt-4 grid gap-3 sm:grid-cols-3">
            {together.map((product, index) => (
              <li key={product.slug}>
                <Link href={`/products/${product.slug}`} className="block rounded-[1.3rem] bg-paper-deep px-4 py-4">
                  <span className="text-[11px] uppercase tracking-[0.14em] text-muted">0{index + 1}</span>
                  <span className="mt-1 block font-serif text-xl">{product.name}</span>
                  <span className="text-sm text-muted">{product.type}</span>
                </Link>
              </li>
            ))}
          </ol>
        </section>
      )}

      <section className="mt-12">
        <ProductGrid products={matches} />
      </section>

      <Link href={`/shop?category=${concern.category}`} className="mt-10 inline-block text-sm text-clay">
        See all {concern.category}
      </Link>
    </Container>
  );
}
