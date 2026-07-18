export default function Footer() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="grid gap-8 sm:grid-cols-3">
          <div>
            <p className="font-display text-lg text-ink">Static House</p>
            <p className="mt-2 max-w-xs font-sans text-sm text-ink-soft">
              A small pressing plant and shop. We put out records we like and
              sell the gear we'd actually use to play them.
            </p>
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-ink-soft">
              Shop
            </p>
            <ul className="mt-3 space-y-2 font-sans text-sm text-ink">
              <li>Vinyl</li>
              <li>Turntables &amp; Audio</li>
              <li>Accessories</li>
            </ul>
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-ink-soft">
              Shop info
            </p>
            <ul className="mt-3 space-y-2 font-sans text-sm text-ink">
              <li>Bengaluru, India</li>
              <li>Ships in 3–5 days</li>
              <li>Returns within 14 days</li>
            </ul>
          </div>
        </div>
        <p className="mt-10 font-mono text-[11px] text-ink-soft">
          Demo storefront — no real orders are placed.
        </p>
      </div>
    </footer>
  );
}
