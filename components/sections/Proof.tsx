import { MapPin, Phone } from "lucide-react";
import { business } from "@/lib/business";
import { PlaceholderPhoto } from "@/components/PlaceholderPhoto";

const facts = [
  business.since, // DRAFT: confirm year
  business.licences.hvac,
  `Plumbing license ${business.licences.plumbing}`, // DRAFT: confirm spelling, probably WSSC
  business.membership, // DRAFT: confirm membership is current
  business.address.full,
  business.hours.medium,
  business.paymentsText,
];

export function Proof() {
  return (
    <section id="about" aria-labelledby="proof-title" className="section-y">
      <div className="container-x grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="order-last mx-auto w-full max-w-[260px] lg:order-none lg:col-span-5 lg:max-w-none">
          {/* TODO: owner photo */}
          <PlaceholderPhoto label="Photo: Charlie Hibbard on a job, from C.L. Hibbard" className="aspect-[4/5] w-full" />
        </div>
        <div className="reveal lg:col-span-7">
          <p className="label">Charlie trains every one of us</p>
          <h2 id="proof-title" className="mt-4 text-h2">
            The same standard on every job.
          </h2>
          <p className="measure mt-5 text-lead text-ink">
            {business.experience} {business.lines.repeat}
          </p>
          <ul className="mt-8 grid gap-x-8 sm:grid-cols-2">
            {facts.map((f) => (
              <li key={f} className="flex gap-3 border-t border-border py-3 text-ink">
                <span aria-hidden className="mt-[0.8em] h-px w-3 shrink-0 bg-brass" />
                {f}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
            <a href={business.links.directions} className="link inline-flex min-h-11 items-center gap-2" target="_blank" rel="noopener">
              <MapPin size={18} strokeWidth={1.75} aria-hidden /> Get directions to Longfellow St
            </a>
            <a href={business.phone.tel} className="link inline-flex min-h-11 items-center gap-2">
              <Phone size={18} strokeWidth={1.75} aria-hidden /> Call {business.phone.display}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
