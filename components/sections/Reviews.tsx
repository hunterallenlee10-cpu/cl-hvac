import { ArrowUpRight } from "lucide-react";
import { business } from "@/lib/business";
import { reviews, type Review } from "@/lib/reviews";

function Attribution({ r }: { r: Review }) {
  return (
    <figcaption className="mt-5 text-label text-muted">
      <span className="font-semibold text-ink">{r.name}</span>
      <span aria-hidden> · </span>
      Google review, {r.year}
    </figcaption>
  );
}

/** Plain text only. No stars, no review markup. */
export function ReviewQuote({ id, size = "card" }: { id: Review["id"]; size?: "pull" | "card" }) {
  const r = reviews[id];
  if (size === "pull") {
    return (
      <figure>
        <span aria-hidden className="block font-display text-[5rem] leading-[0.6] text-brass">
          &ldquo;
        </span>
        <blockquote className="mt-4 font-display text-h2 font-medium text-ink italic">
          <p>{r.quote}</p>
        </blockquote>
        <Attribution r={r} />
      </figure>
    );
  }
  return (
    <figure className="card h-full p-6 md:p-8">
      <blockquote className="font-display text-h3 leading-snug font-medium text-ink">
        <p>&ldquo;{r.quote}&rdquo;</p>
      </blockquote>
      <Attribution r={r} />
    </figure>
  );
}

export function Reviews() {
  return (
    <section id="reviews" aria-labelledby="reviews-title" className="section-y border-t border-border bg-surface">
      <div className="container-x">
        <p className="label">In their words</p>
        <h2 id="reviews-title" className="mt-4 text-h2">
          What customers say.
        </h2>
        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="reveal lg:col-span-7 lg:self-center">
            <ReviewQuote id="paul" size="pull" />
          </div>
          <div className="grid gap-5 lg:col-span-5">
            <ReviewQuote id="adia" />
            <ReviewQuote id="benjamin" />
          </div>
        </div>
        <p className="mt-12 border-t border-border pt-6 text-ink">
          {business.rating.value} on Google from {business.rating.count} reviews.{" "}
          <a href={business.links.google} className="link inline-flex items-center gap-1" target="_blank" rel="noopener">
            Read them on Google <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden />
          </a>
        </p>
      </div>
    </section>
  );
}
