import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DropIcon, SnowflakeIcon, SunIcon } from "@/components/icons/brand";
import { RadiatorArt } from "@/components/icons/systems";
import { serviceList } from "@/lib/services";

const icons = {
  boilers: { Icon: SunIcon, color: "text-brass" },
  tankless: { Icon: DropIcon, color: "text-aqua-deep" },
  plumbing: { Icon: DropIcon, color: "text-aqua-deep" },
  hvac: { Icon: SnowflakeIcon, color: "text-ink" },
};

/** The /services hub: the four service pages as cards, each a single link. */
export function ServiceCards() {
  return (
    <section aria-labelledby="cards-title" className="section-y">
      <div className="container-x">
        <h2 id="cards-title" className="label font-sans">
          Four services, one office
        </h2>
        <ul className="mt-8 grid gap-5 md:grid-cols-3">
          {serviceList.map((s, i) => {
            const { Icon, color } = icons[s.slug];
            const lead = i === 0; // boilers and steam heat: his differentiator, full width
            return (
              <li key={s.slug} id={s.slug} className={lead ? "md:col-span-3" : ""}>
                <Link
                  href={s.path}
                  className={`card group flex h-full flex-col gap-5 p-6 no-underline transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-lift)] md:p-9 ${
                    lead ? "md:grid md:grid-cols-[1fr_minmax(0,320px)] md:items-center md:gap-10" : ""
                  }`}
                >
                  <span className="flex flex-col gap-5">
                    <Icon size={56} className={color} />
                    <span className="block">
                      <span className={`block font-display font-medium text-ink ${lead ? "text-h1" : "text-h2"}`}>{s.name}</span>
                      <span className="measure mt-3 block text-ink">{s.card}</span>
                    </span>
                    <span className="link inline-flex items-center gap-1.5 font-semibold">
                      {s.h1.replace(" in Hyattsville, MD", "")}{" "}
                      <ArrowRight size={16} strokeWidth={1.75} aria-hidden className="transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </span>
                  {lead ? (
                    <span className="hidden rounded-xl bg-paper p-6 text-ink [--art-accent:var(--color-aqua-deep)] md:block">
                      <RadiatorArt className="h-auto w-full" />
                    </span>
                  ) : null}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
