import type { ReactNode } from "react";

/** "What we do": the service list from section 1, set as a ruled list beside its heading. */
export function WhatWeDo({ items, label, title = "What we do.", aside }: { items: string[]; label: string; title?: string; aside?: ReactNode }) {
  return (
    <section id="what-we-do" aria-labelledby="what-title" className="section-y">
      <div className="container-x grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="label">{label}</p>
          <h2 id="what-title" className="mt-4 text-h2">
            {title}
          </h2>
          {aside ? <div className="mt-5 text-muted">{aside}</div> : null}
        </div>
        <ul className="divide-y divide-border border-y border-border lg:col-span-7">
          {items.map((it) => (
            <li key={it} className="flex gap-4 py-4 text-[1.0625rem] text-ink md:py-5">
              <span aria-hidden className="mt-[0.8em] h-px w-4 shrink-0 bg-brass" />
              {it}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
