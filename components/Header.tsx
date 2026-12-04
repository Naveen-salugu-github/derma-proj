"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useCart } from "@/components/CartProvider";
import { featuredProducts, searchProducts, type Product } from "@/lib/catalog";
import { site } from "@/lib/site";

const links = [
  { href: "/shop", label: "Shop" },
  { href: "/shop?category=skin", label: "Skin" },
  { href: "/shop?category=hair", label: "Hair" },
  { href: "/concerns", label: "Concerns" },
  { href: "/about", label: "About" },
];

function SearchIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`h-5 w-5 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <circle cx="11" cy="11" r="6" />
      <path d="M16 16l4 4" strokeLinecap="round" />
    </svg>
  );
}

function BagIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M6 8h12l-1 12H7L6 8z" strokeLinejoin="round" />
      <path d="M9 8V7a3 3 0 0 1 6 0v1" strokeLinecap="round" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M5 8h14M5 16h14" strokeLinecap="round" />
    </svg>
  );
}

function Mark() {
  return (
    <svg viewBox="0 0 32 32" className="h-4 w-4" aria-hidden="true">
      <path
        d="M16 5c2 4 6.2 6.4 6.2 11.2a6.2 6.2 0 1 1-12.4 0C9.8 11.4 14 9 16 5z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Wordmark() {
  return (
    <Link href="/" className="flex items-center gap-2.5">
      <span className="grid h-9 w-9 place-items-center rounded-full bg-ink text-paper">
        <Mark />
      </span>
      <span className="leading-none">
        <span className="block font-serif text-xl italic tracking-tight sm:text-[1.35rem]">{site.name}</span>
        <span className="mt-0.5 hidden text-[10px] uppercase tracking-[0.18em] text-muted sm:block">
          {site.tagline}
        </span>
      </span>
    </Link>
  );
}

export function Header() {
  const pathname = usePathname();
  const { count, ready } = useCart();
  const [menu, setMenu] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    setMenu(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menu && !searchOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenu(false);
        setSearchOpen(false);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [menu, searchOpen]);

  return (
    <header className="sticky top-0 z-40 min-w-0 border-b border-line/80 bg-paper/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full min-w-0 max-w-6xl items-center justify-between gap-2 px-4 sm:h-[4.5rem] sm:gap-4 sm:px-8">
        <Wordmark />
        <nav className="hidden items-center gap-7 text-sm lg:flex" aria-label="Primary">
          {links.map((link) => {
            const active =
              link.href === "/shop"
                ? pathname === "/shop" || pathname.startsWith("/products")
                : pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={active ? "text-clay" : "text-ink hover:text-clay"}
                aria-current={active ? "page" : undefined}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex shrink-0 items-center">
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full hover:text-clay sm:h-auto sm:w-auto sm:px-3"
            aria-label="Search"
            onClick={() => setSearchOpen(true)}
          >
            <SearchIcon className="sm:hidden" />
            <span className="hidden text-sm sm:inline">Search</span>
          </button>
          <Link
            href="/cart"
            aria-label={ready && count > 0 ? `Cart, ${count} items` : "Cart"}
            className="grid h-10 w-10 place-items-center rounded-full hover:text-clay sm:h-auto sm:w-auto sm:px-3"
          >
            <span className="relative sm:hidden">
              <BagIcon />
              {ready && count > 0 && (
                <span className="absolute -right-2 -top-2 grid min-w-4 place-items-center rounded-full bg-clay px-1 text-[10px] text-paper">
                  {count}
                </span>
              )}
            </span>
            <span className="hidden text-sm sm:inline">
              Cart
              {ready && count > 0 && (
                <span className="ml-1.5 inline-grid min-w-5 place-items-center rounded-full bg-clay px-1.5 text-[11px] text-paper">
                  {count}
                </span>
              )}
            </span>
          </Link>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full lg:hidden"
            aria-label="Menu"
            aria-expanded={menu}
            onClick={() => setMenu(true)}
          >
            <MenuIcon />
          </button>
        </div>
      </div>
      {menu && (
        <div className="fixed inset-0 z-50 flex flex-col bg-paper px-6 py-6">
          <div className="flex items-center justify-between">
            <Wordmark />
            <button type="button" className="text-sm" onClick={() => setMenu(false)}>
              Close
            </button>
          </div>
          <nav className="mt-16 flex flex-col gap-5" aria-label="Mobile">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="font-serif text-4xl italic">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
      {searchOpen && <SearchDialog onClose={() => setSearchOpen(false)} />}
    </header>
  );
}

function SearchDialog({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState("");
  const results: Product[] = query.trim()
    ? searchProducts(query).slice(0, 7)
    : featuredProducts.slice(0, 4);

  return (
    <div className="fixed inset-0 z-50 bg-ink/40 px-4 pt-[12vh]" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search the shop"
        className="mx-auto max-w-xl rounded-3xl bg-card p-4 shadow-xl sm:p-5"
        onClick={(event) => event.stopPropagation()}
      >
        <label htmlFor="shop-search" className="sr-only">
          Search products and concerns
        </label>
        <input
          id="shop-search"
          autoFocus
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Try acne, hair fall, sunscreen…"
          className="w-full rounded-2xl border border-line bg-paper px-4 py-3 text-base outline-none"
        />
        <p className="mt-4 text-[11px] uppercase tracking-[0.16em] text-muted">
          {query.trim() ? "Matches" : "Often opened"}
        </p>
        <ul className="mt-2 divide-y divide-line">
          {results.length === 0 && (
            <li className="py-4 text-sm text-muted">No preview product matches that.</li>
          )}
          {results.map((product) => (
            <li key={product.slug}>
              <Link
                href={`/products/${product.slug}`}
                className="flex items-baseline justify-between gap-4 py-3"
              >
                <span>
                  <span className="block font-serif text-lg">{product.name}</span>
                  <span className="text-sm text-muted">{product.summary}</span>
                </span>
                <span className="shrink-0 text-xs uppercase tracking-wider text-muted">
                  {product.category}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href={query.trim() ? `/shop?q=${encodeURIComponent(query.trim())}` : "/shop"}
          className="mt-2 inline-block text-sm text-clay"
        >
          See the full shelf
        </Link>
      </div>
    </div>
  );
}
