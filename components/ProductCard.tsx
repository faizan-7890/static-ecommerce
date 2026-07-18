import Link from "next/link";
import { Product } from "@/lib/types";
import CoverArt from "./CoverArt";

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/catalog/${product.slug}`}
      className="group relative block"
    >
      <div className="relative overflow-hidden border border-line bg-paper-raised shadow-[3px_3px_0_0_var(--line)] transition-transform duration-200 group-hover:-translate-y-1 group-hover:shadow-[5px_6px_0_0_var(--line)]">
        <CoverArt product={product} className="aspect-square w-full" />
      </div>
      <div className="mt-3 flex items-start justify-between gap-2">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-widest text-ink-soft">
            {product.catalogNo} · {product.artistOrBrand}
          </p>
          <p className="font-display text-lg leading-snug text-ink">
            {product.title}
          </p>
        </div>
        <p className="whitespace-nowrap pt-1 font-mono text-sm text-ink">
          {currency.format(product.price)}
        </p>
      </div>
    </Link>
  );
}
