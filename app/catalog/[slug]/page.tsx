import { notFound } from "next/navigation";
import Link from "next/link";
import { getProduct, products, getByCategory } from "@/lib/products";
import CoverArt from "@/components/CoverArt";
import AddToCartButton from "@/components/AddToCartButton";
import ProductCard from "@/components/ProductCard";

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = getByCategory(product.category)
    .filter((p) => p.slug !== product.slug)
    .slice(0, 3);

  return (
    <div className="mx-auto max-w-6xl px-6 py-14">
      <Link
        href={`/catalog?category=${product.category}`}
        className="font-mono text-xs uppercase tracking-widest text-ink-soft hover:text-ink"
      >
        ← Back to catalog
      </Link>

      <div className="mt-6 grid gap-12 md:grid-cols-2">
        <div className="border border-line bg-paper-raised shadow-[4px_4px_0_0_var(--line)]">
          <CoverArt product={product} className="w-full" />
        </div>

        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-vermillion">
            {product.catalogNo} · {product.category}
          </p>
          <h1 className="mt-2 font-display text-4xl leading-tight text-ink">
            {product.title}
          </h1>
          <p className="mt-1 font-sans text-lg text-ink-soft">
            {product.artistOrBrand}
            {product.year ? ` · ${product.year}` : ""}
          </p>

          <p className="mt-3 font-mono text-2xl text-ink">
            {currency.format(product.price)}
          </p>
          <p className="mt-1 font-sans text-xs text-ink-soft">
            {product.stock > 0
              ? `${product.stock} in stock · ships in 3–5 days`
              : "Out of stock"}
          </p>

          <p className="mt-6 max-w-md font-sans text-ink-soft">
            {product.description}
          </p>

          <div className="mt-8">
            <AddToCartButton slug={product.slug} />
          </div>

          <dl className="mt-10 divide-y divide-line border-y border-line">
            {product.specs.map((s) => (
              <div key={s.label} className="flex justify-between py-2.5">
                <dt className="font-mono text-xs uppercase tracking-widest text-ink-soft">
                  {s.label}
                </dt>
                <dd className="font-sans text-sm text-ink">{s.value}</dd>
              </div>
            ))}
          </dl>

          {product.tracklist && (
            <div className="mt-10">
              <p className="font-mono text-xs uppercase tracking-widest text-ink-soft">
                Tracklist
              </p>
              <ol className="mt-3 divide-y divide-line border-y border-line">
                {product.tracklist.map((t) => (
                  <li
                    key={t.no}
                    className="flex items-center justify-between py-2.5 font-sans text-sm text-ink"
                  >
                    <span>
                      <span className="mr-3 font-mono text-ink-soft">
                        {String(t.no).padStart(2, "0")}
                      </span>
                      {t.title}
                    </span>
                    <span className="font-mono text-xs text-ink-soft">
                      {t.duration}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-20 border-t border-line pt-10">
          <p className="font-mono text-xs uppercase tracking-widest text-ink-soft">
            You might also like
          </p>
          <div className="mt-6 grid grid-cols-2 gap-6 sm:grid-cols-3">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
