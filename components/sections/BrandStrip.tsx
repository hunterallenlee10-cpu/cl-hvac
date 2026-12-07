import type { ReactNode } from "react";

/** Brand names set in type. No brand logos. */
export function BrandStrip({ id, label, brands, note }: { id: string; label: string; brands: readonly string[]; note?: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-y border-border bg-surface">
      <div className="container-x py-14 md:py-20">
        <h2 id={`${id}-title`} className="label font-sans">
          {label}
        </h2>
        <ul className="mt-6 flex flex-wrap items-baseline gap-x-6 gap-y-2 md:gap-x-10">
          {brands.map((b, i) => (
            <li key={b} className="flex items-baseline gap-x-6 font-display text-h1 leading-tight font-medium text-ink md:gap-x-10">
              {i > 0 ? (
                <span aria-hidden className="hidden size-2 -translate-y-[0.35em] rounded-full bg-brass sm:inline-block" />
              ) : null}
              {b}
            </li>
          ))}
        </ul>
        {note ? <p className="measure mt-6 text-ink">{note}</p> : null}
      </div>
    </section>
  );
}
