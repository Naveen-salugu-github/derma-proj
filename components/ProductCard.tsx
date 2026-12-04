import Link from "next/link";
import { AddToCart } from "@/components/AddToCart";
import { toneWash, Vessel } from "@/components/Vessel";
import type { Product } from "@/lib/catalog";
import { formatINR } from "@/lib/format";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group flex flex-col">
      <Link
        href={`/products/${product.slug}`}
        className="relative block aspect-[4/5] overflow-hidden rounded-[1.4rem]"
        style={{ backgroundColor: toneWash[product.tone] }}
      >
        <span className="absolute left-3 top-3 text-[10px] uppercase tracking-[0.16em] text-ink/70 sm:left-4 sm:top-4 sm:text-[11px]">
          {product.category}
        </span>
        <span className="absolute right-3 top-3 text-[11px] tabular-nums text-ink/70 sm:right-4 sm:top-4">
          {product.rating.toFixed(1)}
        </span>
        <span className="absolute inset-0 grid place-items-center p-6 sm:p-8">
          <Vessel
            tone={product.tone}
            vessel={product.vessel}
            className="h-full w-full motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:-translate-y-1"
          />
        </span>
      </Link>
      <div className="mt-3 flex flex-1 flex-col sm:mt-4">
        <p className="text-[10px] uppercase tracking-[0.16em] text-muted sm:text-[11px]">{product.type}</p>
        <Link href={`/products/${product.slug}`} className="mt-1 font-serif text-lg leading-tight text-ink sm:text-xl">
          {product.name}
        </Link>
        <p className="mt-1 line-clamp-2 text-sm text-muted">{product.summary}</p>
        <div className="mt-3 flex items-center justify-between gap-2">
          <p className="text-sm tabular-nums">{formatINR(product.price)}</p>
          <AddToCart slug={product.slug} compact />
        </div>
      </div>
    </article>
  );
}

export function ProductGrid({ products }: { products: Product[] }) {
  if (products.length === 0) return null;
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-3">
      {products.map((product) => (
        <ProductCard key={product.slug} product={product} />
      ))}
    </div>
  );
}
