import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { hairConcerns, skinConcerns } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Concerns",
  description: "Skin and hair concerns covered by the Solenne preview catalogue.",
};

export default function ConcernsPage() {
  return (
    <Container className="py-12 sm:py-16">
      <p className="text-[11px] uppercase tracking-[0.18em] text-clay">Index</p>
      <h1 className="mt-2 max-w-2xl font-serif text-4xl tracking-tight sm:text-6xl">
        Every concern has a shelf.
      </h1>
      <p className="mt-4 max-w-xl text-muted">
        Start with the words you would use yourself. Each note leads to the formulas tagged for that concern.
      </p>
      <div className="mt-12 grid gap-14 lg:grid-cols-2">
        <Column id="skin" label="Skin" items={skinConcerns} />
        <Column id="hair" label="Hair" items={hairConcerns} />
      </div>

      <section className="mt-16 rounded-[1.6rem] bg-ink px-6 py-8 text-paper sm:px-8">
        <h2 className="font-serif text-3xl">Some concerns belong with a doctor</h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-paper/80">
          The shelves above are everyday care. They are not a treatment plan for infection, sudden hair loss, or a mark that is changing.
        </p>
        <ul className="mt-5 grid gap-2 text-sm text-paper/90 sm:grid-cols-2">
          <li>A mole or patch that changes colour, shape, or bleeds</li>
          <li>Painful cysts, or acne that is scarring</li>
          <li>Bald patches that appear quickly</li>
          <li>Pus, fever, or a rash that spreads fast</li>
          <li>Swelling of the lips, tongue, or face</li>
          <li>Scalp or skin pain that keeps you from sleeping</li>
        </ul>
      </section>
    </Container>
  );
}

function Column({
  id,
  label,
  items,
}: {
  id: string;
  label: string;
  items: readonly { slug: string; name: string; detail: string }[];
}) {
  return (
    <section id={id} className="scroll-mt-28">
      <h2 className="font-serif text-3xl">{label}</h2>
      <ul className="mt-4">
        {items.map((item) => (
          <li key={item.slug} className="border-t border-line py-4">
            <Link href={`/concerns/${item.slug}`} className="font-serif text-2xl hover:text-clay">
              {item.name}
            </Link>
            <p className="mt-1 text-sm leading-relaxed text-muted">{item.detail}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
