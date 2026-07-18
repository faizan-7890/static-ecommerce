"use client";

import Link from "next/link";
import { useCart } from "@/components/CartContext";
import CoverArt from "@/components/CoverArt";

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const SHIPPING_FLAT = 149;

export default function CartPage() {
  const { items, setQty, remove, subtotal } = useCart();

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-24 text-center">
        <p className="font-mono text-xs uppercase tracking-widest text-ink-soft">
          Your crate
        </p>
        <h1 className="mt-2 font-display text-3xl text-ink">
          Nothing in the crate yet
        </h1>
        <p className="mt-2 font-sans text-ink-soft">
          Records and gear you add will show up here.
        </p>
        <Link
          href="/catalog"
          className="mt-8 inline-block bg-ink px-6 py-3 font-sans text-sm font-medium text-paper hover:bg-teal"
        >
          Browse the catalog
        </Link>
      </div>
    );
  }

  const shipping = SHIPPING_FLAT;
  const total = subtotal + shipping;

  return (
    <div className="mx-auto max-w-4xl px-6 py-14">
      <p className="font-mono text-xs uppercase tracking-widest text-ink-soft">
        {items.length} {items.length === 1 ? "item" : "items"}
      </p>
      <h1 className="mt-1 font-display text-4xl text-ink">Your crate</h1>

      <ul className="mt-8 divide-y divide-line border-y border-line">
        {items.map(({ product, qty }) => (
          <li key={product.slug} className="flex gap-4 py-5">
            <Link
              href={`/catalog/${product.slug}`}
              className="w-20 shrink-0 border border-line bg-paper-raised"
            >
              <CoverArt product={product} className="w-full" />
            </Link>
            <div className="flex flex-1 flex-col justify-between">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <Link
                    href={`/catalog/${product.slug}`}
                    className="font-display text-lg text-ink hover:text-teal"
                  >
                    {product.title}
                  </Link>
                  <p className="font-mono text-xs uppercase tracking-widest text-ink-soft">
                    {product.catalogNo} · {product.artistOrBrand}
                  </p>
                </div>
                <p className="whitespace-nowrap font-mono text-sm text-ink">
                  {currency.format(product.price * qty)}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center border border-line">
                  <button
                    type="button"
                    onClick={() => setQty(product.slug, qty - 1)}
                    className="px-3 py-1 font-mono text-sm text-ink hover:bg-paper-raised"
                    aria-label={`Decrease quantity of ${product.title}`}
                  >
                    −
                  </button>
                  <span className="min-w-8 px-1 text-center font-mono text-sm text-ink">
                    {qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQty(product.slug, qty + 1)}
                    className="px-3 py-1 font-mono text-sm text-ink hover:bg-paper-raised"
                    aria-label={`Increase quantity of ${product.title}`}
                  >
                    +
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => remove(product.slug)}
                  className="font-mono text-xs text-ink-soft underline decoration-line underline-offset-4 hover:text-vermillion hover:decoration-vermillion"
                >
                  Remove
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <div className="ml-auto mt-8 max-w-xs space-y-2">
        <div className="flex justify-between font-sans text-sm text-ink-soft">
          <span>Subtotal</span>
          <span className="font-mono">{currency.format(subtotal)}</span>
        </div>
        <div className="flex justify-between font-sans text-sm text-ink-soft">
          <span>Shipping</span>
          <span className="font-mono">{currency.format(shipping)}</span>
        </div>
        <div className="flex justify-between border-t border-line pt-2 font-sans text-base text-ink">
          <span>Total</span>
          <span className="font-mono">{currency.format(total)}</span>
        </div>
        <Link
          href="/checkout"
          className="mt-4 block bg-ink px-6 py-3 text-center font-sans text-sm font-medium text-paper hover:bg-teal"
        >
          Checkout
        </Link>
      </div>
    </div>
  );
}
