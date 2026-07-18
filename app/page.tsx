import Link from "next/link";
import { getFeatured, getByCategory } from "@/lib/products";
import { Product } from "@/lib/types";
import ProductCard from "@/components/ProductCard";
import VinylDisc from "@/components/VinylDisc";
import AddToCartButton from "@/components/AddToCartButton";

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export default function HomePage() {
  const [nowSpinning] = getFeatured();
  const vinyl = getByCategory("vinyl").slice(0, 3);
  const audio = getByCategory("audio").slice(0, 3);
  const accessories = getByCategory("accessories").slice(0, 3);

  return (
    <div>
      {/* Hero: Now Spinning */}
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-[1fr_320px] md:items-center md:py-24">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-vermillion">
              Now spinning · {nowSpinning.catalogNo}
            </p>
            <h1 className="mt-4 max-w-xl font-display text-5xl leading-[1.05] text-ink sm:text-6xl">
              {nowSpinning.title}
            </h1>
            <p className="mt-2 font-sans text-lg text-ink-soft">
              {nowSpinning.artistOrBrand}
              {nowSpinning.year ? ` · ${nowSpinning.year}` : ""}
            </p>
            <p className="mt-6 max-w-md font-sans text-ink-soft">
              {nowSpinning.description}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <AddToCartButton slug={nowSpinning.slug} />
              <Link
                href={`/catalog/${nowSpinning.slug}`}
                className="font-mono text-sm text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
              >
                {currency.format(nowSpinning.price)} · Sleeve notes
              </Link>
            </div>
          </div>
          <VinylDisc labelColor={nowSpinning.palette[1]} className="mx-auto w-56 md:w-full" />
        </div>
      </section>

      {/* Vinyl row */}
      <CategoryRow
        eyebrow="SH-001 — SH-006"
        title="Vinyl"
        blurb="Reissues and small first pressings. Most runs don't come back."
        href="/catalog?category=vinyl"
        products={vinyl}
      />

      {/* Audio row */}
      <CategoryRow
        eyebrow="SH-007 — SH-009"
        title="Turntables & Audio"
        blurb="A short list of gear we've used long enough to trust."
        href="/catalog?category=audio"
        products={audio}
      />

      {/* Accessories row */}
      <CategoryRow
        eyebrow="SH-010 — SH-012"
        title="Accessories"
        blurb="Small things that make the rest of it last longer."
        href="/catalog?category=accessories"
        products={accessories}
      />

      {/* Shop info strip */}
      <section className="border-t border-line bg-paper-raised">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-14 sm:grid-cols-3">
          <InfoPoint
            label="Pressed in small runs"
            body="Most vinyl here is pressed in runs under 500. When it's gone, it's gone."
          />
          <InfoPoint
            label="Gear we actually use"
            body="Every turntable and cartridge in the shop lives in someone's flat first."
          />
          <InfoPoint
            label="Packed by hand"
            body="Records ship in stiffeners inside a second box. Ask us if you're not sure."
          />
        </div>
      </section>
    </div>
  );
}

function CategoryRow({
  eyebrow,
  title,
  blurb,
  href,
  products,
}: {
  eyebrow: string;
  title: string;
  blurb: string;
  href: string;
  products: Product[];
}) {
  return (
    <section className="border-b border-line">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-ink-soft">
              {eyebrow}
            </p>
            <h2 className="mt-1 font-display text-3xl text-ink">{title}</h2>
            <p className="mt-1 max-w-md font-sans text-sm text-ink-soft">
              {blurb}
            </p>
          </div>
          <Link
            href={href}
            className="font-mono text-sm text-teal underline decoration-line underline-offset-4 hover:decoration-teal"
          >
            View all →
          </Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-3">
          {products.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

function InfoPoint({ label, body }: { label: string; body: string }) {
  return (
    <div>
      <p className="font-display text-lg text-ink">{label}</p>
      <p className="mt-1 font-sans text-sm text-ink-soft">{body}</p>
    </div>
  );
}
