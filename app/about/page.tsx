import type { Metadata } from "next";
import Link from "next/link";
import { CareNote } from "@/components/CareNote";
import { Container } from "@/components/Container";
import { hairConcerns, products, skinConcerns } from "@/lib/catalog";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `About ${site.name}, a concern-led shop for skin and hair.`,
};

export default function AboutPage() {
  return (
    <Container className="py-12 sm:py-16">
      <p className="text-[11px] uppercase tracking-[0.18em] text-clay">The house</p>
      <h1 className="mt-3 max-w-3xl font-serif text-4xl tracking-tight sm:text-6xl">
        A shop that starts with the concern, not the discount.
      </h1>
      <div className="mt-8 max-w-2xl space-y-4 text-lg leading-relaxed text-muted">
        <p>
          {site.name} is a skin and hair shop for people who know what is bothering them and want a short routine,
          not a wall of lookalike bottles. Skin and hair live in the same house because the scalp is skin, and the
          questions often arrive together.
        </p>
        <p>
          The cabinet currently holds {products.length} preview formulas across {skinConcerns.length} skin concerns
          and {hairConcerns.length} hair concerns. Names, prices, and ingredient lines are stand-ins. The shape of
          the shop — concern, product, cart, confirmation — is what you are looking at.
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        <Note title="Concern first" body="Acne, melasma, dandruff, postpartum shed. The navigation uses those words." />
        <Note title="Small routines" body="Most shelves suggest a cleanse, one treatment, and something that seals or protects." />
        <Note title="Plain language" body="Copy describes comfort and daily care. It does not promise to cure a condition." />
      </div>

      <CareNote className="mt-10 max-w-2xl" />

      {site.preview && (
        <section className="mt-14 rounded-[1.6rem] bg-paper-deep p-6 sm:p-8">
          <h2 className="font-serif text-3xl">Before this takes real orders</h2>
          <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted">
            <li>Replace the products, prices, and ingredient lists in the catalogue.</li>
            <li>Turn off the preview bar once the real products are in.</li>
            <li>Connect a payment provider such as Razorpay, and a way to receive orders.</li>
            <li>Add a domain, a support email, and a shipping partner.</li>
          </ul>
          <Link href="/shop" className="mt-6 inline-block text-sm text-clay">
            Walk through the shop
          </Link>
        </section>
      )}
    </Container>
  );
}

function Note({ title, body }: { title: string; body: string }) {
  return (
    <article className="rounded-[1.4rem] border border-line p-5">
      <h2 className="font-serif text-2xl">{title}</h2>
      <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
    </article>
  );
}
