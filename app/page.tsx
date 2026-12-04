import Link from "next/link";
import { Container } from "@/components/Container";
import { ProductGrid } from "@/components/ProductCard";
import { toneWash, Vessel } from "@/components/Vessel";
import {
  featuredProducts,
  getProduct,
  hairConcerns,
  skinConcerns,
  type Product,
} from "@/lib/catalog";
import { formatINR } from "@/lib/format";
import { site } from "@/lib/site";

export default function HomePage() {
  const balm = getProduct("barrier-balm");
  const tonic = getProduct("root-density-tonic");
  const morning = routine(["quiet-milk-cleanser", "even-tone-serum", "daily-mineral-screen"]);
  const lengths = routine(["gentle-oat-shampoo", "root-density-tonic", "breakage-shield-oil"]);

  return (
    <>
      <Container className="grid items-center gap-12 py-12 sm:py-16 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:py-20">
        <div className="rise min-w-0">
          <p className="text-[11px] uppercase tracking-[0.2em] text-clay">Skin and hair, in one house</p>
          <h1 className="mt-4 max-w-xl font-serif text-[2.35rem] leading-[1.08] tracking-tight sm:text-6xl sm:leading-[1.02] lg:text-7xl">
            <span className="block">Name the concern.</span>
            <span className="mt-1 block italic text-clay">Keep the routine short.</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">
            Breakouts, pigment, eczema-prone skin, a flaking scalp, hair that sheds. Start there. {site.name} keeps the shelf small enough to actually use.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/shop?category=skin" className="rounded-full bg-ink px-5 py-3 text-sm text-paper hover:bg-clay">
              Shop skin
            </Link>
            <Link href="/shop?category=hair" className="rounded-full border border-ink/15 px-5 py-3 text-sm hover:border-ink">
              Shop hair
            </Link>
          </div>
          <dl className="mt-10 grid max-w-lg grid-cols-3 gap-3 border-t border-line pt-6">
            <Stat value={String(skinConcerns.length)} label="Skin concerns" />
            <Stat value={String(hairConcerns.length)} label="Hair concerns" />
            <Stat value="Short" label="Routines, not aisles" />
          </dl>
        </div>

        {balm && (
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <Link
              href={`/products/${balm.slug}`}
              className="relative block aspect-[4/5] overflow-hidden rounded-[2rem]"
              style={{ backgroundColor: toneWash[balm.tone] }}
            >
              <Vessel tone={balm.tone} vessel={balm.vessel} className="h-full w-full p-10" />
              <span className="absolute left-6 right-6 top-6">
                <span className="text-[11px] uppercase tracking-[0.16em] text-ink/70">On the table</span>
                <span className="mt-1 block font-serif text-3xl">{balm.name}</span>
              </span>
            </Link>
            {tonic && (
              <Link
                href={`/products/${tonic.slug}`}
                className="mt-4 flex items-center gap-4 rounded-[1.4rem] bg-card p-3 shadow-[0_16px_40px_rgba(27,22,19,0.06)] lg:absolute lg:bottom-16 lg:-left-4 lg:mt-0 lg:w-64"
              >
                <span
                  className="grid h-20 w-16 shrink-0 place-items-center rounded-2xl"
                  style={{ backgroundColor: toneWash[tonic.tone] }}
                >
                  <Vessel tone={tonic.tone} vessel={tonic.vessel} className="h-16 w-12" />
                </span>
                <span>
                  <span className="block text-[11px] uppercase tracking-[0.14em] text-muted">Hair</span>
                  <span className="block font-serif text-xl leading-tight">{tonic.name}</span>
                  <span className="text-sm tabular-nums text-muted">{formatINR(tonic.price)}</span>
                </span>
              </Link>
            )}
          </div>
        )}
      </Container>

      <section className="bg-paper-deep">
        <Container className="grid gap-14 py-16 sm:py-20 lg:grid-cols-2">
          <ConcernColumn
            eyebrow="Skin"
            title="From spots to a tired barrier."
            href="/shop?category=skin"
            items={skinConcerns}
          />
          <ConcernColumn
            eyebrow="Hair"
            title="From shed to a scalp that itches."
            href="/shop?category=hair"
            items={hairConcerns}
          />
        </Container>
      </section>

      <Container className="py-16 sm:py-20">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-clay">Edited</p>
            <h2 className="mt-2 font-serif text-4xl tracking-tight">A few to open first</h2>
          </div>
          <Link href="/shop" className="hidden text-sm text-clay sm:inline">
            View the cabinet
          </Link>
        </div>
        <div className="mt-10">
          <ProductGrid products={featuredProducts} />
        </div>
      </Container>

      <section className="bg-paper-deep">
        <Container className="grid gap-16 py-16 sm:py-20 lg:grid-cols-2">
          <Routine
            eyebrow="Morning, skin"
            title="Cleanse, treat, protect."
            steps={["Cleanse", "Treat", "Protect"]}
            products={morning}
          />
          <Routine
            eyebrow="Wash day, hair"
            title="Scalp first, then the lengths."
            steps={["Cleanse", "Scalp", "Lengths"]}
            products={lengths}
          />
        </Container>
      </section>

      <Container className="py-16 sm:py-20">
        <h2 className="max-w-xl font-serif text-4xl tracking-tight">How an order moves through this shop</h2>
        <ol className="mt-10 grid gap-8 md:grid-cols-3">
          <Step n="01" title="Choose the concern" body="Skin or hair, named the way people describe it at home." />
          <Step n="02" title="Keep three steps" body="A cleanse, one treatment, something that seals or protects." />
          <Step n="03" title="Place a preview order" body="The checkout shows the confirmation. Payment is not connected yet." />
        </ol>
      </Container>

      <section className="bg-ink text-paper">
        <Container className="flex flex-col items-start gap-6 py-16 sm:py-20">
          <h2 className="max-w-2xl font-serif text-4xl tracking-tight sm:text-5xl">
            Look through the cabinet before the real products arrive.
          </h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/shop" className="rounded-full bg-paper px-5 py-3 text-sm text-ink">
              Shop the preview
            </Link>
            <Link href="/about" className="rounded-full border border-paper/30 px-5 py-3 text-sm">
              About this house
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="min-w-0">
      <dt className="font-serif text-3xl italic">{value}</dt>
      <dd className="mt-1 text-xs leading-snug text-pretty text-muted">{label}</dd>
    </div>
  );
}

function ConcernColumn({
  eyebrow,
  title,
  href,
  items,
}: {
  eyebrow: string;
  title: string;
  href: string;
  items: readonly { slug: string; name: string }[];
}) {
  return (
    <div>
      <p className="text-[11px] uppercase tracking-[0.18em] text-clay">{eyebrow}</p>
      <h2 className="mt-2 font-serif text-3xl tracking-tight">{title}</h2>
      <ol className="mt-6">
        {items.map((item, index) => (
          <li key={item.slug} className="border-t border-line">
            <Link href={`/concerns/${item.slug}`} className="group flex items-baseline gap-4 py-3">
              <span className="w-6 text-xs tabular-nums text-muted">{String(index + 1).padStart(2, "0")}</span>
              <span className="flex-1 font-serif text-lg group-hover:text-clay">{item.name}</span>
              <span className="text-muted transition-transform group-hover:translate-x-0.5" aria-hidden>
                →
              </span>
            </Link>
          </li>
        ))}
      </ol>
      <Link href={href} className="mt-4 inline-block text-sm text-clay">
        Shop all {eyebrow.toLowerCase()}
      </Link>
    </div>
  );
}

function routine(slugs: string[]) {
  return slugs.map((slug) => getProduct(slug)).filter((product): product is Product => Boolean(product));
}

function Routine({
  eyebrow,
  title,
  steps,
  products,
}: {
  eyebrow: string;
  title: string;
  steps: string[];
  products: Product[];
}) {
  return (
    <div>
      <p className="text-[11px] uppercase tracking-[0.18em] text-clay">{eyebrow}</p>
      <h2 className="mt-2 font-serif text-3xl tracking-tight">{title}</h2>
      <ol className="mt-6 space-y-3">
        {products.map((product, index) => (
          <li key={product.slug}>
            <Link href={`/products/${product.slug}`} className="flex items-center gap-4 rounded-[1.3rem] bg-card p-3">
              <span
                className="grid h-20 w-16 shrink-0 place-items-center rounded-2xl"
                style={{ backgroundColor: toneWash[product.tone] }}
              >
                <Vessel tone={product.tone} vessel={product.vessel} className="h-16 w-12" />
              </span>
              <span>
                <span className="text-[11px] uppercase tracking-[0.14em] text-muted">
                  0{index + 1} · {steps[index]}
                </span>
                <span className="mt-1 block font-serif text-xl">{product.name}</span>
                <span className="text-sm tabular-nums text-muted">{formatINR(product.price)}</span>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Step({ n, title, body }: { n: string; title: string; body: string }) {
  return (
    <li>
      <p className="font-serif text-4xl italic text-clay">{n}</p>
      <h3 className="mt-3 font-serif text-2xl">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
    </li>
  );
}
