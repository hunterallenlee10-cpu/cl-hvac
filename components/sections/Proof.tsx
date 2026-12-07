import { MapPin, Phone } from "lucide-react";
import { business } from "@/lib/business";

const facts = [
  business.since, // DRAFT: confirm year
  business.licences.hvac,
  `Plumbing license ${business.licences.plumbing}`, // DRAFT: confirm spelling, probably WSSC
  business.membership, // DRAFT: confirm membership is current
  business.address.full,
  business.hours.medium,
  business.paymentsText,
  "Free estimates",
];

/** About the company: the standard, then the facts a customer checks. No people named, no photo. */
export function Proof() {
  return (
    <section id="about" aria-labelledby="proof-title" className="section-y">
      <div className="container-x grid gap-x-16 gap-y-10 lg:grid-cols-12">
        <div className="reveal lg:col-span-5">
          <p className="label">About C.L. Hibbard</p>
          <h2 id="proof-title" className="mt-4 text-h2">
            The same standard on every job.
          </h2>
          <p className="measure mt-5 text-lead text-ink">
            {business.lines.repeat} {business.lines.fair}
          </p>
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
            <a href={business.links.directions} className="link inline-flex min-h-11 items-center gap-2" target="_blank" rel="noopener">
              <MapPin size={18} strokeWidth={1.75} aria-hidden /> Get directions to Longfellow St
            </a>
            <a href={business.phone.tel} className="link inline-flex min-h-11 items-center gap-2">
              <Phone size={18} strokeWidth={1.75} aria-hidden /> Call {business.phone.display}
            </a>
          </div>
        </div>
        <ul className="grid content-start gap-x-8 sm:grid-cols-2 lg:col-span-7 lg:pt-10">
          {facts.map((f) => (
            <li key={f} className="flex gap-3 border-t border-border py-4 text-ink">
              <span aria-hidden className="mt-[0.8em] h-px w-3 shrink-0 bg-brass" />
              {f}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
