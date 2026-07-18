import Link from "next/link";
import { getByCategory } from "@/lib/products";
import { Category } from "@/lib/types";
import ProductCard from "@/components/ProductCard";

const categories: { value: "all" | Category; label: string }[] = [
  { value: "all", label: "All" },
  { value: "vinyl", label: "Vinyl" },
  { value: "audio", label: "Turntables & Audio" },
  { value: "accessories", label: "Accessories" },
];

const sorts = [
  { value: "catalog", label: "Catalog no." },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
];

export default async function CatalogPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; sort?: string }>;
}) {
  const params = await searchParams;
  const category = (params.category ?? "all") as "all" | Category;
  const sort = params.sort ?? "catalog";

  const products = getByCategory(category).slice().sort((a, b) => {
    if (sort === "price-asc") return a.price - b.price;
    if (sort === "price-desc") return b.price - a.price;
    return a.catalogNo.localeCompare(b.catalogNo);
  });

  function withParams(next: Record<string, string>) {
    const merged = { category, sort, ...next };
    const usp = new URLSearchParams();
    if (merged.category !== "all") usp.set("category", merged.category);
    if (merged.sort !== "catalog") usp.set("sort", merged.sort);
    const qs = usp.toString();
    return `/catalog${qs ? `?${qs}` : ""}`;
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-14">
      <p className="font-mono text-xs uppercase tracking-widest text-ink-soft">
        Full catalog
      </p>
      <h1 className="mt-1 font-display text-4xl text-ink">
        {categories.find((c) => c.value === category)?.label ?? "All"}
      </h1>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-line pb-6">
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <Link
              key={c.value}
              href={withParams({ category: c.value })}
              className={`border px-3 py-1.5 font-mono text-xs uppercase tracking-wide transition-colors ${
                category === c.value
                  ? "border-ink bg-ink text-paper"
                  : "border-line text-ink-soft hover:border-ink hover:text-ink"
              }`}
            >
              {c.label}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <span className="font-mono text-xs uppercase tracking-widest text-ink-soft">
            Sort
          </span>
          {sorts.map((s) => (
            <Link
              key={s.value}
              href={withParams({ sort: s.value })}
              className={`font-mono text-xs underline-offset-4 ${
                sort === s.value
                  ? "text-ink underline decoration-vermillion"
                  : "text-ink-soft hover:text-ink hover:underline"
              }`}
            >
              {s.label}
            </Link>
          ))}
        </div>
      </div>

      {products.length === 0 ? (
        <p className="mt-14 font-sans text-ink-soft">
          Nothing in this category right now.
        </p>
      ) : (
        <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
