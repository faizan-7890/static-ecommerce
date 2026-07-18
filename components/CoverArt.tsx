import { Product } from "@/lib/types";

function hashSeed(input: string) {
  let h = 0;
  for (let i = 0; i < input.length; i++) {
    h = (h << 5) - h + input.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h);
}

export default function CoverArt({
  product,
  className = "",
}: {
  product: Product;
  className?: string;
}) {
  const [a, b] = product.palette;
  const seed = hashSeed(product.slug);
  const showDisc = product.category === "vinyl";
  const stripeCount = 3 + (seed % 4);
  const gid = `g-${product.slug}`;

  return (
    <svg
      viewBox="0 0 400 400"
      className={className}
      role="img"
      aria-label={`Cover art for ${product.title} by ${product.artistOrBrand}`}
    >
      <defs>
        <linearGradient id={gid} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={a} />
          <stop offset="100%" stopColor={b} />
        </linearGradient>
      </defs>
      <rect width="400" height="400" fill={gid ? `url(#${gid})` : a} />

      {/* fine diagonal stripes, count derived from the catalog seed so it's not arbitrary decoration */}
      <g opacity="0.12" stroke={a === "#edefe4" ? "#17181a" : "#edefe4"} strokeWidth="1">
        {Array.from({ length: stripeCount }).map((_, i) => (
          <line
            key={i}
            x1={-50 + i * (500 / stripeCount)}
            y1="450"
            x2={150 + i * (500 / stripeCount)}
            y2="-50"
          />
        ))}
      </g>

      {showDisc ? (
        <g transform="translate(280,120)">
          <circle r="72" fill="#0e0f10" opacity="0.88" />
          <circle r="72" fill="none" stroke="#000" strokeOpacity="0.3" strokeWidth="1" />
          {[58, 46, 34].map((r) => (
            <circle key={r} r={r} fill="none" stroke="#3a3b3d" strokeWidth="0.6" />
          ))}
          <circle r="22" fill={b} />
          <circle r="3" fill="#0e0f10" />
        </g>
      ) : (
        <g transform="translate(300,110)">
          <rect x="-60" y="-60" width="120" height="120" rx="10" fill="#0e0f10" opacity="0.85" />
          <rect x="-40" y="-40" width="80" height="80" rx="6" fill="none" stroke={b} strokeWidth="2" opacity="0.7" />
        </g>
      )}

      <text
        x="24"
        y="330"
        fontFamily="var(--font-mono)"
        fontSize="12"
        letterSpacing="0.08em"
        fill={a === "#edefe4" ? "#17181a" : "#edefe4"}
        opacity="0.85"
      >
        {product.catalogNo}
      </text>
      <text
        x="24"
        y="366"
        fontFamily="var(--font-display)"
        fontSize="34"
        fill={a === "#edefe4" ? "#17181a" : "#edefe4"}
      >
        {product.title.length > 18 ? product.title.slice(0, 17) + "…" : product.title}
      </text>
    </svg>
  );
}
