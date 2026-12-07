import { ArrowUpRight } from "lucide-react";
import { business } from "@/lib/business";
import type { Review } from "@/lib/reviews";
import { ReviewQuote } from "./Reviews";

/** The one real review that fits this page, in the reviewer's own words. Plain text, no review markup. */
export function ServiceReview({ id }: { id: Review["id"] }) {
  return (
    <section id="review" aria-labelledby="review-title" className="section-y border-t border-border bg-surface">
      <div className="container-x grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="label">In their words</p>
          <h2 id="review-title" className="mt-4 text-h2">
            From a customer.
          </h2>
          <p className="mt-5 text-ink">
            {business.rating.value} on Google from {business.rating.count} reviews.{" "}
            <a href={business.links.google} className="link inline-flex items-center gap-1" target="_blank" rel="noopener">
              Read them on Google <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden />
            </a>
          </p>
        </div>
        <div className="reveal lg:col-span-8">
          <ReviewQuote id={id} size="pull" />
        </div>
      </div>
    </section>
  );
}
