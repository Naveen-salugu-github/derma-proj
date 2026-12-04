"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ProductGrid } from "@/components/ProductCard";
import { Container } from "@/components/Container";
import {
  getConcern,
  hairConcerns,
  products,
  searchProducts,
  skinConcerns,
  type Product,
} from "@/lib/catalog";

type SortKey = "featured" | "price-asc" | "price-desc" | "name";

export function ShopBrowser() {
  const params = useSearchParams();
  const router = useRouter();
  const category = params.get("category") ?? "all";
  const concern = params.get("concern") ?? "";
  const query = params.get("q") ?? "";
  const sort = (params.get("sort") as SortKey) || "featured";
  const activeConcern = concern ? getConcern(concern) : undefined;

  function write(next: Record<string, string | null>) {
    const updated = new URLSearchParams(params.toString());
    for (const [key, value] of Object.entries(next)) {
      if (!value) updated.delete(key);
      else updated.set(key, value);
    }
    const search = updated.toString();
    router.replace(search ? `/shop?${search}` : "/shop", { scroll: false });
  }

  function chooseCategory(value: string) {
    const nextConcern = activeConcern && value !== "all" && activeConcern.category !== value ? null : concern || null;
    write({
      category: value === "all" ? null : value,
      concern: nextConcern,
    });
  }

  function chooseConcern(slug: string) {
    if (concern === slug) {
      write({ concern: null });
      return;
    }
    const match = getConcern(slug);
    write({
      concern: slug,
      category: match?.category ?? null,
      q: null,
    });
  }

  let list: Product[] = query.trim() ? searchProducts(query) : products.slice();
  if (category === "skin" || category === "hair") {
    list = list.filter((product) => product.category === category);
  }
  if (concern) {
    list = list.filter((product) => product.concerns.some((item) => item === concern));
  }

  list.sort((a, b) => {
    if (sort === "price-asc") return a.price - b.price;
    if (sort === "price-desc") return b.price - a.price;
    if (sort === "name") return a.name.localeCompare(b.name);
    const featuredDelta = Number(Boolean(b.featured)) - Number(Boolean(a.featured));
    if (featuredDelta !== 0) return featuredDelta;
    return a.name.localeCompare(b.name);
  });

  const concernOptions =
    category === "hair" ? hairConcerns : category === "skin" ? skinConcerns : [...skinConcerns, ...hairConcerns];

  const title = activeConcern
    ? activeConcern.name
    : query.trim()
      ? `Results for “${query.trim()}”`
      : category === "skin"
        ? "Skin"
        : category === "hair"
          ? "Hair"
          : "Shop";

  return (
    <Container className="py-10 sm:py-14">
      <div className="max-w-2xl">
        <p className="text-[11px] uppercase tracking-[0.18em] text-clay">The cabinet</p>
        <h1 className="mt-2 font-serif text-4xl tracking-tight sm:text-5xl">{title}</h1>
        {activeConcern ? (
          <p className="mt-4 text-base leading-relaxed text-muted">{activeConcern.detail}</p>
        ) : (
          <p className="mt-4 text-base leading-relaxed text-muted">
            Skin and hair formulas, arranged so you can start from the concern. Every product on this preview can be replaced.
          </p>
        )}
        {activeConcern && (
          <Link href={`/concerns/${activeConcern.slug}`} className="mt-3 inline-block text-sm text-clay">
            Read the concern note
          </Link>
        )}
      </div>

      <div className="mt-10 lg:grid lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-12">
        <aside className="mb-8 min-w-0 lg:mb-0">
          <p className="text-[11px] uppercase tracking-[0.16em] text-muted">Category</p>
          <div className="mt-3 flex gap-2 lg:flex-col">
            {[
              ["all", "All"],
              ["skin", "Skin"],
              ["hair", "Hair"],
            ].map(([value, label]) => {
              const selected = category === value;
              return (
                <button
                  key={value}
                  type="button"
                  onClick={() => chooseCategory(value)}
                  className={`rounded-full px-3 py-1.5 text-sm lg:w-fit ${
                    selected ? "bg-ink text-paper" : "border border-line text-ink hover:border-ink"
                  }`}
                  aria-pressed={selected}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <p className="mt-6 text-[11px] uppercase tracking-[0.16em] text-muted">Concern</p>
          <div className="mt-3 flex max-w-full gap-2 overflow-x-auto pb-2 lg:max-h-[52vh] lg:flex-col lg:overflow-y-auto lg:pb-0">
            {concernOptions.map((item) => {
              const selected = concern === item.slug;
              return (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => chooseConcern(item.slug)}
                  className={`shrink-0 rounded-full border px-3 py-1.5 text-left text-sm lg:rounded-xl lg:border-transparent ${
                    selected ? "border-ink bg-ink text-paper" : "border-line text-ink hover:border-ink"
                  }`}
                  aria-pressed={selected}
                >
                  {item.name}
                </button>
              );
            })}
          </div>
        </aside>

        <div>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-muted">
              {list.length} {list.length === 1 ? "product" : "products"}
            </p>
            <label className="flex items-center gap-2 text-sm text-muted">
              Sort
              <select
                value={sort}
                onChange={(event) =>
                  write({ sort: event.target.value === "featured" ? null : event.target.value })
                }
                className="rounded-full border border-line bg-card px-3 py-1.5 text-ink"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price · low to high</option>
                <option value="price-desc">Price · high to low</option>
                <option value="name">Name</option>
              </select>
            </label>
          </div>

          {list.length === 0 ? (
            <div className="rounded-[1.4rem] border border-dashed border-line px-6 py-16 text-center">
              <p className="font-serif text-2xl">Nothing matches.</p>
              <button type="button" className="mt-4 text-sm text-clay" onClick={() => router.replace("/shop")}>
                Clear filters
              </button>
            </div>
          ) : (
            <ProductGrid products={list} />
          )}
        </div>
      </div>
    </Container>
  );
}
