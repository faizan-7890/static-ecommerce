"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/components/CartContext";

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

type Confirmation = {
  id: string;
  total: number;
};

export default function CheckoutPage() {
  const { items, subtotal, clear } = useCart();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null);

  const shipping = 149;
  const total = subtotal + shipping;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    const form = new FormData(e.currentTarget);
    const customer = {
      name: String(form.get("name") || ""),
      email: String(form.get("email") || ""),
      address: String(form.get("address") || ""),
      city: String(form.get("city") || ""),
      pin: String(form.get("pin") || ""),
    };

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lines: items.map((i) => ({ slug: i.product.slug, qty: i.qty })),
          customer,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Something went wrong placing the order.");
        return;
      }
      setConfirmation({ id: data.order.id, total: data.order.total });
      clear();
    } catch {
      setError("Couldn't reach the order service. Try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (confirmation) {
    return (
      <div className="mx-auto max-w-xl px-6 py-24 text-center">
        <p className="font-mono text-xs uppercase tracking-widest text-vermillion">
          Order placed
        </p>
        <h1 className="mt-2 font-display text-4xl text-ink">
          Thanks — it's on the way.
        </h1>
        <p className="mt-3 font-sans text-ink-soft">
          Order <span className="font-mono text-ink">{confirmation.id}</span>{" "}
          · {currency.format(confirmation.total)}
        </p>
        <p className="mt-1 font-mono text-xs text-ink-soft">
          Demo order — nothing was actually charged or shipped.
        </p>
        <Link
          href="/catalog"
          className="mt-8 inline-block bg-ink px-6 py-3 font-sans text-sm font-medium text-paper hover:bg-teal"
        >
          Keep browsing
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-6 py-24 text-center">
        <h1 className="font-display text-3xl text-ink">
          Your crate is empty
        </h1>
        <p className="mt-2 font-sans text-ink-soft">
          Add something from the catalog before checking out.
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

  return (
    <div className="mx-auto max-w-4xl px-6 py-14">
      <p className="font-mono text-xs uppercase tracking-widest text-ink-soft">
        Checkout
      </p>
      <h1 className="mt-1 font-display text-4xl text-ink">
        Where's it headed?
      </h1>

      <div className="mt-10 grid gap-12 md:grid-cols-[1fr_320px]">
        <form onSubmit={handleSubmit} className="space-y-5">
          <Field label="Full name" name="name" required />
          <Field label="Email" name="email" type="email" required />
          <Field label="Address" name="address" required />
          <div className="grid grid-cols-2 gap-4">
            <Field label="City" name="city" required />
            <Field label="PIN code" name="pin" required />
          </div>

          {error && (
            <p className="border border-vermillion/40 bg-vermillion/10 px-3 py-2 font-sans text-sm text-vermillion">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-ink px-6 py-3 font-sans text-sm font-medium text-paper hover:bg-teal disabled:opacity-60"
          >
            {submitting ? "Placing order…" : `Place order · ${currency.format(total)}`}
          </button>
        </form>

        <aside className="h-fit border border-line bg-paper-raised p-5">
          <p className="font-mono text-xs uppercase tracking-widest text-ink-soft">
            Order summary
          </p>
          <ul className="mt-4 space-y-3">
            {items.map(({ product, qty }) => (
              <li key={product.slug} className="flex justify-between gap-3 font-sans text-sm">
                <span className="text-ink">
                  {product.title}{" "}
                  <span className="text-ink-soft">× {qty}</span>
                </span>
                <span className="font-mono text-ink">
                  {currency.format(product.price * qty)}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-4 space-y-1 border-t border-line pt-3">
            <div className="flex justify-between font-sans text-sm text-ink-soft">
              <span>Subtotal</span>
              <span className="font-mono">{currency.format(subtotal)}</span>
            </div>
            <div className="flex justify-between font-sans text-sm text-ink-soft">
              <span>Shipping</span>
              <span className="font-mono">{currency.format(shipping)}</span>
            </div>
            <div className="flex justify-between font-sans text-base text-ink">
              <span>Total</span>
              <span className="font-mono">{currency.format(total)}</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="font-mono text-xs uppercase tracking-widest text-ink-soft">
        {label}
      </span>
      <input
        name={name}
        type={type}
        required={required}
        className="mt-1 w-full border border-line bg-paper px-3 py-2 font-sans text-sm text-ink outline-none focus:border-ink"
      />
    </label>
  );
}
