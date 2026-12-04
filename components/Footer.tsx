import Link from "next/link";
import { CareNote } from "@/components/CareNote";
import { Wordmark } from "@/components/Header";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-20 min-w-0 border-t border-line bg-paper-deep">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Wordmark />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
            A skin and hair shop organised by the concern, with a short routine instead of a crowded shelf.
          </p>
          {site.email && (
            <a className="mt-3 inline-block text-sm text-clay" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          )}
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-[0.16em] text-muted">Visit</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="/shop" className="hover:text-clay">Shop</Link></li>
            <li><Link href="/shop?category=skin" className="hover:text-clay">Skin</Link></li>
            <li><Link href="/shop?category=hair" className="hover:text-clay">Hair</Link></li>
            <li><Link href="/concerns" className="hover:text-clay">All concerns</Link></li>
            <li><Link href="/about" className="hover:text-clay">About</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-[0.16em] text-muted">Care</p>
          <CareNote className="mt-3" />
          {site.preview && (
            <p className="mt-4 text-sm text-muted">
              Ratings on this preview are sample figures. Nothing here is a real review.
            </p>
          )}
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-5 text-xs text-muted sm:flex-row sm:justify-between sm:px-8">
          <p>© {new Date().getFullYear()} {site.name}</p>
          <p>Prices in rupees · inclusive of taxes on this preview</p>
        </div>
      </div>
    </footer>
  );
}
