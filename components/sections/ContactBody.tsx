import { ArrowUpRight, Clock, CreditCard, MapPin } from "lucide-react";
import { business } from "@/lib/business";
import { ServiceRequestForm } from "@/components/ServiceRequest/ServiceRequestForm";
import { MapEmbed } from "@/components/MapEmbed";

/** The Service Request inline (not a modal) beside the office card and the map. */
export function ContactBody() {
  return (
    <section id="request" aria-label="Service request and office details" className="section-y">
      <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <div className="card overflow-hidden">
            <ServiceRequestForm variant="inline" titleId="request-title" />
          </div>
          <p className="mt-4 text-label text-muted">Please do not send private or payment details in a text or email.</p>
        </div>

        <div className="space-y-6 lg:col-span-5">
          <section aria-labelledby="office-title" className="card p-6 md:p-8">
            <h2 id="office-title" className="font-display text-h3 font-semibold">
              The office
            </h2>
            <dl className="mt-5 space-y-5">
              <div className="flex gap-4">
                <dt>
                  <MapPin size={20} strokeWidth={1.75} aria-hidden className="mt-0.5 text-muted" />
                  <span className="sr-only">Address</span>
                </dt>
                <dd className="text-ink">
                  {business.legalName}
                  <br />
                  {business.address.street}
                  <br />
                  {business.address.line2}
                </dd>
              </div>
              <div className="flex gap-4">
                <dt>
                  <Clock size={20} strokeWidth={1.75} aria-hidden className="mt-0.5 text-muted" />
                  <span className="sr-only">Hours</span>
                </dt>
                <dd className="text-ink">
                  {business.hours.long}
                  <br />
                  <span className="text-muted">{business.hours.closed}</span>
                </dd>
              </div>
              <div className="flex gap-4">
                <dt>
                  <CreditCard size={20} strokeWidth={1.75} aria-hidden className="mt-0.5 text-muted" />
                  <span className="sr-only">Payment</span>
                </dt>
                <dd className="text-ink">We accept {business.paymentsText}.</dd>
              </div>
            </dl>
            <a href={business.links.directions} className="link mt-6 inline-flex min-h-11 items-center gap-1.5" target="_blank" rel="noopener">
              Get directions to the office <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden />
            </a>
          </section>
          <MapEmbed />
        </div>
      </div>
    </section>
  );
}
