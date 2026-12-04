import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCart } from "@/components/AddToCart";
import { CareNote } from "@/components/CareNote";
import { Container } from "@/components/Container";
import { ProductGrid } from "@/components/ProductCard";
import { toneWash, Vessel } from "@/components/Vessel";
import { concernName, getProduct, products, relatedProducts } from "@/lib/catalog";
import { formatINR } from "@/lib/format";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Product" };
  return { title: product.name, description: product.summary };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = relatedProducts(product.slug);

  return (
    <Container className="py-10 sm:py-14">
      <p className="text-sm text-muted">
        <Link href="/shop" className="hover:text-clay">
          Shop
        </Link>
        <span> / {product.category}</span>
      </p>

      <div className="mt-6 grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
        <div
          className="grid aspect-square place-items-center rounded-[2rem] p-10 sm:p-16"
          style={{ backgroundColor: toneWash[product.tone] }}
        >
          <Vessel tone={product.tone} vessel={product.vessel} className="h-full w-full" />
        </div>

        <div>
          <p className="text-[11px] uppercase tracking-[0.18em] text-clay">
            {product.category} · {product.type}
          </p>
          <h1 className="mt-2 font-serif text-4xl tracking-tight sm:text-5xl">{product.name}</h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">{product.summary}</p>
          <p className="mt-3 text-sm text-muted">
            <span className="text-ink">{product.rating.toFixed(1)} ★</span>
            <span> · {product.reviews} sample notes</span>
          </p>
          <p className="mt-6 font-serif text-4xl tabular-nums">{formatINR(product.price)}</p>
          <p className="text-sm text-muted">{product.size}</p>
          {site.preview && (
            <p className="mt-2 text-sm text-clay">Preview product · swap the name, price, and story later.</p>
          )}

          <div className="mt-6 flex flex-wrap gap-2">
            {product.concerns.map((slug) => (
              <Link
                key={slug}
                href={`/concerns/${slug}`}
                className="rounded-full border border-line px-3 py-1 text-xs hover:border-ink"
              >
                {concernName(slug)}
              </Link>
            ))}
          </div>

          <div className="mt-8">
            <AddToCart slug={product.slug} withQuantity />
          </div>

          <div className="mt-10 space-y-8 border-t border-line pt-8">
            <section>
              <h2 className="font-serif text-2xl">The idea</h2>
              <p className="mt-2 leading-relaxed text-muted">{product.description}</p>
            </section>
            <section>
              <h2 className="font-serif text-2xl">How to use</h2>
              <ol className="mt-3 space-y-2 text-sm leading-relaxed text-muted">
                {product.howToUse.map((step, index) => (
                  <li key={step}>
                    <span className="mr-2 text-clay">0{index + 1}</span>
                    {step}
                  </li>
                ))}
              </ol>
            </section>
            <section>
              <h2 className="font-serif text-2xl">
                {site.preview ? "Illustrative ingredients" : "Ingredients"}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{product.ingredients}</p>
              {site.preview && (
                <p className="mt-2 text-xs text-muted">Replace this list with the real INCI before launch.</p>
              )}
            </section>
            <CareNote />
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="font-serif text-3xl">Often kept together</h2>
          <div className="mt-8">
            <ProductGrid products={related} />
          </div>
        </section>
      )}
    </Container>
  );
}
