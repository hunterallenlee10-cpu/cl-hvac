import { Plus } from "lucide-react";
import type { QA } from "@/lib/faq";

/** Native <details> accordion: works with no JavaScript, one open at a time. */
export function Faq({
  items,
  title = "Questions people ask",
  id = "faq",
  label = "FAQ",
}: {
  items: QA[];
  title?: string;
  id?: string;
  label?: string;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="section-y border-t border-border">
      <div className="container-x grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="label">{label}</p>
          <h2 id={`${id}-title`} className="mt-4 text-h2">
            {title}
          </h2>
        </div>
        <div className="card divide-y divide-border lg:col-span-8">
          {items.map((it) => (
            <details key={it.id} name={id} className="faq group" id={`${id}-${it.id}`}>
              <summary className="flex min-h-16 items-center justify-between gap-6 px-5 py-4 text-[1.0625rem] font-semibold text-ink md:px-7">
                {it.q}
                <span className="faq-icon grid size-9 shrink-0 place-items-center rounded-full border border-border text-ink transition-transform duration-200">
                  <Plus size={18} strokeWidth={1.75} aria-hidden />
                </span>
              </summary>
              <div className="px-5 pb-6 md:px-7">
                <p className="measure text-ink">{it.a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
