"use client";

import { useState } from "react";
import { useCart } from "./CartContext";

export default function AddToCartButton({
  slug,
  qty = 1,
  className = "",
}: {
  slug: string;
  qty?: number;
  className?: string;
}) {
  const { add } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  function handleClick() {
    add(slug, qty);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`inline-flex items-center justify-center gap-2 bg-ink px-6 py-3 font-sans text-sm font-medium text-paper transition-colors hover:bg-teal ${className}`}
    >
      {justAdded ? "Added to crate" : "Add to crate"}
    </button>
  );
}
