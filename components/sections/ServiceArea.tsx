import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { business } from "@/lib/business";

/** His exact town list as chips, plus links to related services. */
export function ServiceArea({ related = [] }: { related?: { href: string; label: string }[] }) {
  return (
    <section id="service-area" aria-labelledby="area-title" className="section-y border-t border-border">
      <div className="container-x grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="label">Service area</p>
          <h2 id="area-title" className="mt-4 text-h2">
            Where we work.
          </h2>
          <p className="mt-5 text-muted">From our office at {business.address.full}.</p>
        </div>
        <div className="lg:col-span-8">
          <ul className="flex flex-wrap gap-2.5">
            {business.towns.map((t) => (
              <li key={t} className="chip">
                {t}
              </li>
            ))}
          </ul>
          {related.length ? (
            <div className="mt-10 border-t border-border pt-6">
              <p className="text-label font-semibold text-muted">Related services</p>
              <ul className="mt-2 flex flex-wrap gap-x-8">
                {related.map((r) => (
                  <li key={r.href}>
                    <Link href={r.href} className="link inline-flex min-h-11 items-center gap-1.5">
                      {r.label} <ArrowRight size={16} strokeWidth={1.75} aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
