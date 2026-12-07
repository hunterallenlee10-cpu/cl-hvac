import Image from "next/image";
import Link from "next/link";
import logo from "@/public/images/raw/00-logo-logo-oval-sun-drop-snowflake.png";
import { business, smsHref, SMS_GREETING } from "@/lib/business";

const serviceLinks = [
  { href: "/boilers-steam-heat", label: "Boiler and steam heat repair" },
  { href: "/tankless-water-heaters", label: "Tankless water heater service" },
  { href: "/plumbing", label: "Plumbing repair" },
  { href: "/heating-cooling", label: "Heating and AC repair" },
  { href: "/services", label: "All services" },
  { href: "/contact", label: "Contact the office" },
];

export function Footer() {
  return (
    <footer className="on-dark bg-navy text-navy-200">
      <div className="container-x pt-20 pb-10 md:pt-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            {/* Footer logo: max 160px wide, never wider than its native 482px */}
            <Image src={logo} alt={`${business.shortName} logo`} width={136} height={96} sizes="136px" className="h-auto w-[136px]" />
            <p className="mt-6 font-display text-h3 font-semibold text-paper">{business.shortName}</p>
            <p className="mt-2 font-display text-lead text-navy-200 italic">{business.lines.hero}</p>
            <a
              href={business.phone.tel}
              className="mt-8 block font-display text-h2 font-semibold text-paper no-underline tabular hover:text-aqua"
            >
              {business.phone.display}
            </a>
            <p className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
              <a href={smsHref(SMS_GREETING)} className="link">
                Text us
              </a>
              <a href={`mailto:${business.email}`} className="link">
                {business.email}
              </a>
            </p>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-7">
            <div>
              <h2 className="font-sans text-label font-semibold tracking-normal text-navy-300">Visit or write</h2>
              <address className="mt-4 not-italic text-paper">
                {business.legalName}
                <br />
                {business.address.street}
                <br />
                {business.address.line2}
              </address>
              <p className="mt-4 text-paper">{business.hours.long}</p>
              <p className="text-navy-300">{business.hours.closed}</p>
              <p className="mt-4">
                <a href={business.links.directions} className="link" rel="noopener" target="_blank">
                  Get directions on Google Maps
                </a>
              </p>
            </div>
            <div>
              <h2 className="font-sans text-label font-semibold tracking-normal text-navy-300">Services</h2>
              <ul className="mt-4 space-y-3">
                {serviceLinks.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-paper no-underline hover:text-aqua hover:underline">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-navy-700 pt-8">
          <h2 className="font-sans text-label font-semibold tracking-normal text-navy-300">Where we work</h2>
          <p className="mt-3 max-w-[80ch] text-paper">{business.towns.join(", ")}.</p>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-navy-700 pt-8 text-label text-navy-300 md:flex-row md:items-end md:justify-between">
          <div className="space-y-1">
            <p>{business.copyright}</p>
            <p>
              {business.licences.hvac} <span aria-hidden>·</span> Plumbing license {business.licences.plumbing}
            </p>
          </div>
          <p className="text-navy-300">{business.credit}</p>
        </div>
      </div>
    </footer>
  );
}
